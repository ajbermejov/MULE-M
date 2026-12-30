/*
 * MULE-M | Fast sodium under prescribed voltage. Standalone teaching model.
 * Equations adapted from T. O’Hara, L. Virág, A. Varró, Y. Rudy (2011),
 * doi:10.1371/journal.pcbi.1002061. CellML encoding by Steven Niederer.
 * https://models.cellml.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml
 * CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
 * Adaptations: isolated fast gates, fixed reversal potential and phosphorylation
 * weight, parametric kinetics, piecewise voltage commands and inverse problems.
 * Conductance in mS/µF, voltage in mV, time in ms (delay in µs), J = −INa in pA/pF.
 */
;(function (root, factory) {
  'use strict'
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.NaVC = factory()
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict'

  const defaults = Object.freeze({
    design: 'r4', g: 1, dM: 0, kappa: 1, E: 80, alpha: 1, kM: 0, tm: 1, delta: 0,
    noise: 0, seed: 1, delay: 0, offset: 0, correct: false, interval: 12, voltage: -110
  })
  const limits = {
    g: [.7, 1.25], dM: [-4, 4], kappa: [.7, 1.4], E: [60, 95],
    alpha: [.7, 1.4], kM: [-1.2, 1.2], tm: [.8, 1.2], delta: [-3, 3],
    noise: [0, 2], seed: [1, 2147483646], delay: [0, 50], offset: [-2, 2],
    interval: [0, 300], voltage: [-120, -70]
  }
  Object.values(limits).forEach(Object.freeze)
  Object.freeze(limits)
  const columns = ['g', 'dM', 'kappa', 'E', 'alpha', 'kM', 'tm', 'delta']
  // Margin at nominal parameters. Errors in g, κ, α and tm use relative units.
  const scales = [.05, 1, .10, 2, .10, .5, .10, 1]
  const relative = new Set(['g', 'kappa', 'alpha', 'tm'])
  const lower = [.32, -10, .38, 45, .38, -2.5, .45, -8]
  const upper = [1.98, 10, 2.1, 110, 2.1, 2.5, 1.8, 8]
  const referenceSD = 1303.50197793 / 100
  const sampleETimeUs = 20
  const schemes = {
    ideal3: ['R', 4, 'cdo'], ideal4: ['R', 4, 'cdmo'],
    r4: ['R', 4, 'cxlo'], f5: ['F', 5, 'cxmnp'], x19: ['X', 8, 'abcdefhijklmnopqruv']
  }

  function settings (input) {
    if (input === null || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Expected settings')
    const p = { ...defaults, ...input }
    for (const [k, [lo, hi]] of Object.entries(limits)) {
      if (!Number.isFinite(p[k]) || p[k] < lo || p[k] > hi) throw new RangeError('Outside range: ' + k)
    }
    if (!Number.isInteger(p.seed)) throw new RangeError('Integer seed required')
    if (typeof p.design !== 'string' || !Object.prototype.hasOwnProperty.call(schemes, p.design)) throw new RangeError('Unknown protocol')
    if (typeof p.correct !== 'boolean') throw new TypeError('Expected boolean for correct')
    return p
  }

  // At constant voltage each of the six gates is an independent affine ODE.
  // The coordinates are m, hf, hs, j, hsp and jp. δ affects only steady states.
  function kinetics (V, p) {
    const exp = Math.exp
    const a = V <= -50 ? p.kappa : p.alpha
    const m = 1 / (1 + exp(-(V + 39.57 - p.dM) / (9.871 + p.kM)))
    const h = 1 / (1 + exp((V + 82.9 - p.delta) / 6.086))
    const hp = 1 / (1 + exp((V + 89.1 - p.delta) / 6.086))
    const tm = p.tm / (6.765 * exp((V + 11.64) / 34.77) + 8.552 * exp(-(V + 77.42) / 5.955))
    const tf = a / (.00001432 * exp(-(V + 1.196) / 6.285) + 6.149 * exp((V + .5096) / 20.27))
    const ts = a / (.009794 * exp(-(V + 17.95) / 28.05) + .3343 * exp((V + 5.73) / 56.66))
    const tj = a * (2.038 + 1 / (.02136 * exp(-(V + 100.6) / 8.281) + .3052 * exp((V + .9941) / 38.45)))
    return { eq: [m, h, h, h, hp, h], tau: [tm, tf, ts, tj, 3 * ts, 1.46 * tj] }
  }

  function advance (y, rates, t) {
    if (t === 0) return y
    const z = []
    for (let i = 0; i < 6; i++) {
      const dt = t / rates.tau[i]
      const e = rates.eq[i]
      // The short-time form avoids cancellation at switches.
      z.push(dt < .5 ? y[i] + (y[i] - e) * Math.expm1(-dt) : e + (y[i] - e) * Math.exp(-dt))
    }
    return z
  }

  function prepared (p) {
    return advance(kinetics(-88, p).eq, kinetics(-120, p), 1000)
  }

  function available ([, hf, hs, j, hp, jp]) {
    return .945 * (.99 * hf + .01 * hs) * j + .055 * (.99 * hf + .01 * hp) * jp
  }

  function J (y, p, V) {
    return 75 * p.g * (p.E - V) * y[0] ** 3 * available(y)
  }

  // Potential sampling sites define the test steps receiving a voltage offset.
  // A subset of those sites is used for each design. The protocol is never
  // interrupted by a measurement. All times are relative to the given step.
  function schedule (p, labels) {
    const f = p.design === 'f5'
    const jump = !f && p.design !== 'r4'
    const raw = jump
      ? [[-20, .38, { a: .12, b: .22, c: .38 }], [80, .10, { d: 0, e: sampleETimeUs / 1000, f: .1 }],
          [-20, 99.52, { h: .25, i: .75 }]]
      : [[f ? 5 : 15, f ? .15 : .1, { c: f ? .15 : .1 }],
          [f ? -65 : -60, .35, { x: .1, y: .2, z: .35 }], [-20, f ? 99.5 : 99.55]]
    raw.push([-110, 12], [-45, .45, { j: .25, k: .45 }], [-32, .3, { l: .15, m: .30 }],
      [-10, .5, { n: .1, o: .25, p: .5 }])
    if (p.design === 'x19') {
      raw.push([-20, 98.75], [-88, 900], [-20, 5, { q: .38, r: .8 }],
        [-120, 1000], [10, 5, { u: .15, v: .35 }])
    }
    let start = 0
    return raw.map(([v, duration, slots], step) => {
      const actualV = slots ? v + p.offset : v
      const samples = Object.entries(slots || {}).filter(([label]) => labels.includes(label)).map(([label, t]) => {
        const actualT = t + (label === 'd' || label === 'x' ? p.delay / 1000 : 0)
        return { label, step, t, actualT, time: start + t, actualTime: start + actualT, v, actualV }
      })
      const segment = { start, v, actualV, duration, samples, test: !!slots }
      start += duration
      return segment
    })
  }

  function forward (p, protocol, plot = false) {
    let y = prepared(p)
    const result = []
    for (const segment of protocol) {
      const { actualV: V, duration, samples, test } = segment
      const rates = kinetics(V, p)
      const current = t => J(advance(y, rates, t), p, V)
      for (const sample of samples) result.push(current(sample.actualT))
      if (plot) {
        const trace = []
        if (test) {
          const end = Math.min(duration, 1.3)
          const n = Math.ceil(end / (V > 70 ? .00025 : .005))
          for (let i = 0; i <= n; i++) {
            const t = i === n ? end : i * end / n
            trace.push({ t, J: current(t) })
          }
          for (const s of samples) {
            if (!trace.some(r => Math.abs(r.t - s.actualT) < 1e-12)) {
              trace.push({ t: s.actualT, J: current(s.actualT) })
            }
          }
          trace.sort((a, b) => a.t - b.t)
        }
        segment.trace = trace
      }
      y = advance(y, rates, duration)
    }
    return result
  }

  // Deterministic paired draws at common sampling labels across protocols.
  function perturbations (seed) {
    const next = () => (seed = seed * 48271 % 2147483647) / 2147483647
    for (let i = 0; i < 20; i++) next()
    const result = {}
    for (const key of 'abcdefhijklmnopqruvxyz') {
      result[key] = Math.sqrt(-2 * Math.log(next())) * Math.cos(2 * Math.PI * next())
    }
    return result
  }

  const dot = (a, b) => {
    let sum = 0
    for (let i = 0; i < a.length; i++) sum += a[i] * b[i]
    return sum
  }

  // One-sided Jacobi SVD. Work with columns directly to avoid squaring the
  // condition number. The returned vectors satisfy rotated = A * right.
  function singularSystem (cols) {
    const n = cols.length
    const U = cols.map(c => c.slice())
    const V = cols.map((_, j) => cols.map((_, i) => Number(i === j)))
    for (let sweep = 0; sweep < 80; sweep++) {
      let changed = false
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = dot(U[i], U[i]), b = dot(U[j], U[j]), c = dot(U[i], U[j])
          if (a < 1e-30 || b < 1e-30 || Math.abs(c) <= 1e-14 * Math.sqrt(a * b)) continue
          const tau = (b - a) / (2 * c)
          const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau))
          const cs = 1 / Math.hypot(1, t)
          for (const B of [U, V]) {
            for (let k = 0; k < B[i].length; k++) {
              const u = B[i][k], v = B[j][k]
              B[i][k] = (u - t * v) * cs
              B[j][k] = (t * u + v) * cs
            }
          }
          changed = true
        }
      }
      if (!changed) break
      if (sweep === 79) throw new Error('Jacobi iteration did not converge')
    }
    return U.map((c, i) => ({ rotated: c, right: V[i], s: Math.sqrt(dot(c, c)) }))
      .sort((a, b) => b.s - a.s)
  }

  function derivative (signal, point, keys) {
    const h = 1e-4
    return keys.map((k, j) => {
      const d = h * scales[j]
      const hi = signal({ ...point, [k]: point[k] + d })
      const lo = signal({ ...point, [k]: point[k] - d })
      return hi.map((x, i) => (x - lo[i]) / (2 * h * referenceSD))
    })
  }

  const extract = (keys, fn) => Object.fromEntries(keys.map((k, i) => [k, fn(k, i)]))
  const clamp = (x, i) => Math.min(upper[i], Math.max(lower[i], x))

  // Bounded least squares in the scaled coordinates. Nuisance parameters
  // outside the fitted family retain their nominal values in every iteration.
  function solve (signal, target, keys, initialE) {
    let point = { ...defaults, E: initialE }
    const residual = x => signal(x).map((a, i) => (target[i] - a) / referenceSD)
    let r = residual(point)
    let cost = dot(r, r)
    let damping = .002
    let converged = false
    let iteration = 0
    for (; iteration < 80; iteration++) {
      if (cost < 1e-20) { converged = true; break }
      const cols = derivative(signal, point, keys)
      const grad = cols.map(c => dot(c, r))
      const free = []
      for (let i = 0; i < keys.length; i++) {
        const x = point[keys[i]]
        if ((x === lower[i] && grad[i] < 0) || (x === upper[i] && grad[i] > 0)) continue
        free.push(i)
      }
      const optimality = Math.max(0, ...free.map(i => Math.abs(grad[i])))
      if (optimality < 1e-8 * (1 + Math.sqrt(cost))) { converged = true; break }
      const svd = singularSystem(free.map(i => cols[i]))
      // Residuals with experimental noise can reach a floating-point floor.
      // Check stationarity with an undamped step on the free subspace. A
      // vanishing trial step under large damping alone is not convergence.
      const stationary = () => {
        if (svd.some(z => z.s <= 1e-7)) return false
        const change = free.map(() => 0)
        for (const { rotated, right, s } of svd) {
          const a = dot(rotated, r) / (s * s)
          for (let j = 0; j < free.length; j++) change[j] += a * right[j]
        }
        return Math.max(...change.map(Math.abs)) < 1e-6
      }
      let accepted = false
      for (let attempt = 0; attempt < 18; attempt++) {
        const move = keys.map(() => 0)
        for (const { rotated, right, s } of svd) {
          const a = dot(rotated, r) / (s * s + damping)
          for (let j = 0; j < free.length; j++) move[free[j]] += a * right[j]
        }
        const trial = { ...point }
        keys.forEach((k, i) => { trial[k] = clamp(point[k] + scales[i] * move[i], i) })
        const next = residual(trial)
        const candidate = dot(next, next)
        if (candidate < cost) {
          const improvement = cost - candidate
          const length = Math.max(...keys.map((k, i) => Math.abs(trial[k] - point[k]) / scales[i]))
          converged = length < 1e-7 && improvement < 1e-13 * (1 + cost) && stationary()
          cost = candidate
          r = next
          point = trial
          damping = Math.max(1e-12, damping * .2)
          accepted = true
          break
        }
        damping *= 8
      }
      if (!accepted) { converged = stationary(); break }
      if (converged) { iteration++; break }
    }
    const boundary = keys.some((k, i) => point[k] - lower[i] < 1e-8 || upper[i] - point[k] < 1e-8)
    return { point, boundary, converged, iterations: iteration, rms: Math.sqrt(cost / r.length) * referenceSD }
  }

  function run (input = {}) {
    const p = settings(input)
    const [law, n, planned] = schemes[p.design]
    // At exactly 20 µs, d and e in X refer to one acquisition. Keep d and
    // its noise draw. Select the same observations for both fitting modes,
    // even when an uncorrected fit assigns the retained d to time zero.
    const coincidentDE = p.design === 'x19' && p.delay === sampleETimeUs
    const labels = coincidentDE ? planned.replace('e', '') : planned
    const keys = columns.slice(0, n)
    const params = extract(columns, k => p[k])
    const mismatch = columns.slice(n).filter(k => p[k] !== defaults[k])
    const steps = schedule(p, labels)
    const clean = forward(p, steps, true)
    const samples = steps.flatMap(segment => segment.samples)
    const sigma = referenceSD * p.noise
    const noise = perturbations(p.seed)
    const observed = samples.map((s, i) => clean[i] + sigma * noise[s.label])
    const assumed = p.correct ? steps : schedule({ ...p, delay: 0, offset: 0 }, labels)
    const signal = point => forward(point, assumed)

    // The secant is only an initializer when the assumed switch is instantaneous.
    let startE = defaults.E
    const c = labels.indexOf('c'), d = labels.indexOf('d')
    if (d >= 0 && (!p.correct || p.delay === 0) && Math.abs(observed[c] - observed[d]) > 1e-6) {
      const firstV = p.correct ? samples[c].actualV : samples[c].v
      startE = clamp(firstV + 100 * observed[c] / (observed[c] - observed[d]), 3)
    }
    const solution = observed.length >= n ? solve(signal, observed, keys, startE) : null
    const point = solution ? solution.point : { ...defaults, ...extract(keys, k => p[k]) }
    const cols = derivative(signal, point, keys)
    const jacobian = samples.map((_, i) => cols.map(col => col[i]))
    const svd = singularSystem(cols)
    const singular = svd.map(z => z.s)
    const rank = singular.filter(s => s > 1e-7).length
    const full = rank === n
    const condition = full ? singular[0] / singular[n - 1] : Infinity
    const fit = full ? extract(keys, k => point[k]) : null
    const predictions = full ? signal(point) : null
    const readings = samples.map((s, i) => ({
      ...s, clean: clean[i], observed: observed[i], predicted: predictions ? predictions[i] : null
    }))
    const errors = full ? extract(keys, k => Math.abs(fit[k] - p[k]) / (relative.has(k) ? p[k] : 1)) : null
    const converged = !!(full && solution && solution.converged)
    const boundary = !!(solution && solution.boundary)
    const ok = converged && !boundary && keys.every((k, i) => errors[k] <= scales[i])
    // Known absolute noise, not inferred from a residual with zero degrees of
    // freedom. This omits bias from any misspecified gate or acquisition model.
    const stderr = converged && !boundary
      ? extract(keys, (_, i) => p.noise * scales[i] * Math.hypot(...svd.map(z => z.right[i] / z.s)))
      : null
    return {
      params, keys, law, labels, coincidentDE, steps, readings, fit, errors, jacobian, singular, rank, condition,
      converged, boundary, ok, mismatch, sigma, stderr,
      rms: full && solution ? solution.rms : null,
      iterations: solution ? solution.iterations : 0
    }
  }

  // Each test branches from the same post-P1 state. The ratio compares signed
  // currents 0.38 ms after each command, whereas A is sampled just before it.
  function recovery (input = {}) {
    const p = settings(input)
    const first = prepared(p)
    const test = kinetics(-20, p)
    const current = y => J(advance(y, test, .38), p, -20)
    const J1 = current(first)
    const rest = kinetics(p.voltage, p)
    const after = advance(first, test, 100)
    function sample (interval) {
      const y = advance(after, rest, interval)
      const J2 = current(y)
      return { interval, J2, ratio: J2 / J1, availability: available(y) }
    }
    return {
      J1, availability1: available(first), selected: sample(p.interval),
      points: Array.from({ length: 301 }, (_, i) => sample(i))
    }
  }

  return Object.freeze({ defaults, limits, run, recovery })
})
