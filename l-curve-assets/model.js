/* MULE-M | L-curve practice. Finite, mean-free annulus problem. */
(function (root) {
  'use strict';
  const N=33, q=0.54, tau=2*Math.PI, ln10=Math.LN10;
  const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const energy=a=>dot(a,a);
  const norm=a=>Math.sqrt(energy(a));
  const scale=(a,k)=>a.map(v=>v*k);
  const center=a=>{const m=a.reduce((s,v)=>s+v,0)/a.length;return a.map(v=>v-m);};
  const th=arr(N,i=>tau*i/N);
  const order=i=>1+Math.floor(i/2);
  const V=arr(N-1,i=>th.map(t=>Math.sqrt(2/N)*(i%2?Math.sin:Math.cos)(order(i)*t)));
  const sigma=V.map((_,i)=>2*q**order(i)/(1+q**(2*order(i))));
  const s=sigma.map(x=>x*x), unit=s[0], lower=-16, upper=2, density=80;
  const absolute=t=>unit*10**t;
  const modes=a=>V.map(v=>dot(a,v));
  const samples=a=>th.map((_,j)=>a.reduce((sum,c,i)=>sum+c*V[i][j],0));
  const multiply=(a,b)=>a.map((v,i)=>v*b[i]);
  // One idealized bipolar spatial profile, normalized to unit peak magnitude.
  const profile=center(th.map(t=>Math.exp(5*(Math.cos(t-1.42)-1))-
                                      0.82*Math.exp(3*(Math.cos(t-4.12)-1))));
  const truth=scale(profile,1/Math.max(...profile.map(Math.abs)));
  const coeff=modes(truth), power=energy(coeff), base=multiply(sigma,coeff);
  const clean=samples(base);
  function noise(seed) {
    // Mulberry32. One Box–Muller cosine draw per sample, then mean reference.
    const u=()=>{
      let v=seed=(seed+0x6D2B79F5)>>>0;
      v=Math.imul(v^(v>>>15),v|1);
      v^=v+Math.imul(v^(v>>>7),v|61);
      return ((v^(v>>>14))>>>0)/4294967296;
    };
    return center(th.map(()=>Math.sqrt(-2*Math.log(1-u()))*Math.cos(tau*u())));
  }
  function peak(f,a,b) {
    const g=(Math.sqrt(5)-1)/2;
    let c=b-g*(b-a),d=a+g*(b-a),u=f(c),v=f(d);
    for(let i=0;i<52;i++){
      if(u>v){b=d;d=c;v=u;c=b-g*(b-a);u=f(c);}
      else{a=c;c=d;u=v;d=a+g*(b-a);v=f(d);}
    }
    return (a+b)/2;
  }
  function experiment(snr=20,seed=12) {
    if(!(snr===null||Number.isInteger(snr)&&snr>=0&&snr<=50)
      ||!Number.isInteger(seed)||seed<1||seed>9999) throw RangeError('Invalid settings');
    const e=noise(seed), a=snr===null?0:norm(clean)/norm(e)*10**(-snr/20);
    const y=clean.map((v,i)=>v+a*e[i]);
    const noiseModes=scale(modes(e),a);
    const b=base.map((v,i)=>v+noiseModes[i]), c=b.map(v=>v*v);
    // λ multiplies P directly. Derivatives below use t = log10(λ / σ₁²).
    function at(lambda,withProfile=false){
      let R=0,P=0,D=0,r1=0,r2=0,p1=0,p2=0;
      const sol=withProfile?[]:null;
      for(let i=0;i<s.length;i++){
        const w=1/(s[i]+lambda),u=s[i]*w,z=lambda*w;
        const r=z*z*c[i],p=w*u*c[i],x=sigma[i]*b[i]*w;
        // Avoid subtracting almost equal profiles in the exact-data limit.
        R+=r; P+=p; D+=((sigma[i]*noiseModes[i]-lambda*coeff[i])*w)**2;
        r1+=2*r*u; r2+=2*r*u*(2*u-z);
        p1-=2*p*z; p2+=2*p*z*(2*z-u);
        if(withProfile) sol.push(x);
      }
      const dr=lambda?r1/R:0,dp=p1/P,ddr=lambda?ln10*(r2/R-dr*dr):0,ddp=ln10*(p2/P-dp*dp);
      const kappa=lambda===0?null:(dr*ddp-dp*ddr)/(dr*dr+dp*dp)**1.5;
      const out={lambda,R,P,D:D/power,kappa,
        rho:lambda===0?null:Math.log10(R),eta:Math.log10(P),
        t:lambda===0?null:Math.log10(lambda/unit)};
      if(withProfile)out.x=samples(sol);
      return out;
    }
    const grid=arr((upper-lower)*density+1,i=>at(absolute(lower+i/density)));
    function maxima(key){
      const list=[];
      for(let i=1;i<grid.length-1;i++){
        const left=grid[i-1],mid=grid[i],right=grid[i+1];
        if(key(left)<key(mid)&&key(mid)>=key(right))
          list.push(at(absolute(peak(t=>key(at(absolute(t))),left.t,right.t))));
      }
      return list.sort((a,b)=>key(b)-key(a));
    }
    const peaks=maxima(p=>p.kappa).filter(p=>p.kappa>0);
    const corner=peaks[0]&&peaks[0].kappa>Math.max(grid[0].kappa,grid.at(-1).kappa)?peaks[0]:null;
    const end=corner?at(corner.lambda*100):null;
    const beta=corner?180/Math.PI*Math.atan2(corner.eta-end.eta,end.rho-corner.rho):null;
    const best=snr===null?at(0):[at(0),grid[0],...maxima(p=>-p.D),grid.at(-1)]
                                    .sort((a,b)=>a.D-b.D)[0];
    return {snr,seed,truth,clean,y,at,grid,peaks,corner,end,beta,best};
  }
  const api={N,q,unit,lower,upper,density,sigma,absolute,experiment};
  if(typeof module==='object')module.exports=api;else root.Annulus=api;
})(globalThis);
