"use strict";
// Solo se recupera una selección pendiente en una recarga de la misma página y pestaña.
const pendingKey='mule-m.gx.reload.'+location.pathname;
function startingQuery(){
 const current=new URLSearchParams(location.search);
 try{
  const memo=JSON.parse(sessionStorage.getItem(pendingKey)||'null');
  if(memo)sessionStorage.removeItem(pendingKey);
  const nav=performance.getEntriesByType('navigation')[0];
  const reload=nav?nav.type==='reload':performance.navigation?.type===1;
  if(reload&&memo?.before===location.search+location.hash&&typeof memo.after==='string'){
   return new URLSearchParams(memo.after);
  }
 }catch{}
 return current;
}

const $=id=>document.getElementById(id), query=startingQuery(), en=query.get('lang')==='en', T=(es,eng)=>en?eng:es, lang=en?'en':'es', {rows,params}=ARCHIVO;
document.documentElement.lang=lang;
const sep=x=>en?String(x):String(x).replace('.',','), fmt=(x,n=3)=>sep(Number(x).toFixed(n)).replace('-','−'), signed=(x,n=5)=>(x>0?'+':'')+fmt(x,n), cl=x=>x<0?'neg':'pos', sign=x=>x<0?'−':x>0?'+':'0', color=x=>x<0?'#ab3a0c':'#006962';
const inApp=document.body.dataset.area==='app';
const view=(id)=>(inApp?'vasos.html':'laboratorio-gx.html')+'?lang='+lang+'&id='+id,web=(inApp?'estudio-gx.html':'vasos.html')+'?lang='+lang;
let recorded=location.search,selection=new URLSearchParams(),sliding=false;
function sectionLinks(){
 const dest=new URLSearchParams(selection);
 dest.set('lang',en?'es':'en');
 $('language').href='?'+dest+location.hash;
 const href='?'+selection+location.hash;
 if($('localLink'))$('localLink').href=href;
 if($('saveLocation'))$('saveLocation').href=href;
}
function indicateFailure(failed){
 let note=$('historyNotice');
 if(!note&&failed){
  note=document.createElement('p');
  note.id='historyNotice';
  note.className='note caution';
  note.setAttribute('role','status');
  note.textContent=T('El navegador ha limitado el historial. La dirección aún no coincide con la selección. ','Browser history is limited. The address does not yet match the selection. ');
  const link=document.createElement('a');
  link.id='saveLocation';
  link.textContent=T('Abrir la selección actual','Open the current selection');
  note.append(link);
  ($('metrics')||$('reading')).after(note);
  sectionLinks();
 }
 if(note)note.hidden=!failed;
}
function writeState(){
 const target='?'+selection;
 if(location.search!==target){
  try{history.replaceState(history.state,'',target+location.hash)}catch{}
 }
 recorded=location.search;
 indicateFailure(recorded!==target);
}
function restoreOnHistory(apply){
 window.addEventListener('popstate',()=>{
  if(recorded===location.search){sectionLinks();return}
  recorded=location.search;
  apply(new URLSearchParams(recorded));
 });
}
function bindSlider(control,refresh){
 let pointer=null;
 const finish=e=>{
  if(pointer===null||(e.pointerId!==undefined&&e.pointerId!==pointer))return;
  pointer=null;
  writeState();
 };
 control.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.button===0)pointer=e.pointerId;
 });
 control.oninput=e=>{
  // Las teclas y las ayudas de acceso pueden generar input sin change.
  sliding=pointer!==null;
  try{refresh(e)}finally{sliding=false}
 };
 control.onchange=writeState;
 window.addEventListener('pointerup',finish,true);
 window.addEventListener('pointercancel',finish,true);
 window.addEventListener('blur',finish);
}
function remember(fields){
 selection=new URLSearchParams({lang,...fields});
 sectionLinks();
 // El arrastre previsualiza cada muestra. El evento change confirma sin temporizador.
 if(!sliding)writeState();
}
window.addEventListener('pagehide',e=>{
 if(e.persisted||!selection.has('k')||location.search==='?'+selection)return;
 try{
  sessionStorage.setItem(pendingKey,JSON.stringify({before:location.search+location.hash,after:String(selection)}));
 }catch{}
});
window.addEventListener('hashchange',sectionLinks);
window.addEventListener('pageshow',sectionLinks);
function shell(app){
 document.title=(app?'05 · ':'')+T('Carga constante y microcirculación','Fixed charge and microcirculation')+' | MULE-M';
 $('mast').innerHTML=`<a class="skip" href="#main">${T('Ir al contenido','Skip to content')}</a><div class="mast"><div class="wrap"><div class="ident"><a class="brand" href="explorar.html?lang=${lang}"><img alt="" src="gx-local/web/m.svg">MULE-M</a><span class="up">${inApp?'1.12.1':'1.7.1'}</span></div><nav class="links">${app?`<a href="${inApp?'index.html#gradient':'explorar.html?lang='+lang}">${T('Experimentos','Experiments')}</a><a id="toStudy" href="${web}">${T('Estudio','Study')}</a><a href="#signals">${T('Señales','Signals')}</a>`:`<a href="${inApp?'explorar.html?lang='+lang:'research.html#gx-estudio'}">${T('Investigación','Research')}</a><a id="toLab" href="${view('c_capilar_7500')}">${T('Laboratorio','Laboratory')}</a><a href="#evidence">${T('Evidencia','Evidence')}</a>`}<a id="toData" href="${app?web:''}#data">${T('Datos','Data')}</a><a href="inicio-st.html?lang=${lang}">ST–T</a><a class="lang" id="language" lang="${en?'es':'en'}">${en?'ES':'EN'}</a></nav></div></div>`;
 sectionLinks();
 $('foot').innerHTML=`<div class="row"><span><svg class="mx-emblem" aria-hidden="true" width="26" viewBox="-1 -4 66 36"><path d="M2 23H11.6L15.2 29L20 -1L32 20.6L44 -1L48.8 29L52.4 23H62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>MULE-M · ${T('Cuaderno 123 · Simulaciones de investigación. Sin uso diagnóstico.','Study 123 · Research simulations. No diagnostic use.')}</span><a href="explorar.html?lang=${lang}">${T('Ambos estudios','Both studies')}</a><a href="#main">${T('Volver arriba','Back to top')} ↑</a></div>`;
}
const gridName={b:'1',c:'0.5',d:'0.5',s:'⅓',t:'⅓',VF:'0.5',VFdt:'0.5'};
const grid=g=>(g.startsWith('VF')?T('VF','FV'):T('EF','FE'))+' '+sep(gridName[g])+' mm · '+sep(['d','t','VFdt'].includes(g)?0.0125:0.025)+' ms';
const gridOrder=['b','c','d','s','t','VF','VFdt'];
const series=(law,g)=>rows.filter(r=>r.law===law&&r.grid===g).sort((a,b)=>a.H-b.H);
function flips(s,k){let res=[];s.forEach((v,i)=>{if(i>0&&v[k]*s[i-1][k]<0)res.push(sep(s[i-1].H)+'–'+sep(v.H))});return res}
const line=(x,y,X,Y,c='#c7d7dc',w=1,extra='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const label=(x,y,s,a='middle',c='#446474',size=12)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${size}">${s}</text>`;
function svg(w,h,body,alt){return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}">${body}</svg>`}
function graph(target,groups,k,sel,select,he=240){
 const box=$(target), W=Math.max(254,Math.floor(box.getBoundingClientRect().width)), H=he, left=54,right=W-13, bottom=H-35,top=16;
 const vals=groups.flatMap(s=>s.map(p=>p[k])),x=u=>left+(right-left)*(u-5.88)/4.24;
 let lo=Math.min(0,...vals),hi=Math.max(0,...vals),span=Math.max(hi-lo,0.00001);
 let q=Math.pow(10,Math.floor(Math.log10(span/4))),step=q*[1,2,2.5,5,10].find(i=>q*i>=span/4);
 let a=lo-step*0.36,b=hi+step*.48,y=v=>bottom-(v-a)*(bottom-top)/(b-a),body='';
 let digits=Math.max(0,Math.ceil(-Math.log10(step))+Number(!Number.isInteger(step/Math.pow(10,Math.floor(Math.log10(step))))));
 for(let j=Math.ceil(a/step);j*step<=b;j++){
  const v=j*step;
  body+=line(left,y(v),right,y(v),j?'#d7e2e5':'#557079',j?1:1.55)+label(left-8,y(v)+4,j?fmt(v,Math.min(digits,5)):'0','end')
 }
 for(let i=6;i<=10;i++)body+=label(x(i),H-13,sep(i));
 if(sel)body+=line(x(sel.H),top,x(sel.H),bottom,'#496773',1,'stroke-dasharray="4 4"');
 groups.forEach((s,j)=>{
 const path=s.map((r,i)=>(i?'L':'M')+x(r.H)+','+y(r[k])).join(' ');
 if(s.length>1)body+=`<path d="${path}" fill="none" stroke="${j?'#445ba0':'#057b75'}" stroke-linejoin="round" stroke-width="2.1" ${j?'stroke-dasharray="5 4"':''}/>`;
 s.forEach(r=>{
 let X=x(r.H),Y=y(r[k]);
 let title=grid(r.grid)+' · '+sep(r.H)+' mm · '+signed(r[k],6)+' mV·ms';
 if(sel?.id===r.id)body+=`<circle cx="${X}" cy="${Y}" r="8" fill="none" stroke="${color(r[k])}" stroke-width="1.8"/>`;
 body+=j?`<rect x="${X-3.6}" y="${Y-3.6}" width="7.2" height="7.2" stroke="white" fill="#445ba0"><title>${title}</title></rect>`:`<circle cx="${X}" cy="${Y}" r="4.9" fill="${color(r[k])}" stroke="white" stroke-width="1.25"><title>${title}</title></circle>`;
 if(select)body+=`<circle class="dot" data-h="${r.H}" cx="${X}" cy="${Y}" r="12" fill="transparent"><title>${title}</title></circle>`;
 })
 })
 box.innerHTML=svg(W,H,body,T('Área bipolar según altura del casquete. Valores en la tabla.','Bipolar area by cap height. Values in the table.'));
 if(select){
  // Con varios marcadores superpuestos se elige el centro más cercano en la pantalla.
  const markers=Array.from(box.querySelectorAll('[data-h]'),el=>({
   el,h:Number(el.dataset.h),text:el.querySelector('title').textContent
  }));
  function nearest(e){
   let best=null,dist=Infinity;
   for(const marker of markers){
    const rect=marker.el.getBoundingClientRect();
    const d=Math.hypot(rect.left+rect.width/2-e.clientX,rect.top+rect.height/2-e.clientY);
    if(d<dist){dist=d;best=marker}
   }
   return best;
  }
  for(const marker of markers){
   const el=marker.el,title=el.querySelector('title');
   el.onpointermove=e=>{
    const value=nearest(e).text;
    if(title.textContent!==value)title.textContent=value;
   };
   el.onclick=e=>select((e.clientX||e.clientY?nearest(e):marker).h);
  }
 }
}
const opts=(xs,v)=>xs.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${t}</option>`).join('');
const windows=()=>({G:T('Ciclo completo','Full beat'),G45:T('Ciclo completo','Full beat'),G90:T('Ciclo completo','Full beat'),toRT:T('Hasta la última RT90','To last RT90'),to400:'0 – 400 ms',to450:'0 – 450 ms',after6:'6 – 800 ms'});
const atD=d=>d===60?'G':'G'+d;
function polar(d,h,wide=false){
 const w=wide?500:320,y=wide?142:61,R=wide?87:38,cx=w/2,k=1.47;
 const L=cx-R+h/20*R,hh=Math.sqrt(R*R-(cx-L)**2),dark=wide?'#d6ebed':'#416170',mark=wide?'#ffba80':'#a94314';
 const A=wide?cx-202:cx-d*k,B=w-A;
 let b=`<defs><radialGradient id="tissue" cx="33%" cy="28%" r="74%"><stop stop-color="#b6e5df"/><stop offset="1" stop-color="#40988f"/></radialGradient><clipPath id="tissueClip"><circle cx="${cx}" cy="${y}" r="${R}"/></clipPath></defs>`;
 if(wide)for(let i=0;i<5;i++)b+=`<ellipse cx="250" cy="142" rx="${105+i*25}" ry="${95+i*7}" fill="none" stroke="#528096" stroke-dasharray="2 5" opacity=".8"/>`;
 b+=`<circle cx="${cx}" cy="${y}" r="${R}" fill="url(#tissue)"/><g clip-path="url(#tissueClip)">`;
 if(wide){
  for(let i=-5;i<=5;i++){
    const Y=y+i*19;
    let p=`M140 ${Y} Q195 ${Y+14} 237 ${Y+1} T364 ${Y-2}`;
    b+=`<path d="${p}" fill="none" stroke="#255e68" stroke-width="6.8"/><path d="${p}" fill="none" stroke="#abdbd5" stroke-width="3.2"/>`
  }
  for(let i=0;i<7;i++)b+=`<path d="M${188+i*20} 215 q-18 -47 1 -76 t-1 -70" stroke="#215760" stroke-width="1.8" opacity=".6" fill="none"/>`
 }
 b+=`<rect x="${cx-R-1}" width="${L-cx+R+1}" y="${y-R}" height="${2*R}" fill="#fdaa68" opacity=".98"/></g>`+line(L,y-hh,L,y+hh,'#fff1c8',1.5)+line(A,y,B,y,wide?'#e1f3f0':'#234555',1,'stroke-dasharray="4 4"');
 for(let i of [A,B])b+=`<circle cx="${i}" cy="${y}" r="${wide?6:4}" fill="${dark}"/>`+label(i,y-13,(i===A?'−':'+')+d,'middle',dark,wide?15:12);
 if(wide)b+=line(193,104,121,54,mark,1.3)+line(121,54,39,54,mark)+label(39,44,T('Estímulo','Stimulus'),'start',mark,15)+line(287,169,353,230,dark)+line(353,230,460,230,dark)+label(460,250,T('Vasos y pared','Vessel walls'),'end',dark,15)+label(40,251,'−X','start','#b5d5d9',14)+label(460,42,'+X','end','#b5d5d9',14);
 else b+=label(cx,119,T('Radio 20 mm','Radius 20 mm'),'middle',dark,11)+label(7,15,'−X','start',dark,11)+label(313,15,'+X','end',dark,11);
 return svg(w,wide?277:126,b,T('Corte esquemático de la esfera con estímulo en −X','Schematic sphere section with a stimulus on −X'))
}
