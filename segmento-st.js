'use strict';
const STModel=(()=>{
  const leads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
  const rad=Math.PI/180;
  const vectors=[[1,0,0],[.5,Math.sqrt(3)/2,0],[-.5,Math.sqrt(3)/2,0],[-.75,-Math.sqrt(3)/4,0],[.75,-Math.sqrt(3)/4,0],[0,Math.sqrt(3)/2,0],
    ...[120,100,75,50,25,0].map(a=>[Math.cos(rad*a),0,Math.sin(rad*a)])];
  const initial={amp:260,theta:65,beta:20,f:40,recovery:75};
  const ranges={amp:[0,400,5],theta:[-180,180,5],beta:[-90,90,5],f:[0,100,5],recovery:[0,100,5]};
  const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0);
  const smooth=x=>x*x*(3-2*x);
  function g(t){
    if(t<=-40||t>=335)return 0;
    if(t<55)return smooth((t+40)/95);
    if(t<=60)return 1;
    if(t<=130)return 1-(t-60)/400;
    const h=(t-130)/205;
    return (1-h)**2*(.825+1.1375*h);
  }
  function bump(t,c,w){
    const u=(t-c)/w;
    return Math.abs(u)>=1?0:(1-u*u)**3;
  }
  const waves=[[105,92,42],[-92,-65,15],[785,828,72],[-119,-146,-525],[216,224,70]];
  const features=[[-150,53],[-22,16],[0,23],[27,27],[235,102]];
  const beats=vectors.map((v,l)=>{
    const a=waves.map(w=>dot(v,w));
    if(l>=6){
      const k=l-6;
      a[2]=[150,305,650,1030,945,785][k];
      a[3]=[-820,-990,-630,-240,-150,-119][k];
    }
    return Float64Array.from({length:601},(_,i)=>a.reduce((s,x,k)=>s+x*bump(i-220,...features[k]),0));
  });
  const G=Float64Array.from({length:601},(_,i)=>g(i-220));
  function median(a){
    const s=a.slice().sort(),m=s.length>>1;
    return s.length%2?s[m]:(s[m-1]+s[m])/2;
  }
  function compute(p,offset){
    const b=rad*p.beta,t=rad*p.theta,cb=Math.cos(b);
    const u=[cb*Math.cos(t),cb*Math.sin(t),Math.sin(b)];
    return vectors.map((v,i)=>{
      const projection=dot(v,u)*p.amp;
      return [0,1,1-p.recovery/100].map(k=>{
        const signal=beats[i].map((x,j)=>x+projection*k*(G[j]-p.f/100));
        const ref=median(signal.subarray(140,160));
        const sample=median(signal.subarray(275+offset,286+offset));
        return {signal,ref,sample,st:sample-ref};
      });
    });
  }
  return {leads,ranges,initial,compute};
})();
