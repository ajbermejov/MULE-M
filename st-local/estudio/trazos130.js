'use strict';
(function(){
 const stroke={X:'#0859b8',Y:'#b54713',F:'#00645b'};
 const fmt=(n,d=1)=>Number(n.toFixed(d));
 const line=(x,y,u,v,c,attr='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" ${attr}/>`;
 const text=(x,y,a,col='#405b70',align='middle',ex='')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${col}" ${ex}>${a}</text>`;
 function plot(el,q,mode,t,at){
  const narrow=el.clientWidth<540,W=Math.max(306,el.clientWidth||720),H=narrow?260:300;
  const left=49,right=W-19,top=27,base=H-34,showF=mode==='diff';
  const end=mode==='full'?q.end:80;
  const entries=showF?[['F',q.X.map((a,i)=>a-q.Y[i])]]:[['X',q.X],['Y',q.Y]];
  const vals=entries.flatMap(([k,a])=>a.slice(0,end+1));
  const lo=Math.min(0,...vals),hi=Math.max(0,...vals),span=Math.max(hi-lo,.02);
  const target=span/4.5,ord=10**Math.floor(Math.log10(target));
  const step=[1,2,2.5,5,10].find(a=>a*ord>=target)*ord;
  const ymin=Math.floor(lo/step)*step,ymax=hi>0?Math.ceil(hi/step)*step:lo===0?step:0;
  const X=j=>left+(right-left)*j/end,Y=a=>base-(base-top)*(a-ymin)/(ymax-ymin);
  const active=Math.min(t,end);
  const label=showF?tr('Diferencia entre las señales','Signal difference'):tr('Señales superpuestas','Overlaid signals');
  let s=`<title>${label} · 0–${end} ms</title><rect x="${X(40)}" y="${top}" width="${X(80)-X(40)}" height="${base-top}" fill="#e1f4ef"/>`;
  for(let i=0;i<12&&ymin+step*i<ymax+step/3;i++){
   const tick=ymin+i*step;
   s+=line(left,Y(tick),right,Y(tick),Math.abs(tick)<step/100?'#8497ab':'#dae4ea')+text(left-8,Y(tick)+4,dec(tick,[0,1,2,3,4,5,6].find(d=>Math.abs(step*10**d-Math.round(step*10**d))<1e-8)??7),'#3c566d','end');
  }
  for(const j of end===80?[0,20,40,60,80]:narrow?[0,60,180,300,450]:[0,60,120,180,240,300,360,450]){
   s+=line(X(j),top,X(j),base,j===60?'#33786d':'#d6e0e9','stroke-dasharray="3 4"')+text(X(j),base+18,j);
  }
  s+=text(left,15,showF?'X − Y (µV)':'µV','#435b70','start')+text(right,H-1,'ms','#435b70','end');
  for(const [k,v] of entries){
   const pts=v.slice(0,end+1).map((a,i)=>fmt(X(i))+','+fmt(Y(a),2)).join(' ');
   s+=`<polyline fill="none" stroke="${stroke[k]}" points="${pts}" stroke-linejoin="round" stroke-width="2.5" ${k==='Y'?'stroke-dasharray="7 4"':''}/>`;
   if(mode==='full'&&end===450){
    const j=k==='X'?q.px:q.py;
    s+=`<circle cx="${X(j)}" cy="${Y(v[j])}" r="4" fill="white" stroke="${stroke[k]}" stroke-width="2.4"/>`;
   }
  }
  s+=line(X(active),top,X(active),base,'#0b304c','stroke-width="1.25"');
  for(const [k,v] of entries)s+=`<circle cx="${X(active)}" cy="${Y(v[active])}" r="${k==='Y'?3:5}" fill="${stroke[k]}" stroke="white" stroke-width="1"/>`;
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);el.innerHTML=s;
  el.onclick=e=>{const box=el.getBoundingClientRect();at(Math.max(0,Math.min(end,Math.round(((e.clientX-box.left)*W/box.width-left)*end/(right-left)))))};
 }
 function map(el,p){
  const x=u=>41+(u+3)*13.2,y=v=>15+(6-v)*12;
  let s=`<title>${tr('Sonda en planta, posición','Probe in plan view, position')} ${p.i}</title>
   <rect x="41" y="15" width="237.6" height="144" fill="#f3f7fa" stroke="#bacedc"/>
   <rect x="${x(0)}" y="${y(4)}" width="158.4" height="96" fill="#d0e7e5" stroke="#44857f"/>
   <rect x="${x(0)}" y="${y(2)}" width="26.4" height="48" fill="#8bbeba"/>`;
  for(let k=-3;k<=15;k+=3)s+=line(x(k),15,x(k),159,'#fff')+text(x(k),174,k);
  for(let k=-6;k<=6;k+=3)s+=line(41,y(k),278.6,y(k),'#fff')+text(30,y(k)+4,k,'#405b70','end');
  s+=line(x(p.P[0]),y(p.P[1]),x(p.N[0]),y(p.N[1]),'#35516b','stroke-width="1.6" stroke-dasharray="4 3"');
  for(const a of ['P','N']){
   let [u,v]=p[a];
   s+=`<circle cx="${x(u)}" cy="${y(v)}" r="10" stroke="white" stroke-width="1.5" fill="${a==='P'?'#123458':'#7a3d67'}"/>`+text(x(u),y(v)+4,a,'white','middle','font-weight="700"');
  }
  el.innerHTML=s+text(303,190,'x (mm)','#405b70','end')+text(8,10,'y','#405b70');
 }
 window.Draw130={plot,map};
})();
