(()=>{
'use strict';
if(window.top!==window.self)return;
const version='1.21.6';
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
const css=element('link','',root);css.rel='stylesheet';css.href=base+'mule/menu.css?v=6807f3fcf22f';
const bar=element('div','',root);bar.className='rail';
const launch=element('button','',bar);launch.type='button';launch.className='launch';launch.setAttribute('aria-controls','mmnav');
const nav=element('nav','',bar);nav.id='mmnav';
const shade=element('button','',root);shade.className='shade';shade.tabIndex=-1;
const numbers=['celula','tejido','bidominio','torso','ecg','integracion','corazon','torax','multiescala','bidominio3d','validacion','optimizacion','personalizacion','imagenes','validacion3d','optimizacion3d','clinica','multicentrica','prospectiva','internacional'];
const names=["Cardiac cell", "Tissue propagation", "Bidomain", "Torso potentials", "Twelve leads", "Integrated ECG", "3D heart", "Heart and thorax", "Multiscale integration", "3D bidomain", "Measured ECG", "Optimization", "Personalization", "Image-based anatomy", "Individual assessment", "3D fitting", "Paired prediction errors", "Simulated centers", "Simulated registry", "Simulated countries"];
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
function citationGroup(a){
 return a.context==='Current release'?0:a.id.startsWith('lab-')?1:2
}
function makeIndex(records){
 const norm=s=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
  .replace(/\b(?:(?:https?:\/\/)?(?:dx\.)?doi\.org\/|doi\s*:\s*)/g,' doi ')
  .replace(/\b(?:https?:\/\/)?pubmed\.ncbi\.nlm\.nih\.gov\//g,' pubmed ')
  .replace(/\b(?:https?:\/\/)?(?:www\.)?ncbi\.nlm\.nih\.gov\/pubmed\//g,' pubmed ')
  .replace(/\b(pmid|pubmed|doi)(?=\d)/g,'$1 ')
  .replace(/\bstaff[\s_-]*(?:iii|3)\b/g,'staff iii')
  .replace(/\bv\s*(?=\d+\.\d+\.\d+\b)/g,'')
  .replace(/[’'ʼ]/g,'').replace(/[μµ]/g,'u').replace(/[φϕ]/g,'phi ').replace(/λ/g,' lambda ').replace(/β/g,' beta ').replace(/τ/g,' tau ')
  .replace(/\bg[\s_-]+kr\b/g,'gkr').replace(/\bg[\s_-]+x\b/g,'gx').replace(/\bi[\s_-]+na\b/g,'ina')
  .replace(/\bm(?:odule|odulo)[ ]?0?([1-9]|1\d|20)\b/g,'module $1').replace(/\b(guide|guia|module) (\d)\b/g,'$1 0$2')
  .replace(/\bptb[\s‐‑‒–—_-]*xl\b/g,'ptbxl').replace(/\b3[\s-]+d\b/g,'3d')
  .replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)(mm|ms|mv|uv|hz|db)\b/g,'$1 $2')
  .replace(/\b(guia|guias|guides)\b/g,'guide').replace(/\bmodulo\b/g,'module').replace(/\bexperimento\b/g,'experiment')
  .replace(/\blocalisation\b/g,'localization').replace(/\bwave[\s-]+front\b/g,'wavefront')
  .replace(/(?<!\d)\.|\.(?!\d)|[^\p{L}\d.]+/gu,' ').trim().replace(/\s+/g,' ')
 const words=s=>s.split(' ').filter(v=>v&&!/^(the|a|an|in|of|for|and|to|on|el|la|los|las|un|una|de|del|y|en|al|para|por|desde|con|with|from|by)$/.test(v))
 const rows=records.map(([id,type,n,title,aliases,web,local,kind,context,hint],pos)=>{
  const fields=[...new Set([title,...aliases].map(norm))]
  return {id,type,n,title,web,local:local||web,kind,context,hint,pos,fields,tokens:new Set(fields.flatMap(s=>s.split(' ')))}
 })
 function unique(list){
  const seen=new Set()
  return list.filter(a=>{
   const key=a.web.replace(/^sodium\.html#pacing$/,'sodium.html')+'|'+(a.kind==='sample'?'open':'visit')
   if(seen.has(key))return false
   seen.add(key);return true
  })
 }
 const byId=new Map(rows.map(r=>[r.id,r]))
 function find(raw){
  if(raw.length>160||/[<>]/.test(raw))return []
  let query=raw;
  try{query=decodeURIComponent(query)}catch{}
  if(/\b(?:doi\.org|ncbi\.nlm\.nih\.gov)\//i.test(query))query=query.replace(/[?#].*$/,'');
  query=query.replace(/\bMULE-M-GitHub-Pages\.zip\b/gi,/\d+\.\d+\.\d+/.test(query)?'ZIP':'current ZIP');
  const text=norm(query.replace(/[\u200b\u00ad]/g,''))
  if(!text)return []
  if(/^(?:computational electrocardiography|textbook|book|libro) (?:1\.9\.2(?: (?:bib|bibtex|ris|citation))?|bib|bibtex|ris)$/.test(text)){
   const path='manual/en/textbook.html#citation';
   return [{...byId.get('manual'),id:'book-citation',type:'reference',title:'Computational Electrocardiography 1.9.2',web:path,local:path,hint:'BibTeX and RIS for the textbook.'}]
  }
  const file=text.match(/^mule m (science )?(\d+\.\d+\.\d+) (?:bib|bibtex|ris)$/);
  if(file){
   const entry=byId.get((file[1]?'website-':'lab-')+file[2]);
   return entry?[entry]:[]
  }
  const siteZip=text.match(/^(?:mule m science |website |scientific website )?(\d+\.\d+\.\d+) zip(?: sha256)?$/);
  if(siteZip&&[...siteCitations,'1.9.1','1.9.0','1.8.0'].includes(siteZip[1])&&
    (text.startsWith('mule m science ')||text.includes('website ')||!byId.get('previous-zips').tokens.has(siteZip[1]))){
   const v=siteZip[1],path='https://mule-m.org/updates.html#website-'+v.replaceAll('.','-');
   return [{id:'site-zip',type:'download',title:'Scientific website '+v+' (ZIP)',web:path,local:path,context:'Website',hint:'ZIP and checksum on mule-m.org.'}]
  }
  const number=text.match(/^(?:(?:module|guide)(?: (?:to )?module)? )?(0?[1-9]|1\d|20)(?: (?:module|guide))?$/)
  if(number){
   const n=number[1].padStart(2,'0'),g=text.includes('guide')
   if(g)return [byId.get('g'+n)]
   return unique([byId.get('m'+n),byId.get('g'+n),...rows.filter(x=>x.n===n&&x.type==='experiment')].filter(Boolean))
  }
  if(/^(?:(?:module|guide) )?\d{1,2}$/.test(text)||text.length<2)return []
  const intent=/\bguide\b/.test(text)?'guide':/\bexperiment\b/.test(text)?'experiment':/\bmodule\b/.test(text)?'module':''
  const q=words(text).filter(v=>v!==intent&&!(intent==='guide'&&v==='module'))
  if(!q.length)return intent?unique(rows.filter(x=>x.type===intent)):[]
  const requested=q.find(w=>/^\d+\.\d+\.\d+$/.test(w));
  const phrase=q.join(' '),ranked=[],units=phrase.match(/\b\d+(?:\.\d+)? (?:mm|ms|mv|uv|hz|db)\b/g)||[]
  for(const a of rows){
   if(intent==='guide'&&a.type!=='guide'||intent==='experiment'&&a.type!=='experiment')continue
   let penalty=0,ok=true
   for(const w of q){
    if(a.tokens.has(w))continue
    if(w.length>=3&&!/\d/.test(w)&&[...a.tokens].some(t=>t.startsWith(w))){penalty+=15;continue}
    ok=false;break
   }
   if(!ok)continue
   if(!units.every(unit=>a.fields.some(f=>(' '+f+' ').includes(' '+unit+' '))))continue
   const title=a.fields[0],exact=title===text||title===phrase
   let score=exact?600:a.fields.some(f=>f===text||f===phrase)?480:
    title.startsWith(phrase)?390:a.fields.some(f=>f.startsWith(phrase))?355:
    a.fields.some(f=>(' '+f+' ').includes(' '+phrase+' '))?315:210
   score+=intent===a.type?115:a.type==='guide'?-48:a.type==='experiment'?18:a.type==='concept'?9:0
   if(!exact&&a.type!=='guide'&&score<460&&q.length>1&&q.every(w=>title.split(' ').includes(w)))score+=85
   if(exact&&a.type==='module')score+=70
   if(a.id==='wilson'&&/^v[1-6]$/.test(text))score+=700
   if(a.type==='module'&&q.length===1&&a.fields[0].split(' ').includes(q[0]))score+=105
   if(a.kind==='sample')score+=12
   if(a.type==='experiment'&&!/[&#]/.test(a.web))score+=4
   if(a.type==='experiment'&&a.context==='O’Hara–Rudy'&&a.web.endsWith('?lang=en'))score+=6
   if(a.id==='previous-zips'&&requested){
    const path='index.html?view=overview#archive-'+requested.replaceAll('.','-')
    const releaseOnly=requested==='1.8.0'||requested==='1.8.1'
    const title='MULE-M '+requested+(releaseOnly?' release':' archive (ZIP)')
    ranked.push({a:{...a,web:path,local:path,title,hint:releaseOnly?'Find the GitHub release in the archive.':'View this package in the download list.'},score:score-penalty})
   }else ranked.push({a,score:score-penalty})
  }
  if(ranked.length&&ranked.every(r=>r.a.type==='citation')){
   return unique(ranked.sort((a,b)=>citationGroup(a.a)-citationGroup(b.a)||a.a.pos-b.a.pos).map(r=>r.a))
  }
  return unique(ranked.sort((x,y)=>y.score-x.score||x.a.pos-y.a.pos).map(r=>r.a))
 }
 return {find,byId}
}
const searchBox=element('section','',nav);searchBox.id='mm-search';searchBox.setAttribute('role','search');searchBox.setAttribute('aria-label','MULE-M');
const label=element('label','Search MULE-M',searchBox);label.htmlFor='mm-query';
const row=element('div','',searchBox);row.className='mm-row';
const input=element('input','',row);input.type='search';input.id=label.htmlFor;input.placeholder='Try “Spatial sampling”';input.maxLength=160;
input.setAttribute('autocomplete','off');input.setAttribute('autocapitalize','off');input.setAttribute('autocorrect','off');input.spellcheck=false;input.enterKeyHint='search';
const clear=element('button','Clear',row);clear.type='button';clear.hidden=true;clear.setAttribute('aria-label','Clear search');
const help=element('div','Modules, experiments and citations',searchBox);help.id='mm-help';input.setAttribute('aria-describedby',help.id);
const status=element('div','',searchBox);status.id='mm-count';status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
const matches=element('div','',searchBox);matches.className='mm-matches';
const list=element('div','',nav);list.className='mm-list';
const results=element('ul','',matches);results.id='mm-results';results.hidden=true;results.setAttribute('aria-label','Search results');input.setAttribute('aria-controls',results.id);
const more=element('button','Show more results',matches);more.type='button';more.hidden=true;
const records=[["m01","module","01","Cardiac cell",["Cardiac action potentials","Beeler Reuter","slow inward current conductance","APD90","Mitchell Schaeffer","potencial de acción aislado","duración del potencial de acción","meseta","Cardiac cell","module 01","módulo 01"],"laboratorio.html?lang=en#celula","laboratorio-local.html?lang=en#celula","visit","Module 01","Open the isolated cardiac cell."],["g01","guide","01","Cardiac action potentials",["guide 01","module 01 guide","guía 01","Cardiac cell","Beeler Reuter","slow inward current conductance","APD90","Mitchell Schaeffer","potencial de acción aislado","duración del potencial de acción","meseta","Cardiac action potentials","Beeler Reuter","slow inward current conductance","APD90","Mitchell Schaeffer","potencial de acción aislado","duración del potencial de acción","meseta","Cardiac cell","module 01","módulo 01"],"modules/01/index.html","","visit","Module 01",""],["x01","experiment","01","Isolated action potential",["Beeler Reuter","slow inward current conductance","APD90","Mitchell Schaeffer","potencial de acción aislado","duración del potencial de acción","meseta","Beeler–Reuter model","BR model","potencial de acción","ventricular action potential","action potential","pin trace","second stimulus","plateau duration","90% repolarization","repolarization time","capture threshold","segundo estímulo","meseta del potencial de acción","conductancia de entrada lenta","slow inward current","single cell conductance","duration of the action potential","repolarization at 90 percent","peak voltage","stimulus capture","cardiac cell model","conductancia lenta","potencial de acción celular","duración del potencial","repolarización celular"],"laboratorio.html?lang=en#celula","laboratorio-local.html?lang=en#celula","visit","Module 01","Choose Beeler–Reuter and open Isolated action potential."],["c01","concept","01","Cardiac action potential duration",["Beeler Reuter","slow inward current conductance","APD90","Mitchell Schaeffer","potencial de acción aislado","duración del potencial de acción","meseta","APD","action potential duration"],"laboratorio.html?lang=en#celula","laboratorio-local.html?lang=en#celula","visit","Module 01","Explore in Cardiac cell."],["m02","module","02","Tissue propagation",["Propagation in cardiac tissue","plane wavefront","probe B","activation map","anisotropy","Mitchell Schaeffer","barrera parcial","propagación en tejido cardíaco","tiempo de llegada","Cardiac tissue","tissue","propagation","tejido","propagación","module 02","módulo 02"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","sheet","Module 02","Open the editable tissue sheet."],["g02","guide","02","Propagation in cardiac tissue",["guide 02","module 02 guide","guía 02","Tissue propagation","plane wavefront","probe B","activation map","anisotropy","Mitchell Schaeffer","barrera parcial","propagación en tejido cardíaco","tiempo de llegada","Spatial sampling and wavefront localization","guía de muestreo espacial","spatial sampling guide","wavefront localization guide","guía de propagación tisular","Propagation in cardiac tissue","plane wavefront","probe B","activation map","anisotropy","Mitchell Schaeffer","barrera parcial","propagación en tejido cardíaco","tiempo de llegada","Cardiac tissue","tissue","propagation","tejido","propagación","module 02","módulo 02"],"modules/02/index.html","","visit","Module 02",""],["x02","experiment","02","Wave propagation around a partial barrier",["plane wavefront","probe B","activation map","anisotropy","Mitchell Schaeffer","barrera parcial","propagación en tejido cardíaco","tiempo de llegada","Partial barrier","tissue conduction","tissue anisotropy","propagation around a barrier","propagación tisular","propagación cardíaca","tejido cardíaco","partial barrier","barrier length","arrival time at probe B","delayed activation","probe B arrival","tiempo de activación en la sonda B","obstáculo parcial","anisotropía","probe arrival","arrival B","partial obstruction","wave delay","longer path","propagation speed","fixed time","horizontal fibers","120 ms","local propagation","propagation delay","retraso de propagación","sonda B","fibras horizontales","barrera de propagación"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","visit","Module 02","Choose Mitchell–Schaeffer and Plane wavefront."],["c02","concept","02","Wavefront arrival time",["plane wavefront","probe B","activation map","anisotropy","Mitchell Schaeffer","barrera parcial","propagación en tejido cardíaco","tiempo de llegada"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","visit","Module 02","Explore in Tissue propagation."],["m03","module","03","Bidomain",["Extracellular potential in the bidomain model","zero mean","coupled bidomain","intracellular extracellular membrane potential","probe A","bidominio acoplado","media cero","referencia de potencial","Extracellular potential","bidominio","modelo bidominio","bidomain model","module 03","módulo 03"],"laboratorio.html?lang=en#bidominio","laboratorio-local.html?lang=en#bidominio","visit","Module 03",""],["g03","guide","03","Extracellular potential in the bidomain model",["guide 03","module 03 guide","guía 03","Bidomain","zero mean","coupled bidomain","intracellular extracellular membrane potential","probe A","bidominio acoplado","media cero","referencia de potencial","Extracellular potential in the bidomain model","zero mean","coupled bidomain","intracellular extracellular membrane potential","probe A","bidominio acoplado","media cero","referencia de potencial","Extracellular potential","bidominio","modelo bidominio","bidomain model","module 03","módulo 03"],"modules/03/index.html","","visit","Module 03",""],["x03","experiment","03","Changing the bidomain voltage reference",["zero mean","coupled bidomain","intracellular extracellular membrane potential","probe A","bidominio acoplado","media cero","referencia de potencial","zero mean potential","extracellular potential","phi e","φe","referencia extracelular","potencial extracelular","voltage reference","two probes","anisotropic conductivities","transmembrane voltage","potential difference","46 ms","diferencia de potencial","voltaje extracelular","potencial transmembrana","dos sondas","extracellular potentials","two recording sites","probe A reference","voltage offset","common offset","membrane voltage","potential difference A B","reference change","anisotropic conductivity","potential reference","bidominio de dos dimensiones","cambio de referencia","sondas A B"],"laboratorio.html?lang=en#bidominio","laboratorio-local.html?lang=en#bidominio","visit","Module 03","Use Mitchell–Schaeffer, Coupled bidomain and Central focus."],["c03","concept","03","Extracellular voltage reference",["zero mean","coupled bidomain","intracellular extracellular membrane potential","probe A","bidominio acoplado","media cero","referencia de potencial","membrane potential","intracellular potential","Vm","φi","φe","bidomain model"],"laboratorio.html?lang=en#bidominio","laboratorio-local.html?lang=en#bidominio","visit","Module 03","Explore in Bidomain."],["m04","module","04","Torso potentials",["Potentials on the torso surface","homogeneous torso","rotating dipole","lungs","passive torso","conductivity","torso homogéneo","pulmones","dipolo giratorio","Torso surface","potenciales del torso","potenciales en el torso","module 04","módulo 04"],"laboratorio.html?lang=en#torso","laboratorio-local.html?lang=en#torso","visit","Module 04",""],["g04","guide","04","Potentials on the torso surface",["guide 04","module 04 guide","guía 04","Torso potentials","homogeneous torso","rotating dipole","lungs","passive torso","conductivity","torso homogéneo","pulmones","dipolo giratorio","Potentials on the torso surface","homogeneous torso","rotating dipole","lungs","passive torso","conductivity","torso homogéneo","pulmones","dipolo giratorio","Torso surface","potenciales del torso","potenciales en el torso","module 04","módulo 04"],"modules/04/index.html","","visit","Module 04",""],["x04","experiment","04","Torso conductivity and the surface map",["homogeneous torso","rotating dipole","lungs","passive torso","conductivity","torso homogéneo","pulmones","dipolo giratorio","volume conductor","conducción de volumen","conductor volumétrico","uniform medium conductivity","skin range","surface potentials","shared scale","torso with lungs","conductividad pulmonar","torso con pulmones","potenciales de superficie","prescribed cardiac potential","insulated skin","lung conductivity","passive volume conductor","homogeneous medium","uniform conductivity","conductivity ratio","lung to background conductivity","skin voltage","homogeneous conductor","medio uniforme","conductividad del torso","modelo con pulmones"],"laboratorio.html?lang=en#torso","laboratorio-local.html?lang=en#torso","visit","Module 04","Select Homogeneous and Rotating dipole."],["c04","concept","04","Volume conduction",["homogeneous torso","rotating dipole","lungs","passive torso","conductivity","torso homogéneo","pulmones","dipolo giratorio"],"laboratorio.html?lang=en#torso","laboratorio-local.html?lang=en#torso","visit","Module 04","Explore in Torso potentials."],["m05","module","05","Twelve leads",["How twelve ECG leads are formed","limb leads","twelve leads","12 lead ECG","Wilson reference","skin mean","lead I II III","ley de Einthoven","derivaciones de miembros","derivaciones de extremidades","12-lead ECG","12 leads","12 derivaciones","module 05","módulo 05"],"laboratorio.html?lang=en#ecg","laboratorio-local.html?lang=en#ecg","visit","Module 05",""],["g05","guide","05","How twelve ECG leads are formed",["guide 05","module 05 guide","guía 05","Twelve leads","limb leads","twelve leads","12 lead ECG","Wilson reference","skin mean","lead I II III","ley de Einthoven","derivaciones de miembros","derivaciones de extremidades","How twelve ECG leads are formed","limb leads","twelve leads","12 lead ECG","Wilson reference","skin mean","lead I II III","ley de Einthoven","derivaciones de miembros","derivaciones de extremidades","12-lead ECG","12 leads","12 derivaciones","module 05","módulo 05"],"modules/05/index.html","","visit","Module 05",""],["x05","experiment","05","Reconstructing the limb leads",["limb leads","twelve leads","12 lead ECG","Wilson reference","skin mean","lead I II III","ley de Einthoven","derivaciones de miembros","derivaciones de extremidades","Einthoven","Einthoven triangle","lead I","lead III","twelve lead ECG","derivaciones de los miembros","triángulo de Einthoven","derivaciones del ECG","synthetic beat","288 ms","leads I II and III","limb lead reconstruction","Wilson central terminal","electrode positions","latido sintético","terminal central de Wilson","limb electrodes","electrode potentials","ECG leads","arm leg potentials","limb lead sum","skin mean reference","lead formation","left arm","RA LA LL","potenciales de electrodos","electrodos de las extremidades"],"laboratorio.html?lang=en#ecg","laboratorio-local.html?lang=en#ecg","visit","Module 05","Choose Synthetic beat, restore the electrode positions and set the cursor to 288 ms."],["c05","concept","05","Einthoven’s law",["limb leads","twelve leads","12 lead ECG","Wilson reference","skin mean","lead I II III","ley de Einthoven","derivaciones de miembros","derivaciones de extremidades"],"laboratorio.html?lang=en#ecg","laboratorio-local.html?lang=en#ecg","visit","Module 05","Explore in Twelve leads."],["m06","module","06","Integrated ECG",["From a cell model to the ECG","cell model to ECG","integrated ECG","slow inward conductance","Beeler Reuter","modelo celular al ECG","electrocardiograma integrado","Integrated ECG simulation","module 06","módulo 06"],"laboratorio.html?lang=en#integracion","laboratorio-local.html?lang=en#integracion","visit","Module 06",""],["g06","guide","06","From a cell model to the ECG",["guide 06","module 06 guide","guía 06","Integrated ECG","cell model to ECG","integrated ECG","slow inward conductance","Beeler Reuter","modelo celular al ECG","electrocardiograma integrado","From a cell model to the ECG","cell model to ECG","integrated ECG","slow inward conductance","Beeler Reuter","modelo celular al ECG","electrocardiograma integrado","Integrated ECG simulation","module 06","módulo 06"],"modules/06/index.html","","visit","Module 06",""],["x06","experiment","06","From a cell model to the ECG",["cell model to ECG","integrated ECG","slow inward conductance","Beeler Reuter","modelo celular al ECG","electrocardiograma integrado","from cell to ECG","célula al ECG","de la célula al ECG","synchronized traces","synchronized signals","cellular APD90","tissue probe","peak to peak voltage","ECG integrado","conducción y ECG","trazados sincronizados","plane wave","idealized torso","extracellular field","ECG leads","tissue columns","peak to peak amplitude","lead II voltage","cardiac cell model","integrated simulation","onda plana","potencial celular","simulación integrada"],"laboratorio.html?lang=en#integracion","laboratorio-local.html?lang=en#integracion","visit","Module 06","Start with Beeler–Reuter and wait for the synchronized traces."],["c06","concept","06","Cellular effects on the ECG",["cell model to ECG","integrated ECG","slow inward conductance","Beeler Reuter","modelo celular al ECG","electrocardiograma integrado"],"laboratorio.html?lang=en#integracion","laboratorio-local.html?lang=en#integracion","visit","Module 06","Explore in Integrated ECG."],["m07","module","07","3D heart",["Activation in a three-dimensional heart","branch activation","left branch off","four chamber heart","node 442","activación de rama","activación ventricular","corazón tridimensional","3D cardiac propagation","corazón 3D","module 07","módulo 07"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07",""],["g07","guide","07","Activation in a three-dimensional heart",["guide 07","module 07 guide","guía 07","3D heart","branch activation","left branch off","four chamber heart","node 442","activación de rama","activación ventricular","corazón tridimensional","Activation in a three-dimensional heart","branch activation","left branch off","four chamber heart","node 442","activación de rama","activación ventricular","corazón tridimensional","3D cardiac propagation","corazón 3D","module 07","módulo 07"],"modules/07/index.html","","visit","Module 07",""],["x07","experiment","07","Left branch activation",["branch activation","left branch off","four chamber heart","node 442","activación de rama","activación ventricular","corazón tridimensional","bundle branch","left bundle branch","activación de la rama izquierda","sinus activation","activation duration","left ventricular branch","branch off","ventricular activation","activation map","activación sinusal","nodo 442","duración de activación","onset of ventricular activation","ventricular onset","chamber activation","local activation time","infinite homogeneous conductor","four chambers","propagation paths","prescribed recovery","ventricular duration","activación de ambos ventrículos","rama izquierda desactivada"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07","Select Sinus and display Activation."],["c07","concept","07","Ventricular activation time",["branch activation","left branch off","four chamber heart","node 442","activación de rama","activación ventricular","corazón tridimensional"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07","Explore in 3D heart."],["m08","module","08","Heart and thorax",["The heart, the thorax and lead II","lead II 202 ms","KCL 01","left leg right arm","reposition electrode","derivación II","electrodos","corazón y tórax","Coupled heart–torso model","heart and thorax","module 08","módulo 08"],"laboratorio.html?lang=en#torax","laboratorio-local.html?lang=en#torax","visit","Module 08",""],["g08","guide","08","The heart, the thorax and lead II",["guide 08","module 08 guide","guía 08","Heart and thorax","lead II 202 ms","KCL 01","left leg right arm","reposition electrode","derivación II","electrodos","corazón y tórax","The heart, the thorax and lead II","lead II 202 ms","KCL 01","left leg right arm","reposition electrode","derivación II","electrodos","corazón y tórax","Coupled heart–torso model","heart and thorax","module 08","módulo 08"],"modules/08/index.html","","visit","Module 08",""],["x08","experiment","08","Reconstructing lead II at 202 ms",["lead II 202 ms","KCL 01","left leg right arm","reposition electrode","derivación II","electrodos","corazón y tórax","lead II","lead 2","II 202 ms","derivación II a 202 ms","derivación II 202 ms","electrode positions","electrode displacement","interactive model","with lungs","skin potentials","LL RA","left leg potential","right arm potential","pierna izquierda","brazo derecho","colocación de electrodos","reposicionar electrodo","skin electrode placement","electrode repositioning","moving an electrode","electrode relocation","peak to peak voltage","RA LL","lead II reconstruction","0.973 mV","derivación de miembros II","mover un electrodo"],"laboratorio.html?lang=en#torax","laboratorio-local.html?lang=en#torax","visit","Module 08","Open Interactive model with KCL 01, Sinus and With lungs."],["c08","concept","08","Electrode placement",["lead II 202 ms","KCL 01","left leg right arm","reposition electrode","derivación II","electrodos","corazón y tórax"],"laboratorio.html?lang=en#torax","laboratorio-local.html?lang=en#torax","visit","Module 08","Explore in Heart and thorax."],["m09","module","09","Multiscale integration",["Multiscale timing from cell to torso","multiscale timing","tissue fiber","319 ms","shared cursor","tiempos multiescala","fibra cardíaca","3D multiscale electrophysiology","integración multiescala","module 09","módulo 09"],"laboratorio.html?lang=en#multiescala","laboratorio-local.html?lang=en#multiescala","visit","Module 09",""],["g09","guide","09","Multiscale timing from cell to torso",["guide 09","module 09 guide","guía 09","Multiscale integration","multiscale timing","tissue fiber","319 ms","shared cursor","tiempos multiescala","fibra cardíaca","Multiscale timing from cell to torso","multiscale timing","tissue fiber","319 ms","shared cursor","tiempos multiescala","fibra cardíaca","3D multiscale electrophysiology","integración multiescala","module 09","módulo 09"],"modules/09/index.html","","visit","Module 09",""],["x09","experiment","09","Comparing cell and tissue voltages",["multiscale timing","tissue fiber","319 ms","shared cursor","tiempos multiescala","fibra cardíaca","multiscale","temporización multiescala","sincronización multiescala","ventricular root","membrane voltages","full thorax","probe B","activation delay","multiscale model","raíz ventricular","cursor compartido","voltajes de membrana","shared waveform","fiber timing","heart torso signals","ventricular activation","waveform delays","cell to torso timing","activation at root","root node","ventricular onset","tissue probe","electrode difference","señales sincronizadas","fibra de tejido"],"laboratorio.html?lang=en#multiescala","laboratorio-local.html?lang=en#multiescala","visit","Module 09","Start in a fresh laboratory tab with the initial Beeler–Reuter parameters, Sinus and Full thorax."],["c09","concept","09","Multiscale timing",["multiscale timing","tissue fiber","319 ms","shared cursor","tiempos multiescala","fibra cardíaca"],"laboratorio.html?lang=en#multiescala","laboratorio-local.html?lang=en#multiescala","visit","Module 09","Explore in Multiscale integration."],["m10","module","10","3D bidomain",["Numerical convergence of the 3D bidomain model","3D bidomain convergence","field transfer","numerical convergence","mesh spacing","U2 U3","convergencia del bidominio 3D","refinamiento de malla","Dynamic 3D bidomain","bidominio 3D","module 10","módulo 10"],"laboratorio.html?lang=en#bidominio3d","laboratorio-local.html?lang=en#bidominio3d","visit","Module 10",""],["g10","guide","10","Numerical convergence of the 3D bidomain model",["guide 10","module 10 guide","guía 10","3D bidomain","3D bidomain convergence","field transfer","numerical convergence","mesh spacing","U2 U3","convergencia del bidominio 3D","refinamiento de malla","Numerical convergence of the 3D bidomain model","3D bidomain convergence","field transfer","numerical convergence","mesh spacing","U2 U3","convergencia del bidominio 3D","refinamiento de malla","Dynamic 3D bidomain","bidominio 3D","module 10","módulo 10"],"modules/10/index.html","","visit","Module 10",""],["x10","experiment","10","3D bidomain convergence",["3D bidomain convergence","field transfer","numerical convergence","mesh spacing","U2 U3","convergencia del bidominio 3D","refinamiento de malla","bidomain 3D","3D mesh","malla 3D","bidominio tridimensional","convergencia 3D","successive meshes","dynamic 3D bidomain","cardiac probe","field step","mesh convergence","spatial convergence","field transfer table","convergencia numérica","mallas sucesivas","paso de campo","fixed cardiac source","fixed source transfer","prescribed cardiac source","mesh dependence","convergence criterion","mesh resolution","trial 0","U2 versus U3","coupled beat","field convergence","fuente fija","transferencia de campo"],"laboratorio.html?lang=en&view=resolution#bidominio3d","laboratorio-local.html?lang=en&view=resolution#bidominio3d","visit","Module 10","Open the numerical convergence panel."],["c10","concept","10","Mesh refinement",["3D bidomain convergence","field transfer","numerical convergence","mesh spacing","U2 U3","convergencia del bidominio 3D","refinamiento de malla"],"laboratorio.html?lang=en&view=resolution#bidominio3d","laboratorio-local.html?lang=en&view=resolution#bidominio3d","visit","Module 10","Explore in 3D bidomain."],["m11","module","11","Measured ECG",["Measured and simulated ECGs","PTB-XL 00010","median beat","gain","time shift","correlation","RMSE","ECG medido","ganancia","latido mediano","Measured and simulated ECG","module 11","módulo 11"],"laboratorio.html?lang=en#validacion","laboratorio-local.html?lang=en#validacion","visit","Module 11",""],["g11","guide","11","Measured and simulated ECGs",["guide 11","module 11 guide","guía 11","Measured ECG","PTB-XL 00010","median beat","gain","time shift","correlation","RMSE","ECG medido","ganancia","latido mediano","Measured and simulated ECGs","PTB-XL 00010","median beat","gain","time shift","correlation","RMSE","ECG medido","ganancia","latido mediano","Measured and simulated ECG","module 11","módulo 11"],"modules/11/index.html","","visit","Module 11",""],["x11","experiment","11","Gain and timing in a measured ECG",["PTB-XL 00010","median beat","gain","time shift","correlation","RMSE","ECG medido","ganancia","latido mediano","PTB XL record 00010","PTBXL 00010","record 00010","ECG registrado","beat window","positive gain","alignment","twelve leads","Pearson correlation","desplazamiento temporal","correlación de Pearson","ventana del latido","measured beat","simulated beat","gain and correlation","positive scaling","amplitude scaling","comparison window","recorded median","time alignment","signal amplitude","ECG comparison","ventana de comparación","ganancia positiva"],"laboratorio.html?lang=en#validacion","laboratorio-local.html?lang=en#validacion","visit","Module 11","Choose PTB-XL 00010, its median beat and the full Beat window."],["c11","concept","11","Pearson correlation",["PTB-XL 00010","median beat","gain","time shift","correlation","RMSE","ECG medido","ganancia","latido mediano"],"laboratorio.html?lang=en#validacion","laboratorio-local.html?lang=en#validacion","visit","Module 11","Explore in Measured ECG."],["m12","module","12","Optimization",["ECG model ranking and optimization","pooled RMSE","root mean square error","PTB-XL influence","KCL 01 Gerach","00079","00201","error cuadrático medio","clasificación de modelos","3D bidomain optimization","optimización","module 12","módulo 12"],"laboratorio.html?lang=en#optimizacion","laboratorio-local.html?lang=en#optimizacion","visit","Module 12",""],["g12","guide","12","ECG model ranking and optimization",["guide 12","module 12 guide","guía 12","Optimization","pooled RMSE","root mean square error","PTB-XL influence","KCL 01 Gerach","00079","00201","error cuadrático medio","clasificación de modelos","ECG model ranking and optimization","pooled RMSE","root mean square error","PTB-XL influence","KCL 01 Gerach","00079","00201","error cuadrático medio","clasificación de modelos","3D bidomain optimization","optimización","module 12","módulo 12"],"modules/12/index.html","","visit","Module 12",""],["x12","experiment","12","Model ranking after omitting one ECG",["pooled RMSE","root mean square error","PTB-XL influence","KCL 01 Gerach","00079","00201","error cuadrático medio","clasificación de modelos","RMSE","root mean squared error","pooled error","RMSE combinado","RMSE agrupado","leave one out","optimization","record influence","leave one record out","evaluation records","equal weights","KCL 01 versus Gerach","influence comparison","influencia de registros","pesos iguales","clasificación","omission test","model ranking","leave one ECG out","record removal","omitting a recording","pooled root mean square error","evaluation fold","Gerach","influence analysis","exclusión de registro","error agrupado"],"laboratorio.html?lang=en&view=influence#optimizacion","laboratorio-local.html?lang=en&view=influence#optimizacion","visit","Module 12","Open the PTB-XL influence comparison for the five evaluation records."],["c12","concept","12","Pooled RMSE",["pooled RMSE","root mean square error","PTB-XL influence","KCL 01 Gerach","00079","00201","error cuadrático medio","clasificación de modelos"],"laboratorio.html?lang=en&view=influence#optimizacion","laboratorio-local.html?lang=en&view=influence#optimizacion","visit","Module 12","Explore in Optimization."],["m13","module","13","Personalization",["Individual electrical fitting","PTB-XL 00057","individual electrical fit","personalized ECG","holdout","personalización","ajuste individual","segmento reservado","Patient-specific bidomain","module 13","módulo 13"],"laboratorio.html?lang=en#personalizacion","laboratorio-local.html?lang=en#personalizacion","visit","Module 13",""],["g13","guide","13","Individual electrical fitting",["guide 13","module 13 guide","guía 13","Personalization","PTB-XL 00057","individual electrical fit","personalized ECG","holdout","personalización","ajuste individual","segmento reservado","Individual electrical fitting","PTB-XL 00057","individual electrical fit","personalized ECG","holdout","personalización","ajuste individual","segmento reservado","Patient-specific bidomain","module 13","módulo 13"],"modules/13/index.html","","visit","Module 13",""],["x13","experiment","13","Testing an individual electrical fit",["PTB-XL 00057","individual electrical fit","personalized ECG","holdout","personalización","ajuste individual","segmento reservado","PTB XL record 00057","PTBXL 00057","record 00057","personalized model","initial segment","individual profile","flat signal comparison","temporal holdout","evaluate holdout","perfil individual","segmento inicial","validación temporal","fitting segment","later segment","held out segment","temporal split","electrical fitting","personalized fitting","seven seconds","three seconds","group model","ajuste eléctrico","validación en el tiempo"],"laboratorio.html?lang=en#personalizacion","laboratorio-local.html?lang=en#personalizacion","visit","Module 13","Choose PTB-XL 00057 and the initial segment."],["c13","concept","13","Temporal holdout",["PTB-XL 00057","individual electrical fit","personalized ECG","holdout","personalización","ajuste individual","segmento reservado"],"laboratorio.html?lang=en#personalizacion","laboratorio-local.html?lang=en#personalizacion","visit","Module 13","Explore in Personalization."],["m14","module","14","Image-based anatomy",["Anatomy from synthetic CT and MRI","synthetic CT","MRI","contours","segmentation","image registration","TC sintética","resonancia magnética","registro de imágenes","Image-based anatomy","anatomía por imagen","module 14","módulo 14","Imaging anatomy"],"laboratorio.html?lang=en#imagenes","laboratorio-local.html?lang=en#imagenes","visit","Module 14",""],["g14","guide","14","Anatomy from synthetic CT and MRI",["guide 14","module 14 guide","guía 14","Image-based anatomy","synthetic CT","MRI","contours","segmentation","image registration","TC sintética","resonancia magnética","registro de imágenes","Anatomy from synthetic CT and MRI","synthetic CT","MRI","contours","segmentation","image registration","TC sintética","resonancia magnética","registro de imágenes","Image-based anatomy","anatomía por imagen","module 14","módulo 14","Imaging anatomy"],"modules/14/index.html","","visit","Module 14",""],["x14","experiment","14","Reconstruction from synthetic CT and MRI",["synthetic CT","MRI","contours","segmentation","image registration","TC sintética","resonancia magnética","registro de imágenes","synthetic MRI","synthetic anatomy","CT scan","CT and MRI","tomografía computarizada sintética","TC y RM","torso slice 43","element volume ratios","anatomical reconstruction","3D image registration","imaging","corte 43","cortes de imagen","reconstrucción anatómica","slice spacing","synthetic slice","template structures","contour origin","deformation","element volume ratio","template anatomy","image segmentation","voxel spacing","CT slice","torso contour","contornos","separación entre cortes","reconstrucción 3D"],"laboratorio.html?lang=en#imagenes","laboratorio-local.html?lang=en#imagenes","visit","Module 14","Use the KCL 01 synthetic example."],["c14","concept","14","3D registration",["synthetic CT","MRI","contours","segmentation","image registration","TC sintética","resonancia magnética","registro de imágenes"],"laboratorio.html?lang=en#imagenes","laboratorio-local.html?lang=en#imagenes","visit","Module 14","Explore in Image-based anatomy."],["m15","module","15","Individual assessment",["Testing adapted and generic anatomy","generic anatomy","adapted geometry","unpaired example","held out slices","anatomía genérica","anatomía adaptada","cortes reservados","Individual assessment","evaluación individual","module 15","módulo 15"],"laboratorio.html?lang=en#validacion3d","laboratorio-local.html?lang=en#validacion3d","visit","Module 15",""],["g15","guide","15","Testing adapted and generic anatomy",["guide 15","module 15 guide","guía 15","Individual assessment","generic anatomy","adapted geometry","unpaired example","held out slices","anatomía genérica","anatomía adaptada","cortes reservados","Testing adapted and generic anatomy","generic anatomy","adapted geometry","unpaired example","held out slices","anatomía genérica","anatomía adaptada","cortes reservados","Individual assessment","evaluación individual","module 15","módulo 15"],"modules/15/index.html","","visit","Module 15",""],["x15","experiment","15","Testing adapted and generic anatomy",["generic anatomy","adapted geometry","unpaired example","held out slices","anatomía genérica","anatomía adaptada","cortes reservados","generic geometry","imaging holdout","test slices","adapted anatomy","individual assessment","generic model","anatomía individual","cortes de prueba","ejemplo no emparejado","holdout slices","reserved slices","imaging validation","geometric fit","lock and evaluate","temporal ECG split","generic versus adapted","validación de imágenes","anatomía individualizada"],"laboratorio.html?lang=en#validacion3d","laboratorio-local.html?lang=en#validacion3d","visit","Module 15","Select the KCL 01 example and PTB-XL 00057."],["c15","concept","15","Imaging holdout",["generic anatomy","adapted geometry","unpaired example","held out slices","anatomía genérica","anatomía adaptada","cortes reservados"],"laboratorio.html?lang=en#validacion3d","laboratorio-local.html?lang=en#validacion3d","visit","Module 15","Explore in Individual assessment."],["m16","module","16","3D fitting",["Joint fitting of geometry and electrical parameters","joint fitting","3D fitting","ECG error","fit history","cost function","ajuste conjunto","geometría","coste","Individual fitting","ajuste 3D","module 16","módulo 16"],"laboratorio.html?lang=en#optimizacion3d","laboratorio-local.html?lang=en#optimizacion3d","visit","Module 16",""],["g16","guide","16","Joint fitting of geometry and electrical parameters",["guide 16","module 16 guide","guía 16","3D fitting","joint fitting","ECG error","fit history","cost function","ajuste conjunto","geometría","coste","Joint fitting of geometry and electrical parameters","joint fitting","3D fitting","ECG error","fit history","cost function","ajuste conjunto","geometría","coste","Individual fitting","ajuste 3D","module 16","módulo 16"],"modules/16/index.html","","visit","Module 16",""],["x16","experiment","16","Joint fitting of geometry and electrical parameters",["joint fitting","3D fitting","ECG error","fit history","cost function","ajuste conjunto","geometría","coste","ajuste de geometría","joint optimization","total cost","image discrepancy","evaluation budget","image fidelity weight","parameter fitting","historial de ajuste","peso de imagen","función de coste","electrical parameters","anatomical parameters","search budget","fitting cost","geometry fitting","image weight","fit trials","cost and error","geometrical fit","discrepancia de imagen","parámetros eléctricos"],"laboratorio.html?lang=en#optimizacion3d","laboratorio-local.html?lang=en#optimizacion3d","visit","Module 16","Choose the unpaired example and inspect the initial fit."],["c16","concept","16","Image fidelity weight",["joint fitting","3D fitting","ECG error","fit history","cost function","ajuste conjunto","geometría","coste"],"laboratorio.html?lang=en#optimizacion3d","laboratorio-local.html?lang=en#optimizacion3d","visit","Module 16","Explore in 3D fitting."],["m17","module","17","Paired prediction errors",["Paired comparison of ECG predictions","paired ECG predictions","12 channel","8 channel","same median","predicciones pareadas","ECG emparejados","Paired ECG comparison","ECG pareados","module 17","módulo 17","Paired ECGs"],"laboratorio.html?lang=en#clinica","laboratorio-local.html?lang=en#clinica","visit","Module 17",""],["g17","guide","17","Paired comparison of ECG predictions",["guide 17","module 17 guide","guía 17","Paired prediction errors","paired ECG predictions","12 channel","8 channel","same median","predicciones pareadas","ECG emparejados","Paired comparison of ECG predictions","paired ECG predictions","12 channel","8 channel","same median","predicciones pareadas","ECG emparejados","Paired ECG comparison","ECG pareados","module 17","módulo 17","Paired ECGs"],"modules/17/index.html","","visit","Module 17",""],["x17","experiment","17","Comparing paired ECG predictions",["paired ECG predictions","12 channel","8 channel","same median","predicciones pareadas","ECG emparejados","paired ECG","ECG pareados","predicciones de ECG pareados","individual case","use example fit","paired predictions","change in RMSE","12 channel error","comparación de ECG pareados","paired signal errors","common reference signal","12 channel RMSE","8 channel RMSE","agreement and series","acquisition labels","individual fit","same ECG","paired comparison","comparación pareada","mediana del ECG"],"laboratorio.html?lang=en#clinica","laboratorio-local.html?lang=en#clinica","visit","Module 17","Open Individual case with PTB-XL 00057."],["c17","concept","17","Paired signal errors",["paired ECG predictions","12 channel","8 channel","same median","predicciones pareadas","ECG emparejados"],"laboratorio.html?lang=en#clinica","laboratorio-local.html?lang=en#clinica","visit","Module 17","Explore in Paired prediction errors."],["m18","module","18","Simulated centers",["Weighting a simulated multicenter study","simulated multicenter study","participant weighting","simulated centers","estudio multicéntrico simulado","ponderación por centro","Simulated multicenter study","module 18","módulo 18"],"laboratorio.html?lang=en#multicentrica","laboratorio-local.html?lang=en#multicentrica","visit","Module 18",""],["g18","guide","18","Weighting a simulated multicenter study",["guide 18","module 18 guide","guía 18","Simulated centers","simulated multicenter study","participant weighting","simulated centers","estudio multicéntrico simulado","ponderación por centro","Weighting a simulated multicenter study","simulated multicenter study","participant weighting","simulated centers","estudio multicéntrico simulado","ponderación por centro","Simulated multicenter study","module 18","módulo 18"],"modules/18/index.html","","visit","Module 18",""],["x18","experiment","18","Weighting a simulated multicenter study",["simulated multicenter study","participant weighting","simulated centers","estudio multicéntrico simulado","ponderación por centro","multicenter","multicentre","centros simulados","per patient","per site","site weighting","center weighting","patient weighting","ponderación por paciente","centro simulado","V01 V02 V03","fictional sites","simulated sites","exploratory weighting","equal participant weights","primary change","site weights","patient weights","patient versus site","pesos por centro","ponderación de participantes"],"laboratorio.html?lang=en#multicentrica","laboratorio-local.html?lang=en#multicentrica","visit","Module 18","Select Demonstration, all sites and all imaging modalities."],["c18","concept","18","Site weighting",["simulated multicenter study","participant weighting","simulated centers","estudio multicéntrico simulado","ponderación por centro"],"laboratorio.html?lang=en#multicentrica","laboratorio-local.html?lang=en#multicentrica","visit","Module 18","Explore in Simulated centers."],["m19","module","19","Simulated registry",["Follow-up in a simulated registry","simulated registry","study cutoff","7 to 21 days","loss to follow up","registro simulado","seguimiento","Simulated prospective registry","module 19","módulo 19"],"laboratorio.html?lang=en#prospectiva","laboratorio-local.html?lang=en#prospectiva","visit","Module 19",""],["g19","guide","19","Follow-up in a simulated registry",["guide 19","module 19 guide","guía 19","Simulated registry","simulated registry","study cutoff","7 to 21 days","loss to follow up","registro simulado","seguimiento","Follow-up in a simulated registry","simulated registry","study cutoff","7 to 21 days","loss to follow up","registro simulado","seguimiento","Simulated prospective registry","module 19","módulo 19"],"modules/19/index.html","","visit","Module 19",""],["x19","experiment","19","Follow-up in a simulated registry",["simulated registry","study cutoff","7 to 21 days","loss to follow up","registro simulado","seguimiento","prospective registry","registro prospectivo","follow up ECG","late acquisition","model failure","enrolled patients","day 60","measurement window","seguimiento del registro","pérdida de seguimiento","fecha de corte","registro prospectivo simulado","registry cutoff","coverage","observation window","follow up window","fictional dates","PR19","eligible predictions","missing measurements","follow up loss","cutoff date","cobertura","pérdidas de seguimiento"],"laboratorio.html?lang=en#prospectiva","laboratorio-local.html?lang=en#prospectiva","visit","Module 19","Choose Demonstration and set Study cutoff to day 60."],["c19","concept","19","Follow-up coverage",["simulated registry","study cutoff","7 to 21 days","loss to follow up","registro simulado","seguimiento"],"laboratorio.html?lang=en#prospectiva","laboratorio-local.html?lang=en#prospectiva","visit","Module 19","Explore in Simulated registry."],["m20","module","20","Simulated countries",["Comparing simulated countries","simulated countries","international study","7 to 28 days","países simulados","estudio internacional","ponderación por país","Simulated international study","module 20","módulo 20"],"laboratorio.html?lang=en#internacional","laboratorio-local.html?lang=en#internacional","visit","Module 20",""],["g20","guide","20","Comparing simulated countries",["guide 20","module 20 guide","guía 20","Simulated countries","simulated countries","international study","7 to 28 days","países simulados","estudio internacional","ponderación por país","Comparing simulated countries","simulated countries","international study","7 to 28 days","países simulados","estudio internacional","ponderación por país","Simulated international study","module 20","módulo 20"],"modules/20/index.html","","visit","Module 20",""],["x20","experiment","20","Comparing simulated countries",["simulated countries","international study","7 to 28 days","países simulados","estudio internacional","ponderación por país","international comparison","follow up ECG","eligibility window","day 60","country weighting","patient site country","simulated country","estudio internacional simulado","ventana de seguimiento","country weights","weight per country","participant weighting","four sites","country comparison","common cutoff","country eligibility","PR19","pesos por país","comparación de países"],"laboratorio.html?lang=en#internacional","laboratorio-local.html?lang=en#internacional","visit","Module 20","Open Demonstration at day 60."],["c20","concept","20","Country weighting",["simulated countries","international study","7 to 28 days","países simulados","estudio internacional","ponderación por país"],"laboratorio.html?lang=en#internacional","laboratorio-local.html?lang=en#internacional","visit","Module 20","Explore in Simulated countries."],["sampling","experiment","02","Spatial sampling and wavefront localization",["spatial sampling","wavefront localization","wavefront localisation","sampling interval","sampling spacing","midpoint","sampling sites","anchor position","plane wave","spatial resolution","muestreo espacial","localización del frente de onda","localización del frente de activación","resolución espacial","punto medio","intervalo de muestreo","sampling density","sampling grid","spatial sampling interval","wavefront position","wavefront location","localizing the wavefront","localization error","wave front localization","wave front","wavefront","midpoint estimate","grid spacing","electrode spacing","reference grid","sampling distance","sampling pitch","sampling anchor","interelectrode spacing","sample spacing","0.5 mm","1 mm","2 mm","4 mm","73 ms","muestreo","espaciado espacial","espaciado de muestreo","distancia entre muestras","frente de onda","localizar el frente de onda","posición del frente de onda","localización del frente","localización de la onda","separación de electrodos","anclaje","malla de referencia","sampled sites","spatial grid","measurement interval","interval width","electrode pitch","anchor point","localize the wavefront","locating the wavefront","sampling a wavefront","midpoint error","0.75 mm","2.75 mm","grid resolution","plane wave sampling","muestreo del frente de onda","resolución espacial del frente de onda","estimación del punto medio","ancho del intervalo","rejilla de referencia","posición del ancla","posición del frente de activación","sampling points","grid midpoint","localization uncertainty","anchor offset","spacing between electrodes","wavefront estimate","reference midpoint","sampling resolution","sampling locations","spatial localization","discrete reference","sampling time","localización espacial","error de localización","espaciado entre muestras","separación entre electrodos","intervalo espacial","distancia entre electrodos","malla discreta"],"laboratorio.html?lang=en&practice=sampling#tejido","laboratorio-local.html?lang=en&practice=sampling#tejido","sample","Module 02","Compare wavefront estimates at different spacings."],["plane","experiment","02","Plane wave convergence",["compare arrival times","time step","grid refinement","spatial resolution","comparar tiempos de llegada","convergencia de onda plana","convergence check","time step convergence","convergencia de malla"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","visit","Module 02","Choose Mitchell–Schaeffer, Plane wavefront, and Fixed time with no barriers. Expand the convergence check."],["slope","concept","01","Maximum upstroke slope",["dV/dt","maximal slope","integration step","peak voltage","capture","pendiente máxima","captura","dV dt","maximum slope","dvdt","maximal upstroke velocity"],"laboratorio.html?lang=en#celula","laboratorio-local.html?lang=en#celula","visit","Module 01","Explore in Cardiac cell."],["profiles","experiment","01","Cell profiles and 12-lead ECG",["O’Hara Rudy","ORd","T wave","three ventricular profiles","perfiles celulares","onda T","12 derivaciones","cardiac cell profiles","cell profiles ECG","perfiles celulares y ECG","cell profiles and twelve lead ECG","ventricular profiles","perfiles ventriculares"],"laboratorio.html?lang=en#celula-profiles","laboratorio-local.html?lang=en#celula-profiles","visit","Module 01","Compare ventricular profiles and the 12-lead ECG."],["kcl","experiment","08","Transfer on the original KCL 01 mesh",["KCL 01","thorax","tórax"],"laboratorio.html?lang=en&torso=kcl#torax","laboratorio-local.html?lang=en&torso=kcl#torax","visit","Module 08","Open KCL 01 thorax."],["glasgow","experiment","08","PhysioNet 2007 spatial prediction",["Glasgow","PhysioNet","tórax"],"laboratorio.html?lang=en&torso=glasgow#torax","laboratorio-local.html?lang=en&torso=glasgow#torax","visit","Module 08","Open PhysioNet thorax."],["verify","experiment","08","Numerical and anatomical verification",["thorax verification","verificación del tórax"],"laboratorio.html?lang=en&torso=verification#torax","laboratorio-local.html?lang=en&torso=verification#torax","visit","Module 08","Open Thorax verification."],["images","experiment","16","Comparing image sources",["L2","comparison","images","comparación de imágenes"],"laboratorio.html?lang=en&view=comparison#optimizacion3d","laboratorio-local.html?lang=en&view=comparison#optimizacion3d","visit","Module 16","Use the image source comparison in Mesh comparison."],["path","experiment","12","Path length and conduction speed",["track A V3","guided practice","travel time","conduction velocity","longitud de trayecto","velocidad de conducción"],"anatomy-speed.html?mode=guided","","visit","Module 12",""],["free","experiment","12","Path length and speed in free exploration",["track A","free exploration","travel time","tolerance","exploración libre"],"anatomy-speed.html?mode=free","","visit","Module 12",""],["worksheet","guide","12","Path length and speed worksheet",["two paths one travel time","student worksheet","hoja de trabajo"],"worksheet.html","","visit","Module 12",""],["uniform","experiment","","Uniform action potential areas",["ventricular gradient","prescribed waveforms","uniform areas","bipolar ECG","Gₓ","áreas uniformes","gradiente ventricular","spatial ventricular gradient","SVG"],"svg.html?lang=en&mode=prescribed&geo=ball&case=flat","","visit","Ventricular gradient",""],["coupled","experiment","","Coupled tissue in spheres A and B",["ventricular gradient","coupled tissue","Mitchell Schaeffer","Gx","pacing site","tejido acoplado","esferas"],"svg.html?lang=en&mode=coupled&geo=ball&case=hidden&compare=simple","","visit","Ventricular gradient",""],["plateau","experiment","","Plateau and APD90",["ventricular gradient","Gx","plateau replay","APD10","activation time","meseta","duración del potencial de acción","lambda","replay parameter","plateau height","activation direction","APD90 and plateau duration","plateau shape"],"svg-replay.html?lang=en&lambda=1&act=fwd&H=0&control=plateau","","visit","Ventricular gradient","Compare plateau duration and APD90 in the ventricular gradient model."],["ord","experiment","","Ventricular gradient in the O’Hara–Rudy model",["O'Hara Rudy","ORd","44 beats","adaptation","Gₓ","gradiente ventricular","44 latidos","O’Hara–Rudy","OHara Rudy","O Hara Rudy","ORd model","modelo ORd","modelo de O’Hara Rudy"],"ord.html?lang=en","ord-local.html?lang=en","visit","O’Hara–Rudy",""],["pairs","experiment","","88 paired comparisons",["ORd","paired beats","intervention I baseline B","beat 44","88 pares","comparaciones pareadas","ORd paired comparisons","88 comparisons","88 comparaciones pareadas","paired comparisons","88 pairs","ORd pairs","intervention versus baseline","paired comparison"],"ord.html?lang=en#pairs","ord-local.html?lang=en#pairs","visit","O’Hara–Rudy","Compare baseline and intervention beats."],["p47","experiment","","Problem 47, beat 44 at −X",["Rest + 50 mV","activation marker","problem 47","problema 47"],"ord.html?lang=en&pairPole=minus&pairBeat=44&pairMarker=threshold#pairs","ord-local.html?lang=en&pairPole=minus&pairBeat=44&pairMarker=threshold#pairs","visit","O’Hara–Rudy",""],["gkr","experiment","","GKr gradient",["GKr","G Kr","rapid delayed rectifier potassium conductance","ORd","gradiente de conductancia de potasio","GKr gradient","G Kr gradient","gradiente de GKr","potassium conductance","ORd GKr","conductancia de potasio","IKr","rapid delayed rectifier","potassium gradient","GKr conductance gradient"],"ord.html?lang=en#gkr","ord-local.html?lang=en#gkr","visit","O’Hara–Rudy","Compare the effects of pacing site and potassium conductance."],["period","concept","","Ionic periodicity",["ORd","adaptation","ionic drift","periodicidad iónica"],"ord.html?lang=en#stability","ord-local.html?lang=en#stability","visit","O’Hara–Rudy",""],["mesh","experiment","","APD90 minima on different meshes",["first beat","mesh spacing","mínimo","mallas"],"ord.html?lang=en#firstBeat","ord-local.html?lang=en#firstBeat","visit","O’Hara–Rudy",""],["gx","experiment","","Fixed charge and microcirculation",["Gx","Gₓ","bipolar area","fixed charge","vessels","ventricular gradient","microcirculación","carga fija","vasos","G x","carga fija y microcirculación","ventricular gradient Gx","fixed total charge","bipolar area Gx","carga total fija"],"vasos.html?lang=en","","visit","MULE-M",""],["gxs","concept","","Sign of the ventricular gradient",["fixed charge","bipolar integral","Gₓ","electrode distance","signo del gradiente ventricular"],"estudio-gx.html?lang=en","","visit","MULE-M",""],["ischemia","experiment","","Transient ischemia",["ischemia","ischaemia","ST displacement","ST shifts","reverse vector","isquemia transitoria","desplazamiento ST","transient ischaemia","isquemia"],"fisiopatologia.html?lang=en","","visit","MULE-M",""],["staff","experiment","","Local STAFF III viewer",["STAFF","STAFF III","local recording viewer","visor local","STAFF 3","STAFF III viewer","visor STAFF III"],"staff/index.html?lang=en","","visit","Local recordings","Open the viewer. No recording is included."],["brugada","experiment","","Brugada pattern",["Brugada diagram","100 Hz","patrón de Brugada","Brugada"],"brugada.html?lang=en","","visit","MULE-M",""],["alignment","experiment","","Alignment and the J point",["J point alignment","J-point","1000 Hz","half sample","alineación del punto J"],"brugada.html?lang=en#alignment","","visit","MULE-M",""],["vt","experiment","","Ventricular tachycardia measurements",["VT","time markers","taquicardia ventricular","ventricular tachycardia","TV","tachycardia","VT markers"],"tv.html?lang=en","","visit","MULE-M",""],["stgx","guide","","ST–T and Gₓ overview",["measuring repolarization","time reference","electrode distance","repolarización","ST T Gx","ST segment and T wave","ST T overview"],"explorar.html?lang=en","","visit","MULE-M",""],["study","guide","","Moving the probe in ST–T study 130",["study 130 method","estudio 130","método"],"estudio130.html?lang=en","","visit","MULE-M",""],["st","concept","","Signals and mechanisms of the ST–T interval",["ST-T signals","señales ST T"],"inicio-st.html?lang=en","","visit","MULE-M",""],["stpredict","experiment","","Predicting which ST–T signal peaks first",["ST prediction","peak time","predicción de picos"],"st.html?lang=en&predict=1&zoom=early","","visit","Repolarization",""],["stmeasure","experiment","","ST–T measurement",["ST slope","ST level","ST-T","time markers","intervalo ST T","pendiente ST","ST T","ST segment","ST measurement","ST T measurement","ST interval","medición ST T","segmento ST","medición ST","ST T interval","measuring ST T","ST segment measurement","medida del segmento ST"],"st.html?lang=en","","visit","Repolarization",""],["sttissue","experiment","","ST–T tissue and gradients",["tissue","gradients","ST-T","tejido y gradientes","ST T tissue","ST T gradients","tejido ST T","gradientes ST T"],"st.html?lang=en&view=tissue","","visit","Repolarization",""],["stvalidation","experiment","","ST–T validation",["ST-T validation","reserved grid","validación ST T","ST validation","validación ST"],"st.html?lang=en&view=validation","","visit","Repolarization",""],["stclass","guide","","ST–T peak prediction exercise",["teaching","prediction","predicción ST"],"educacion-st.html?lang=en","","visit","MULE-M",""],["stsheet","guide","","Student worksheet on the ST–T interval",["worksheet","hoja del alumno ST T"],"alumno.html?lang=en","","visit","MULE-M",""],["slope-st","concept","","Evidence on the ST slope",["ST slope","pendiente del segmento ST"],"evidencia.html?lang=en","","visit","MULE-M",""],["ident","experiment","","Repolarization identifiability",["I11-A","recovery gradients","APD90 gradients","ECG identifiability","identificabilidad de la repolarización","identifiability","identificabilidad","recovery times","model comparisons","repolarization gradients","similar ECGs","repolarización e identificabilidad"],"identificabilidad.html?lang=en","identificabilidad-local.html?lang=en","visit","Model comparisons",""],["standalone","experiment","","Cell profiles (standalone)",["ORd","three cell profiles","T wave","12 lead ECG","perfiles celulares independientes","cell profiles standalone","standalone cell profiles"],"identificabilidad.html?lang=en&mode=cell","identificabilidad-local.html?lang=en&mode=cell","visit","Model comparisons","Open the separate cell profile comparison."],["cable","experiment","","Cell and cable responses",["cell and tissue","ideal cable","two stimuli","recovery between stimuli","célula y cable"],"identificabilidad.html?lang=en#tejido","identificabilidad-local.html?lang=en#tejido","visit","Model comparisons",""],["vthree","experiment","","Pair Q in lead V3",["pair Q","V3","294 ms","50 µV","par Q"],"identificabilidad.html?lang=en&pair=0&margin=50&view=v3","identificabilidad-local.html?lang=en&pair=0&margin=50&view=v3","visit","Model comparisons","Move the cursor to 294 ms in lead V3."],["pairp","experiment","","Pair P at 25 µV",["pair P","margin","par P"],"identificabilidad.html?lang=en&margin=25&pair=1","identificabilidad-local.html?lang=en&margin=25&pair=1","visit","Model comparisons",""],["bounds","experiment","","Bounds and sensitivity",["recovery bounds","pair sensitivity","ventricular map","cotas de recuperación","sensibilidad"],"investigacion.html?lang=en","","visit","MULE-M",""],["lcurve","experiment","","Noise and the L-curve",["L curve","Tikhonov regularization","inverse problem","noise","angle β","33 samples","curva L","regularización","problema inverso","ruido","Lcurve","regularization","regularisation","regularización de Tikhonov","lambda","regularization parameter","regularization strength","Tikhonov parameter","beta angle","corner angle","L curve corner","inverse solution","parámetro de regularización","ángulo de la curva L"],"l-curve.html","","visit","Inverse problem","Adjust the regularization parameter λ and measure the angle β."],["sodium","experiment","","Cardiac sodium identifiability",["sodium current","Na channel","INa","fast sodium","sodium conductance","identificabilidad del sodio","corriente de sodio","sodium identifiability","sodium","sodio","Na+","Na current","sodium channels","sodium channel"],"sodium.html","","visit","Sodium current",""],["sodiumguide","guide","","Cardiac sodium identifiability guide",["sodium gradient","availability","Nernst","sodium guide","guía del sodio"],"sodium-guide.html","","visit","Sodium current",""],["weights","experiment","","RMSE sensitivity",["lead weighting","rank reversal","RMSE difference","ponderación de derivaciones"],"index.html?view=overview#weights","","visit","Overview",""],["map","experiment","05","Surface potential map",["surface map","simultaneous leads","mapa de potencial"],"index.html?view=overview#experiment","","visit","Module 05",""],["manual","guide","","Computational Electrocardiography",["forward problem","textbook","electrocardiografía computacional","problema directo"],"manual/en/textbook.html","","visit","Textbook",""],["guide","guide","","Exercise guide",["books and exercises","worked problems","guía de ejercicios"],"guia.html?lang=en#reading-en","","visit","Exercises",""],["directory","guide","","ECG module guides",["all 20 guides","guías de módulos"],"modules/index.html","","visit","All modules",""],["overview","guide","","All 20 modules",["all modules","todos los módulos"],"index.html?view=overview#modules","","visit","Overview",""],["na-pacing","experiment","","S₁–S₂ pacing",["S1 S2","sodium current","two stimuli","current clamp","Beeler Reuter","estimulación S1 S2","matched peaks","matched peaks M2","M1 and M2","similar slopes","374 ms","526 ms","picos iguales","picos coincidentes"],"sodium.html#pacing","","visit","Sodium current","Select Matched peaks · M2 to compare the two preparations."],["na-recovery","experiment","","Sodium current recovery",["double pulse","recovery time","sodium channel availability","recuperación del sodio","doble pulso"],"sodium.html#recovery","","visit","Sodium current",""],["na-clamp","experiment","","Sodium voltage clamp",["INa","fast current","driving force","voltage clamp","fijación de voltaje"],"sodium.html#clamp","","visit","Sodium current",""],["na-pairs","experiment","","Sodium counterexamples",["similar responses","held out measurement","sodium conductance","contraejemplos de sodio"],"sodium.html#pairs","","visit","Sodium current",""],["na-sensitivity","experiment","","Sodium sensitivity",["timing delay","noise","voltage offset","sodium reversal potential","sensibilidad al ruido"],"sodium.html#sensitivity","","visit","Sodium current",""],["na-rank","experiment","","Sodium parameter identifiability",["condition number","rank","local separation","identifiability","rango","número de condición"],"sodium.html#rank","","visit","Sodium current",""],["sg-conductance","guide","","Can different conductances produce the same current?",["sodium conductance","availability","disponibilidad"],"sodium-guide.html#conductance","","visit","Sodium current",""],["sg-s1s2","guide","","What does a second stimulus add?",["two stimuli","S1 S2","dos estímulos"],"sodium-guide.html#s1s2","","visit","Sodium current",""],["sg-repolarization","guide","","Are matching peaks enough?",["repolarization","action potential peaks","repolarización","matched peaks","matching peaks","picos coincidentes"],"sodium-guide.html#repolarization","","visit","Sodium current",""],["sg-recovery","guide","","How much recovers between two voltage pulses?",["pulse recovery","recuperación"],"sodium-guide.html#recovery","","visit","Sodium current",""],["sg-gradient","guide","","Separating activation, recovery and the sodium gradient",["sodium gradient","Nernst","gradiente de sodio"],"sodium-guide.html#gradient","","visit","Sodium current",""],["apd-original","experiment","","APD islands and layers",["APD islands and layers","action potential duration","T wave","V3","aVF","KCL 03","islas y capas","onda T","APD islands","APD prolongation","islas de APD","capas de APD","APD island","APD layer","prolonged APD","T wave inversion"],"apd-islands.html?lang=en","","visit","Repolarization",""],["apd-refinement","experiment","","APD islands and layers · Refinement",["APD islands and layers","action potential duration","mesh refinement","refinamiento"],"apd-islands.html?lang=en#refinement","","visit","Repolarization",""],["apd-contact","experiment","","APD islands and layers · Boundary contact",["APD islands and layers","action potential duration","ventricular boundary","contacto con el borde"],"apd-islands.html?lang=en#contact","","visit","Repolarization",""],["apd-anatomy","experiment","","APD islands and layers · Anatomies",["APD islands and layers","action potential duration","five anatomies","KCL","cinco anatomías"],"apd-islands.html?lang=en#anatomy","","visit","Repolarization",""],["apd-polarity","experiment","","APD islands and layers · Signed area",["APD islands and layers","action potential duration","aVF","T wave polarity","área con signo"],"apd-islands.html?lang=en#polarity","","visit","Repolarization",""],["apd-robustness","experiment","","APD islands and layers · Robustness",["APD islands and layers","action potential duration","stability","robustez"],"apd-islands.html?lang=en#robustness","","visit","Repolarization",""],["study1","experiment","","Study 130 · The 87 matches",["ST T","study 130","estudio 130","87 early matches","87 coincidencias"],"explorar130.html?lang=en&caso=1","","visit","Repolarization",""],["study2","experiment","","Study 130 · Move the probe",["ST T","study 130","estudio 130","move the poles","electrode position","mover la sonda","mover los polos","probe movement","move the probe","ST T probe","estudio 130 mover la sonda","probe position","move probe","probe displacement","displacement of the probe","posición de la sonda","desplazar la sonda","study 130 probe","ST probe","two electrodes"],"explorar130.html?lang=en&caso=2","","visit","Repolarization",""],["study3","experiment","","Study 130 · Two peaks",["ST T","study 130","estudio 130","grid resolution","two maxima","dos máximos"],"explorar130.html?lang=en&caso=3","","visit","Repolarization",""],["study4","experiment","","Study 130 · Another model",["ST T","study 130","estudio 130","TP06","ORd","ventricular kinetics","otro modelo"],"explorar130.html?lang=en&caso=4","","visit","Repolarization",""],["lc-weak","experiment","","L-curve · Fit the noise",["weak regularization","20 dB","regularización débil"],"l-curve.html?snr=20#guide","","visit","Inverse problem","Select Try weak regularization."],["lc-angle","experiment","","L-curve · Read the angle",["Tikhonov","angle β","10 dB","30 dB","ángulo beta"],"l-curve.html?snr=10#guide","","visit","Inverse problem",""],["lc-exact","experiment","","L-curve · Remove the noise",["exact data","inverse problem","datos exactos"],"l-curve.html?exact=1#guide","","visit","Inverse problem",""],["svg-plong","experiment","","Prescribed waveforms · Longer at +X",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=long","","visit","Ventricular gradient",""],["svg-pshort","experiment","","Prescribed waveforms · Shorter at +X",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=short","","visit","Ventricular gradient",""],["svg-pshape","experiment","","Prescribed waveforms · Same APD90, different area",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=shape","","visit","Ventricular gradient",""],["svg-pequal","experiment","","Prescribed waveforms · Same area, different APD90",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=equal","","visit","Ventricular gradient",""],["svg-ptilt","experiment","","Prescribed waveforms · Oblique gradient",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=tilt","","visit","Ventricular gradient",""],["svg-psimple","experiment","","Prescribed waveforms · Sphere A, linear profile",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=simple","","visit","Ventricular gradient",""],["svg-phidden","experiment","","Prescribed waveforms · Sphere B, interior change",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=hidden","","visit","Ventricular gradient",""],["svg-pcubic","experiment","","Prescribed waveforms · Move the electrodes",["ventricular gradient","gradiente ventricular","ondas prescritas"],"svg.html?lang=en&mode=prescribed&geo=ball&case=cubic","","visit","Ventricular gradient",""],["svg-cflat","experiment","","Coupled tissue · Uniform kinetics",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=flat","","visit","Ventricular gradient",""],["svg-clong","experiment","","Coupled tissue · Longer τclose at +X",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=long","","visit","Ventricular gradient",""],["svg-cshort","experiment","","Coupled tissue · Shorter τclose at +X",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=short","","visit","Ventricular gradient",""],["svg-ctilt","experiment","","Coupled tissue · Oblique gradient",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=tilt","","visit","Ventricular gradient",""],["svg-csimple","experiment","","Coupled tissue · Sphere A, linear profile",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=simple","","visit","Ventricular gradient",""],["svg-chidden","experiment","","Coupled tissue · Sphere B, interior change",["ventricular gradient","gradiente ventricular","tejido acoplado"],"svg.html?lang=en&mode=coupled&geo=ball&case=hidden","","visit","Ventricular gradient",""],["capture","concept","01","Stimulus capture",["second stimulus","peak voltage","segundo estímulo","captura"],"laboratorio.html?lang=en#celula","laboratorio-local.html?lang=en#celula","visit","Module 01","Explore in Cardiac cell."],["collision","experiment","02","Wave collision",["Mitchell Schaeffer","Aliev Panfilov","colisión de ondas"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","visit","Module 02","In module 02, locate Wave collision."],["focus","experiment","02","Propagation from a central focus",["Mitchell Schaeffer","Aliev Panfilov","foco central"],"laboratorio.html?lang=en#tejido","laboratorio-local.html?lang=en#tejido","visit","Module 02","In module 02, locate Central focus."],["recon","experiment","03","Reconstruction and coupled bidomain simulation",["extracellular field","reconstrucción","bidominio"],"laboratorio.html?lang=en#bidominio","laboratorio-local.html?lang=en#bidominio","visit","Module 03","In module 03, locate Reconstruction."],["quad","experiment","04","Rotating quadrupole",["cardiac source","cuadrupolo giratorio"],"laboratorio.html?lang=en#torso","laboratorio-local.html?lang=en#torso","visit","Module 04","In module 04, locate Rotating quadrupole."],["spheres","experiment","04","Spherical torso model",["conductivity","spherical solution","esferas"],"laboratorio.html?lang=en#torso","laboratorio-local.html?lang=en#torso","visit","Module 04","In module 04, locate Spheres."],["gold","concept","05","Augmented limb leads",["Goldberger","aVR aVL aVF","derivaciones aumentadas"],"laboratorio.html?lang=en#ecg","laboratorio-local.html?lang=en#ecg","visit","Module 05","Explore in Twelve leads."],["wilson","concept","05","Precordial leads",["Wilson central terminal","V1 V2 V3 V4 V5 V6","derivaciones precordiales","precordial leads","chest leads","derivaciones torácicas"],"laboratorio.html?lang=en#ecg","laboratorio-local.html?lang=en#ecg","visit","Module 05","Explore in Twelve leads."],["vent","experiment","07","Ventricular focus",["ectopic activation","foco ventricular"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07","In module 07, locate Ventricular focus."],["right","experiment","07","Right branch activation",["right branch off","rama derecha"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07","In module 07, locate Right branch off."],["av","concept","07","Atrioventricular delay",["AV delay","retraso auriculoventricular"],"laboratorio.html?lang=en#corazon","laboratorio-local.html?lang=en#corazon","visit","Module 07","Explore in 3D heart."],["mono","concept","03","Monodomain dynamics",["monodomain","monodominio"],"laboratorio.html?lang=en#bidominio","laboratorio-local.html?lang=en#bidominio","visit","Module 03","Explore in Bidomain."],["transfer","experiment","10","Field transfer and numerical convergence",["U1 U2 U3","transfer matrix","resolución de campo"],"laboratorio.html?lang=en&view=resolution#bidominio3d","laboratorio-local.html?lang=en&view=resolution#bidominio3d","visit","Module 10","In module 10, locate Field resolution."],["variation","concept","13","Beat-to-beat variation",["beat variability","variación entre latidos"],"laboratorio.html?lang=en#personalizacion","laboratorio-local.html?lang=en#personalizacion","visit","Module 13","Explore in Personalization."],["cross","experiment","16","Crossed comparison of MRI and CT",["Gerach KCL 01","comparación cruzada"],"laboratorio.html?lang=en#optimizacion3d","laboratorio-local.html?lang=en#optimizacion3d","visit","Module 16","Open Crossed comparison to compare MRI and CT."],["sites","experiment","18","Influence of each site",["site exclusion","exclusión de centros"],"laboratorio.html?lang=en#multicentrica","laboratorio-local.html?lang=en#multicentrica","visit","Module 18","In module 18, locate Influence of each site."],["nations","experiment","20","Influence of each country",["country exclusion","exclusión de países"],"laboratorio.html?lang=en#internacional","laboratorio-local.html?lang=en#internacional","visit","Module 20","In module 20, locate Influence of each country."]];
records.push(['staff-refs','reference','','STAFF III references',
 ['STAFF III','STAFF 3','Pettersson J et al 2000','Pettersson','PubMed','PMID 10650310',
 'DOI 10.1067/mhj.2000.101782','database citations','referencias bibliografia resumen',
 'American Heart Journal','Spatial individual and temporal variation of the high frequency QRS amplitudes in the 12 standard electrocardiographic leads',
 'adaptation notice AVISO TXT','abstract'],
 'staff/index.html#references','','visit','STAFF III','Pettersson et al. (2000). PubMed, DOI and the adaptation notice.']);
records.push(['downloads','download','','Download MULE-M '+version,
 [version,'current latest version','ZIP checksums SHA-256 SHA256 laboratory package download downloads descargar descargas'],
 'index.html?view=overview#downloads','','visit','Laboratory','Current ZIP and archived releases.']);
records.push(['previous-zips','download','','Earlier laboratory releases',
 ['previous releases','earlier releases','archive archived downloads ZIP checksums SHA-256 SHA256','versiones anteriores','MULE-M version original bilingual cited laboratorio','1.21.5 1.21.4 1.21.3 1.21.2 1.21.1 1.21.0 1.20.0 1.19.0 1.18.1 1.18.0 1.17.1 1.17.0 1.16.0 1.15.0 1.14.1 1.14.0 1.13.0 1.12.2 1.9.1 1.9.0 1.8.2 1.8.1 1.8.0 1.7.0 1.2.0 1.6.0 1.5.2 1.5.1 1.5.0 1.4.2 1.4.1 1.4.0 1.3.5 1.3.4 1.3.3 1.3.2 1.3.1 1.3.0 1.2.3 1.2.2 1.2.1'],
 'index.html?view=overview#previous-releases','','visit','Laboratory','Expand the list for archived ZIP files and checksums.']);
records.push(['lab-package-1111','download','','MULE-M 1.11.1 archive (ZIP)',
 ['version release laboratory previous downloads SHA-256 SHA256 checksums'],
 'https://mule-m.org/updates.html#lab-1-11-1','','visit','Laboratory','ZIP and checksum on mule-m.org.']);
const labCitations=[version,'1.21.5','1.21.4','1.21.3','1.21.2','1.21.1','1.21.0','1.20.0','1.19.0','1.18.1','1.18.0','1.17.1','1.17.0','1.16.0','1.15.0','1.14.1','1.9.2'];
const siteCitations=['1.14.6','1.14.5','1.14.4','1.14.3','1.14.2','1.14.1','1.14.0','1.13.1','1.13.0','1.12.1','1.12.0','1.11.0','1.10.0','1.9.2'];
function addCitation(v,site){
 const current=v===(site?siteCitations[0]:version);
 const path=site?'https://mule-m.org/publications.html#'+(current?'citation-website':'cite-website-'+v.replaceAll('.','-')):
  'software.html#'+(current?'citation':v==='1.9.2'?'archive':'release-'+v.replaceAll('.',''));
 const name=site?'Scientific website':'Laboratory';
 const aliases=[v,'v'+v,'MULE-M version '+v,'BibTeX RIS bib','citation files citations cite cita citas citar release',
  site?'website web science scientific sitio ciencia mule-m-science':'software lab laboratory laboratorio',
  current?'current latest actual vigente CFF':'archive historical previous earlier historico anteriores'];
 records.push([(site?'website-':'lab-')+v,'citation','',name+' '+v,aliases,path,'','visit',
  current?'Current release':'Earlier release', (current?'BibTeX, RIS and CFF':'BibTeX and RIS')+(site?' on mule-m.org.':' for this version.')]);
}
for(const v of labCitations)addCitation(v,false);
for(const v of siteCitations)addCitation(v,true);
let catalog,shown=0,hits=[],composition=false,pending=null;
const portable=location.protocol==='file:'||location.pathname.endsWith('-local.html');
function stopAction(){
 if(!pending)return;
 pending.observer.disconnect();clearTimeout(pending.expiry);pending=null;
}
function resetSearch(refocus=false){
 input.value='';renderSearch();
 if(refocus)input.focus({preventScroll:true});
}
function moveTo(el){
 if(!el.hasAttribute('tabindex')&&!el.matches('button,a,input,select'))el.tabIndex=-1;
 el.focus({preventScroll:true});el.scrollIntoView({block:'center',behavior:'instant'})
}
function activate(a,hash){
 stopAction();
 const sampling=a.kind==='sample',sheet=!sampling&&hash==='#tejido',route=hash.slice(1);
 const task={clicked:false,hash};pending=task;
 function fail(){
  if(task!==pending)return;
  stopAction();openMenu(true);list.scrollTop=0;input.focus({preventScroll:true});
  status.textContent=sampling?'Spatial sampling is unavailable. Wait for the editable sheet to finish calculating, then try again.':'This module is still loading. Check the laboratory and try again.'
 }
 function sync(){
  if(task!==pending)return;
  if(location.hash!==hash){stopAction();return}
  if(document.querySelector('dialog[open]'))return;
  const guide=document.querySelector('[data-mm-guide="'+(route==='celula-profiles'?'celula':route)+'"]');
  if(!guide||!guide.getClientRects().length)return;
  if(sampling||sheet){
   const b=document.getElementById('spOpen');
   if(!b||!b.getClientRects().length)return;
   const panel=document.getElementById('sampling'),on=b.getAttribute('aria-expanded')==='true';
   if(on!==sampling){
    const button=sampling?b:document.getElementById('spClose');
    if(task.clicked||!button||!button.getClientRects().length)return;
    if(button.disabled){fail();return}
    task.clicked=true;button.click();queueMicrotask(sync);return
   }
   if(sampling){
    const title=panel?.querySelector('#spTitle');
    if(!title||!title.getClientRects().length||!panel.querySelector('#spClose')||!panel.querySelector('#spReveal'))return;
    stopAction();moveTo(title);return
   }
   if(panel)return;
  }
  stopAction();
  const heading=Array.from(document.querySelectorAll('main h1')).find(el=>el.getClientRects().length);
  moveTo(heading||guide)
 }
 task.observer=new MutationObserver(sync);
 task.observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','aria-expanded','data-mm-guide','hidden','class','open']});
 task.expiry=setTimeout(fail,15000);
 if(location.hash!==hash)location.hash=hash;
 requestAnimationFrame(sync)
}
function internal(a,url){
 return lab&&/^laboratorio(?:-local)?\.html\?lang=en(?:&practice=sampling)?#/.test(a.web)&&
 (numbers.includes(url.hash.slice(1))||url.hash==='#celula-profiles')
}
function appendResults(){
 const first=shown;
 const destination=a=>new URL(portable?a.local:a.web,new URL(base,location.href));
 const allTabs=hits.length>0&&hits.every(a=>!internal(a,destination(a)));
 const citations=hits.length>0&&hits.every(a=>a.type==='citation');
 for(const a of hits.slice(shown,shown+6)){
  const url=destination(a),same=internal(a,url);
  const li=element('li','',results);
  let groupId='';
  if(citations){
   const group=citationGroup(a);
   groupId='mm-cites-'+group;
   if(!shown||group!==citationGroup(hits[shown-1])){
    const labels=['Current versions (BibTeX, RIS, CFF)','Laboratory archive (BibTeX, RIS)','Website archive (BibTeX, RIS)'];
    const heading=element('small',labels[group],li);
    heading.id=groupId;heading.className='mm-group';
   }
  }
  const link=element('a','',li);
  link.href=url.href;link.dataset.entry=a.id;link.id='mm-hit-'+a.id;
  const type={experiment:'Experiment',module:'Module',guide:'Guide',concept:'Concept',reference:'Reference',citation:'Citation',download:'Download'}[a.type];
  if(citations)link.className='mm-cite';
  else element('small',a.type==='module'?a.context:type+' · '+a.context,link);
  element('strong',a.title,link);
  if(!citations&&a.hint)element('span',a.hint,link);
  if(!same){
   link.target='_blank';link.rel='noopener noreferrer';
   if(allTabs)link.setAttribute('aria-describedby',groupId?groupId+' mm-tab-note':'mm-tab-note');
   else element('span','Opens in a new tab',link).className='mm-tab'
  }
  link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.stopPropagation();
   if(same){
    event.preventDefault();resetSearch();if(mobile.matches)dismiss();
    activate(a,url.hash)
   }else{
    stopAction();
    setTimeout(()=>{resetSearch();if(mobile.matches)dismiss();else input.focus({preventScroll:true})},0)
   }
  });
  shown++
 }
 results.hidden=!shown;more.hidden=shown===hits.length;
 status.textContent=hits.length?(more.hidden?hits.length+(hits.length===1?' result':' results'):'Showing '+shown+' of '+hits.length+' results'):'No results. Try a module number or a shorter term.';
 if(allTabs){status.append('. ');element('span','Links open in a new tab.',status).id='mm-tab-note'}
 if(first)results.children[first]?.querySelector('a')?.focus()
}
function renderSearch(){
 matches.scrollTop=0;results.replaceChildren();results.hidden=true;more.hidden=true;shown=0;hits=[];
 const text=input.value.trim();clear.hidden=!input.value;
 status.textContent='';help.hidden=!!text;
 if(!text)return;
 catalog??=makeIndex(records);hits=catalog.find(text);appendResults();
}
function clearOnEscape(e){
 if(e.key!=='Escape'||e.isComposing||composition||!input.value||!searchBox.contains(root.activeElement))return false;
 e.preventDefault();e.stopPropagation();resetSearch(true);return true
}
input.addEventListener('compositionstart',()=>{composition=true});
input.addEventListener('compositionend',()=>{composition=false;renderSearch()});
input.addEventListener('blur',()=>{composition=false});
input.addEventListener('input',e=>{
 stopAction();
 if(e.isComposing)return;
 if(e.isTrusted||!input.value)composition=false;
 if(!composition)renderSearch()
});
clear.onclick=()=>resetSearch(true);more.onclick=appendResults;
for(const type of ['keydown','keyup','keypress','input','change','beforeinput','compositionstart','compositionend'])searchBox.addEventListener(type,e=>e.stopPropagation());
searchBox.addEventListener('keydown',e=>{
 if(e.isComposing||composition||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
 const links=[...results.querySelectorAll('a')],at=links.indexOf(e.target);
 if(e.target===input&&e.key==='Enter'){e.preventDefault();links[0]?.click();return}
 if(!links.length||e.target!==input&&at===-1)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();
  const next=at+(e.key==='ArrowDown'?1:-1);
  (next===-2?links.at(-1):links[next]||input).focus()
 }
});
window.addEventListener('pagehide',()=>{stopAction();resetSearch()});
window.addEventListener('hashchange',()=>{if(pending&&location.hash!==pending.hash)stopAction()});
window.addEventListener('popstate',()=>{if(pending&&location.hash!==pending.hash)stopAction()});
document.addEventListener('keydown',e=>{if(e.isTrusted&&pending&&e.key==='Escape')stopAction()},true);
document.addEventListener('pointerdown',e=>{if(e.isTrusted&&pending)stopAction()},true);
if(lab&&location.hash==='#tejido'&&new URLSearchParams(location.search).get('practice')==='sampling'){
 const target=new URL(location.href);target.searchParams.delete('practice');
 try{history.replaceState(history.state,'',target)}catch{}
 activate({kind:'sample'},'#tejido')
}

function openMenu(open){
 if(!open&&input.value)resetSearch();
 const opening=open&&!expanded;
 expanded=open;
 page.classList.toggle('mm-open',open);
 launch.setAttribute('aria-expanded',String(open));
 nav.hidden=!open;shade.hidden=!open||!mobile.matches;
 launch.textContent=open?'Laboratory':'☰  Laboratory';
 launch.title=open?'Hide navigation':'Show navigation';
 launch.setAttribute('aria-label','Laboratory · '+launch.title);
 if(opening){
  list.scrollTop=0;
  const group=nav.querySelector('[aria-current]')?.closest('details');
  for(let d=group;d;d=d.parentElement?.closest('details'))d.open=true;
  if(nav.querySelector('.cell-heading.current'))showCellViews(true);
  revealCurrent();
 }
 if(!mobile.matches){folded=!open;try{sessionStorage.setItem('mule-narrow',folded?'1':'0')}catch{}}
}
function revealCurrent(){
 if(!expanded||nav.hidden||searchBox.contains(root.activeElement)||input.value)return;
 const cur=nav.querySelector('[aria-current]');
 if(!cur||!cur.getClientRects().length)return;
 const box=list.getBoundingClientRect(),row=cur.getBoundingClientRect();
 if(row.top<box.top+8)list.scrollTop+=row.top-box.top-12;
 else if(row.bottom>box.bottom-8)list.scrollTop+=row.bottom-box.bottom+12;
}
function dismiss(){openMenu(false);launch.focus({preventScroll:true})}
launch.onclick=()=>{
 openMenu(!expanded);
 if(mobile.matches)launch.focus({preventScroll:true});
};
shade.onclick=dismiss;
document.addEventListener('keydown',e=>{
 if(!expanded||e.defaultPrevented||e.isComposing||composition)return;
 if(clearOnEscape(e))return;
 if(e.key==='Escape'&&(mobile.matches||root.activeElement)){
  e.preventDefault();dismiss();return;
 }
 if(!mobile.matches||e.key!=='Tab'||e.ctrlKey||e.altKey||e.metaKey)return;
 const items=[launch,...nav.querySelectorAll('summary,a[href],button,input')].filter(el=>el.getClientRects().length&&(!el.checkVisibility||el.checkVisibility()));
 const at=items.indexOf(root.activeElement);
 if(!items.length)return;
 e.preventDefault();
 const next=at<0?0:(at+(e.shiftKey?-1:1)+items.length)%items.length;
 items[next].focus();
},true);
nav.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 stopAction();resetSearch();if(mobile.matches)dismiss();
 if(lab&&link.dataset.cellView)showCellViews(true);
});
mobile.addEventListener('change',()=>{
 const active=root.activeElement,keep=expanded&&(searchBox.contains(active)||!!input.value);
 openMenu(keep||(!mobile.matches&&!folded));
 if(keep&&active)requestAnimationFrame(()=>{if(root.activeElement===active)active.scrollIntoView({block:'nearest'})})
});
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
 const previous=list.scrollTop;
 const wasOpen=new Set([...nav.querySelectorAll('details[open]')].map(d=>d.id));
 const focusedId=root.activeElement?.id;
 list.replaceChildren();
 const mast=element('div','',list);mast.className='signature';
 const brand=element('a','All 20 modules',mast);
 brand.href=base+'index.html?lang=en#modules';
 const directory=element('div','',mast);
 const start=element('a','Lab home',directory);
 start.href=base+'index.html';
 directory.append(' / ');
 const lesson=window.muleLesson?.context();
 const science=element('a',lesson?'← '+lesson[0]:'Science site',directory);
 science.href=lesson?lesson[1]:new URL('https://mule-m.org/index.html',new URL(base, location.href)).href;
 if(!lesson){
  science.title='MULE-M science website (opens in a new tab)';
  science.target='_blank';science.rel='noopener noreferrer';
  science.setAttribute('aria-label',science.textContent+' (opens in a new tab)');
 }
 science.referrerPolicy='no-referrer';
 science.className='mx-science';
 if(lesson)science.dataset.returnLink='';
 start.style.fontSize=science.style.fontSize='14px';
 element('div','Multiscale Laboratory for Electrocardiology – Modeling',mast).lang='en';
 const section=(id,title,badge,defaultOpen=false)=>{
  const d=element('details','',list);d.id=id;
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
 element('p','Modules',list);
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
 element('p','Laboratories',list);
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
 const note=element('footer','MULE-M '+version,list);
 note.insertAdjacentHTML('afterbegin',"<svg class=\"mx-emblem\" aria-hidden=\"true\" width=\"26\" viewBox=\"-1 -4 66 36\"><path d=\"M2 23H11.6L15.2 29L20 -1L32 20.6L44 -1L48.8 29L52.4 23H62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>");
 element('div','Alejandro Bermejo, M.D.',note);
 element('div','Teaching and research. No clinical use.',note);
 openMenu(hash==='#modules'&&home?true:(expanded??(!mobile.matches&&!folded)));
 list.scrollTop=previous;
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
