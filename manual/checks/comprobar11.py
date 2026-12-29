"""MULE-M. Check I11-A and I11-ORd-fixed exports against the distributed model.
Based on the historical 1.9.2 array checker in manual/anexo.
Python >= 3.9. Uses prescribed signals and archived profiles offline.
"""
import argparse
import json
import math
from pathlib import Path

import sys
sys.dont_write_bytecode = True
import session_format as schema

LEADS = "I II III aVR aVL aVF V1 V2 V3 V4 V5 V6".split()


def require(ok, field):
    if not ok:
        raise ValueError("Check: " + field)


VERSIONS = schema.PREVIOUS + tuple(v for _, v in schema.LAB_READERS + schema.WEB_READERS)
PROFILES = ["endo", "M", "epi"]


def numeric(value):
    return type(value) in (float, int) and math.isfinite(value)


CREDITS = {'kcl': {'authors': 'Shuang Qian, Martin Bishop',
         'title': 'Whole Torso Computational Models 1.0, case 01',
         'doi': 'https://doi.org/10.5281/zenodo.7253863',
         'license': 'https://creativecommons.org/licenses/by/4.0/',
         'changes': 'Remeshing, coordinate conversion, registration, ventricular fields and '
                    'transfer to ten contacts.'},
 'ord': {'authors': 'Thomas O’Hara, László Virág, András Varró, Yoram Rudy',
         'doi': 'https://doi.org/10.1371/journal.pcbi.1002061',
         'version': 'CellML e65b98c',
         'source': 'https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml',
         'license': 'https://creativecommons.org/licenses/by/3.0/',
         'changes': 'JavaScript translation, gate integration and interpolation of ventricular '
                    'profiles.',
         'encoding': 'The ORd human ventricular action potential model · CellML 1.0 · Steven '
                     'Niederer',
         'encodingSource': 'https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/index.html'}}

def integer(x):
    return numeric(x) and x == int(x)


def close(x, y):
    if isinstance(y, list):
        return isinstance(x, list) and len(x) == len(y) and all(close(a,b) for a,b in zip(x,y))
    if isinstance(y, dict):
        return isinstance(x,dict) and set(x)==set(y) and all(close(x[k],v) for k,v in y.items())
    if numeric(y):
        return numeric(x) and abs(x-y) <= 1e-7
    return type(x) is type(y) and x == y


def check_leads(contacts, rows, factor):
    """Check lead identities on saved voltages, including hidden profiles."""
    require(isinstance(contacts,list) and len(contacts)==10, "contacts")
    for row in contacts:
        vector(row,301,"contacts")
    traces(rows)
    for t, values in enumerate(zip(*contacts)):
        ra, la, ll, _, *chest = (factor*z for z in values)
        i, ii, w = la-ra, ll-ra, (ra+la+ll)/3
        expected = [i,ii,ii-i,-(i+ii)/2,i-ii/2,ii-i/2]+[z-w for z in chest]
        for name,row,y in zip(LEADS,rows,expected):
            require(close(row[t],y), f"{name}, {2*t} ms / contacts")


def row_metrics(name, a, b):
    residual = [u-v for u,v in zip(a,b)]
    def stats(i,j):
        x,y,z = a[i:j],b[i:j],residual[i:j]
        n, s, q = len(x),sum(x),sum(y)
        vx = max(0,sum(u*u for u in x)-s*s/n)
        vy = max(0,sum(v*v for v in y)-q*q/n)
        norm = math.sqrt(vx*vy)
        corr = (sum(u*v for u,v in zip(x,y))-s*q/n)/norm if norm>1e-8 else None
        ia = max(range(n),key=lambda k:abs(x[k]))
        ib = max(range(n),key=lambda k:abs(y[k]))
        return dict(rms=math.sqrt(sum(t*t for t in z)/n), peak=max(map(abs,z)),
                    correlation=None if corr is None else min(1,max(-1,corr)),
                    peakLag_ms=2*(ia-ib) if max(abs(x[ia]),abs(y[ib]))>1e-6 else None)
    return dict(lead=name,late=stats(90,251),full=stats(0,301),residual=residual)


