(()=>{
'use strict';
if(window.top!==window.self)return;
const version='1.7.0',pilot=version==='1.7.0';
const file=location.pathname.split('/').pop()||'index.html';
const staff=/\/staff\/(?:index\.html)?$/.test(location.pathname);
const base=staff?'../':'./';
const lab=file==='laboratorio.html';
const home=!staff&&file==='index.html';
const page=document.documentElement;
const mobile=matchMedia('(max-width: 1239px)');
const node=document.createElement('div');
node.id='mm-navigation';
const root=node.attachShadow({mode:'open'});
function element(type,txt,parent){
 const e=document.createElement(type);
 if(txt)e.textContent=txt;
 if(parent)parent.append(e);
 return e;
}
const css=element('link','',root);css.rel='stylesheet';css.href=base+'mule/menu.css';
const bar=element('div','',root);bar.className='rail';
const launch=element('button','',bar);launch.type='button';launch.className='launch';launch.setAttribute('aria-controls','mmnav');
const nav=element('nav','',bar);nav.id='mmnav';
const shade=element('button','',root);shade.className='shade';shade.tabIndex=-1;
const numbers=['celula','tejido','bidominio','torso','ecg','integracion','corazon','torax','multiescala','bidominio3d','validacion','optimizacion','personalizacion','imagenes','validacion3d','optimizacion3d','clinica','multicentrica','prospectiva','internacional'];
const names=[
 ['Célula cardíaca','Cardiac cell'],['Propagación tisular','Tissue propagation'],['Bidominio','Bidomain'],['Potenciales del torso','Torso potentials'],['Doce derivaciones','Twelve leads'],['ECG integrado','Integrated ECG'],
 ['Corazón 3D','3D heart'],['Corazón y tórax','Heart and thorax'],['Integración multiescala','Multiscale integration'],['Bidominio 3D','3D bidomain'],
 ['ECG medido','Measured ECG'],['Optimización','Optimisation'],['Personalización','Personalisation'],['Anatomía por imagen','Imaging anatomy'],['Evaluación individual','Individual assessment'],['Ajuste en 3D','3D fitting'],
 ['ECG pareados','Paired ECGs'],['Centros simulados','Simulated centres'],['Registro simulado','Simulated registry'],['Países simulados','Simulated countries']];
const groupNames=[['Fundamentos','Foundations'],['Corazón y torso','Heart and torso'],['Ajuste y evaluación','Fitting and assessment'],['Estudios','Study design']];
let english=false,expanded,folded=false;
try{folded=sessionStorage.getItem('mule-narrow')==='1'}catch{}
function tr(es,en){return english?en:es}
function openMenu(open){
 expanded=open;
 page.classList.toggle('mm-open',open);
 launch.setAttribute('aria-expanded',String(open));
 nav.hidden=!open;shade.hidden=!open||!mobile.matches;
 launch.textContent=(open?'‹  ':'☰  ')+tr('Navegación','Navigation');
 launch.title=open?tr('Ocultar navegación','Hide navigation'):tr('Mostrar navegación','Show navigation');
 launch.setAttribute('aria-label',launch.title);
 if(!mobile.matches){folded=!open;try{sessionStorage.setItem('mule-narrow',folded?'1':'0')}catch{}}
}
launch.onclick=()=>openMenu(!expanded);
shade.onclick=()=>{openMenu(false);launch.focus()};
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded){e.preventDefault();openMenu(false);launch.focus()}});
nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)openMenu(false)});
mobile.addEventListener('change',()=>openMenu(!mobile.matches&&!folded));
function populate(){
 const query=new URLSearchParams(location.search);
 english=file==='guia.html'?(/-en$/.test(location.hash)||(!location.hash&&query.get('lang')==='en')):page.lang.startsWith('en');
 const lng=english?'en':'es', lang='?lang='+lng, hash=location.hash;
 node.lang=lng;
 nav.setAttribute('aria-label',tr('Laboratorio y recursos','Laboratory and resources'));
 shade.setAttribute('aria-label',tr('Cerrar','Close'));
 const previous=nav.scrollTop;
 const wasOpen=new Set([...nav.querySelectorAll('details[open]')].map(d=>d.id));
 nav.replaceChildren();
 const mast=element('div','',nav);mast.className='signature';
 const brand=element('a','MULE-M',mast);brand.href=base+'laboratorio.html'+lang+'#torax';
 element('span',version,mast);
 element('div','Multiscale Laboratory for Electrocardiology – Modelling',mast).lang='en';
 element('small','Alejandro Bermejo',mast);
 const section=(id,title,badge,defaultOpen=false)=>{
  const d=element('details','',nav);d.id=id;
  const summary=element('summary',title,d);
  if(badge)element('small',badge,summary);
  d.open=defaultOpen||wasOpen.has(id);
  return d;
 };
 function item(d,url,es,en,active=false,num=''){
  const link=element('a','',d);link.href=url.startsWith('#')?url:base+url;
  if(num)element('b',num,link);
  element('span',tr(es,en),link);
  if(active){link.setAttribute('aria-current','page');d.open=true}
  return link;
 }
 element('p',tr('Módulos','Modules'),nav);
 const pos=lab?Math.max(0,numbers.indexOf(hash.slice(1))):-1;
 [0,6,10,16].forEach((lo,k)=>{
  const hi=[6,10,16,20][k],fmt=i=>String(i).padStart(2,'0');
  const sec=section('g'+k,tr(...groupNames[k]),fmt(lo+1)+'–'+fmt(hi),home&&hash==='#modules');
  for(let i=lo;i<hi;i++)item(sec,(lab?'':'laboratorio.html'+lang)+'#'+numbers[i],...names[i],i===pos,fmt(i+1));
 });
 element('p',tr('Laboratorios','Laboratories'),nav);
 const vg=section('vg',tr('Gradiente ventricular','Ventricular gradient'));
 const svg=file==='svg.html',ord=file==='ord.html';
 item(vg,'svg.html'+lang+'&mode=prescribed&geo=ball&case=flat','Áreas uniformes','Uniform areas',svg&&query.get('mode')!=='coupled');
 item(vg,'svg.html'+lang+'&mode=coupled&geo=ball&case=hidden&compare=simple','Tejido acoplado','Coupled tissue',svg&&query.get('mode')==='coupled');
 item(vg,'svg-replay.html'+lang+'&lambda=1&act=fwd&H=0&control=plateau','Meseta y APD90','Plateau and APD90',file==='svg-replay.html');
 item(vg,'ord.html'+lang,'O’Hara–Rudy','O’Hara–Rudy',ord&&!['#pairs','#gkr'].includes(hash));
 item(vg,'ord.html'+lang+'#gkr','Gradiente de GKr','GKr gradient',ord&&hash==='#gkr');
 item(vg,'ord.html'+lang+'#pairs','Comparación de 88 pares','88 paired comparisons',ord&&hash==='#pairs');
 const phys=section('phys',tr('Fisiopatología ventricular','Ventricular pathophysiology'),'',lab&&pos===7);
 item(phys,'fisiopatologia.html'+lang,'Isquemia transitoria','Transient ischaemia',file==='fisiopatologia.html');
 item(phys,'staff/index.html'+lang,'Visor local de STAFF III','Local STAFF III viewer',staff);
 if(pilot){
  item(phys,'brugada.html'+lang,'Patrón de Brugada','Brugada pattern',file==='brugada.html');
  item(phys,'tv.html'+lang,'Taquicardia ventricular','Ventricular tachycardia',file==='tv.html');
 }
 const res=section('research',tr('Investigación','Research'));
 item(res,'identificabilidad.html'+lang,'Identificabilidad','Identifiability',file==='identificabilidad.html'&&query.get('mode')!=='cell');
 item(res,'identificabilidad.html'+lang+'&mode=cell','Perfiles celulares y ECG','Cell profiles and ECG',file==='identificabilidad.html'&&query.get('mode')==='cell');
 item(res,'investigacion.html'+lang,'Cotas y sensibilidad','Bounds and sensitivity',file==='investigacion.html');
 const doc=section('docs',tr('Documentación','Documentation'),'',home);
 const anchor=(sect,id,es,en)=>item(sect,(home?'':'index.html'+lang)+'#'+id,es,en,home&&hash==='#'+id);
 anchor(res,'weights','Sensibilidad del RMSE','RMSE sensitivity');
 anchor(res,'experiment','Mapa de superficie','Surface map');
 anchor(doc,'anatomy','Presentación','Overview');
 anchor(doc,'books','Libros y cuadernos','Books and workbooks');
 item(doc,'guia.html'+(english?'#reading-en':'#reading'),'Guía de prácticas','Exercise guide',file==='guia.html');
 anchor(doc,'method','Método','Method');
 anchor(doc,'sources','Referencias','References');
 anchor(doc,'privacy','Privacidad y licencias','Privacy and licences');
 element('footer',tr('Docencia e investigación. Sin uso clínico.','Teaching and research. No clinical use.'),nav);
 openMenu(hash==='#modules'&&home?true:(expanded??(!mobile.matches&&!folded)));
 nav.scrollTop=previous;
 const cur=nav.querySelector('[aria-current]');
 if(cur&&expanded&&cur.getBoundingClientRect().bottom>innerHeight-8)nav.scrollTop+=cur.getBoundingClientRect().bottom-innerHeight+28;
}
function mount(){
 if(!node.isConnected)document.body.prepend(node);
 page.classList.add('mm-shell');
 if(lab)page.classList.add('mm-lab');
 if(home)page.classList.add('mm-overview');
 populate();
}
css.onload=()=>{if(node.isConnected)mount()};
document.body.prepend(node);
if(css.sheet)mount();
new MutationObserver(()=>{if(node.isConnected)populate()}).observe(page,{attributes:true,attributeFilter:['lang']});
window.addEventListener('hashchange',populate);
window.addEventListener('pageshow',populate);
window.addEventListener('popstate',()=>requestAnimationFrame(populate));
})();
