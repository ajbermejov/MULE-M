"""MULE-M 1.1.1. Comprobación de exportaciones / Checks on exported arrays.
Python >= 3.9. No simulation, optimisation or network access.
"""
import argparse
import json
import math
from pathlib import Path

LEADS = "I II III aVR aVL aVF V1 V2 V3 V4 V5 V6".split()


def require(ok, field):
    if not ok:
        raise ValueError("Revisar / Check: " + field)


def numeric(value):
    return type(value) in (float, int) and math.isfinite(value)


def vector(row, n, field):
    require(isinstance(row, list) and len(row) == n and all(map(numeric, row)), field)
    return row


def traces(matrix):
    require(len(matrix) == 12, "12 ECG")
    return [vector(row, 301, name) for name, row in zip(LEADS, matrix)]


def integrated_rms(mesh, delta, mass):
    """Integración del campo lineal / Exact integration of the P1 field squared."""
    xyz = mesh["xyz"]
    elements = mesh["tet"]
    require(len(xyz) == len(delta) and len(elements) == 6066, "mesh")
    for point in xyz:
        vector(point, 3, "mesh.xyz")
    volume = []
    terms = []
    nodal = [0.0] * len(delta)
    for indices in elements:
        require(len(indices) == 4 and all(type(i) is int and 0 <= i < len(xyz)
                                         for i in indices), "mesh.tet")
        p, *other = [xyz[i] for i in indices]
        a, b, c = [[x - y for x, y in zip(q, p)] for q in other]
        det = (a[0]*(b[1]*c[2] - b[2]*c[1]) + a[1]*(b[2]*c[0] - b[0]*c[2])
               + a[2]*(b[0]*c[1] - b[1]*c[0]))
        v = abs(det) / 6
        require(numeric(v) and v > 0, "volume")
        volume.append(v)
        z = [delta[i] for i in indices]
        terms.append(v * (math.fsum(z)**2 + math.fsum(x*x for x in z)) / 20)
        for i in indices:
            nodal[i] += v/4
    total = math.fsum(volume)
    require(max(abs(x/total - m) for x, m in zip(nodal, mass)) < 1e-10, "mesh.mass")
    return math.sqrt(math.fsum(terms) / total)


def maps(data, override):
    for field, expected in (("protocol", "I11-A"), ("step_ms", 2),
                            ("late_ms", [180, 500]), ("full_ms", [0, 600]),
                            ("threshold_ms", 10), ("leads", LEADS)):
        require(data[field] == expected, field)
    require(data["units"]["time"] == "ms" and data["units"]["leads"] == "uV", "units")
    eps = data["eps_uV"] if override is None else override
    require(numeric(eps) and eps >= 0, "eps_uV")
    m = vector(data["mesh"]["mass"], 2195, "mesh.mass")
    require(min(m) > 0 and abs(math.fsum(m) - 1) < 1e-9, "sum(m)")
    a, b = data["A"], data["B"]
    for study in (a, b):
        vector(study["R"], len(m), "R")
        require(study["times"] == list(range(0, 601, 2)), "times")
    delta = [u - v for u, v in zip(a["R"], b["R"])]
    dr = math.sqrt(math.fsum(w * x*x for w, x in zip(m, delta)))
    linear = integrated_rms(data["mesh"], delta, m)
    mean = math.fsum(w * x for w, x in zip(m, delta))
    print(f"d_R = {dr:.5f} ms    mean(A-B) = {mean:.5g} ms    eps = {eps:g} uV")
    print(f"d_lin = {linear:.5f} ms")
    print("       RMS [180,500]   RMS [0,600]  (uV)")
    late, full = [], []
    for name, x, y in zip(LEADS, traces(a["leads"]), traces(b["leads"])):
        squares = [(u - v)**2 for u, v in zip(x, y)]
        late.append(math.sqrt(math.fsum(squares[90:251]) / 161))
        full.append(math.sqrt(math.fsum(squares) / 301))
        print(f"{name:4} {late[-1]:13.5f} {full[-1]:13.5f}")
    limiting = ", ".join(n for n, z in zip(LEADS, late) if z == max(late)) if max(late) else "—"
    print(f"max W = {max(late):.5f} uV ({limiting})    max [0,600] = {max(full):.5f} uV")
    print(f"RMS <= eps: {sum(z <= eps for z in late)}/12")
    # Compare flags at the saved margin, even when testing a second margin.
    saved = data["eps_uV"]
    require(numeric(saved) and saved >= 0, "eps_uV")
    ok = max(late) <= saved
    require(data["marginMet"] is ok, "marginMet")
    require(data["criteriaMet"] is (ok and dr >= 10), "criteriaMet")
    if data["version"] == "1.1.1":
        require(data["integralCriteriaMet"] is (ok and linear >= 10), "integralCriteriaMet")
        require(data["primaryMetric"] == "nodalRms" and data["integralMetric"] == "P1-volume-RMS", "metrics")
        require(abs(data["metrics"]["integralRms"] - linear) < 1e-7, "integralRms")
    print("I11-A (nodal): d_R >= 10 ms AND max W <= eps:", dr >= 10 and max(late) <= eps)
    print("P1: d_lin >= 10 ms AND max W <= eps:", linear >= 10 and max(late) <= eps)


def peaks(data):
    require(data["lead_order"] == LEADS and data["dt_ms"] == 2
            and data["window_ms"] in ([180, 560], [20, 140], [0, 600]), "I11-ORd-fixed")
    # La ventana visible no cambia el detector. Display limits do not affect peak detection.
    print("Picos / Peaks: 180-560 ms")
    print("profile  lead     uV       ms")
    samples = {}
    for signal in data["signals"]:
        samples[signal["profile"]] = []
        for name, row in zip(LEADS, traces(signal["lead_uV"])):
            # Primer máximo absoluto, con signo / First absolute maximum, signed.
            k = max(range(90, 281), key=lambda j: abs(row[j]))
            samples[signal["profile"]].append((row[k], 2*k))
            print(f"{signal['profile']:8} {name:4} {row[k]:9.3f} {2*k:5}")


    if {"M", "endo"} <= samples.keys():
        print("M - Endo:  uV      ms     (* = polaridad opuesta / opposite polarity)")
        for name, (m, tm), (e, te) in zip(LEADS, samples["M"], samples["endo"]):
            marker = "*" if m*e < 0 else ""
            print(f"{name:4} {m-e:+9.2f} {tm-te:+5}   {marker}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("json", type=Path)
    parser.add_argument("--margin", type=float, help="I11-A: tolerancia / tolerance (uV)")
    args = parser.parse_args()
    try:
        data = json.loads(args.json.read_text(encoding="utf-8-sig"))
        require(isinstance(data, dict), "JSON")
        if data.get("method") == "I11-ORd-fixed":
            require(args.margin is None, "--margin: I11-A")
            peaks(data)
        else:
            maps(data, args.margin)
    except (OSError, KeyError, ValueError, TypeError, ArithmeticError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