def check_metrics(data, delta, dr, linear, mean):
    m = data["mesh"]["mass"]
    coords = data["mesh"]["coordinates"]
    require(len(coords)==len(m), "coordinates")
    for u in coords:
        vector(u,4,"coordinates")
    order = sorted(range(len(m)),key=lambda i:abs(delta[i]))
    def quantile(p):
        mass = 0
        for i in order:
            mass += m[i]
            if mass >= p:
                return abs(delta[i])
        return abs(delta[order[-1]])
    regions = []
    for j in range(4):
        for k in range(3):
            ids = [i for i,u in enumerate(coords) if min(2,math.floor(max(u[j],0)*3))==k]
            mass = sum(m[i] for i in ids)
            regions.append(dict(j=j,k=k,mass=mass,
                rms=math.sqrt(sum(m[i]*delta[i]**2 for i in ids)/mass) if mass else None,
                mean=sum(m[i]*delta[i] for i in ids)/mass if mass else None))
    a,b = data["A"], data["B"]
    rows = [row_metrics(n,x,y) for n,x,y in zip(LEADS,a["leads"],b["leads"])]
    worst = max(reversed(rows),key=lambda r:r["late"]["rms"])
    peak = worst["late"]["rms"]
    metrics = dict(rms=dr, mean=mean, centred=math.sqrt(max(0, dr**2-mean**2)),
        parameter_ms=math.dist(a["p"],b["p"]),fraction10=sum(w for w,x in zip(m,delta) if abs(x)>=10),
        p50=quantile(.5),p95=quantile(.95),max=quantile(1),
        maxNode=None if dr<1e-10 else order[-1],coverage=1,regions=regions,rows=rows,
        difference=delta,worst=None if peak<1e-8 else worst["lead"],uv=peak,
        full=max(r["full"]["rms"] for r in rows))
    if data["version"] != VERSIONS[0]:
        metrics["integralRms"] = linear
    require(set(data["metrics"]) == set(metrics), "metrics")
    for key,val in metrics.items():
        compare = strict_equal if key in ("coverage", "maxNode") else close
        require(compare(data["metrics"][key],val), "metrics."+key)
    for received, expected in zip(data["metrics"]["regions"], regions):
        require(all(strict_equal(received[k], expected[k]) for k in ("j", "k")), "region index")
    for received, expected in zip(data["metrics"]["rows"], rows):
        for window in ("late", "full"):
            require(strict_equal(received[window]["peakLag_ms"], expected[window]["peakLag_ms"]), "peak lag")



def vector(row, n, field):
    require(isinstance(row, list) and len(row) == n and all(map(numeric, row)), field)
    return row


def traces(matrix):
    require(isinstance(matrix,list) and len(matrix) == 12, "12 ECG")
    return [vector(row, 301, name) for name, row in zip(LEADS, matrix)]


