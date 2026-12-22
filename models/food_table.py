"""Food planning and the market table for the Shade (docs/market-table.md).

Run python3 models/food_table.py for the ledger and seven-day tradeoffs.
Use --help for prices and constraints. Standard library only. The product
compositions are design specifications, not assays of commercial foods.
"""
from argparse import ArgumentParser
from dataclasses import dataclass, replace
from itertools import combinations
from math import isclose
from statistics import mean

KWH = 4184 / 3_600_000   # electrical kWh equivalent of one dietary kcal
DAY = 24 / 1000         # kWh/day for each continuous watt


@dataclass(frozen=True)
class Food:
    carb: float = 0       # digestible grams eaten
    fat: float = 0
    protein: float = 0    # available protein equivalent
    fibre: float = 0      # make it, but take no caloric credit

    def kcal(self):
        return 4 * self.carb + 9 * self.fat + 4 * self.protein


TARGET = Food(304, 76, 80, 30)
EDIBLE = TARGET.kcal() * KWH


@dataclass(frozen=True)
class Plant:
    mill: float = .67
    flour: float = .35
    precision: float = .20
    garden: float = .05
    loss: float = .02
    kitchen: float = 18
    loops: float = 25
    extras: float = 3     # small ingredients, quality checks, reserve rotation

    def services(self):
        return (self.kitchen + self.loops + self.extras) * DAY

    def all_in(self, production):
        return production / (1 - self.loss) + self.services()


@dataclass(frozen=True)
class Order:
    garden: float       # grams fresh, includes herbs
    precision: float    # grams protein
    fungus: float       # grams protein in whole mycelium
    fruit: float        # grams digestible carbohydrate in plant-cell foods
    animal: float       # grams cultivated fat


# These seven orders average 200 g fresh plus 10, 8, 8 and 2 g of specialties.
WEEK = (
    Order(100, 16,  0,  8, 0),
    Order(240, 12, 10,  6, 3),
    Order(200,  6, 16,  8, 4),
    Order(130, 14,  4, 12, 0),
    Order(400,  4,  0, 10, 0),
    Order(180, 10, 18,  4, 4),
    Order(150,  8,  8,  8, 3),
)
OPTIONS = ("precision", "fungus", "fruit", "animal", "apple", "steak")


def menu(day, fresh, options=(), amino=0, *, mill_only=False):
    """Each line is a portion eaten, priced as a whole, including its fibre."""
    order = WEEK[day]
    g = order.garden * fresh / 200
    if mill_only:
        # Hold the full intake fixed, with the herb pot and no bulk Vat protein.
        g, order = 5, Order(5, 0, 0, 0, 0)
        amino = TARGET.protein - .01*g
    m = order.fungus * (1 + ("fungus" in options))
    lines = {
        "Garden": Food(.04*g, 0, .01*g, .015*g),
        "Precision": Food(protein=order.precision * (1 + ("precision" in options))),
        "Mycelium": Food(.35*m, .15*m, m, .50*m),
        "Plant cells": Food(carb=order.fruit * (1 + ("fruit" in options))),
        "Cultivated fat": Food(fat=order.animal * (1 + ("animal" in options))),
        "DHA": Food(fat=.5),
        "Soured starch": Food(carb=20),
        "Amino acids": Food(protein=amino),
    }
    if day == 0 and "apple" in options:
        lines["Half apple"] = Food(carb=47.5/4, fibre=2)
    if day == 4 and "steak" in options:
        lines["Steak"] = Food(fat=340/9, protein=40)

    def remaining(key):
        return getattr(TARGET, key) - sum(getattr(f, key) for f in lines.values())

    b = remaining("protein")
    lines["Flour"] = Food(.20*b, .05*b, b, .05*b)
    lines["Starch"] = Food(carb=remaining("carb"))
    lines["Oil"] = Food(fat=remaining("fat"))
    lines["Fibre"] = Food(fibre=remaining("fibre"))
    if any(min(vars(f).values()) < -1e-9 for f in lines.values()):
        raise ValueError("portions exceed the daily allowance")
    assert all(abs(remaining(key)) < 1e-8 for key in vars(TARGET))
    return lines


