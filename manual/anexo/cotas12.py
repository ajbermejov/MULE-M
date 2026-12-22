"""MULE-M 1.2.0 | Cotas integrales / Integral bounds, I11-A, KCL 01.
Python 3.9+. Uses only archived coefficients and matrices. Compatibility
counts, electrical errors and nodal caps are inputs, not reconstructed ECGs.
Usage: python3 cotas12.py cotas.json [--session study.json]
"""
import argparse
import itertools
import json
import math
from decimal import Decimal
from fractions import Fraction as F
from pathlib import Path

LEADS = "I II III aVR aVL aVF V1 V2 V3 V4 V5 V6".split()
SCALE = 100000


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"), parse_float=Decimal)


def require(ok, label):
    if not ok:
        raise ValueError("Revisar / Check: " + label)


def matrix(obj, rows):
    z = [[int(v) for v in row] for row in obj["numerator"]]
    den = int(obj["denominator"])
    require(len(z) == rows and all(len(r) == 4 for r in z) and den > 0, "matrix")
    return z, den


def diff(x, y):
    require(len(x) == len(y) == 4, "coefficients")
    return tuple(i - j for i, j in zip(x, y))


def dot(x, y):
    return sum(i*j for i, j in zip(x, y))


def quad(A, x):
    return sum(v*dot(row, x) for v, row in zip(x, A))


def det(A):
    if not A:
        return 1
    return sum((-1)**j*v*det([row[:j] + row[j+1:] for row in A[1:]])
               for j, v in enumerate(A[0]))


def sqrt_floor(x):
    require(x >= 0, "square")
    return math.isqrt(int(x*SCALE**2))


def sqrt_ceil(x):
    k = sqrt_floor(x)
    return k if k*k == x*SCALE**2 else k+1


def certificate(a, N, n, B, b):
    q = F(a["q"])
    require(0 < q < 1, "q")
    for A in [N, B]:
        require(all(A[i][j] == A[j][i] for i in range(4) for j in range(4)), "symmetry")
    K = [[q.numerator**2*b*x - q.denominator**2*n*y for x, y in zip(nr, br)]
         for nr, br in zip(N, B)]
    den = q.denominator**2*n*b
    for i in range(1, 5):
        d = det([row[:i] for row in K[:i]])
        require(d > 0, "minor " + str(i))
        print(f"Delta_{i} = {float(F(d, den**i)):.9g} > 0")
    return q


def verify(a):
    require(a["version"] == "1.2.0" and a["model"] == "I11-A" and
            a["axes"] == 4 and a["leads"] == LEADS, "protocol")
    N, n = matrix(a["N"], 4)
    B, b = matrix(a["B"], 4)
    C, d = matrix(a["C_uV_per_ms"], 12)
    G, t = matrix(a["grid_ms"], 337)
    q = certificate(a, N, n, B, b)
    pairs = [diff(x, y) for x, y in itertools.combinations(G, 2)]
    for extra in a["extra_pairs_ms"]:
        xy, den = matrix(extra, 2)
        require(den == t, "grid scale")
        pairs.append(diff(*xy))
    require(len(pairs) == a["pairs"] == 56635, "pairs")
    require(a["mean_allowance_uV"] == 5, "allowance")
    # Common denominators are n*t*t, b*t*t and d*t, respectively.
    values = [(quad(N, w), quad(B, w), max(abs(dot(row, w)) for row in C)) for w in pairs]
    require(min(min(v[:2]) for v in values) >= 0, "quadratic forms")
    print("eps_uV  archived  nodal  filtered  lower_ms  upper_ms")
    require(sorted(map(int, a["screens"])) == [5,10,15,20,25,35,50,75,100,150], "margins")
    for k in sorted(a["screens"], key=int):
        z, e = a["screens"][k], int(k)
        cap = F(z["nodal_cap_ms"])
        ceiling = cap**2*n*t*t
        pre = [(h, m) for v, h, m in values if v <= ceiling]
        keep = [h for h, m in pre if m <= (e+5)*d*t]
        require(len(keep) == z["remaining"] >= a["archived_counts"][k] > 0, k)
        witness = a["witnesses"][k]
        u = diff(*[list(map(F, witness[s])) for s in ("a_ms","b_ms")])
        require(F(witness["max_lead_uV"]) <= e and F(quad(N,u),n) <= cap**2, "witness "+k)
        lower = sqrt_floor(F(quad(B,u), b))
        upper = sqrt_ceil(F(max(keep), b*t*t))
        require(upper == SCALE*z["integral_ceiling_ms"], "screen "+k)
        upper = min(upper, math.ceil(q*cap*SCALE))
        require([lower, upper] == [v*SCALE for v in a["bounds_ms"][k]], "bounds "+k)
        print(f"{e:6}  {a['archived_counts'][k]:8}  {len(pre):5}  {len(keep):8}"
              f"  {lower/SCALE:8.5f}  {upper/SCALE:8.5f}")
        if e == 50:
            large = [m for h,m in pre if h >= 100*b*t*t]
            require(upper < 10*SCALE and min(large) > 55*d*t, "50 uV")
            print(f"  H >= 10 ms: {len(large)}; min ||Cu||_inf = {min(large)/(d*t):.8f} uV")
    w = a["inverse_15ms"]
    u = diff(*[list(map(F, w[s])) for s in ("a_ms","b_ms")])
    h2 = F(quad(B,u), b)
    limit = math.ceil(F(w["max_lead_uV"])*SCALE)
    require(h2 >= 100 and a["minimum_lower_open"] is True and
            [50*SCALE,limit] == [v*SCALE for v in a["minimum_uV"]], "inverse")
    print(f"H = {math.sqrt(h2):.7f} ms; 50 < E* <= {limit/SCALE:.5f} uV")


