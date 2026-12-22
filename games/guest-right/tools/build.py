#!/usr/bin/env python3
"""Build Guest-Right into one HTML page and one script for each drum. No dependencies.

    python tools/build.py                    # dist/index.html (the page), dist/drums/<id>.js (each drum's own modules)
                                             # and dist/guest-right.html (the page without its html and body tags)
    python tools/build.py --standalone DIR   # also DIR/index.html and DIR/drums/, for the world-bible site
    python tools/build.py --single           # everything in the page, no drums/ folder (about twice the size)
    python tools/build.py --check            # validate only: module rules, missing files, and the writing rules

The game is plain ES modules (src/), three.js (vendor/) and four fonts (assets/fonts). Development needs no build:
python tools/serve.py and open the page. This script is the release bundler. It understands a strict subset of
module syntax (see "Rules for every source file" in ARCHITECTURE.md): each module becomes a function that returns
its exports, modules are emitted in dependency order, three.js is wrapped the same way, and the fonts are inlined.
"""
import base64
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
DIST = os.path.join(ROOT, "dist")

BANNED = ["testament to", "tapestry", "bustling", "nestled", "whispers of", "symphony of", "vibrant",
          "hum of life", "in a world where", "delve", "realm", "beacon", "labyrinthine", "a dance of"]
# folders whose strings a player reads
PROSE_DIRS = ("content", "places", "ui", "game", "city", "drums")

IMPORT_RE = re.compile(r"^import\s+(?P<what>[\s\S]*?)\s+from\s+['\"](?P<path>[^'\"]+)['\"]\s*;?[ \t]*$", re.M)
IMPORT_BARE_RE = re.compile(r"^import\s+['\"]([^'\"]+)['\"]\s*;?[ \t]*$", re.M)
EXPORT_DECL_RE = re.compile(r"^export\s+(?P<kind>async\s+function\*?|function\*?|class|const)\s+(?P<name>[A-Za-z_$][\w$]*)", re.M)
EXPORT_ANY_RE = re.compile(r"^export\b[^\n]*", re.M)
STR_RE = re.compile(r'"((?:[^"\\\n]|\\.){12,})"|\'((?:[^\'\\\n]|\\.){12,})\'|`((?:[^`\\]|\\.){12,})`')


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def rel(path):
    return os.path.relpath(path, ROOT).replace("\\", "/")


def more_declarators(src, i):
    """The names declared after the first in `const a = ..., b = ..., c = ...;` (i is just past the first name).
    A plain scan: brackets and quotes are followed, a comma at depth nought starts the next name, and the statement ends
    at a semicolon at depth nought or at a line that begins at column 0. It reads declarations, not JavaScript: anything
    cleverer than a list of initialisers wants an export statement of its own."""
    names, depth, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c in "\"'`":
            q = c
            i += 1
            while i < n and src[i] != q:
                i += 2 if src[i] == "\\" else 1
            i += 1
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "/":
            while i < n and src[i] != "\n":
                i += 1
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "*":
            j = src.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in "([{":
            depth += 1
        elif c in ")]}":
            depth -= 1
            if depth < 0:
                break
        elif depth == 0:
            if c == ";":
                break
            if c == "\n" and i + 1 < n and src[i + 1] not in " \t\r\n,":
                break
            if c == ",":
                mo = re.match(r"\s*([A-Za-z_$][\w$]*)\s*=(?!=)", src[i + 1:])
                if mo:
                    names.append(mo.group(1))
        i += 1
    return names