def integrated_rms(mesh, delta, mass):
    """Exact integration of the P1 field squared."""
    xyz = mesh["xyz"]
    elements = mesh["tet"]
    require(len(xyz) == len(delta) and len(elements) == 6066, "mesh")
    for point in xyz:
        vector(point, 3, "mesh.xyz")
    volume = []
    terms = []
    nodal = [0.0] * len(delta)
    for indices in elements:
        require(len(indices) == 4 and all(integer(i) and 0 <= i < len(xyz)
                                         for i in indices), "mesh.tet")
        indices = list(map(int,indices))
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
    require(strict_equal(data["seeds"], [1101,1102,1103]), "seeds")
    require(strict_equal(data["source"], {"type":"prescribed","rest_mV":-85,"peak_mV":15,"up_ms":6,
                  "down_ms":60,"APD90_ms":280,"first_ms":30,"activation":"nearest focus",
                  "initial":"rest","cycles":1}), "source")
    case = data["verified"]
    counts = {"candidate":8, "boundary":8, "contrast":1, "control":1}
    checks = data["verification"]
    require((case is False or case in counts) and isinstance(checks,list)
            and len(checks)==counts.get(case,0)
            and all(isinstance(row,dict) and row.get("case")==case for row in checks), "verification")
    for field, expected in (("protocol", "I11-A"), ("step_ms", 2),
                            ("late_ms", [180, 500]), ("full_ms", [0, 600]),
                            ("threshold_ms", 10), ("leads", LEADS)):
        require(strict_equal(data[field], expected), field)
    require(data["reference"] == "skin mean", "reference")
    require(strict_equal(data["units"], {"xyz": "mm", "time": "ms", "leads": "uV",
                                         "contacts": "mV", "conductivity": "S/m"}), "units")
    require(isinstance(data["parameters"], dict) and set(data["parameters"]) == {"a", "b"}, "parameters")
    require(data["version"] in VERSIONS and integer(data["eps_uV"]) and 5<=data["eps_uV"]<=150, "version / eps_uV")
    require(data["contacts"]=="RA LA LL RL C1 C2 C3 C4 C5 C6"
            and data["axes"]==["wall","apicobasal","RV-LV","posterior-anterior"] and data["limits_ms"]==[-25,25]
            and data["geometry"]==data["mesh"]["info"]["sha256"]=="7757c208e921a7fd069ae263b9c4440665bf2c527ca2c8e3e4feecb47428aaad","protocol")
    if data["version"]!=VERSIONS[0] or "credits" in data:
        require(data["credits"]=={"kcl":CREDITS["kcl"]},"credits")
    eps = data["eps_uV"] if override is None else override
    require(numeric(eps) and eps >= 0, "eps_uV")
    m = vector(data["mesh"]["mass"], 2195, "mesh.mass")
    require(min(m) > 0 and abs(math.fsum(m) - 1) < 1e-9, "sum(m)")
    a, b = data["A"], data["B"]
    f = data["mesh"]["F"]
    activation = vector(data["mesh"]["activation"],len(m),"activation")
    require(len(f)==len(m),"F")
    for key,study in (("a",a),("b",b)):
        par = vector(data["parameters"][key],4,"parameters")
        require(max(map(abs,par))<=25 and strict_equal(study["p"],par),"p")
        check_leads(study["contacts"],study["leads"],1000)
        apd = vector(study["apd"], len(m), "apd")
        for i,row in enumerate(f):
            v = 280+math.fsum(x*y for x,y in zip(vector(row,4,"F"),par))
            require(180-1e-8<=v<=380+1e-8 and activation[i]+v+60-60*math.acos(-0.8)/math.pi<=600 and close(apd[i],v)
                    and close(study["R"][i],activation[i]+v),"R / apd")
        vector(study["R"], len(m), "R")
        require(vector(study["times"],301,"times") == list(range(0, 601, 2)), "times")
    delta = [u - v for u, v in zip(a["R"], b["R"])]
    dr = math.sqrt(math.fsum(w * x*x for w, x in zip(m, delta)))
    linear = integrated_rms(data["mesh"], delta, m)
    mean = math.fsum(w * x for w, x in zip(m, delta))
    check_metrics(data,delta,dr,linear,mean)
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
    require(data["version"] in VERSIONS, "version")
    if data["version"] == VERSIONS[0]:
        require(not any(k in data for k in ("integralCriteriaMet","primaryMetric","integralMetric")), "legacy metrics")
    if data["version"] in VERSIONS[1:]:
        require(data["integralCriteriaMet"] is (ok and linear >= 10), "integralCriteriaMet")
        require(data["primaryMetric"] == "nodalRms" and data["integralMetric"] == "P1-volume-RMS", "metrics")
        require(abs(data["metrics"]["integralRms"] - linear) <= 1e-7, "integralRms")
    print("I11-A (nodal): d_R >= 10 ms AND max W <= eps:", dr >= 10 and max(late) <= eps)
    print("P1: d_lin >= 10 ms AND max W <= eps:", linear >= 10 and max(late) <= eps)


def measure(row, kind):
    """Linear interpolation, 180..560 ms. Area units: uV ms."""
    v = row[90:281]
    signed = math.fsum(x+y for x,y in zip(v,v[1:]))
    absolute = math.fsum((x*x+y*y)/(abs(x)+abs(y)) if x*y < 0 else abs(x+y)
                         for x,y in zip(v,v[1:]))
    out = dict(status="ok", area=signed, absolute=absolute, width=None)
    if kind == "abs":
        i = max(range(len(v)), key=lambda j: abs(v[j]))
    else:
        z = v if kind == "pos" else [-x for x in v]
        top = max(z)
        hits = [j for j,x in enumerate(z) if top-x <= 1e-9]
        i = hits[0]
        if top <= 0:
            out["status"] = "absent"
        elif len(hits) > 1:
            out["status"] = "tie"
        elif i in (0, len(v)-1):
            out["status"] = "edge"
        if out["status"] != "ok":
            return out
    out.update(peak=v[i], time=180+2*i)
    level = v[i]/2

    def crossing(step):
        j = i
        while 0 <= j < len(v) and (v[j]-level)*level > 0:
            j += step
        if not level or not 0 <= j < len(v):
            return None
        return 180+2*(j+step*(level-v[j])/(v[j]-v[j-step]))

    left, right = crossing(-1), crossing(1)
    if left is not None and right is not None:
        out["width"] = right-left
    return out


