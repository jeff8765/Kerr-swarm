# Find the dead moments of a flight: a picture every second, small, and a list of the ones with little in them.
# Pictures taken every four seconds step over a second spent looking at a blank wall; this does not.
# The dev server must be running (python tools/serve.py).
#
#   python tools/dull.py --w dulse-windows,carillon-gloves     # listed worlds, by id
#   python tools/dull.py --file dulse_windows                  # one world file, through dev.html
#   python tools/dull.py --w rue-rink --secs 56 --every 0.5
#
# --secs   how far into the flight to look (default 60; past a flight's own crossing the pictures mean nothing)
# --every  seconds between pictures (default 1)        --out  folder for the pictures (default out/dull)
# A picture is listed when five or more of its twelve parts (a grid four by three) hold no edges at all, or when the
# whole of it is nearly black or nearly one tone. Writes <out>/<world>/f-<t>.png and <out>/<world>-dull.png, a sheet
# of the listed ones. A dark room will be listed often: look at the sheet before believing the list.
import glob
import os
import re
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageStat

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def empty_parts(im):
    w, h = im.size
    n = 0
    for i in range(4):
        for j in range(3):
            part = im.crop((i * w // 4, j * h // 3, (i + 1) * w // 4, (j + 1) * h // 3))
            edges = part.filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 20 else 0)
            if ImageStat.Stat(edges).mean[0] / 255 < 0.01:
                n += 1
    return n


def main():
    worlds = [w for w in arg('--w', '').split(',') if w]
    files = [f for f in arg('--file', '').split(',') if f]
    if not worlds and not files:
        print(__doc__ or 'python tools/dull.py --w <id>[,<id>] | --file <world file>')
        return 1
    secs, every, out = float(arg('--secs', '60')), float(arg('--every', '1')), arg('--out', 'out/dull')
    times, t = [], every / 2
    while t < secs:
        times.append('%g' % t)
        t += every
    total = 0
    for kind, name in [('--w', w) for w in worlds] + [('--file', f) for f in files]:
        folder = os.path.join(ROOT, out, name)
        os.makedirs(folder, exist_ok=True)
        for old in glob.glob(os.path.join(folder, 'f-*.png')):
            os.remove(old)
        subprocess.run(['node', os.path.join(HERE, 'shot.mjs'), kind, name, '--t', ','.join(times), '--size', '480x270',
                        '--settle', '0.35', '--out', os.path.join(folder, 'f')], cwd=ROOT, capture_output=True)
        found = []
        for f in glob.glob(os.path.join(folder, 'f-*.png')):
            at = float(re.search(r'f-([\d.]+)\.png$', f).group(1))
            im = Image.open(f).convert('L')
            st = ImageStat.Stat(im)
            parts = empty_parts(im)
            if parts >= 5 or st.mean[0] < 10 or st.stddev[0] < 10:
                found.append((at, parts, st.mean[0], f))
        found.sort()
        print('%s: %d of %d pictures listed' % (name, len(found), len(times)))
        for at, parts, mean, f in found:
            print('  %5.1f s   %2d of 12 parts empty, mean brightness %3.0f of 255' % (at, parts, mean))
        if found:
            cols, w, h = 6, 320, 180
            rows = (len(found) + cols - 1) // cols
            sheet = Image.new('RGB', (w * cols, (h + 14) * rows), (10, 8, 6))
            d = ImageDraw.Draw(sheet)
            for k, (at, parts, mean, f) in enumerate(found):
                x, y = (k % cols) * w, (k // cols) * (h + 14)
                sheet.paste(Image.open(f).convert('RGB').resize((w, h)), (x, y + 14))
                d.text((x + 3, y + 1), '%.1f s (%d empty)' % (at, parts), fill=(240, 230, 210))
            sheet.save(os.path.join(ROOT, out, name + '-dull.png'))
        total += len(found)
    return 0 if total == 0 else 2


if __name__ == '__main__':
    sys.exit(main())
