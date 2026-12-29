'use strict';
/* Offsets are measured in integer milliseconds from each tissue's own J*. */
(function(root){
 const limit=Object.freeze({level:0.1,slope:0.005});
 const diff=(x,y,j)=>x[j]-y[j];
 function summary(X,Y){
  const f0=diff(X,Y,0), f40=diff(X,Y,40), f60=diff(X,Y,60), f80=diff(X,Y,80);
  const g=(f80-f40)/40;
  const a=Math.abs(f60)<=limit.level&&Math.abs(g)<=limit.slope;
  return {f0,f40,f60,f80,g,a,b:a&&Math.abs(f0)<=limit.level};
 }
 function shape(v){
  if(v.length!==451)return -1;
  const m=Math.max(...v),p=v.indexOf(m);
  if(p<100||p>350||m-v[80]<=5||v[80]-v[40]<=1)return 0;
  let high=v[80];
  for(let t=0;t<=450;t++){
   if((t<=p&&v[t]<=1)||(t>40&&t<=80&&v[t]<=v[t-1]))return 0;
   if(t>=80&&t<=p){
    high=Math.max(high,v[t]);if(high-v[t]>.1*m)return 0;
   }
   if(v[t]<-.1*m||(t>=425&&Math.abs(v[t])>.05*m))return 0;
  }
  return 1;
 }
 function read(v,center,weighted,t){
  const k=t+center+6;
  return weighted?(v[k-1]+2*v[k]+v[k+1])/4:v[k];
 }
 function measure(s,dx,dy,filter){
  if(![dx,dy].every(t=>Number.isInteger(t)&&Math.abs(t)<=4)||!['none','center','causal'].includes(filter))throw RangeError('Clock');
  if(s.X.length!==s.Y.length||!(s.X.length===92||s.X.length>=462)||![s.X,s.Y].every(v=>v.every(Number.isFinite)))throw RangeError('Window');
  const end=s.X.length===92?80:450, lag=Number(filter==='causal'),cx=dx-lag,cy=dy-lag;
  const sample=(v,c)=>Array.from({length:end+1},(_,t)=>read(v,c,filter!=='none',t));
  const X=sample(s.X,cx),Y=sample(s.Y,cy);
  const p=v=>end===450?v.indexOf(Math.max(...v)):-1;
  const both=(x,y)=>Math.min(shape(x),shape(y));
  return {X,Y,dx,dy,cx,cy,filter,end,...summary(X,Y),px:p(X),py:p(Y),
   nom:end===450?both(s.X.slice(6,457),s.Y.slice(6,457)):-1,form:both(X,Y)};
 }
 function sweep(s,clocks){
  return clocks.map(({f,x,y})=>{
   const at=t=>read(s.X,x,Number(f),t)-read(s.Y,y,Number(f),t);
   const a=Math.abs(at(60))<=limit.level&&Math.abs((at(80)-at(40))/40)<=limit.slope;
   return (a?1:0)+(a&&Math.abs(at(0))<=limit.level?1:0);
  });
 }
 function csv(s,v){
  const rows=[['modelo','n','i','deltaX_ms','deltaY_ms','filtro','t_ms','tX_ms','tY_ms','X_uV','Y_uV','F_uV','Jx_ms','Jy_ms','reglaA','reglaB','forma_nominal','forma_medida','picoX_ms','picoY_ms']];
  for(let t=0;t<=v.end;t++)rows.push([s.modelo,s.n,s.i,v.dx,v.dy,v.filter,t,t+v.cx,t+v.cy,v.X[t],v.Y[t],v.X[t]-v.Y[t],s.Jx,s.Jy,+v.a,+v.b,v.nom,v.form,v.px,v.py]);
  return rows;
 }
 const api=Object.freeze({measure,sweep,csv,shape,limit});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.M130=api;
})(globalThis);