class Bundle:
    def __init__(self):
        self.mods = {}      # abs path -> dict(src, deps, exports, body)
        self.order = []
        self.problems = []

    def warn(self, msg):
        self.problems.append(msg)

    def load(self, path, stack=()):
        path = os.path.normpath(path)
        if path in self.mods:
            if path in stack:
                self.warn("circular import: " + " -> ".join(rel(p) for p in stack + (path,)))
            return
        if not os.path.exists(path):
            self.warn(f"missing file: {rel(path)} (imported by {rel(stack[-1]) if stack else 'the entry'})")
            return
        src = read(path)
        m = {"src": src, "deps": [], "exports": [], "imports": [], "path": path}
        self.mods[path] = m
        # imports
        def do_import(mo):
            what, spec = mo.group("what").strip(), mo.group("path")
            if spec == "three":
                if not re.fullmatch(r"\*\s+as\s+THREE", what):
                    self.warn(f"{rel(path)}: import three only as `import * as THREE from 'three'`")
                return ""
            if not spec.startswith("."):
                self.warn(f"{rel(path)}: bare import '{spec}' is not allowed")
                return ""
            if not spec.endswith(".js"):
                self.warn(f"{rel(path)}: import '{spec}' must end in .js")
            dep = os.path.normpath(os.path.join(os.path.dirname(path), spec))
            m["deps"].append(dep)
            if not (what.startswith("{") and what.endswith("}")):
                self.warn(f"{rel(path)}: only named imports are allowed (`import {{ a, b }} from '{spec}'`), found `import {what} ...`")
                return ""
            names = []
            for part in what[1:-1].split(","):
                part = part.strip()
                if not part:
                    continue
                if " as " in part:
                    a, b = [x.strip() for x in part.split(" as ")]
                    names.append(f"{a}: {b}")
                    m["imports"].append((dep, a))
                else:
                    names.append(part)
                    m["imports"].append((dep, part))
            return "const { " + ", ".join(names) + " } = __req(" + json.dumps(rel(dep)) + ");"
        body = IMPORT_RE.sub(do_import, src)
        if IMPORT_BARE_RE.search(body):
            self.warn(f"{rel(path)}: side-effect imports (`import './x.js'`) are not allowed")
        if re.search(r"\bimport\s*\(", body):
            self.warn(f"{rel(path)}: dynamic import() is not allowed (src/dev.js is the only exception and is not bundled)")
        # exports
        for mo in EXPORT_ANY_RE.finditer(body):
            line = mo.group(0)
            if not EXPORT_DECL_RE.match(line):
                self.warn(f"{rel(path)}: unsupported export: `{line.strip()[:70]}` (use export function / class / const at column 0)")
        def do_export(mo):
            m["exports"].append(mo.group("name"))
            if mo.group("kind") == "const":
                for extra in more_declarators(body, mo.end()):
                    m["exports"].append(extra)
            return mo.group("kind") + " " + mo.group("name")
        body = EXPORT_DECL_RE.sub(do_export, body)
        if re.search(r"^\s*await\s", "\n".join(l for l in body.split("\n") if not l.startswith((" ", "\t"))), re.M):
            self.warn(f"{rel(path)}: top-level await is not allowed")
        m["body"] = body
        for dep in m["deps"]:
            self.load(dep, stack + (path,))
        self.order.append(path)

    def check_imports(self):
        """Every name a module imports must be one the other module exports: in the bundle a name that is not there is
        simply undefined, and nothing says so until the code that uses it runs."""
        for path, m in self.mods.items():
            for dep, name in m["imports"]:
                d = self.mods.get(dep)
                if d is not None and name not in d["exports"]:
                    self.warn(f"{rel(path)}: imports `{name}` from {rel(dep)}, which does not export it")

    def closure(self, roots):
        """Every module the roots reach (the roots too), as normalised paths."""
        seen, todo = set(), [os.path.normpath(r) for r in roots]
        while todo:
            p = todo.pop()
            if p in seen or p not in self.mods:
                continue
            seen.add(p)
            todo.extend(self.mods[p]["deps"])
        return seen

    def split(self, shared_roots, drum_roots):
        """Which file each module goes in: None for the page itself, or a drum's id for that drum's own script.
        A module only one drum reaches goes in that drum's script; everything else stays in the page."""
        core = self.closure(shared_roots)
        reach = {d: self.closure(r) - core for d, r in drum_roots.items()}
        count = {}
        for d, s in reach.items():
            for p in s:
                count[p] = count.get(p, 0) + 1
        where = {}
        for d, s in reach.items():
            for p in s:
                if count[p] == 1:
                    where[p] = d
        return where

    def define(self, path):
        m = self.mods[path]
        exports = ", ".join(m["exports"])
        return f"// ---- {rel(path)}\n__defs[{json.dumps(rel(path))}] = function () {{\n{m['body']}\nreturn {{ {exports} }};\n}};"

    def js(self, where=None):
        # Each module is a function that is run the first time something asks for it, so a visit to one drum never
        # runs another drum's code (there are sixteen, and most of the bundle is theirs).
        where = where or {}
        out = ["const __defs = {}, __mods = {};",
               "const __req = (id) => { let m = __mods[id]; if (m) return m; const f = __defs[id]; if (!f) throw new Error('module not loaded: ' + id); __defs[id] = null; m = __mods[id] = f(); return m; };"]
        for path in self.order:
            if self.mods[path].get("entry") or path in where:
                continue
            out.append(self.define(path))
        return "\n".join(out)

    def drum_js(self, drum, where):
        """One drum's own modules, as a script the page loads when that drum is the one being visited. The page hands
        it the module table, the loader and three.js, which its modules name as they would inside the page."""
        out = ['window.__grDrum(function (__defs, __req, THREE) {\n"use strict";']
        for path in self.order:
            if where.get(path) == drum:
                out.append(self.define(path))
        out.append("});\n")
        return "\n".join(out)