def costs(lines, plant):
    """kWh to make the portions eaten before allowing for food left over."""
    rates = {
        "Garden": plant.garden, "Precision": plant.precision, "Mycelium": .27,
        "Plant cells": .30, "Cultivated fat": .20, "DHA": .44,
        "Soured starch": plant.mill * .95, "Amino acids": .55,
        "Half apple": .025, "Steak": .20, "Flour": plant.flour,
        "Starch": plant.mill, "Oil": plant.mill, "Fibre": plant.mill,
    }
    return {name: (4*f.fibre if name == "Fibre" else f.kcal()) * KWH / rates[name]
            for name, f in lines.items()}


def week(plant, fresh, options=(), amino=0):
    return [costs(menu(day, fresh, options, amino), plant) for day in range(7)]


def power(plant, fresh, options=(), amino=0):
    production = mean(sum(d.values()) for d in week(plant, fresh, options, amino))
    return plant.all_in(production) / DAY


def frontier(plant, fresh, amino=0):
    """Minimum W at each number of extras. A tie counts only once."""
    for n in range(len(OPTIONS) + 1):
        feasible = []
        for subset in combinations(OPTIONS, n):
            try:
                feasible.append((power(plant, fresh, subset, amino), subset))
            except ValueError:
                continue
        if feasible:
            yield min(feasible)


def mill_day(plant):
    lines = menu(0, 5, mill_only=True)
    return plant.all_in(sum(costs(lines, plant).values())) / DAY


def old_common():
    # food-system.md, 2,220 kcal. Retain all 150 kcal of Vat oil in the audit.
    basket = [(1430, .67), (150, .44), (250, .35), (150, .27),
              (80, .20), (60, .20), (40, .30), (20, .30), (40, .05)]
    assert sum(k for k, _ in basket) == TARGET.kcal()
    production = KWH * sum(k / efficiency for k, efficiency in basket)
    return production / .95 / DAY + 55


@dataclass(frozen=True)
class Synthesis:
    """Direct Mill assumptions, shared by the two different electricity meters."""
    volts: float = 1.50
    yield_net: float = .95
    coupling: float = .70
    auxiliary: float = .35       # kWh per person-day
    starch_activation: int = 9   # ATP equivalents per polymer repeat

    def electricity(self, food, *, ammonia):
        """kWh/day from concentrated CO2 and water, with either NH3 or N2."""
        polymer = (food.carb + food.fibre) / 162.14
        oil = food.fat / 885.45
        residues = food.protein / 111.1254
        # Mean residue C4.9384 H7.7583 N1.3577 O1.4773, neglect trace S.
        # With recovered NH3, the drum's loops already paid to reduce nitrogen.
        residue_charge = 4*4.9384 + 7.7583 - 2*1.4773
        if ammonia:
            residue_charge -= 3*1.3577
        electrons = 24*polymer + 320*oil + residue_charge*residues
        activations = self.starch_activation*polymer + 60*oil + 16*residues
        reduction = electrons * 96.485 * self.volts
        assembly = activations * 50 / self.coupling
        return (reduction + assembly) / (3600 * self.yield_net) + self.auxiliary


CENTRAL = Synthesis()
OPTIMISTIC = Synthesis(1.35, .97, .75, .25)
FRONTIER = Synthesis(1.30, .98, .85, .18)
HIGH_LOSS = Synthesis(1.60, .90, .50, .60)
HIGH_ACTIVATION = replace(CENTRAL, starch_activation=19)

# Standalone production test. 14 g of the 38 g of fibre supply 2 kcal/g
# in this ration only. The separate 2,220 kcal hall menu gives no fibre credit.
RATION = Food(383, 600/9, 60, 38)
RATION_EDIBLE = (RATION.kcal() + 14*2) * KWH


def bulk(chemistry=CENTRAL):
    """W at the factory gate for 2,400 kcal, no plate loss or drum services."""
    return chemistry.electricity(RATION, ammonia=False) / DAY


def direct(plant, fresh, chemistry=CENTRAL):
    """All-in W for the seven 2,220 kcal days with the direct Mill.

    Replace all flour solids, including fibre. Assume the new proteins do the
    same culinary jobs. Keep the Garden and the remaining Vat products.
    """
    def production(day):
        lines = menu(day, fresh)
        bill = costs(lines, plant)
        work = [lines[k] for k in ("Starch", "Fibre", "Oil", "Precision", "Flour")]
        keep = ("Garden", "Mycelium", "Plant cells", "Cultivated fat", "DHA")
        polymer = sum(f.carb + f.fibre for f in work) + lines["Soured starch"].carb/.95
        lipid = sum(f.fat for f in work)
        protein = sum(f.protein for f in work)
        solids = Food(polymer, lipid, protein)
        return chemistry.electricity(solids, ammonia=True) + sum(bill[k] for k in keep)

    return plant.all_in(mean(production(d) for d in range(7))) / DAY