def peaks(data, override=None):
    require(data["version"] in VERSIONS and data["lead_order"] == LEADS
            and data["dt_ms"] == 2 and vector(data["window_ms"],2,"window_ms") in ([180,560],[20,140],[0,600]),
            "I11-ORd-fixed")
    mesh, profiles = data["mesh"], data["profiles"]
    require(mesh["info"]["sha256"] == "7757c208e921a7fd069ae263b9c4440665bf2c527ca2c8e3e4feecb47428aaad"
            and len(mesh["xyz"])==2195 and len(mesh["tet"])==6066, "ORd mesh")
    require(profiles["model"]=="O’Hara–Rudy 2011" and profiles["source"]=="CellML PMR e65b98c"
            and [row["id"] for row in profiles["profiles"]]==PROFILES
            and all(len(row["v"])==6501 for row in profiles["profiles"]), "ORd profiles")
    # The viewer always saves all three signals, even with one visible.
    signals = data["signals"]
    require(isinstance(signals,list) and len(signals) == 3 and
            all(isinstance(s,dict) for s in signals) and
            [s["profile"] for s in signals] == PROFILES, "signals: endo, M, epi")
    selected, overlay = data["selected"], data["overlay"]
    require(selected in PROFILES and type(overlay) is bool, "selected / overlay")
    legacy = data["version"] == "1.1.0"
    if legacy and "visible_profiles" not in data:
        visible = PROFILES if overlay else [selected]
    else:
        visible = data["visible_profiles"]
    require(isinstance(visible,list) and 1 <= len(visible) <= 3 and
            all(k in PROFILES for k in visible) and len(set(visible)) == len(visible)
            and selected in visible and overlay == (len(visible)>1), "visible_profiles")
    zone, base = data["zone"], data["background"]
    require(zone in ("whole","0","1","2") and base in PROFILES, "zone / background")
    require(data["contact_order"] == "RA LA LL RL C1 C2 C3 C4 C5 C6" and
            integer(data["cursor_ms"]) and data["cursor_ms"] in range(0,601,2),
            "contact_order / cursor_ms")
    if not legacy or "scale" in data:
        require(data["scale"] in ("lead","common"), "scale")
    if not legacy or "credits" in data:
        old = {k:v for k,v in CREDITS["ord"].items() if k not in ("encoding","encodingSource")}
        require(data["credits"]==CREDITS or (legacy and data["credits"]==dict(CREDITS,ord=old)), "credits")
    if not legacy or "section" in data:
        view=data["section"]
        require(type(view["open"]) is bool and integer(view["angle"]) and abs(view["angle"])<=180
                and integer(view["depth"]) and -65<=view["depth"]<=100, "section")
    for signal in signals:
        thirds = [signal["profile"] if zone in ("whole",str(i)) else base
                  for i in range(3)]
        require(signal["thirds"] == thirds, "thirds")
        check_leads(signal["contact_uV"],signal["lead_uV"],1)
    a = data.get("analysis",{})
    require(isinstance(a,dict) and ("analysis" not in data or bool(a)), "analysis")
    if a:
        require(data["version"] in VERSIONS[2:] and
                set(a)=={"format","lead","kind","A","B","reference_uV","step_ms","window_ms","scale"}
                and a["scale"]=="symmetric-visible" and not data["section"]["open"]
                and integer(a["reference_uV"]) and a["format"] == "T12/1"
                and a["lead"] in LEADS and a["kind"] in ("pos","neg","abs")
                and a["step_ms"] == 2 and a["reference_uV"] == 0
                and a["window_ms"] == [180,560]
                and all(a[k] in range(180,561,2) and integer(a[k]) for k in ("A","B")), "T12/1")
        a = dict(a, A=int(a["A"]), B=int(a["B"]))
    kind = override or a.get("kind","abs")
    label = {"abs":"largest |V|", "pos":"positive maximum",
             "neg":"negative minimum"}[kind]
    source = "override" if override else ("saved" if a else "default")
    print(f"Peaks: 180-560 ms  {kind}  ({label}, {source})")
    print("Visible profiles:", ", ".join(visible))
    print("profile lead    uV     ms    width_ms  area_uV_ms  abs_uV_ms")
    samples = {}
    for signal in data["signals"]:
        profile = signal["profile"]
        if a and profile not in visible:
            continue
        samples[profile] = {}
        for name,row in zip(LEADS,traces(signal["lead_uV"])):
            v = samples[profile][name] = measure(row,kind)
            peak = f"{v['peak']:9.3f} {v['time']:4}" if v["status"] == "ok" else f"{v['status']:>14}"
            width = "-" if v["width"] is None else f"{v['width']:.4f}"
            print(f"{profile:6} {name:4} {peak} {width:>9} {v['area']:11.4f} {v['absolute']:11.4f}")
            if name == a.get("lead"):
                x,y = (row[a[k]//2] for k in ("A","B"))
                print(f"  B-A: {a['B']-a['A']:+d} ms, {y-x:+.5f} uV")
    if {"M","endo"} <= samples.keys():
        print(f"M - Endo ({kind}): uV ms (* = opposite polarity)")
        for name in LEADS:
            m,e = (samples[k][name] for k in ("M","endo"))
            if m["status"] != "ok" or e["status"] != "ok":
                print(name,"-")
                continue
            marker = "*" if m["peak"]*e["peak"] < 0 else ""
            print(f"{name:4} {m['peak']-e['peak']:+9.2f} {m['time']-e['time']:+5}   {marker}")



def strict_equal(x, y):
    if numeric(y):
        return numeric(x) and x == y
    if isinstance(y, list):
        return isinstance(x, list) and len(x) == len(y) and all(strict_equal(a, b) for a, b in zip(x, y))
    if isinstance(y, dict):
        return isinstance(x, dict) and set(x) == set(y) and all(strict_equal(x[k], v) for k, v in y.items())
    return type(x) is type(y) and x == y


def reference(data):
    # Read the fixed JSON block as data, without executing the laboratory page.
    page = Path(__file__).resolve().parents[2] / "identificabilidad.html"
    raw = page.read_text(encoding="utf-8")
    marker = "<script>const I11="
    start = raw.index(marker) + len(marker)
    ref = json.JSONDecoder().raw_decode(raw, start)[0]
    require(strict_equal(data["mesh"], ref["kernel"]), "reference mesh")
    if data["version"] != "1.1.0" or "spatial" in data:
        require(strict_equal(data["spatial"], ref["spatial"]), "reference spatial data")
    return ref


def check_fields(data, current, profiles):
    if profiles:
        if "web_view" in data:
            require(data["web_view"] == "grid" and
                    (current == "mule-m-science" or data["version"] == "1.8.2"), "web_view")
        if current == "archive":
            return
        fields = ("format producer version method credits profiles spatial section selected scale mesh "
                  "contact_order lead_order dt_ms window_ms zone background cursor_ms overlay "
                  "visible_profiles signals limits").split()
        require(set(data) - {"analysis", "web_view"} == set(fields), "profile fields")
        require(data["limits"] == "First beat. Fixed activation, assigned thirds and no coupling.", "limits")
        require(set(data["section"]) == {"open", "angle", "depth"}, "section fields")
        require(data["visible_profiles"] == [p for p in PROFILES if p in data["visible_profiles"]], "profile order")
        for signal in data["signals"]:
            require(set(signal) == {"profile", "thirds", "contact_uV", "lead_uV"}, "signal fields")
    elif current != "archive":
        fields = ("format producer version protocol geometry eps_uV late_ms full_ms step_ms threshold_ms "
                  "parameters axes limits_ms reference units contacts leads source seeds credits mesh spatial "
                  "A B metrics verified verification marginMet criteriaMet integralCriteriaMet primaryMetric "
                  "integralMetric warning").split()
        require(set(data) == set(fields) and set(data["parameters"]) == {"a", "b"}, "pair fields")
        require(data["warning"] == "Prescribed sources. Spatial convergence unresolved. Nonclinical use.", "warning")
        for name in ("A", "B"):
            require(set(data[name]) == {"p", "R", "apd", "times", "contacts", "leads"}, name + " fields")


def check_projection(mesh, source, contacts, leads, factor):
    # Rebuild all ten contacts, including RL. Compare all twelve leads with this
    # reconstruction in µV. The prescribed source stores its contacts in mV.
    rebuilt = [[] for _ in mesh["transfer"]]
    for k in range(301):
        values = source(2 * k)
        for j, row in enumerate(mesh["transfer"]):
            potential = math.fsum(v * w for v, w in zip(values, row)) * 1000
            require(abs(potential - factor * contacts[j][k]) <= 1e-7, f"contact {j}, {2*k} ms")
            rebuilt[j].append(potential)
    check_leads(rebuilt, leads, 1)


def check_prescribed(data, ref):
    q = ref["search"]
    cases = {"candidate": q["candidate"], "boundary": q["four"]["curve"][4]["best"],
             "contrast": q["contrast"], "control": q["control"]}
    case = next((name for name, pair in cases.items()
                 if all(data["parameters"][k] == pair[k] for k in ("a", "b"))), False)
    records = [r for r in ref["verification"]["records"] if r["case"] == case]
    require(strict_equal(data["verified"], case) and strict_equal(data["verification"], records), "verification records")
    mesh = ref["kernel"]
    offset = 60 * math.acos(-0.8) / math.pi

    def ramp(x):
        return 0 if x <= 0 else 1 if x >= 1 else (1 - math.cos(math.pi * x)) / 2

    for name in ("A", "B"):
        study = data[name]
        times = [(a, a + 280 + sum(v*p for v, p in zip(row, study["p"])))
                 for a, row in zip(mesh["activation"], mesh["F"])]

        def source(t):
            return [100 * (ramp((t-a+3)/6) - ramp((t-r+offset)/60)) for a, r in times]

        check_projection(mesh, source, study["contacts"], study["leads"], 1000)


def check_profiles(data, ref):
    mesh, ord_data = ref["kernel"], ref["ord"]
    require(strict_equal(data["profiles"], ord_data), "reference cellular profiles")
    profiles = {p["id"]: p for p in ord_data["profiles"]}
    thirds = [max(0, min(2, int(c[0] * 3))) for c in mesh["coordinates"]]
    pulse = ord_data["params"]["stimulus_start_ms"]
    dt = ord_data["dt_ms"]

    def delta(t, origin, v, rest):
        if t + origin < pulse:
            return 0
        sample = (t + origin) / dt
        i = int(sample)
        return v[i] + (sample - i) * (v[i+1] - v[i]) - rest

    for signal in data["signals"]:
        mix = [profiles[p] for p in signal["thirds"]]
        cells = [(mix[g]["metrics"]["activation"] - a, mix[g]["v"], mix[g]["metrics"]["rest"])
                 for g, a in zip(thirds, mesh["activation"])]

        def source(t):
            return [delta(t, origin, v, rest) for origin, v, rest in cells]

        check_projection(mesh, source, signal["contact_uV"], signal["lead_uV"], 1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("json", type=Path)
    parser.add_argument("--margin", type=float, help="I11-A: tolerance (uV)")
    parser.add_argument("--peak", choices=["abs","pos","neg"], help="ORd: peak polarity")
    args = parser.parse_args()
    try:
        data = schema.read(args.json, 7_000_000)
        require(isinstance(data, dict), "JSON")
        require(data.get("format") != "I11-study/1", "Use cotas12.py ARCHIVE --session FILE")
        if data.get("method") == "I11-ORd-fixed":
            require(args.margin is None, "--margin: I11-A")
            require(args.json.stat().st_size <= 6_000_000, "file size")
            origin = schema.producer(data, "I11-ORd-fixed/1")
            check_fields(data, origin, True)
            ref = reference(data)
            peaks(data,args.peak)
            check_profiles(data, ref)
        else:
            require(args.peak is None, "--peak: I11-ORd-fixed")
            origin = schema.producer(data, "I11-A/1")
            check_fields(data, origin, False)
            ref = reference(data)
            maps(data, args.margin)
            check_prescribed(data, ref)
        print(f"Verified projection and lead identities for {origin} {data['version']}.")
    except (OSError, KeyError, ValueError, TypeError, IndexError, AttributeError, ArithmeticError, RecursionError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
