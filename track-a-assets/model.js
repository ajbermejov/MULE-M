/* Decimal travel-time model. Only graph coordinates and displayed summaries need floating point. */
(function(root, create) {
  'use strict';
  const api=Object.freeze(create());
  if(typeof module!=='undefined' && module.exports)module.exports=api;
  else root.PathModel=api;
})(globalThis, function(){
  'use strict';
  const MIN=.4, MAX=.8;
  const pair=(n,d=1n)=>({n,d});
  const minus=(x,y)=>pair(x.n*y.d-y.n*x.d,x.d*y.d);
  const add=(x,y)=>pair(x.n*y.d+y.n*x.d,x.d*y.d);
  const ratio=(x,y)=>pair(x.n*y.d,x.d*y.n);
  const cmp=(x,y)=>x.n*y.d-y.n*x.d;
  const min=(x,y)=>cmp(x,y)<0n?x:y;
  const max=(x,y)=>cmp(x,y)>0n?x:y;
  const absolute=x=>pair(x.n<0n?-x.n:x.n,x.d);
  // Divide before conversion, retaining guard digits for display and the graph.
  function real(x) {
    if(x===null)return null;
    const k=32+Math.max(0,String(x.d).length-String(x.n<0n?-x.n:x.n).length);
    return Number(String(x.n*10n**BigInt(k)/x.d)+'e-'+k);
  }
  const zero=pair(0n),lower=pair(2n,5n),upper=pair(4n,5n),small=pair(1n,1000n),large=pair(10000n);
  const clamp=x=>max(lower,min(x,upper));
  function refuse(){throw new RangeError('Outside the model domain')}
  function asNumber(x){
    if(!Number.isFinite(x))refuse();
    return x;
  }
  // Manual input never passes through Number before validation and classification.
  function decimal(x,lo,hi) {
    const manual=typeof x==='string';
    const raw=manual?x.trim().replace(',','.'):String(asNumber(x));
    if(manual && (raw.length>64||!/^(?:\d+(?:\.\d{0,12})?|\.\d{1,12})$/.test(raw)))refuse();
    const [digits,exp='0']=raw.split('e');
    const [a,b='']=digits.split('.');
    const power=Number(exp)-b.length;
    const value=BigInt(a+b);
    const q=power>0?pair(value*10n**BigInt(power)):pair(value,10n**BigInt(-power));
    if(cmp(q,lo)<0n||cmp(q,hi)>0n)refuse();
    return q;
  }
  function valid(raw, kind) {
    try{
      if(kind==='speed')decimal(raw,lower,upper);
      else decimal(raw,kind==='tolerance'?zero:small,large);
      return true;
    }catch{return false}
  }
  function path(length,target,epsilon) {
    const L=decimal(length,small,large), T=decimal(target,small,large), E=decimal(epsilon,zero,large);
    const exact=ratio(L,T),closest=clamp(exact);
    const first=max(lower,ratio(L,add(T,E)));
    const last=cmp(T,E)>0n?min(upper,ratio(L,minus(T,E))):upper;
    const diff=cmp(first,last);
    const kind=diff>0n?'empty':diff===0n?'singleton':'interval';
    const speeds={closest,low:diff>0n?null:first,high:diff>0n?null:last};
    function resolved(v) {
      if(typeof v==='string' && Object.hasOwn(speeds,v)){
        if(speeds[v]===null)refuse();
        return speeds[v];
      }
      return decimal(v,lower,upper);
    }
    function at(v) {
      const q=resolved(v);
      const time=ratio(L,q), error=minus(time,T);
      const side=cmp(absolute(error),E);
      return {time:real(time),speed:real(q),error:real(error),accepted:side<=0n,contact:side===0n,exact:error.n===0n};
    }
    function step(v,dir) {
      if(dir!==1&&dir!==-1)refuse();
      const q=resolved(v),p=q.n*1000n;
      const next=dir===1?p/q.d+1n:(p-1n)/q.d;
      return real(clamp(pair(next,1000n)));
    }
    function percent(v,truth) {
      const q=resolved(v),ref=decimal(truth,lower,upper);
      return 100*real(ratio(minus(q,ref),ref));
    }
    const solution=Object.freeze({exact:real(exact),closest:real(closest),low:real(speeds.low),high:real(speeds.high),
      error:at('closest').error,kind});
    return Object.freeze({solution,at,step,percent});
  }
  function solve(l,t,e) {
    return path(asNumber(l),asNumber(t),asNumber(e)).solution;
  }
  function measure(l,v,t,e) {
    return path(asNumber(l),asNumber(t),asNumber(e)).at(asNumber(v));
  }
  function bias(v,truth) {
    const q=decimal(asNumber(v),lower,upper),r=decimal(asNumber(truth),lower,upper);
    return 100*real(ratio(minus(q,r),r));
  }
  return {MIN,MAX,path,valid,solve,measure,bias};
});