def report(plant, fresh, budget, amino):
    def row(label, w):
        print(f"{label:36} {w*DAY:6.3f} {w:6.1f} {EDIBLE/(DAY*w):6.1%}")

    print("Planning figures per person (separate estimates)")
    print("225 W bulk synthesis / ~300 W varied meals with services / 330 W Shade average")
    print(f"\nBulk synthesis, 2,400 kcal = {RATION_EDIBLE:.4f} kWh/day, N2 feed")
    print(f"Market table, 2,220 kcal eaten = {EDIBLE:.4f} kWh/day, recovered NH3")
    print(f"Direct Mill, {fresh:g} g Garden/day, {plant.garden:.1%} Garden efficiency, no free amino acids")
    print("Only the market table includes food loss, kitchen and drum services.")
    print("                            Bulk synthesis           Market table")
    print("Case                      kWh      W    eff        kWh      W    eff")
    for label, chemistry in [
        ("Frontier", FRONTIER), ("Optimistic", OPTIMISTIC), ("Central", CENTRAL),
        ("Higher activation", HIGH_ACTIVATION), ("Higher losses", HIGH_LOSS),
    ]:
        b = bulk(chemistry)
        d = direct(plant, fresh, chemistry)
        print(f"{label:22} {b*DAY:6.3f} {b:6.1f} {RATION_EDIBLE/(DAY*b):6.1%}     "
              f"{d*DAY:6.3f} {d:6.1f} {EDIBLE/(DAY*d):6.1%}")
    print(f"Market table margin at central settings against {budget:g} W  {budget-direct(plant, fresh):+.1f} W")
    dim = replace(plant, garden=.03)
    print(f"\n{'Market table only':36}    kWh      W    eff")
    row("Central with Garden at 3%", direct(dim, fresh))
    row("Higher activation and Garden at 3%", direct(dim, fresh, HIGH_ACTIVATION))

    print(f"\nIngredient prices from cuisine.md, {TARGET.kcal()} kcal eaten, all services included")
    print(f"{'Average per person':36}    kWh      W    eff")
    row("Old common basket, all Vat oil", old_common())
    row("Shade allocation at same kcal", 330)
    row("Mill day, same targets, 5 g herbs", mill_day(plant))
    for g in (100, 200):
        row(f"{g} g fresh, old kitchen and loss",
            power(replace(plant, kitchen=30, loss=.05), g, amino=amino))
        row(f"{g} g fresh, seven dinners", power(plant, g, amino=amino))
        row(f"{g} g fresh, six extras", power(plant, g, OPTIONS, amino))
    print(f"\nSelected week, {fresh:g} g/day Garden, {amino:g} g/day amino acids")
    days = week(plant, fresh, amino=amino)
    base = power(plant, fresh, amino=amino)
    row("Selected", base)
    for label, change in [
        ("Old kitchen", dict(kitchen=30)), ("Old loss", dict(loss=.05)),
        ("Precision at 40%", dict(precision=.40)), ("Garden at 3%", dict(garden=.03)),
        ("Mill at 60%", dict(mill=.6)), ("Flour at 25%", dict(flour=.25)),
        ("All three misses, old kitchen/loss",
         dict(garden=.03, mill=.6, flour=.25, kitchen=30, loss=.05))]:
        row(label, power(replace(plant, **change), fresh, amino=amino))

    print("\nInput per person per day (kWh)")
    for key in days[0]:
        print(f"{key:22} {mean(d[key] for d in days):.4f}")
    prod = mean(sum(d.values()) for d in days)
    print(f"{'Total before loss':22} {prod:.4f}")
    print(f"{'Food lost':22} {prod*plant.loss/(1-plant.loss):.4f}")
    print(f"{'Kitchen, loops, extras':22} {plant.services():.4f}")
    print(f"Production efficiency before loss {EDIBLE/prod:.2%}")
    print(f"Efficiency with loss, no services {EDIBLE*(1-plant.loss)/prod:.2%}")
    print("Day totals incl. services", " ".join(f"{plant.all_in(sum(d.values())):.3f}" for d in days))
    rich = week(plant, fresh, OPTIONS, amino)
    print("With all six extras      ", " ".join(f"{plant.all_in(sum(d.values())):.3f}" for d in rich))
    print(f"\nCheapest sets at {fresh:g} g fresh/day (* within {budget:g} W)")
    for w, subset in frontier(plant, fresh, amino):
        print(f"{'*' if w <= budget else ' '} {w:6.2f} W   {len(subset)}   {', '.join(subset) or 'base'}")
    print("Single upgrades, net kWh/week")
    for option in OPTIONS:
        print(f"{option:14} {(power(plant, fresh, (option,), amino)-base)*7*DAY:6.3f}")


