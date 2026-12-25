"""MULE-M 1.5.0. Verificación de tablas ORd / ORd table verification."""
import csv
import hashlib
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def require(ok, label):
    if not ok:
        raise ValueError(label)


def table(filename, key, expected):
    path = ROOT / filename
    data = path.read_bytes()
    checksums = (ROOT / 'SHA256SUMS.txt').read_text(encoding='utf-8').splitlines()
    require(hashlib.sha256(data).hexdigest() + '  ' + filename in checksums, filename)
    rows = {}
    for row in csv.DictReader(data.decode('utf-8').splitlines()):
        k = key(row)
        require(k not in rows, (filename, k))
        rows[k] = row
    require(set(rows) == expected, filename)
    return rows


def contrast(row, measure):
    return float(row[measure + 'Minus']) - float(row[measure + 'Plus'])


def check():
    keys = {(p, i) for p in (-1, 1) for i in range(1, 45)}
    series = {(model + str(p), i) for p, i in keys for model in 'BI'}
    beats = table('ord-beats.csv', lambda r: (r['case'], int(r['beat'])), series)
    pairs = table('ord-pairs.csv', lambda r: (int(r['pace']), int(r['beat'])), keys)
    runs = table('ord-gkr.csv', lambda r: r['run'], {'left', 'right', 'fine'})
    for field in ('mean', 'min'):
        signs = [float(b['gx']) * contrast(b, field) for b in beats.values()]
        require(all(math.isfinite(x) and x != 0 for x in signs), field)
        n = sum(x > 0 for x in signs)
        require(n == (176 if field == 'mean' else 0), field)
        print(f'Gx × Δ{field} > 0    {n}/176')
    residual = 0.0
    for (p, i), row in pairs.items():
        b, a = beats['B' + str(p), i], beats['I' + str(p), i]
        dg = float(a['gx']) - float(b['gx'])
        require(dg > 0 and abs(dg - float(row['dG'])) < 1e-10, ('dG', p, i))
        for marker, field, column in [('threshold','mean','ddAPD'), ('slope','atd','ddSlope')]:
            diff = contrast(a, field) - contrast(b, field)
            require(abs(diff - float(row[column])) < 1e-10, (column, p, i))
            require(diff > 0 if (p, i) == (-1, 1) else diff < 0, (column, p, i))
            err = abs(dg - sum(float(row[marker + term]) for term in 'DPF'))
            require(err < 1e-9, (marker, p, i))
            residual = max(err, residual)
    print(f'dG > 0    {len(pairs)}/88    ddAPD, ddSlope < 0    87/88')
    print(f'max |dG - D - P - F|    {residual:.3g} mV ms')
    for name, pole, step in [('left', -1, 1/8), ('right', 1, 1/8), ('fine', -1, 1/12)]:
        row = runs[name]
        require(int(row['pace']) == pole and abs(float(row['h_mm']) - step) < 1e-12, name)
        require(float(row['gx']) < 0 and contrast(row, 'mean') < 0, name)
        print(f"GKr    {name}    {float(row['gx']):.6f} mV ms")


if __name__ == '__main__':
    check()

