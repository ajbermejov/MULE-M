(()=>{
'use strict';
if(window.top!==window.self)return;
const version='1.19.0';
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

function showCellViews(show){
 const button=nav.querySelector('.cell-disclosure');
 const views=nav.querySelector('#cell-views');
 button.setAttribute('aria-expanded',String(show));
 views.hidden=!show;
}
function syncCellViews(){
 const heading=nav.querySelector('.cell-heading.current');
 if(!heading)return;
 heading.closest('details').open=true;
 showCellViews(true);
 const view=location.hash==='#celula-profiles'?'profiles':'isolated';
 for(const link of nav.querySelectorAll('#cell-views a')){
  if(link.dataset.cellView===view)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 revealCurrent();
}
function openMenu(open){
 const opening=open&&!expanded;
 expanded=open;
 page.classList.toggle('mm-open',open);
 launch.setAttribute('aria-expanded',String(open));
 nav.hidden=!open;shade.hidden=!open||!mobile.matches;
 launch.textContent=open?'Laboratory':'☰  Laboratory';
 launch.title=open?'Hide navigation':'Show navigation';
 launch.setAttribute('aria-label','Laboratory · '+launch.title);
 if(opening){
  const group=nav.querySelector('[aria-current]')?.closest('details');
  for(let d=group;d;d=d.parentElement?.closest('details'))d.open=true;
  if(nav.querySelector('.cell-heading.current'))showCellViews(true);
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
 const items=[launch,...nav.querySelectorAll('summary,a[href],button')].filter(el=>el.getClientRects().length&&(!el.checkVisibility||el.checkVisibility()));
 const at=items.indexOf(root.activeElement);
 if(!items.length)return;
 e.preventDefault();
 const next=at<0?0:(at+(e.shiftKey?-1:1)+items.length)%items.length;
 items[next].focus();
},true);
nav.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 if(mobile.matches)dismiss();
 if(lab&&link.dataset.cellView)showCellViews(true);
});
mobile.addEventListener('change',()=>openMenu(!mobile.matches&&!folded));
function populate(){
 const query=new URLSearchParams(location.search);
 const lng='en', lang='?lang='+lng, hash=location.hash;
 if(lab&&(hash==='#celula'||hash==='#celula-profiles')&&nav.querySelector('.cell-heading.current')){
  syncCellViews();
  return;
 }
 node.lang=lng;
 nav.setAttribute('aria-label','Laboratory and resources');
 shade.setAttribute('aria-label','Close');
 const previous=nav.scrollTop;
 const wasOpen=new Set([...nav.querySelectorAll('details[open]')].map(d=>d.id));
 const focusedId=root.activeElement?.id;
 nav.replaceChildren();
 const mast=element('div','',nav);mast.className='signature';
 const brand=element('a','All 20 modules',mast);
 brand.href=base+'index.html?lang=en#modules';
 const directory=element('div','',mast);
 const start=element('a','Lab home',directory);
 start.href=base+'index.html';
 directory.append(' / ');
 const lesson=window.muleLesson?.context();
 const science=element('a',lesson?'← '+lesson[0]:'Science site',directory);
 science.href=lesson?lesson[1]:new URL('https://mule-m.org/index.html',new URL(base, location.href)).href;
 science.title='MULE-M science website';
 science.referrerPolicy='no-referrer';
 science.className='mx-science';
 if(lesson)science.dataset.returnLink='';
 start.style.fontSize=science.style.fontSize='14px';
 element('div','Multiscale Laboratory for Electrocardiology – Modeling',mast).lang='en';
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
 const pos=lab?Math.max(0,numbers.indexOf(hash==='#celula-profiles'?'celula':hash.slice(1))):-1;
 [0,6,10,16].forEach((lo,k)=>{
  const hi=[6,10,16,20][k],fmt=i=>String(i).padStart(2,'0');
  const sec=section('g'+k,groupNames[k],fmt(lo+1)+'–'+fmt(hi),home&&hash==='#modules');
  if(lo===0){
   const heading=element('div','',sec);
   heading.className='cell-heading'+(pos===0?' current':'');
   const url=lab?'':'laboratorio.html'+lang;
   const parent=item(heading,url+'#celula',names[0],false,'01');
   parent.id='cell-heading-link';
   parent.dataset.cellView='isolated';
   const button=element('button','',heading);
   button.id='cell-disclosure';
   button.className='cell-disclosure';
   button.type='button';
   button.setAttribute('aria-label','Cardiac cell views');
   button.setAttribute('aria-controls','cell-views');
   const views=element('div','',sec);
   views.id='cell-views';
   views.setAttribute('role','group');
   views.setAttribute('aria-labelledby',parent.id);
   for(const [view,label] of [['isolated','Isolated action potential'],['profiles','Cell profiles and 12-lead ECG']]){
    const link=item(views,url+(view==='profiles'?'#celula-profiles':'#celula'),label);
    link.id='cell-link-'+view;
    link.dataset.cellView=view;
   }
   button.onclick=()=>showCellViews(views.hidden);
   showCellViews(pos===0);
   if(pos===0)syncCellViews();
  }
  for(let i=Math.max(1,lo);i<hi;i++)item(sec,(lab?'':'laboratorio.html'+lang)+'#'+numbers[i],names[i],i===pos,fmt(i+1));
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
 item(vg,'vasos.html?lang=en','Fixed charge',file==='vasos.html');
 const phys=section('phys','Pathophysiology');
 item(phys,'st.html?lang=en&view=tissue','ST–T tissue and gradients',file==='st.html'&&query.get('view')==='tissue');
 item(phys,'fisiopatologia.html'+lang,'Transient ischemia',file==='fisiopatologia.html');
 item(phys,'staff/index.html'+lang,'Local STAFF III viewer',staff);
 item(phys,'brugada.html'+lang,'Brugada pattern',file==='brugada.html');
 item(phys,'tv.html'+lang,'Ventricular tachycardia',file==='tv.html');
 const res=section('research','Research');
 res.append(vg,phys);
 const recovery=section('recovery','Repolarization');
 const compare=section('comparison','Model comparisons');
 res.append(recovery,compare);
 item(recovery,'explorar.html?lang=en','ST–T and Gₓ overview',file==='explorar.html');
 item(recovery,'explorar130.html?lang=en&caso=2','Study 130, move the probe',file==='explorar130.html');
 item(recovery,'st.html?lang=en','ST–T measurement',file==='st.html'&&(!query.has('view')||query.get('view')==='measure'));
 item(recovery,'st.html?lang=en&view=validation','ST–T validation',file==='st.html'&&query.get('view')==='validation');
 item(compare,'identificabilidad.html'+lang,'Identifiability',file==='identificabilidad.html'&&query.get('mode')!=='cell');
 item(compare,'identificabilidad.html'+lang+'&mode=cell','Cell profiles (standalone)',file==='identificabilidad.html'&&query.get('mode')==='cell');
 item(compare,'investigacion.html'+lang,'Bounds and sensitivity',file==='investigacion.html');
 const curveLink=item(compare,'l-curve.html','Noise and the L-curve ↗');
 curveLink.target='_blank';
 curveLink.rel='noopener noreferrer';
 curveLink.setAttribute('aria-label','Noise and the L-curve (new tab)');
 const sodiumLink=item(compare,'sodium.html','Sodium identifiability ↗');
 sodiumLink.target='_blank';
 sodiumLink.rel='noopener noreferrer';
 sodiumLink.setAttribute('aria-label','Sodium identifiability (new tab)');
 item(recovery,'apd-islands.html'+lang,'APD islands and layers',file==='apd-islands.html');
 const doc=section('docs','Documentation','',home);
 const anchor=(sect,id,en)=>item(sect,(home?'':'index.html'+lang)+'#'+id,en,home&&hash==='#'+id);
 anchor(compare,'weights','RMSE sensitivity');
 anchor(compare,'experiment','Surface map');
 if([vg,phys,recovery,compare].some(d=>d.open))res.open=true;
 anchor(doc,'anatomy','Overview');
 anchor(doc,'books','Books and downloads');
 item(doc,'guia.html'+'#reading-en','Exercise guide',file==='guia.html');
 anchor(doc,'method','Method');
 anchor(doc,'sources','References');
 anchor(doc,'privacy','Privacy and licenses');
 const note=element('footer','MULE-M '+version,nav);
 note.insertAdjacentHTML('afterbegin',"<svg class=\"mx-emblem\" aria-hidden=\"true\" width=\"26\" viewBox=\"-1 -4 66 36\"><path d=\"M2 23H11.6L15.2 29L20 -1L32 20.6L44 -1L48.8 29L52.4 23H62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>");
 element('div','Alejandro Bermejo, M.D.',note);
 element('div','Teaching and research. No clinical use.',note);
 openMenu(hash==='#modules'&&home?true:(expanded??(!mobile.matches&&!folded)));
 nav.scrollTop=previous;
 if(focusedId)root.getElementById(focusedId)?.focus({preventScroll:true});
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