def validate():
    p = Plant()
    assert isclose(old_common(), 332.56, abs_tol=.01)
    assert isclose(mean(d.garden for d in WEEK), 200)
    assert isclose(mill_day(p), 225.10, abs_tol=.01)
    assert isclose(power(p, 200), 292.80, abs_tol=.01)
    assert isclose(RATION_EDIBLE, 2400*KWH)
    assert isclose(bulk(), 222.11, abs_tol=.01)
    assert isclose(bulk(OPTIMISTIC), 194.38, abs_tol=.01)
    assert isclose(bulk(HIGH_ACTIVATION), 244.71, abs_tol=.01)
    assert isclose(direct(p, 200), 301.65, abs_tol=.01)
    assert isclose(direct(p, 200, OPTIMISTIC), 276.86, abs_tol=.01)
    assert isclose(direct(p, 200, FRONTIER), 264.27, abs_tol=.01)
    assert isclose(direct(p, 200, HIGH_ACTIVATION), 318.59, abs_tol=.01)
    dim = replace(p, garden=.03)
    assert isclose(direct(dim, 200), 328.01, abs_tol=.01)
    assert isclose(direct(dim, 200, HIGH_ACTIVATION), 344.94, abs_tol=.01)
    assert isclose(direct(dim, 150, HIGH_ACTIVATION), 329.72, abs_tol=.01)
    # Break-even auxiliary spend at the central settings, before plate loss.
    threshold = CENTRAL.auxiliary + (power(p, 200) - direct(p, 200))*DAY*(1 - p.loss)
    assert isclose(threshold, .142, abs_tol=.0005)
    assert isclose(direct(p, 200) - direct(replace(p, loops=0), 200), p.loops)
    assert isclose(direct(p, 200, replace(CENTRAL, auxiliary=.35 + DAY)) -
                   direct(p, 200), 1 / (1 - p.loss))
    assert isclose(power(p, 200, OPTIONS), 327.65, abs_tol=.01)
    assert isclose(power(p, 200) - power(replace(p, kitchen=0), 200), 18)
    assert power(p, 100) < power(p, 200) < power(p, 200, OPTIONS) < 330
    for g in (100, 200):
        for a in (0, 20):
            choices = list(frontier(p, g, a))
            assert len(choices) == 7
            assert all(l[0] < r[0] for l, r in zip(choices, choices[1:]))
            assert isclose(choices[-1][0], power(p, g, OPTIONS, a))


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--fresh", type=float, default=200, help="mean Garden g/day, 0 to 200")
    parser.add_argument("--amino", type=float, default=0, help="ingredient pricing only, free amino acid equivalent g/day, 0 to 20")
    parser.add_argument("--watts", type=float, default=330, help="all-in daily average power budget")
    parser.add_argument("--mill", type=float, default=.67, help="ingredient pricing only, Mill starch and oil efficiency")
    parser.add_argument("--flour", type=float, default=.35, help="ingredient pricing only, protein flour efficiency")
    parser.add_argument("--garden", type=float, default=.05, help="Garden efficiency as fraction")
    parser.add_argument("--kitchen", type=float, default=18, help="kitchen W/person")
    parser.add_argument("--loss", type=float, default=.02, help="fraction of production lost")
    args = parser.parse_args()
    if not (0 <= args.fresh <= 200 and 0 <= args.amino <= 20 and 0 < args.watts < float("inf")
            and 0 < args.flour <= 1 and 0 < args.mill <= 1
            and 0 < args.garden <= 1 and 0 <= args.kitchen < float("inf") and 0 <= args.loss < 1):
        parser.error("check ranges, positive budget and efficiency, non-negative kitchen W and loss < 1")
    validate()
    report(Plant(mill=args.mill, flour=args.flour, garden=args.garden,
                 kitchen=args.kitchen, loss=args.loss),
           args.fresh, args.watts, args.amino)