def three_iife():
    src = read(os.path.join(ROOT, "vendor", "three.module.min.js"))
    i = src.rindex("export{")
    j = src.index("}", i)
    names = src[i + 7:j].split(",")
    pairs = []
    for n in names:
        n = n.strip()
        if not n:
            continue
        if " as " in n:
            a, b = n.split(" as ")
            pairs.append(f"{b.strip()}:{a.strip()}")
        else:
            pairs.append(n)
    return "const THREE = (function () {\n" + src[:i] + "return {" + ",".join(pairs) + "};\n})();\n"


def fonts_css():
    css = read(os.path.join(ROOT, "assets", "fonts", "fonts.css"))
    def inline(mo):
        name = mo.group(1)
        with open(os.path.join(ROOT, "assets", "fonts", name), "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        return f"url(data:font/woff2;base64,{b64})"
    css = re.sub(r"/\*[\s\S]*?\*/", "", css)
    return re.sub(r"url\(([^)]+\.woff2)\)", inline, css).strip()


def drum_lists():
    """The places every drum has (src/places.json) and each drum's own (src/drums/<id>/places.json), as paths under
    src/. Returns (shared, {id: {"profile": path or None, "places": [paths]}}, [listed but not written])."""
    def listed(path):
        if not os.path.exists(path):
            return []
        return json.loads(read(path))
    missing = []
    def there(paths):
        ok = []
        for p in paths:
            if os.path.exists(os.path.join(SRC, p)):
                ok.append(p)
            else:
                missing.append(p)
        return ok
    shared = there(listed(os.path.join(SRC, "places.json")))
    global PROP_MODULES
    PROP_MODULES = there(listed(os.path.join(SRC, "props.json")))
    drums = {}
    droot = os.path.join(SRC, "drums")
    for d in sorted(os.listdir(droot)) if os.path.isdir(droot) else []:
        if not os.path.isdir(os.path.join(droot, d)):
            continue
        prof = f"drums/{d}/profile.js"
        if not os.path.exists(os.path.join(SRC, prof)):
            continue
        drums[d] = {"profile": prof, "places": there(listed(os.path.join(droot, d, "places.json")))}
    return shared, drums, missing


PROP_MODULES = []      # src/props.json: modules every drum loads for the props they define (their places are not built)


def entry_source(shared, drums):
    """A module that imports everything, so the bundler finds every file. It is not itself emitted: boot_source() is."""
    lines = ["import { boot } from './main.js';", "import { createUI } from './ui/ui.js';", "import { createAudio } from './audio/audio.js';", "import { setProfile } from './core/profile.js';"]
    n = 0
    for p in shared:
        lines.append(f"import {{ place as __p{n} }} from './{p}';")
        n += 1
    for p in PROP_MODULES:
        lines.append(f"import {{}} from './{p}';")
    for d in drums.values():
        lines.append(f"import {{ profile as __p{n} }} from './{d['profile']}';")
        n += 1
        for p in d["places"]:
            lines.append(f"import {{ place as __p{n} }} from './{p}';")
            n += 1
    return "\n".join(lines) + "\n"


def boot_source(shared, drums, split=()):
    """The release entry: the same job src/dev.js does. Only the drum being visited is asked for. `split` names the
    drums whose own modules are in a script beside the page (drums/<id>.js): that script is fetched first."""
    lists = {"shared": ["src/" + p for p in shared], "props": ["src/" + p for p in PROP_MODULES],
             "drums": {k: {"profile": "src/" + d["profile"], "places": ["src/" + p for p in d["places"]]} for k, d in drums.items()}}
    return ("// ---- entry\n(function () {\n"
            "const LISTS = " + json.dumps(lists) + ";\n"
            "const SPLIT = " + json.dumps(sorted(split)) + ";\n"
            "const P = __req('src/core/profile.js');\n"
            "const id = LISTS.drums[P.DRUM_ID] ? P.DRUM_ID : 'chervil';\n"
            "const d = LISTS.drums[id];\n"
            "window.__grDrum = (f) => f(__defs, __req, THREE);\n"
            "const fatal = (msg) => { const el = document.createElement('div'); el.className = 'gr-fatal'; const box = document.createElement('div'); const h = document.createElement('h1'); h.textContent = 'Guest-Right'; const p = document.createElement('p'); p.textContent = msg; box.appendChild(h); box.appendChild(p); el.appendChild(box); document.body.appendChild(el); };\n"
            "const start = () => {\n"
            "P.setProfile(__req(d.profile).profile);\n"
            "const places = [];\n"
            "for (const id of LISTS.props) { try { __req(id); } catch (e) { console.error('[boot] ' + id + ' failed to load: ' + (e && e.stack ? e.stack : e)); } }\n"
            "for (const id of LISTS.shared.concat(d.places)) { try { const p = __req(id).place; if (p && !p.testOnly) places.push(p); } catch (e) { console.error('[boot] ' + id + ' failed to load: ' + (e && e.stack ? e.stack : e)); } }\n"
            "__req('src/main.js').boot({ places, createUI: __req('src/ui/ui.js').createUI, createAudio: __req('src/audio/audio.js').createAudio });\n"
            "};\n"
            "if (SPLIT.indexOf(id) < 0) { start(); return; }\n"
            "const s = document.createElement('script');\n"
            "s.src = 'drums/' + id + '.js';\n"
            "s.onload = start;\n"
            "s.onerror = () => fatal('The page could not fetch the drum it was asked for (drums/' + id + '.js). Reload to try again.');\n"
            "document.head.appendChild(s);\n"
            "})();\n")


def check_prose(bundle):
    for path, m in bundle.mods.items():
        r = rel(path)
        if not r.startswith(tuple("src/" + d + "/" for d in PROSE_DIRS)):
            continue
        for mo in STR_RE.finditer(m["src"]):
            s = mo.group(1) or mo.group(2) or mo.group(3)
            if " " not in s or s.strip().startswith(("#", "rgba", "http", "precision", "uniform")):
                continue
            if "px " in s or re.search(r"[=;{}<>$]|\|\||&&|\b(vec[234]|float|gl_|void)\b", s):
                continue
            if not re.search(r"[A-Za-z]{3,} [A-Za-z]{2,}", s):
                continue
            t = s.replace("\\'", "'")
            if "—" in t or ("–" in t and not re.search(r"\d–\d", t)):
                bundle.warn(f"{r}: dash in {t[:80]!r}")
            if "!" in t and not re.search(r"!=|!\w|!\(", t):
                bundle.warn(f"{r}: exclamation mark in {t[:80]!r}")
            low = t.lower()
            for b in BANNED:
                if b in low:
                    bundle.warn(f"{r}: banned phrase {b!r} in {t[:80]!r}")


PAGE_STYLE = """/* One look, by design: the inside of a lamplit drum. Dark everywhere, whatever the viewer's theme. */
:root { color-scheme: dark; --gr-bg: #050403; --gr-fg: #f3ede2; }
html, body { height: 100%; }
body { margin: 0; background: var(--gr-bg); color: var(--gr-fg); overflow: hidden; box-sizing: border-box;
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
canvas#gr-canvas { position: fixed; inset: 0; width: 100%; height: 100%; display: block; outline: none; touch-action: none; background: var(--gr-bg); }
.gr-fatal { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; padding: 24px; z-index: 99; background: var(--gr-bg); }
.gr-fatal div { max-width: 34rem; font: 400 16px/1.55 'Barlow', system-ui, sans-serif; color: var(--gr-fg); }
.gr-fatal h1 { font: italic 600 40px/1.1 'Cormorant Garamond', Georgia, serif; color: #ffe3a8; margin: 0 0 12px; }
.gr-fatal pre { white-space: pre-wrap; font: 12px/1.4 ui-monospace, monospace; color: #a99f90; }"""

SEARCH = ("Guest-Right is a first-person walking game set inside Merrow, a ring of sixteen spinning drum habitats. "
          "You arrive as a guest, walk lamplit streets, courts and halls, ride the lifts and the cars, talk to the people "
          "who live there and travel between the drums. It is a slow 3D exploration game with a day and night clock, "
          "a journal and a map.")

SKELETON = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n')


def syntax_errors(b):
    """Modules that node cannot parse, as messages. Empty if node is not installed."""
    import shutil, subprocess
    node = shutil.which("node")
    if not node:
        return []
    out = []
    paths = [m["path"] for m in b.mods.values() if os.path.exists(m["path"])]
    # all at once first (quick); one by one only if something is wrong
    procs = []
    for i in range(0, len(paths), 40):
        chunk = paths[i:i + 40]
        script = "const fs=require('fs');const vm=require('vm');let bad=0;for(const p of process.argv.slice(1)){try{new vm.SourceTextModule(fs.readFileSync(p,'utf8'),{identifier:p});}catch(e){bad++;console.log(p+'\t'+String(e.message).split('\n')[0]);}}process.exit(bad?1:0);"
        procs.append(subprocess.run([node, "--experimental-vm-modules", "--no-warnings", "-e", script] + chunk, capture_output=True, text=True))
    for pr in procs:
        for line in pr.stdout.splitlines():
            if "	" in line:
                path, msg = line.split("	", 1)
                out.append(f"{rel(path)}: does not parse: {msg}")
        if pr.returncode not in (0, 1) and pr.stderr.strip():
            out.append("syntax check could not run: " + pr.stderr.strip().splitlines()[-1])
    return out


def main():
    args = sys.argv[1:]
    check_only = "--check" in args
    shared, drums, missing = drum_lists()
    entry_path = os.path.join(SRC, "__entry_%d.js" % os.getpid())      # one per process: several builds may run at once
    b = Bundle()
    src = entry_source(shared, drums)
    with open(entry_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(src)
    try:
        b.load(entry_path)
    finally:
        os.remove(entry_path)
    b.mods[os.path.normpath(entry_path)]["entry"] = True
    b.check_imports()
    check_prose(b)
    for p in missing:
        print(f"note: {p} is listed in a places.json but not written yet")
    problems = b.problems
    seen = set()
    for p in problems:
        if p not in seen:
            print("warning: " + p)
            seen.add(p)
    hard = [p for p in seen if not re.search(r"dash in|exclamation mark in|banned phrase", p)]
    # the bundler reads imports and exports, not JavaScript: let node say whether every module parses
    bad = syntax_errors(b)
    for e in bad:
        print("warning: " + e)
    hard += bad
    seen |= set(bad)
    print(f"{len(b.order)} modules, {sum(len(m['src']) for m in b.mods.values()) // 1024} kB of source, {len(seen)} warnings ({len(hard)} that break the build)")
    if check_only:
        sys.exit(1 if hard else 0)
    if hard:
        print("not building: fix the warnings that break the build")
        sys.exit(1)
    # One page and, beside it, one script for each drum's own modules: a visit fetches the page and one drum.
    # --single puts everything in the page (it is then too large to publish as an artifact page).
    where = {}
    if "--single" not in args:
        P = lambda p: os.path.normpath(os.path.join(SRC, p))
        roots = [P("main.js"), P("ui/ui.js"), P("audio/audio.js"), P("core/profile.js")] + [P(p) for p in shared] + [P(p) for p in PROP_MODULES]
        where = b.split(roots, {k: [P(d["profile"])] + [P(p) for p in d["places"]] for k, d in drums.items()})
    split = sorted(set(where.values()))
    js = three_iife() + b.js(where) + "\n" + boot_source(shared, drums, split)
    fragment = ('<title>Guest-Right</title>\n<meta name="claude:search" content="' + SEARCH + '">\n<meta name="claude:viewport-fit-sides" content="cover">\n<style>\n' + PAGE_STYLE + "\n" + fonts_css() + "\n</style>\n"
                '<canvas id="gr-canvas" tabindex="0"></canvas>\n<script>\n(function () {\n"use strict";\n' + js + "\n})();\n</script>\n")
    os.makedirs(DIST, exist_ok=True)
    def write_drums(folder):
        dd = os.path.join(folder, "drums")
        os.makedirs(dd, exist_ok=True)
        for name in os.listdir(dd):
            if name.endswith(".js"):
                os.remove(os.path.join(dd, name))
        total = 0
        for k in split:
            text = b.drum_js(k, where)
            total += len(text)
            with open(os.path.join(dd, k + ".js"), "w", encoding="utf-8", newline="\n") as f:
                f.write(text)
        return total
    drums_kb = write_drums(DIST) // 1024
    with open(os.path.join(DIST, "guest-right.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(fragment)
    page = SKELETON + fragment + "</body>\n</html>\n"
    with open(os.path.join(DIST, "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(page)
    if "--standalone" in args:
        d = args[args.index("--standalone") + 1]
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "index.html"), "w", encoding="utf-8", newline="\n") as f:
            f.write(page)
        write_drums(d)
    print(f"wrote dist/guest-right.html and dist/index.html ({len(fragment) // 1024} kB)" + (f" and dist/drums/*.js ({len(split)} drums, {drums_kb} kB)" if split else ""))


if __name__ == "__main__":
    main()
