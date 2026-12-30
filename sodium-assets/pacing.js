/*
 * MULE-M. Synthetic isolated-cell experiments. Time in ms, voltage in mV,
 * calcium in mM, conductance in mS/cm², current density in µA/cm².
 * G. W. Beeler & H. Reuter (1977), doi:10.1113/jphysiol.1977.sp011853.
 * Same BR77 equations and units as the MULE-M isolated-cell experiment.
 * Numerical convention checked against Physiome e/c1, revision cb090c96,
 * Catherine Lloyd and Penny Noble. No generated CellML code is embedded.
 * Added conditioning, h/j kinetics, omitted-pulse controls and RK4.
 */
;(function (root, build) {
  'use strict'
  const api = build()
  if (typeof module === 'object' && module.exports) module.exports = api
  else root.NaPace = api
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict'

  const {exp, expm1, log, sqrt, abs} = Math
  const presets = {}
  for (const [preset, g, amplitude] of [
    ['A', 3.5, 35], ['B', 4, 35],
    ['M1', 3.35, 38.5], ['M2', 4.004417391972164, 38.5]
  ]) presets[preset] = Object.freeze({preset, interval:480, g, amplitude, k:1, cm:1})
  Object.freeze(presets)
  const limits = {interval:[60,800], g:[2.5,5.5], amplitude:[15,50], k:[0.6,1.6], cm:[0.8,1.2]}

  function checked(options) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw new TypeError('Expected settings')
    const p = {preset:'A', ...options}
    if (typeof p.preset !== 'string' || !Object.hasOwn(presets,p.preset)) throw new RangeError('preset')
    for (const key of Object.keys(p)) {
      if (key === 'preset') continue
      if (!Object.hasOwn(limits,key)) throw new RangeError(key)
      const [a,b] = limits[key]
      if (!Number.isFinite(p[key]) || p[key] < a || p[key] > b ||
          (key === 'interval' && !Number.isInteger(p[key]))) throw new RangeError(key)
    }
    return {...presets[p.preset], ...p}
  }

  // At -47 and -23 mV the apparent singularities have finite limits.
  function quotient(x) {
    return abs(x) < 1e-6 ? 1 - x/2 + x*x/12 : x / expm1(x)
  }

  // State order V, m, h, j, d, f, x1, [Ca]i.
  // Case M2 displaces the voltage of h,j rates by −5.3 mV and
  // multiplies both time constants by 1.35 at all voltages.
  function gates(v,p,r) {
    const u = p.preset === 'M2' ? v + 5.3 : v
    const scale = p.preset === 'M2' ? 1/1.35 : 1
    r[0] = 10*quotient(-(v+47)/10)
    r[1] = 40*exp(-0.056*(v+72))
    r[2] = scale*0.126*exp(-(u+77)/4)
    r[3] = scale*1.7/(1+exp(-0.082*(u+22.5)))
    r[4] = scale*0.055*exp(-(u+78)/4)/(1+exp(-(u+78)/5))
    r[5] = scale*0.3/(1+exp(-(u+32)/10))
    r[6] = 0.095*exp((5-v)/100)/(1+exp((5-v)/13.89))
    r[7] = 0.07*exp(-(v+44)/59)/(1+exp((v+44)/20))
    r[8] = 0.012*exp(-(v+28)/125)/(1+exp((v+28)/6.67))
    r[9] = 0.0065*exp(-(v+30)/50)/(1+exp(-(v+30)/5))
    r[10] = 0.0005*exp((v+50)/12.1)/(1+exp((v+50)/17.5))
    r[11] = 0.0013*exp(-(v+20)/16.67)/(1+exp(-(v+20)/25))
  }

  function fast(y,p) {
    return p.g*y[1]**3*y[2]*y[3]*(50-y[0])
  }

  function slow(v,d,f,c) {
    return 0.09*d*f*(v+82.3+13.0287*log(0.001*c))
  }

  function caRate(c,is) {
    return 0.07*(0.0001-c) - 0.0001*is
  }

  function rhs(y,p,stim,r,out) {
    const v = y[0]
    const is = slow(v,y[4],y[5],y[7])
    const x = 0.8*y[6]*expm1((v+77)/25)/exp((v+35)/25)
    const inward = 0.35*(4*expm1((v+85)/25)/(exp((v+53)/12.5)+exp((v+53)/25))+
      5*quotient(-(v+23)/25))
    // B includes the background sodium current, slow inward current and potassium.
    out[0] = (stim + fast(y,p) + 0.003*(50-v) - is - p.k*(x+inward))/p.cm
    gates(v,p,r)
    for (let j=0;j<6;++j) out[j+1] = r[2*j]*(1-y[j+1])-r[2*j+1]*y[j+1]
    out[7] = caRate(y[7],is)
  }

  function verify(y) {
    if (!Number.isFinite(y[0]) || !(y[7]>0 && Number.isFinite(y[7]))) throw new Error('BR77 state')
    for (let i=1;i<=6;++i) if (!(y[i]>=0 && y[i]<=1)) throw new Error('BR77 gate')
  }

  function integrator(p) {
    const buf = () => new Float64Array(8)
    const r = new Float64Array(12), a=buf(), b=buf(), c=buf(), d=buf(), z=buf()
    function step(y,stim,h) {
      rhs(y,p,stim,r,a)
      for (let i=0;i<8;++i) z[i]=y[i]+h*0.5*a[i]
      rhs(z,p,stim,r,b)
      for (let i=0;i<8;++i) z[i]=y[i]+h*0.5*b[i]
      rhs(z,p,stim,r,c)
      for (let i=0;i<8;++i) z[i]=y[i]+h*c[i]
      rhs(z,p,stim,r,d)
      for (let i=0;i<8;++i) y[i]+=h/6*(a[i]+2*(b[i]+c[i])+d[i])
      verify(y)
      return a[0]
    }
    function slope(y) {
      rhs(y,p,0,r,a)
      return a[0]
    }
    return {step,slope}
  }

  // At constant voltage, propagate all gates exactly. Only calcium needs RK4.
  function hold(y,p,v,t,substeps) {
    const r = new Float64Array(12)
    gates(v,p,r)
    function gate(i,time) {
      const rate = r[2*i-2]+r[2*i-1], steady = r[2*i-2]/rate
      return steady+(y[i]-steady)*exp(-time*rate)
    }
    const change = (time,c) => caRate(c,slow(v,gate(4,time),gate(5,time),c))
    const n = Math.ceil(8*t)*substeps, h=t/n
    let x = y[7]
    for (let j=0;j<n;++j) {
      const time=j*h, a=change(time,x), b=change(time+h/2,x+a*h/2)
      const c=change(time+h/2,x+b*h/2), d=change(time+h,x+c*h)
      x+=h/6*(a+2*(b+c)+d)
    }
    y[0]=v
    y[7]=x
    for (let i=1;i<=6;++i) y[i]=gate(i,t)
    verify(y)
  }

  function prepare(p,integrate,substeps=1) {
    const y = new Float64Array([-84.624,0.011,0.988,0.975,0.003,0.994,0.0001,0.0001])
    if (p.preset==='A' || p.preset==='B') {
      for (let j=0;j<2000*substeps;++j) integrate.step(y,0,0.02/substeps)
      hold(y,p,p.preset==='A' ? -85 : -71.78408967536951,500,substeps)
      if (p.preset==='B') hold(y,p,-85,16.50076942214311,substeps)
    } else {
      const v=-80.5, r=new Float64Array(12)
      y[0]=v
      gates(v,p,r)
      for (let i=0;i<6;++i) y[i+1]=r[2*i]/(r[2*i]+r[2*i+1])
      const f=sqrt(p.preset==='M1' ? 0.76 : 0.9020085360214022)
      y[2]*=f
      y[3]*=f
      // The calcium derivative is strictly decreasing at fixed V,d,f.
      let lo=1e-9, hi=0.1
      for (let j=0;j<60;++j) {
        const c=(lo+hi)/2
        if (caRate(c,slow(v,y[4],y[5],c))>0) lo=c
        else hi=c
      }
      y[7]=(lo+hi)/2
    }
    verify(y)
    return y
  }

  const fine = 800 // steps per ms, exactly 1 ms of injection
  const width = 6*fine
  function newTrace() {
    return {t:[],v:[],hj:[],dv:[],ionic:[],stim:[],na:[]}
  }
  function record(trace,p,t,y,stim,slope) {
    trace.t.push(t)
    trace.v.push(y[0])
    trace.hj.push(y[2]*y[3])
    trace.dv.push(slope + stim/p.cm)
    trace.ionic.push(slope)
    trace.stim.push(stim)
    trace.na.push(fast(y,p))
  }

  // An endpoint can be the largest sample even when the peak lies just
  // inside the segment. Search the adjacent step, retaining the endpoint
  // itself for a monotone segment or a tie within roundoff.
  function refineEdge(value,index,start,rate,sample) {
    const ratio=(sqrt(5)-1)/2
    let a=0, b=1, x=1-ratio, z=ratio, u=sample(x), w=sample(z)
    for (let j=0;j<32;++j) {
      if (u<w) {
        a=x; x=z; u=w; z=a+ratio*(b-a); w=sample(z)
      } else {
        b=z; z=x; w=u; x=b-ratio*(b-a); u=sample(x)
      }
    }
    const peak=Math.max(u,w)
    if (peak-value<=32*Number.EPSILON*Math.max(1,abs(value))) return [value,index/rate]
    return [peak,(start+(u>w?x:z))/rate]
  }

  // Use three-point quadratic interpolation only within a smooth segment.
  function maximum(v,lo,hi,rate,refine) {
    let i=lo
    for (let j=lo+1;j<=hi;++j) if (v[j]>v[i]) i=j
    if (i===lo || i===hi) return refine(v,i,i===lo?i:i-1)
    const l=v[i-1], b=v[i], r=v[i+1], c=2*b-l-r
    const f=c>0 ? (r-l)/(2*c) : 0
    return [b+0.25*f*(r-l),(i+f)/rate]
  }

  function windowMetrics(y,p,solver,current,trace,offset,rate=fine) {
    const pre=y[0], availability=y[2]*y[3]
    const end=6*rate
    const v=new Float64Array(end+1), b=new Float64Array(end+1), na=new Float64Array(end+1)
    const edges=new Map()
    for (let i=0;i<=end;++i) {
      if (i===0 || i===rate-1 || i===rate || i===end-1) edges.set(i,y.slice())
      const stim=i<rate ? current : 0
      v[i]=y[0]
      na[i]=fast(y,p)
      if (trace && i%4===0) record(trace,p,offset+i/rate,y,stim,solver.slope(y))
      b[i]=i===end ? solver.slope(y) : solver.step(y,stim,1/rate)-stim/p.cm
    }
    // Evaluate fractional RK4 steps from saved states. The current is
    // constant on each step. No trial state enters the paced trajectory.
    function refine(q,index,start) {
      const initial=edges.get(start), trial=initial.slice()
      return refineEdge(q[index],index,start,rate,fraction=>{
        trial.set(initial)
        solver.step(trial,start<rate?current:0,fraction/rate)
        return q===v ? trial[0] : q===na ? fast(trial,p) : solver.slope(trial)
      })
    }
    function acrossPulse(q) {
      const first=maximum(q,0,rate,rate,refine), second=maximum(q,rate,end,rate,refine)
      return first[0]>=second[0] ? first : second
    }
    const [peak,peakAt]=acrossPulse(v)
    const [N]=acrossPulse(na)
    const [on,ton]=maximum(b,0,rate,rate,refine), [off,toff]=maximum(b,rate,end,rate,refine)
    const [rawB,tB]=on>=off ? [on,ton] : [off,toff]
    const left=on+current/p.cm>off
    const M=left ? on+current/p.cm : off
    const rapid=peak>0 && rawB>=20 && N/p.cm>=20
    return {pre,availability,peak,peakAt,rawB,N,M,tM:left?ton:toff,tB,rapid,v,
      peakTruncated:peakAt===6 && b[end]>0,slopeAt6:b[end]}
  }

  // Margins use mV for peak voltage, then mV/ms for the two slope criteria.
  // These are numerical screening tolerances, not extra capture criteria.
  const screen=[1e-4,2e-4,2e-4], floor=[1e-7,1e-5,1e-5]
  function margins(m,p) {
    return [m.peak,m.rawB-20,m.N/p.cm-20]
  }
  function nearThreshold(m,p) {
    const d=margins(m,p)
    return d.every((x,i)=>x>=-screen[i]) && d.some((x,i)=>abs(x)<=screen[i])
  }
  function stableResponse(m,refined,p) {
    if (m.rapid!==refined.rapid) return null
    const a=margins(m,p), b=margins(refined,p)
    const uncertainty=a.map((x,i)=>Math.max(floor[i],2*abs(x-b[i])))
    if (a.some((x,i)=>x < -uncertainty[i])) return false
    return a.every((x,i)=>x>uncertainty[i]) ? true : null
  }
  function classify(m,control,p,offset) {
    let response=m.rapid, omitted=control.rapid
    const refinementChecked=nearThreshold(m,p) || nearThreshold(control,p)
    if (refinementChecked) {
      // Rebuild the entire history at half steps. For S2 this includes S1
      // and the full coupling interval. Never change the displayed trajectory.
      const solver=integrator(p), y=prepare(p,solver,2)
      if (offset>0) {
        for (let i=0;i<2*width;++i) solver.step(y,i<2*fine?p.amplitude:0,1/(2*fine))
        for (let j=0;j<(offset-6)*100;++j) solver.step(y,0,0.01)
      }
      omitted=stableResponse(control,windowMetrics(y.slice(),p,solver,0,null,0,2*fine),p)
      response=stableResponse(m,windowMetrics(y,p,solver,p.amplitude,null,0,2*fine),p)
    }
    // A definite failure of either necessary condition rules out capture.
    const captured=response===true && omitted===false
    const borderline=response!==false && omitted!==true && (response===null || omitted===null)
    const captureStatus=borderline?'indeterminate':captured?'captured':'not_captured'
    return {captured,captureStatus,borderline,refinementChecked,omittedCapture:omitted}
  }

  // Cubic Hermite interpolation on a stimulus-free 0.02 ms step catches
  // maxima even between 6 and 6.02 ms. Diagnostics never change capture or DI.
  function extendWindow(d,t,a,b,da,db) {
    const A=0.02*da, B=3*(b-a)-2*A-0.02*db, C=2*(a-b)+A+0.02*db
    let peak=b, fraction=1
    if (da>0 && db<0) {
      let lo=0, hi=1
      for (let i=0;i<24;++i) {
        const x=(lo+hi)/2
        if (A+x*(2*B+3*C*x)>0) lo=x
        else hi=x
      }
      fraction=(lo+hi)/2
      peak=a+fraction*(A+fraction*(B+C*fraction))
    }
    if (peak>d.peak12) {
      if (d.peak12<0 && peak>=0) {
        let lo=0, hi=fraction
        for (let i=0;i<24;++i) {
          const x=(lo+hi)/2
          if (a+x*(A+x*(B+x*C))<0) lo=x
          else hi=x
        }
        d.lateZeroCrossingAt=t-0.02+0.02*(lo+hi)/2
      }
      d.peak12=peak
      d.peak12At=t-0.02+0.02*fraction
    }
  }

  function episode(y,p,solver,offset,duration,trace) {
    const control=windowMetrics(y.slice(),p,solver,0,null,0)
    const m=windowMetrics(y,p,solver,p.amplitude,trace,offset)
    const decision=classify(m,control,p,offset)
    const {captured}=decision
    const threshold=0.9*m.pre+0.1*m.peak
    let t90=null
    if (captured) {
      for (let i=Math.floor(m.peakAt*fine)+1;i<=width;++i) {
        if (m.v[i-1]>threshold && m.v[i]<=threshold) {
          t90=(i-1+(m.v[i-1]-threshold)/(m.v[i-1]-m.v[i]))/fine
          break
        }
      }
    }
    const diagnostic={peak12:m.peak,peak12At:m.peakAt,lateZeroCrossingAt:null}
    for (let j=1;j<=(duration-6)*50;++j) {
      const before=y[0]
      const slope=solver.step(y,0,0.02)
      const t=6+j/50
      if (j<=300) extendWindow(diagnostic,t,before,y[0],slope,solver.slope(y))
      if (captured && t90===null && before>threshold && y[0]<=threshold)
        t90=t-0.02+0.02*(before-threshold)/(before-y[0])
      if (trace && j%10===0 && (t<duration || offset>0))
        record(trace,p,offset+t,y,0,solver.slope(y))
    }
    const {v,rapid,...observed}=m
    return {...observed,...decision,...diagnostic,lateResponse:diagnostic.lateZeroCrossingAt!==null,
      B:captured ? m.rawB : null,tB:captured ? m.tB : null,
      t90,apd90:t90===null ? null : t90-m.tB}
  }

  // Same current as the tested pair. All other parameters nominal.
  function reference(amplitude) {
    const p={...presets.A,amplitude,g:4}
    const solver=integrator(p)
    const y=prepare(p,solver)
    const control=windowMetrics(y.slice(),p,solver,0,null,0)
    const m=windowMetrics(y,p,solver,amplitude,null,0)
    const decision=classify(m,control,p,0)
    return {bRef:decision.captured ? m.rawB : null,refStatus:decision.captureStatus,
      refBorderline:decision.borderline,refRefinementChecked:decision.refinementChecked}
  }

  function run(options={}) {
    const params=checked(options)
    const solver=integrator(params), trace=newTrace(), y=prepare(params,solver)
    const s1=episode(y,params,solver,0,params.interval,trace)
    const s2=episode(y,params,solver,params.interval,600,trace)
    const di=s1.t90===null ? null : params.interval-s1.t90
    const ref=reference(params.amplitude), {bRef}=ref
    const gHat=s1.captured && s2.captured && bRef!==null ? 4*s2.B/bRef : null
    const bias=gHat===null ? null : 100*(gHat/params.g-1)
    return {params,trace,s1,s2,di,...ref,gHat,bias}
  }

  return Object.freeze({presets,run})
})
