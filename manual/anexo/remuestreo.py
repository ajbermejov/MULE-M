"""MULE-M 1.0 | Repeated-record calculations for the manual and appendix A.

Python 3.9+. Run with the path to results/, the application ZIP or ESM_1.zip.
No simulator, third-party packages or network access required.
"""
import argparse
from collections import Counter
import csv
from itertools import product
from math import fsum, sqrt
from pathlib import Path
from statistics import mean
from zipfile import ZipFile


def table(base, name):
    if base.is_dir():
        path = base / name
        if not path.exists():
            path = base / "results" / name
        raw = path.read_bytes()
    else:
        with ZipFile(base) as archive:
            names = [p for p in archive.namelist()
                     if p == name or p.endswith("/" + name)]
            if len(names) != 1:
                raise ValueError(f"Expected one copy of {name}, found {len(names)}")
            raw = archive.read(names[0])
    return list(csv.DictReader(raw.decode("utf-8-sig").splitlines()))


def calculate(base):
    records = ["00057", "00079", "00129", "00201", "00203"]
    variable = {"III", "aVR", "aVL", "aVF"}
    fixed = {"I", "II", "V1", "V2", "V3", "V4", "V5", "V6"}
    leads = sorted(fixed | variable)
    rows = table(base, "seleccion/errores.csv")
    keys = [(r["record"], r["lead"]) for r in rows]
    if Counter(keys) != Counter(product(records, leads)):
        raise ValueError("Check record and lead identifiers in errores.csv")
    # Per-record sums keep all channels paired in a resample.
    def energy(identifier, model, channels):
        return fsum(float(r[model]) ** 2 for r in rows
                    if r["record"] == identifier and r["lead"] in channels)

    blocks = {r: [energy(r, m, c) for m in ("kcl01_uV", "gerach_uV")
                  for c in (fixed, variable)] for r in records}
    ak, bk, ag, bg = map(fsum, zip(*blocks.values()))
    if bk != bg:
        print("w* =", (ag - ak) / (bk - bg))
    else:
        print("w* =", "all weights tie" if ag == ak else "no tie")
    print("w       K (uV)    G (uV)    K-G (uV)")
    for w in [0, 0.49, 0.50, 1]:
        k, g = (sqrt((a + w*b) / (5*(8 + 4*w))) for a, b in [(ak, bk), (ag, bg)])
        print(f"{w:.2f} {k:10.4f} {g:10.4f} {k-g:+10.4f}")

    rows = [r for r in table(base, "uniforme/contrastes.csv")
            if r["scheme"] == "l2" and r["leads"] == "12"
            and r["stage"] in ("initial", "selected")]
    if Counter((r["record"], r["stage"]) for r in rows) != Counter(
            product(records, ["initial", "selected"])):
        raise ValueError("Check the L2 rows in contrastes.csv")
    contrasts = {}
    for r in rows:
        g = float(r["KG_uV"]) - float(r["GG_uV"])
        k = float(r["KK_uV"]) - float(r["GK_uV"])
        contrasts[r["record"], r["stage"]] = g, k, k-g
    for stage in ["initial", "selected"]:
        print(stage, "mean interaction (uV) =",
              mean(contrasts[r, stage][2] for r in records))

    def sign(x):
        return "K" if x < 0 else ("G" if x > 0 else "tie")

    estimates = []
    pooled, mix = Counter(), Counter()
    for draw in product(records, repeat=5):
        a, b, c, d = map(fsum, zip(*(blocks[r] for r in draw)))
        pooled[sign(a-c), sign(a+b-c-d)] += 1
        g, k, _ = map(mean, zip(*(contrasts[r, "selected"] for r in draw)))
        estimates.append((g, k, k - g))
        if g == k == 0:
            mix["all_tied"] += 1
        elif g == 0 or k == 0:
            mix["endpoint"] += 1
        elif (g < 0) != (k < 0):
            mix["interior"] += 1
        else:
            mix["none"] += 1
    print("Group (8, 12)", dict(pooled))
    print("Individual mixture", dict(mix))
    # Order statistics 79 and 3,047 (one-based), as in Chapter 4.
    for label, column in zip(("dG", "dK", "interaction"), zip(*estimates)):
        values = sorted(column)
        print(f"{label} (uV), 2.5% and 97.5%: {values[78]:.2f}, {values[3046]:.2f}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("data", type=Path, help="results/ or ZIP")
    calculate(parser.parse_args().data)