def session(a, s):
    """Check selected numerical fields, not mesh rendering or session provenance."""
    require(s["format"] == "I11-study/1" and s["version"] == a["version"]
            and s["i11_sha256"] == a["i11_sha256"] and s["mesh"]["sha256"] == a["kcl_source"]
            and s["leads"] == LEADS and s["window_ms"] == [180,500] and s["step_ms"] == 2,
            "session")
    state = s["state"]
    k = str(state["scenario"])
    inv = k == "inv"
    ref = a["inverse_15ms"] if inv else a["witnesses"][k]
    require(s["margin_uV"] == (60 if inv else int(k)) and s["minimum_lower_open"] is True
            and s["minimum_uV"] == a["minimum_uV"], "margin")
    require(s["bounds_ms"] == (None if inv else a["bounds_ms"][k]), "interval")
    def close(x, y):
        return math.isclose(float(x),float(y),rel_tol=1e-10,abs_tol=1e-8)
    x,y = s["parameters_ms"]
    require(all(close(i,j) for row,key in [(x,"a_ms"),(y,"b_ms")]
                for i,j in zip(row,ref[key])), "parameters")
    u = diff(list(map(F,x)),list(map(F,y)))
    for field,key in [("N","nodal_ms"),("B","integral_ms")]:
        A, den = matrix(a[field],4)
        require(close(math.sqrt(quad(A,u)/den),s[key]),key)
    rms = list(map(float,s["leadRMS_uV"]))
    ids = state["mask"]
    require(len(rms)==12 and min(rms)>=0 and close(max(rms),ref["max_lead_uV"]), "leads")
    require(ids and len(set(ids))==len(ids) and all(type(i) is int and 0<=i<12 for i in ids),"mask")
    peak = max(rms[i] for i in ids)
    pooled = math.sqrt(sum(rms[i]**2 for i in ids)/len(ids))
    require(all(close(s["selected"][field],v) for field,v in
                [("max",peak),("pooled",pooled),("left",float(s["margin_uV"])-peak)]), "selected")
    require(s["sensitivity_margin_uV"] == {"P":25,"Q":50}[state["ref"]], "sensitivity")
    print(f"Session: {len(ids)} leads, max {peak:.5f} uV, pooled {pooled:.5f} uV")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive",type=Path)
    parser.add_argument("--session",type=Path)
    args = parser.parse_args()
    try:
        data = load(args.archive)
        verify(data)
        if args.session:
            session(data, load(args.session))
    except (OSError,ValueError,TypeError,KeyError,ArithmeticError) as exc:
        parser.error(str(exc))
