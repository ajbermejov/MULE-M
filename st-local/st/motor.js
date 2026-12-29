/* Samples are indexed from −8 to +456 ms relative to each arm's own J*. */
'use strict';
(function (root) {
 const span = (n, fn) => Array.from({length:n}, (_,i) => fn(i));
 function measure(series, delta=0, filter='none',deltaY=delta){
   if([delta,deltaY].some(t=>!Number.isInteger(t)||Math.abs(t)>4)) throw new RangeError('delta');
   if(!['none','causal','center'].includes(filter)) throw new RangeError('filter');
   function signal(raw,offset){
     if(raw.length!==465 || !Array.from(raw).every(Number.isFinite)) throw new RangeError('input');
     return span(451,t=>{
       const i=t+offset+8;
       if(filter==='none')return raw[i];
       const k=i-(filter==='causal'?1:0);
       return (raw[k-1]+2*raw[k]+raw[k+1])/4;
     });
   }
   const X=signal(series.X,delta), Y=signal(series.Y,deltaY), diff=i=>Math.abs(X[i]-Y[i]);
   const fx=(X[80]-X[40])/40, fy=(Y[80]-Y[40])/40, d=Math.max(diff(0),diff(60));
   const s=delta===0&&deltaY===0&&filter==='none'&&Number.isFinite(series.s)?series.s:null;
   return {X,Y,fx,fy,d,g:fx-fy,s,d4:Math.max(d,diff(40),diff(80))};
 }
 function peaks(a){
   const all=[];
   const floor=.1*Math.max(...a);
   for(let i=40;i<a.length-1;i++)if(a[i]>a[i-1]&&a[i]>a[i+1]&&a[i]>=floor)all.push(i);
   return {max:a.indexOf(Math.max(...a)),local:all};
 }
 // Phase VI. Evaluate the sampled signal on the closed interval [0,450].
 function shape(E){
   if(E.length!==451||!Array.from(E).every(Number.isFinite))throw new RangeError('shape');
   const m=Math.max(...E),p=E.indexOf(m);
   if(p<100||p>350||E[80]-E[40]<=1||m-E[80]<=5)return false;
   let high=E[80];
   for(let i=0;i<E.length;i++){
     if(i<=p&&E[i]<=1)return false;
     if(i>40&&i<=80&&E[i]<=E[i-1])return false;
     if(i>=80&&i<=p){
       high=Math.max(high,E[i]);
       if(high-E[i]>.10*m)return false;
     }
     if(E[i]<-.10*m||(i>=425&&Math.abs(E[i])>.05*m))return false;
   }
   return true;
 }
 function nominal(series){
   const {X,Y,d,g,d4}=measure(series);
   const s=series.s;
   if(!Number.isFinite(s))throw new RangeError('s');
   return {d,g,d4,s,formaX:shape(X),formaY:shape(Y),ok:d<=.10&&Math.abs(g)<=.005&&Math.abs(s)>=.50};
 }
 const api=Object.freeze({measure,peaks,nominal,shape});
 if(typeof module!=='undefined' && module.exports)module.exports=api;
 else root.STMeter=api;
})(globalThis);
