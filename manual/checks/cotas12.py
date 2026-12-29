"""MULE-M | Integral bounds, I11-A, KCL 01.
Based on the historical 1.9.2 checker in manual/anexo.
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

import sys
sys.dont_write_bytecode = True
import session_format as schema

LEADS = "I II III aVR aVL aVF V1 V2 V3 V4 V5 V6".split()
SCALE = 100000


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"), parse_float=Decimal)


def require(ok, label):
    if not ok:
        raise ValueError("Check: " + label)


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


def rounded_root(x, factor):
    floor = math.isqrt(int(x*factor**2))
    return F(floor + (floor**2 < x*factor**2),factor)


def verify(a):
    require(a["version"] == "1.2.0" and a["model"] == "I11-A" and
            a["axes"] == 4 and a["leads"] == LEADS, "protocol")
    N, n = matrix(a["N"], 4)
    B, b = matrix(a["B"], 4)
    C, d = matrix(a["C_uV_per_ms"], 12)
    G, t = matrix(a["grid_ms"], 337)
    q = certificate(a, N, n, B, b)
    pairs = [diff(x, y) for x, y in itertools.combinations(G, 2)]
    grid = set(map(tuple,G))
    require(len(grid)==337, "unique grid")
    extras = set()
    for extra in a["extra_pairs_ms"]:
        xy, den = matrix(extra, 2)
        require(den == t, "grid scale")
        extras.add(tuple(sorted(map(tuple,xy))))
        pairs.append(diff(*xy))
    require(len(extras)==19, "extra pairs")

    def check_pair(w,k):
        x,y = [tuple(F(z)*t for z in w[key]) for key in ("a_ms","b_ms")]
        require((x!=y and x in grid and y in grid) or tuple(sorted([x,y])) in extras, "design "+k)
        u = tuple(z/t for z in diff(x,y))
        r2 = F(quad(N,u),n)
        require(abs(F(w["nodal_ms"])-math.sqrt(r2)) < 1e-9, "nodal_ms "+k)
        require(abs(F(w["max_lead_uV"])-max(ARCHIVED_RMS[k]))<1e-9, "max_lead_uV "+k)
        return u, r2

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
        u, nodal2 = check_pair(witness,k)
        require(cap == rounded_root(nodal2,SCALE),"nodal_cap "+k)
        require(F(witness["max_lead_uV"]) <= e and F(quad(N,u),n) <= cap**2, "witness "+k)
        lower = sqrt_floor(F(quad(B,u), b))
        upper = sqrt_ceil(F(max(keep), b*t*t))
        require(upper == SCALE*z["integral_ceiling_ms"], "screen "+k)
        spectral = math.ceil(q*rounded_root(nodal2,10**8)*SCALE)
        require([lower,spectral]==[v*SCALE for v in a["spectral_ms"][k]],"spectral "+k)
        upper = min(upper,spectral)
        require([lower, upper] == [v*SCALE for v in a["bounds_ms"][k]], "bounds "+k)
        print(f"{e:6}  {a['archived_counts'][k]:8}  {len(pre):5}  {len(keep):8}"
              f"  {lower/SCALE:8.5f}  {upper/SCALE:8.5f}")
        if e == 50:
            large = [m for h,m in pre if h >= 100*b*t*t]
            require(upper < 10*SCALE and min(large) > 55*d*t, "50 uV")
            print(f"  H >= 10 ms: {len(large)}; min ||Cu||_inf = {min(large)/(d*t):.8f} uV")
    w = a["inverse_15ms"]
    u, _ = check_pair(w,"inv")
    h2 = F(quad(B,u), b)
    limit = math.ceil(F(w["max_lead_uV"])*SCALE)
    require(h2 >= 100 and a["minimum_lower_open"] is True and
            [50*SCALE,limit] == [v*SCALE for v in a["minimum_uV"]], "inverse")
    print(f"H = {math.sqrt(h2):.7f} ms; 50 < E* <= {limit/SCALE:.5f} uV")


# Fixed reference values from I11-A, MULE-M v1.2.0, study12.curve and
# study12.inverse (15 ms). These twelve-channel RMS values are archived
# observations, independent of both the session under test and the filters.
ARCHIVED_RMS = {
    '5': [2.4498441294719373, 2.5950013991497727, 4.764237201024353, 0.8327035686500961, 3.5589799265757223, 3.635321185250317, 2.7974711150157483, 3.6477431073505424, 3.879195889824695, 2.22557132319942, 0.6748864703539422, 3.211899104191269],
    '10': [4.899504823668235, 5.1895309805260235, 9.528157681747462, 1.6648550854152513, 7.117770733399317, 7.27029734080761, 5.594023285564727, 7.294758590287729, 7.758098911965611, 4.450982663773262, 1.3494369859817428, 6.423404609748697],
    '15': [4.827857368448785, 14.112219237096973, 12.656016340861479, 8.437285219663332, 6.477097748694743, 13.184752140844365, 9.393720613893233, 8.612929414996128, 5.376320837325409, 4.698639070800994, 1.0095001197745257, 13.21719975798423],
    '20': [10.274096027454146, 12.923213831548264, 17.09321011914943, 7.952282339950375, 12.534555307045826, 14.254977434612764, 8.280972405627965, 12.792368153314808, 19.28948014204239, 18.549758675158877, 5.0520393808553585, 13.335380334629741],
    '25': [15.258991636030009, 12.275497206296263, 20.82817302903376, 9.12738356667825, 17.194558756259333, 15.29840204915108, 13.07794218204708, 14.194372407060756, 17.444032093225562, 19.58442324505934, 24.4777524529291, 19.26837289223212],
    '35': [18.137389152654304, 14.474612069230844, 24.598191232224103, 10.861486405667776, 20.362695056088814, 18.02918417198043, 15.514442193655752, 16.840964725945845, 20.645303003585134, 23.166359499299983, 28.934473802495766, 22.83353246277727],
    '50': [20.38217156212371, 29.283800332756655, 42.71138665693675, 13.432099695085382, 30.090903831405758, 35.171629570530214, 30.671554385566093, 44.56534985605856, 48.3985594057437, 44.89157219549591, 49.623848707974986, 23.92933910911318],
    '75': [72.38582313560475, 57.886234869039235, 73.04910242883811, 54.417083234510045, 66.71008418155816, 55.077826107531365, 51.84740059040195, 55.76019393782567, 59.252442279003624, 58.930135563213724, 41.09559133941538, 58.705968003461685],
    '100': [36.08961340159052, 37.466617182999514, 66.87567748839025, 15.330190456222383, 50.3633931215855, 51.11200223494717, 41.595085110984165, 73.79291590547469, 86.89616068315618, 53.0103162181822, 65.82061041387935, 31.48260686565374],
    '150': [66.58810347833331, 87.01652166497504, 143.15746432111294, 29.654854341970164, 102.81560580562763, 113.68585415763297, 55.58887825775448, 78.91749241886984, 107.66616052303753, 122.93134930281205, 126.34770899908814, 58.64841762984555],
    'inv': [45.93151881399141, 44.218383499545105, 63.233608087485514, 32.138180284453185, 50.64859767390079, 49.491930760450906, 28.904494853478784, 38.117311984605514, 46.17498176327554, 45.177136734539424, 57.04613580514484, 32.52871838406086],
}
SENSITIVITY = [
    {'name': 'main', 'case': 'boundary', 'ms': 5.186578924267901, 'late': 24.4777524529291, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'main', 'case': 'candidate', 'ms': 10.202113361561048, 'late': 49.623848707974986, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'dt1', 'case': 'boundary', 'ms': 5.186578924267901, 'late': 24.515608445077046, 'largest': 'V5', 'condition_step_ms': 1},
    {'name': 'dt1', 'case': 'candidate', 'ms': 10.202113361561048, 'late': 49.70106159379225, 'largest': 'V5', 'condition_step_ms': 1},
    {'name': 'electrodes', 'case': 'boundary', 'ms': 5.186578924267901, 'late': 27.577826481603847, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'electrodes', 'case': 'candidate', 'ms': 10.202113361561048, 'late': 61.645740154446514, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'speed', 'case': 'boundary', 'ms': 5.186578924267901, 'late': 26.488884192638153, 'largest': 'III', 'condition_step_ms': 2},
    {'name': 'speed', 'case': 'candidate', 'ms': 10.202113361561048, 'late': 57.560393467871926, 'largest': 'V3', 'condition_step_ms': 2},
    {'name': 'body', 'case': 'boundary', 'ms': 5.186578924267901, 'late': 20.403779492811772, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'body', 'case': 'candidate', 'ms': 10.202113361561048, 'late': 50.47304843152885, 'largest': 'V3', 'condition_step_ms': 2},
    {'name': 'coarse', 'case': 'boundary', 'ms': 5.220276787186094, 'late': 32.768934695385646, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'coarse', 'case': 'candidate', 'ms': 10.260337006366832, 'late': 59.948030358637695, 'largest': 'V5', 'condition_step_ms': 2},
    {'name': 'fine6', 'case': 'boundary', 'ms': 5.211096021109862, 'late': 26.58578835110947, 'largest': 'III', 'condition_step_ms': 2},
    {'name': 'fine6', 'case': 'candidate', 'ms': 10.18310971345922, 'late': 48.64742414808978, 'largest': 'V3', 'condition_step_ms': 2},
    {'name': 'reference', 'case': 'boundary', 'ms': 5.868880741236823, 'late': 90.65018052170966, 'largest': 'III', 'condition_step_ms': 2},
    {'name': 'reference', 'case': 'candidate', 'ms': 12.188760188966972, 'late': 239.89709230244196, 'largest': 'III', 'condition_step_ms': 2},
]
SIGNAL_HASH = {'P': 'ce80896df18f95a6d953bdf636c6309bf0181fc657664e17053abcf6dc957364', 'Q': '76b15f99f67393b63b5583b0a968b74e4cf33fb45c0c570e3a5a4e1797aac12d'}


def finite(x):
    return type(x) in (int, float, Decimal) and math.isfinite(x)


def equivalent(x, y, tolerance=1e-9):
    if isinstance(y, dict):
        return isinstance(x,dict) and set(x)==set(y) and all(equivalent(x[k],v,tolerance) for k,v in y.items())
    if isinstance(y, list):
        return isinstance(x,list) and len(x)==len(y) and all(equivalent(i,j,tolerance) for i,j in zip(x,y))
    if finite(y):
        return finite(x) and (float(x)==float(y) if tolerance==0 else abs(float(x)-float(y)) < tolerance)
    return type(x) is type(y) and x==y


CREDITS = {'authors': 'Shuang Qian, Martin Bishop',
 'title': 'Whole Torso Computational Models 1.0, case 01',
 'doi': 'https://doi.org/10.5281/zenodo.7253863',
 'license': 'https://creativecommons.org/licenses/by/4.0/',
 'changes': 'Remeshing, coordinate conversion, registration, ventricular fields and transfer '
            'to ten contacts.'}
FIELDS = ['basis', 'bounds_ms', 'credits', 'criterion', 'format', 'gap_ms2', 'i11_sha256', 'integral_ms',
 'leadRMS_uV', 'leads', 'margin_uV', 'mean_allowance_uV', 'mesh', 'minimum_lower_open',
 'minimum_uV', 'nodal_ms', 'parameters_ms', 'scale', 'scope', 'screen', 'selected',
 'sensitivity', 'sensitivity_margin_uV', 'signal_session', 'signal_sha256', 'source', 'state',
 'step_ms', 'units', 'version', 'window_ms']

def integer(x):
    return finite(x) and x == int(x)


# Per scenario, the joint recovery limits and the maxima of |delta|, gap and integral.
# Computed from the archived mesh and parameters, independently of the map view.
MAP_LIMITS = {'5': [308.9700608641475, 381.7616116524999, 1.3977485148937, 1.49310763e-05, 0.0001358045919],
 '10': [308.9152508063548, 382.4604859099468, 2.7954970297875, 5.97243052e-05, 0.0005432183677],
 '15': [307.0631840253586, 360.3803075926084, 3.5527126493826, 0.0006441927698, 0.0014829261371],
 '20': [299.1988857787081, 362.5581056088812, 8.2065690688082, 0.0021751378775, 0.0051995081146],
 '25': [305.4019509819914, 363.1986036389206, 19.8641834808534, 0.0068738480121, 0.0241084410186],
 '35': [304.8075506087955, 363.3504167268223, 23.584914133378, 0.0096900738739, 0.0339857055385],
 '50': [299.0860901337991, 360.3159618409983, 35.8879628963797, 0.0370217397532, 0.0980700076275],
 '75': [300.5059397957929, 367.6620249972416, 62.2908034806183, 0.0782472044152, 0.2454641434707],
 '100': [294.0438610199845, 365.1296749376272, 61.6303392886237, 0.0823984339451, 0.2800869657251],
 '150': [287.1298725704739, 380.8703773899311, 81.6997884328526, 0.0886738612796, 0.396534640985],
 'inv': [300.9578494694953, 361.9552603116738, 56.5816358515172, 0.0704797940404, 0.2196947577616]}


def session(a, s):
    """Check the archived numerical fields and study selection, not the rendering."""
    require(isinstance(s,dict) and s["format"]=="I11-study/1"
            and s["source"]==a["source"]
            and s["i11_sha256"]==a["i11_sha256"]
            and s["mesh"]=={"case":"KCL 01","sha256":a["kcl_source"],"nodes":2195,"cells":6066}
            and s["leads"]==LEADS and s["window_ms"]==[180,500] and s["step_ms"]==2,
            "session")
    origin = schema.producer(s, "I11-study/1")
    expected = set(FIELDS) if origin == "archive" else set(FIELDS) | {"producer"}
    require(set(s)==expected and s["credits"]==CREDITS,"fields / credits")
    require(s["units"]=={"distance":"mm","time":"ms","lead":"µV","contribution":"ms²"}
            and s["basis"]==["wall","apicobasal","RV-LV","posterior-anterior"]
            and s["scope"]=="I11-A / 4 axes / 12 leads"
            and s["criterion"]=="max lead RMS <= margin, integral RMS >= 10 ms", "units / scope")
    state = s["state"]
    ranges = {"yaw":(-180,180),"depth":(-50,100),"tet":(1,6066),"lead":(0,11),"cursor":(180,500)}
    require(isinstance(state,dict) and set(state)==set(ranges)|{"field","mask","scenario","ref","check","diff"}
            and all(integer(state[n]) and l<=state[n]<=h for n,(l,h) in ranges.items())
            and state["cursor"]%2==0 and type(state["diff"]) is bool
            and state["field"] in ("gap","integral","delta","A","B"), "state")
    lo,hi = s["scale"]
    field = state["field"]
    require(isinstance(s["scale"],list) and finite(lo) and finite(hi) and lo<hi
            and (lo==0 if field in ("gap","integral") else lo==-hi if field=="delta" else lo>0),
            "scale")
    scenario = state["scenario"]
    k = str(int(scenario)) if integer(scenario) else str(scenario)
    inv = k=="inv"
    require(inv or (integer(scenario) and k in a["witnesses"]), "scenario")
    low, high, peak_delta, gap, integral = MAP_LIMITS[k]
    limits = {"gap":[0,gap], "integral":[0,integral], "delta":[-peak_delta,peak_delta],
              "A":[low,high], "B":[low,high]}
    require(equivalent(s["scale"], limits[field]), "map scale")
    ref = a["inverse_15ms"] if inv else a["witnesses"][k]
    require(s["margin_uV"]==(60 if inv else scenario) and s["minimum_lower_open"] is True
            and s["minimum_uV"]==a["minimum_uV"] and s["mean_allowance_uV"]==a["mean_allowance_uV"],
            "margin")
    require(s["bounds_ms"]==a["bounds_ms"].get(k) and s["screen"]==a["screens"].get(k),"interval")
    pair = {"25":"P","50":"Q"}.get(k)
    require(s["signal_session"]==("1.1.0" if pair else None)
            and s["signal_sha256"]==SIGNAL_HASH.get(pair), "signals")
    require(equivalent(s["parameters_ms"],[[float(v) for v in ref[key]] for key in ("a_ms","b_ms")],0),"parameters")
    x,y = s["parameters_ms"]
    u = diff(list(map(F,x)),list(map(F,y)))
    for field,key in [("N","nodal_ms"),("B","integral_ms")]:
        A, den = matrix(a[field],4)
        require(equivalent(s[key],math.sqrt(quad(A,u)/den)),key)
    N,den_n = matrix(a["N"],4)
    B,den_b = matrix(a["B"],4)
    gap = quad(N,u)/den_n - quad(B,u)/den_b
    require(equivalent(s["gap_ms2"],float(gap)), "gap")
    rms = ARCHIVED_RMS[k]
    require(equivalent(s["leadRMS_uV"],rms,0) and equivalent(max(rms),float(ref["max_lead_uV"])), "12 RMS")
    ids = state["mask"]
    require(isinstance(ids,list) and ids and all(integer(i) and 0<=i<12 for i in ids)
            and ids==sorted(set(ids)), "mask")
    ids=list(map(int,ids))
    limiting = max(ids,key=rms.__getitem__)
    peak = rms[limiting]
    pooled = math.sqrt(sum(rms[i]**2 for i in ids)/len(ids))
    require(equivalent(s["selected"],dict(channel=LEADS[limiting],max=peak,pooled=pooled,
                                           left=float(s["margin_uV"])-peak)), "selected")
    case = {"P":"boundary","Q":"candidate"}[state["ref"]]
    rows = [r for r in SENSITIVITY if r["case"]==case]
    require(s["sensitivity_margin_uV"]=={"P":25,"Q":50}[state["ref"]]
            and state["check"] in [r["name"] for r in rows]
            and equivalent(s["sensitivity"],rows,0), "sensitivity")
    print(f"Session: {len(ids)} leads, max {peak:.5f} uV ({LEADS[limiting]}), pooled {pooled:.5f} uV")
    print("All 12 RMS values match the archive. Checks cover numerical fields, not file provenance.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive",type=Path)
    parser.add_argument("--session",type=Path)
    args = parser.parse_args()
    try:
        data = load(args.archive)
        verify(data)
        if args.session:
            session(data, schema.read(args.session, 500_000, Decimal))
    except (OSError,ValueError,TypeError,KeyError,ArithmeticError,IndexError,AttributeError,RecursionError) as exc:
        parser.error(str(exc))
