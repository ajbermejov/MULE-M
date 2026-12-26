(()=>{
'use strict';
if(window.top!==window.self)return;
const version='1.8.0',pilot=version==='1.8.0';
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
const names=["Cardiac cell", "Tissue propagation", "Bidomain", "Torso potentials", "Twelve leads", "Integrated ECG", "3D heart", "Heart and thorax", "Multiscale integration", "3D bidomain", "Measured ECG", "Optimization", "Personalization", "Imaging anatomy", "Individual assessment", "3D fitting", "Paired ECGs", "Simulated centers", "Simulated registry", "Simulated countries"];
const groupNames=["Foundations", "Heart and torso", "Fitting and assessment", "Study design"];
let expanded,folded=false;
try{folded=sessionStorage.getItem('mule-narrow')==='1'}catch{}

function openMenu(open){
 const opening=open&&!expanded;
 expanded=open;
 page.classList.toggle('mm-open',open);
 launch.setAttribute('aria-expanded',String(open));
 nav.hidden=!open;shade.hidden=!open||!mobile.matches;
 launch.textContent=(open?'‹  ':'☰  ')+'Navigation';
 launch.title=open?'Hide navigation':'Show navigation';
 launch.setAttribute('aria-label',launch.title);
 if(opening){
  const group=nav.querySelector('[aria-current]')?.closest('details');
  if(group&&!group.open)group.open=true;
  revealCurrent();
 }
 if(!mobile.matches){folded=!open;try{sessionStorage.setItem('mule-narrow',folded?'1':'0')}catch{}}
}
function revealCurrent(){
 if(!expanded||nav.hidden)return;
 const cur=nav.querySelector('[aria-current]');
 if(!cur||!cur.getClientRects().length)return;
 const box=nav.getBoundingClientRect(),row=cur.getBoundingClientRect();
 if(row.top<box.top+8)nav.scrollTop+=row.top-box.top-12;
 else if(row.bottom>box.bottom-8)nav.scrollTop+=row.bottom-box.bottom+12;
}
function dismiss(){openMenu(false);launch.focus({preventScroll:true})}
launch.onclick=()=>{
 openMenu(!expanded);
 if(mobile.matches)launch.focus({preventScroll:true});
};
shade.onclick=dismiss;
document.addEventListener('keydown',e=>{
 if(!expanded||e.defaultPrevented||e.isComposing)return;
 if(e.key==='Escape'&&(mobile.matches||root.activeElement)){
  e.preventDefault();dismiss();return;
 }
 if(!mobile.matches||e.key!=='Tab'||e.ctrlKey||e.altKey||e.metaKey)return;
 const items=[launch,...nav.querySelectorAll('summary,a[href]')].filter(el=>el.getClientRects().length&&(!el.checkVisibility||el.checkVisibility()));
 const at=items.indexOf(root.activeElement);
 if(!items.length)return;
 e.preventDefault();
 const next=at<0?0:(at+(e.shiftKey?-1:1)+items.length)%items.length;
 items[next].focus();
},true);
nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)openMenu(false)});
mobile.addEventListener('change',()=>openMenu(!mobile.matches&&!folded));
function populate(){
 const query=new URLSearchParams(location.search);
 const lng='en', lang='?lang='+lng, hash=location.hash;
 node.lang=lng;
 nav.setAttribute('aria-label','Laboratory and resources');
 shade.setAttribute('aria-label','Close');
 const previous=nav.scrollTop;
 const wasOpen=new Set([...nav.querySelectorAll('details[open]')].map(d=>d.id));
 nav.replaceChildren();
 const mast=element('div','',nav);mast.className='signature';
 const brand=element('a','MULE-M',mast);brand.href=base+'laboratorio.html'+lang+'#torax';
 element('span',version,mast);
 element('div','Multiscale Laboratory for Electrocardiology – Modeling',mast).lang='en';
 element('small','Alejandro Bermejo',mast);
 const section=(id,title,badge,defaultOpen=false)=>{
  const d=element('details','',nav);d.id=id;
  const summary=element('summary',title,d);
  if(badge)element('small',badge,summary);
  d.open=defaultOpen||wasOpen.has(id);
  return d;
 };
 function item(d,url,en,active=false,num=''){
  const link=element('a','',d);link.href=url.startsWith('#')?url:base+url;
  if(num)element('b',num,link);
  element('span',en,link);
  if(active){link.setAttribute('aria-current','page');d.open=true}
  return link;
 }
 element('p','Modules',nav);
 const pos=lab?Math.max(0,numbers.indexOf(hash.slice(1))):-1;
 [0,6,10,16].forEach((lo,k)=>{
  const hi=[6,10,16,20][k],fmt=i=>String(i).padStart(2,'0');
  const sec=section('g'+k,groupNames[k],fmt(lo+1)+'–'+fmt(hi),home&&hash==='#modules');
  for(let i=lo;i<hi;i++)item(sec,(lab?'':'laboratorio.html'+lang)+'#'+numbers[i],names[i],i===pos,fmt(i+1));
 });
 element('p','Laboratories',nav);
 const vg=section('vg','Ventricular gradient');
 const svg=file==='svg.html',ord=file==='ord.html';
 item(vg,'svg.html'+lang+'&mode=prescribed&geo=ball&case=flat','Uniform areas',svg&&query.get('mode')==='prescribed');
 item(vg,'svg.html'+lang+'&mode=coupled&geo=ball&case=hidden&compare=simple','Coupled tissue',svg&&query.get('mode')!=='prescribed');
 item(vg,'svg-replay.html'+lang+'&lambda=1&act=fwd&H=0&control=plateau','Plateau and APD90',file==='svg-replay.html');
 item(vg,'ord.html'+lang,'O’Hara–Rudy',ord&&!['#pairs','#gkr'].includes(hash));
 item(vg,'ord.html'+lang+'#gkr','GKr gradient',ord&&hash==='#gkr');
 item(vg,'ord.html'+lang+'#pairs','88 paired comparisons',ord&&hash==='#pairs');
 const phys=section('phys','Ventricular pathophysiology','',lab&&pos===7);
 item(phys,'fisiopatologia.html'+lang,'Transient ischemia',file==='fisiopatologia.html');
 item(phys,'staff/index.html'+lang,'Local STAFF III viewer',staff);
 if(pilot){
  item(phys,'brugada.html'+lang,'Brugada pattern',file==='brugada.html');
  item(phys,'tv.html'+lang,'Ventricular tachycardia',file==='tv.html');
 }
 const res=section('research','Research');
 item(res,'identificabilidad.html'+lang,'Identifiability',file==='identificabilidad.html'&&query.get('mode')!=='cell');
 item(res,'identificabilidad.html'+lang+'&mode=cell','Cell profiles and ECG',file==='identificabilidad.html'&&query.get('mode')==='cell');
 item(res,'investigacion.html'+lang,'Bounds and sensitivity',file==='investigacion.html');
 const doc=section('docs','Documentation','',home);
 const anchor=(sect,id,en)=>item(sect,(home?'':'index.html'+lang)+'#'+id,en,home&&hash==='#'+id);
 anchor(res,'weights','RMSE sensitivity');
 anchor(res,'experiment','Surface map');
 anchor(doc,'anatomy','Overview');
 anchor(doc,'books','Books and workbooks');
 item(doc,'guia.html'+'#reading-en','Exercise guide',file==='guia.html');
 anchor(doc,'method','Method');
 anchor(doc,'sources','References');
 anchor(doc,'privacy','Privacy and licenses');
 element('footer','Teaching and research. No clinical use.',nav);
 openMenu(hash==='#modules'&&home?true:(expanded??(!mobile.matches&&!folded)));
 nav.scrollTop=previous;
 revealCurrent();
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
