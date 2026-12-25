(()=>{
'use strict';
const $=id=>document.getElementById(id),vt=document.body.dataset.kind==='vt';
function language(){
 const fragment=new URLSearchParams(location.hash.slice(1)).get('lang');
 return ((location.protocol==='file:'&&fragment)||new URLSearchParams(location.search).get('lang'))==='en';
}
let en=language(),records=null,seq=0,busy=false,message='',controller=null;
let r,episode,number=0,lead=0,left=0,span=0,marker=0,marks=[],target=0,drag=null;
const tr=(a,b)=>en?b:a;
const put=(id,t)=>{$(id).textContent=t};
const fmt=(x,d=0)=>Number.isFinite(x)?x.toFixed(d).replace('.',en?'.':','):'—';
const roundSlope=x=>Number.isFinite(x)?Math.sign(x)*Math.round(Math.abs(x)*100+Number.EPSILON*Math.max(1,Math.abs(x)*100)*4)/100:x;
const ms=i=>i*1000/r.fs;
const seconds=i=>fmt(i/r.fs,3)+' s';
const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
const nearest=(a,b)=>Math.round(a*b/1000);
function choices(id,items,value){
 $(id).replaceChildren(...items.map((s,i)=>new Option(s,String(i))));
 $(id).selectedIndex=value;
}
function line(points,t){
 for(let j=1;j<points.length;j++){
  const [a,y]=points[j-1],[b,z]=points[j];
  if(t>=a&&t<=b)return y+(z-y)*(t-a)/(b-a);
 }
 return 0;
}
function illustration(){
 if(!vt){
  const paths=[
   [[0,0],[90,0],[120,.04],[150,0],[180,0],[200,.24],[220,-.32],[240,.46],[260,.31],[300,.21],[340,.12],[400,-.05],[470,-.19],[510,-.14],[590,0],[800,0]],
   [[0,0],[90,0],[120,.04],[150,0],[180,0],[200,.24],[220,-.32],[240,.15],[260,.02],[300,.025],[340,.03],[400,.11],[470,.18],[510,.13],[590,0],[800,0]]
  ];
  return [0,1].map(j=>({fs:100,n:240,names:['V1','V2'],value:(k,t)=>t<0||t>=240?NaN:line(paths[j],(t%80)*10)*(k?1.26:1)}));
 }
 const beats=Array.from({length:12},(_,i)=>2000+i*280);
 const normal=[[0,0],[20,.18],[42,-.9],[68,.39],[88,0],[140,0],[236,.19],[356,0]];
 const broad=[[0,0],[32,-.28],[68,-1.23],[106,-.63],[132,.25],[158,.08],[215,.38],[265,0]];
 const events=[...[250,1000,6110,6860].map(t=>[t,normal]),...beats.map(t=>[t,broad])];
 return [{fs:500,n:3800,names:['V1','II'],episodes:[{start:1000,end:2680,beats:beats.map(t=>t/2+34)}],
  value(k,t){
   if(t<0||t>=3800)return NaN;
   for(const [at,p] of events)if(2*t>=at&&2*t<=at+p.at(-1)[0])return line(p,2*t-at)*(k?-.68:1);
   return 0;
  }
 }];
}
const demo=illustration();
function groupName(g){return [
 tr('Patrón basal de tipo I prominente','Prominent baseline type I pattern'),
 tr('Patrón basal patológico sin subtipo','Abnormal baseline pattern, subtype unspecified'),
 tr('Código 0 con diagnóstico registrado','Code 0 with recorded diagnosis'),
 tr('Código 0 sin diagnóstico registrado','Code 0 without recorded diagnosis')
][g]}
function labels(){
 document.documentElement.lang=en?'en':'es';
 const title=vt?tr('Taquicardia ventricular','Ventricular tachycardia'):tr('Patrón de Brugada','Brugada pattern');
 document.title=title+' | MULE-M 1.7.0';
 put('title',title);
 put('area',tr('Fisiopatología ventricular','Ventricular pathophysiology'));
 put('lang',tr('English','Español'));$('lang').lang=en?'es':'en';
 put('recenter',tr('Volver a la marca','Return to marker'));
 put('which',vt?tr('Episodio','Episode'):tr('Trazado','Trace'));
 put('channels',tr('Canal de medida','Measurement channel'));put('scale',tr('Ventana','Window'));
 put('start',vt?tr('Inicio','Onset'):tr('Inicio del registro','Record start'));
 put('end',vt?tr('Terminación','Termination'):tr('Final del registro','Record end'));
 put('reset',tr('Restablecer','Reset'));
 put('role',tr('Marcador','Marker'));put('minus','−');put('plus','+');
 $('minus').title=tr('Una muestra antes','One sample earlier');$('plus').title=tr('Una muestra después','One sample later');
 for(const id of ['minus','plus'])$(id).setAttribute('aria-label',$(id).title);
 $('move').setAttribute('aria-label',tr('Posición del marcador','Marker position'));
 put('measure',vt?tr('Intervalos del episodio','Episode intervals'):tr('Amplitud y pendiente','Amplitude and slope'));
 put('help',tr('Elige el marcador y arrástralo en cualquiera de los dos trazados. Los botones − y + avanzan una muestra en cada sentido. La escala vertical se ajusta a cada canal.','Choose a marker and drag it on either trace. Use − and + to move by one sample. Each channel has its own vertical scale.'));
 put('local',vt?tr('Registro local de Leipzig','Local Leipzig record'):tr('Registros locales de Brugada-HUCA','Local Brugada-HUCA records'));
 put('how',vt?tr('Selecciona juntos x108.hea, x108.dat y x108.atr de la versión 1.0.0. El registro contiene doce derivaciones y dos electrogramas intracardíacos.','Select x108.hea, x108.dat and x108.atr together from version 1.0.0. This record includes twelve leads and two intracardiac electrograms.'):tr('Abre la carpeta descomprimida de la versión 2.0.0. Para una selección parcial, reúne SHA256SUMS.txt, metadata.csv y cada pareja .hea y .dat en una carpeta y selecciona los archivos juntos.','Open the extracted version 2.0.0 folder. For a subset, place SHA256SUMS.txt, metadata.csv and each .hea and .dat pair in one folder and select the files together.'));
 put('open',vt?tr('Abrir los tres archivos','Open three files'):tr('Abrir carpeta HUCA','Open HUCA folder'));
 if(!vt)put('subset',tr('Seleccionar archivos','Select files'));
 put('clear',tr('Cerrar registros y volver al esquema','Close records and return to diagram'));
 if(!vt)$('how').textContent+=tr(' Incluso para un subconjunto se lee el archivo metadata.csv completo. Solo se usan el identificador para emparejar los archivos, el patrón basal y la etiqueta diagnóstica.','Even for a subset, the reader reads all of metadata.csv. It uses only the identifier to match files, the baseline pattern and the diagnostic label.');
 put('privacy',tr('Solo se aceptan los originales indicados. Se verifica su SHA-256 en el dispositivo. El lector no transmite ni almacena señales en disco.','Only the specified originals are accepted. SHA-256 is checked on this device. The reader does not transmit signals or write them to disk.'));
 $('privacy').textContent+=tr(' Para revisar registros, usa una copia verificada sin conexión. Cierra los registros antes de compartir pantalla. Evita capturas y cruces con datos personales.','Review records offline with a verified copy. Close records before screen sharing. Avoid screenshots and linkage with personal data.');
 put('author',vt?'Klehs et al. (2025). PhysioNet.':'Costa Cortez & Garcia Iglesias (2026). PhysioNet.');
 put('notice',tr('Piloto docente para investigación. Sin uso clínico.','Teaching and research pilot. Not for clinical use.'));
 put('other',vt?tr('Patrón de Brugada','Brugada pattern'):tr('Taquicardia ventricular','Ventricular tachycardia'));
 const query='?lang='+(en?'en':'es');
 $('lab').href='laboratorio.html'+query+'#torax';$('other').href=(vt?'brugada':'tv')+'.html'+query;
}
function status(){
 const errors={
 missing:tr('Faltan archivos originales o no forman un conjunto válido.','Missing originals or incomplete file set.'),
 digest:tr('La huella SHA-256 difiere del original. Comprueba la versión.','SHA-256 differs from the original. Check the version.'),
 duplicate:tr('Se han encontrado archivos duplicados.','Duplicate files found.'),
 size:tr('Tamaño de archivo incompatible.','Unsupported file size.'),
 crypto:tr('La verificación requiere Web Crypto. Abre el ZIP extraído o utiliza HTTPS.','Verification needs Web Crypto. Open the extracted ZIP or use HTTPS.'),
 format:tr('No se pudo validar el registro.','Unable to validate this record.')
 };
 $('status').classList.toggle('error',!!message);
 put('status',busy?tr('Comprobando archivos…','Verifying files…'):message?(errors[message]||errors.format)+tr(' Se muestra el esquema docente.',' The teaching diagram is displayed.'):records?tr('Integridad verificada.','Integrity verified.'):'');
 $('clear').hidden=!records&&!busy&&!message;
 $('open').disabled=busy;if(!vt)$('subset').disabled=busy;
}
const durations=()=>vt?[1000,3000,6000]:[600,1200,2400];
function selectLabels(){
 put('aim',vt?(lead>=12?tr('Delimita el intervalo A–B del electrograma y compáralo con la derivación de superficie.','Mark interval A–B on the electrogram and compare it with the surface lead.'):tr('Compara el inicio y el final del episodio. Sitúa A y B en los límites de un mismo QRS.','Compare onset and termination. Place A and B at the boundaries of a single QRS complex.')):tr('Compara V1 y V2 y cuantifica el efecto de desplazar el punto J una muestra.','Compare V1 and V2 and quantify the effect of shifting the J point by one sample.'));
 put('badge',records?(vt?tr('Registro original de PhysioNet','Original PhysioNet recording'):'HUCA / '+groupName(r.group)):tr('Esquema docente sin datos de pacientes','Teaching diagram without patient data'));
 $('badge').classList.toggle('real',!!records);
 const cases=vt?r.episodes.map((e,j)=>String(j+1)+' / '+r.episodes.length+'   '+e.beats.length+tr(' latidos',' beats')):
 records?records.map((e,j)=>String(j+1)+' / '+records.length+'   '+groupName(e.group)):[tr('ST descendente y T negativa','Descending ST and negative T'),tr('T positiva de referencia','Positive T reference')];
 choices('case',cases,number);
 choices('lead',r.names.map(n=>['RVA12','ABL12'].includes(n)?n+' (EGM)':n),lead);
 choices('zoom',durations().map(n=>fmt(n/1000,1)+' s'),durations().findIndex(n=>nearest(n,r.fs)===span));
 choices('marker',vt&&lead>=12?['A (EGM)','B (EGM)']:vt?[tr('A. Inicio','A. Start'),tr('B. Fin','B. End')]:[tr('Referencia','Reference'),'J',tr('Punto en T','Point on T')],marker);
 put('sampling',r.fs+' Hz / '+fmt(1000/r.fs,r.fs===977?3:0)+tr(' ms por muestra',' ms per sample'));
 
 put('explain',vt&&lead>=12?tr('A y B delimitan un intervalo manual en un electrograma intracardíaco. La duración del QRS se mide en una derivación de superficie.','A and B delimit a manual interval on an intracardiac electrogram. Measure QRS duration on a surface lead.'):vt?tr('El ciclo medio es el tiempo entre la primera y la última marca dividido por el número de intervalos. La frecuencia se obtiene como 60 000 dividido por el ciclo medio en ms.','Mean cycle length is the interval from the first to the last beat mark divided by the number of intervals. Rate equals 60,000 divided by mean cycle length in ms.'):tr('Selecciona una referencia isoeléctrica, el punto J y un punto de la onda T del mismo latido. La pendiente se calcula entre J y J + 80 ms. Los valores con ±10 ms muestran el efecto de mover J una muestra.','Select an isoelectric reference, the J point and a point on the T wave within one beat. Slope is measured from J to J + 80 ms. The ±10 ms values show the effect of shifting J by one sample.'));
 put('limits',vt?(records?tr('Los ocho episodios proceden de un único registro. Las marcas indican anotaciones de la fuente. La morfología no demuestra un circuito de reentrada.','All eight episodes come from one recording. Marks denote source annotations. Morphology does not establish a re-entry circuit.'):tr('Los límites y las marcas son ilustrativos. II es −0,68 × V1. Los dos trazados no son independientes ni reproducen la propagación tisular.','Boundaries and markers are illustrative. II equals −0.68 × V1. The traces are not independent and do not model tissue propagation.')):(records?tr('La clasificación basal procede de HUCA. Un patrón basal y un diagnóstico clínico son variables distintas. Los marcadores son manuales.','Baseline labels come from HUCA. Baseline pattern and clinical diagnosis are separate variables. Markers are manual.'):tr('En este esquema geométrico V2 es 1,26 × V1. Los trazados no son independientes. No permiten inferir el mecanismo electrofisiológico ni diagnosticar el síndrome.','In this diagram V2 equals 1.26 × V1. The traces are not independent. They cannot establish an electrophysiological mechanism or a diagnosis.')));
 status();
}
function choose(index){
 drag=null;number=index;
 r=(records||demo)[vt?0:index];episode=vt?r.episodes[index]:null;
 span=nearest(durations()[1],r.fs);lead=records?(vt?1:6):0;
 left=vt?limit(episode.start-Math.round(span*.32),0,r.n-span):0;
 clearMarks();selectLabels();draw();
}
function clearMarks(){
 drag=null;
 marks=records?(vt?[null,null]:[null,null,null]):vt?[1000,1079]:[16,26,47];
 marker=vt||records?0:1;target=marks[marker]??(left+Math.round(.4*span));$('marker').selectedIndex=marker;
}
function chart(k,axis,w){
 const h=axis?169:145,x0=62,right=w-15,len=right-x0,top=15,bottom=136;
 const X=i=>x0+(i-left)*len/(span-1);
 let lo=Infinity,hi=-Infinity;
 const values=Array.from({length:span},(_,i)=>r.value(k,left+i));
 for(const y of values)if(Number.isFinite(y)){lo=Math.min(lo,y);hi=Math.max(hi,y)}
 const level=Math.max(.5,Math.ceil(Math.max(Math.abs(lo),Math.abs(hi)) * 4)/4);
 const range=Number.isFinite(level)?level:1,Y=y=>(top+bottom)/2-y*(bottom-top)/(2*range);
 let s='<svg role="img" aria-label="'+r.names[k]+', mV" viewBox="0 0 '+w+' '+h+'">';
 const rule=(x,y,X,Y,c,d='')=>{s+='<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" '+d+'/>'};
 const text=(x,y,str,c='#3f5265',anchor='middle')=>{s+='<text x="'+x+'" y="'+y+'" font-size="12" text-anchor="'+anchor+'" fill="'+c+'">'+str+'</text>'};
 if(vt&&episode.end>left&&episode.start<left+span){
  const a=Math.max(x0,X(episode.start)),b=Math.min(right,X(episode.end));
  s+='<rect x="'+a+'" width="'+(b-a)+'" y="'+top+'" height="'+(bottom-top)+'" fill="#ecf7f3"/>';
 }
 for(let q=-2;q<=2;q++){
  const y=Y(range*q/2);rule(x0,y,right,y,q?'#dce4ec':'#9db1c1');
  if(q%2===0)text(x0-9,y+4,fmt(range*q/2,q===0?0:2),'#344d64','end');
 }
 const step=ms(span)/(w<530?3:6),tick=[100,200,250,500,1000,2000,2500,5000].find(x=>x>=step)||5000;
 for(let t=Math.ceil(ms(left)/tick)*tick;t<=ms(left+span-1);t+=tick){
  const x=X(t*r.fs/1000);rule(x,top,x,bottom,'#d7e2ea');
  if(axis&&x<right-24)text(x,155,fmt(t/1000,2));
 }
 if(axis)text(right+4,155,'s');
 text(x0-9,48,'mV','#445a6e','end');
 text(x0-9,104,r.names[k],'#0053a1','end');
 let path='',begin=true;
 values.forEach((v,j)=>{if(!Number.isFinite(v)){begin=true;return}
  path+=(begin?'M':'L')+X(j+left).toFixed(2)+' '+Y(v).toFixed(2);begin=false});
 s+='<path d="'+path+'" stroke="#004f96" stroke-width="1.7" fill="none" stroke-linejoin="round"/>';
 if(vt){
  for(const time of episode.beats)if(time>=left&&time<left+span)rule(X(time),top,X(time),top+7,'#006455','stroke-width="2.5"');
  for(const time of [episode.start,episode.end])if(time>=left&&time<left+span)rule(X(time),top,X(time),bottom,'#006455','stroke-dasharray="4 3"');
 }
 marks.forEach((time,i)=>{
  if(time==null||time<left||time>=left+span)return;
  const x=X(time),color=i===marker?'#ae400a':'#253b56';
  rule(x,top,x,bottom,color,i===marker?'stroke-width="1.8"':'stroke-dasharray="3 3"');
  const val=r.value(k,time);
  if(Number.isFinite(val))s+='<circle cx="'+x+'" cy="'+Y(val)+'" r="3.3" fill="'+color+'"/>';
  const crowded=marks.some((p,l)=>l!==i&&p!=null&&p>=left&&p<left+span&&Math.abs(X(p)-x)<23);
  if(!crowded||i===marker)text(x,12,(vt?['A','B']:['Ref','J','T'])[i],color);
 });
 return s+'</svg>';
}
function readout(){
 const warnings=[];
 if(vt&&(left>=episode.end||left+span<=episode.start))warnings.push(tr('La ventana no muestra el episodio seleccionado. Las cifras corresponden a ese episodio.','The selected episode is outside this window. The statistics refer to the selected episode.'));
 const dl=$('values');dl.replaceChildren();
 function row(name,value){
  const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');
  t.textContent=name;v.textContent=value;d.append(t,v);dl.append(d);
 }
 const mv=(label,x,unit='µV',prec=0)=>row(label,Number.isFinite(x)?fmt(x,prec)+' '+unit:'—');
 if(vt){
  const cycle=MuleRecords.meanCycle(episode,r.fs);
  row(tr('Inicio','Start'),seconds(episode.start));row(tr('Fin','End'),seconds(episode.end));
  row(tr('Duración','Duration'),seconds(episode.end-episode.start));
  row(tr('Latidos marcados','Marked beats'),String(episode.beats.length));
  mv(tr('Ciclo medio','Mean cycle'),cycle,'ms',1);
  mv(tr('Frecuencia','Rate'),60000/cycle,tr('lpm','bpm'),1);
  const [a,b]=marks;
  const key=tr('Intervalo A–B','A–B interval');
  if(a!=null&&b!=null&&b<=a)row(key,tr('Revisa el orden','Check order'));
  else mv(key,a!=null&&b!=null?ms(b-a):NaN,'ms',1);
  if(a!=null&&b!=null&&b>a){
   const count=episode.beats.filter(i=>i>=a&&i<=b).length;
   if(a<episode.start||b>=episode.end)warnings.push(tr('A o B queda fuera del episodio seleccionado.','A or B is outside the selected episode.'));
   if(count>1)warnings.push(tr('A–B abarca varias marcas de latido.','A–B includes multiple beat markers.'));
   if(lead<12)warnings.push(tr('Interpreta A–B como duración del QRS solo si ambas marcas delimitan el mismo complejo.','Interpret A–B as QRS duration only if both markers delimit a single complex.'));
  }
 }else{
  const [base,j,t]=marks;
  const v=base!=null&&j!=null&&j>base?MuleRecords.measure(r,lead,base,j,t):[];
  if(base!=null&&j!=null&&j<=base)row(tr('Referencia','Reference'),tr('Debe preceder a J','Must precede J'));
  mv('J',v[0]);mv('J + 40 ms',v[1]);mv('J + 80 ms',v[2]);
  mv(tr('Pendiente ST','ST slope'),roundSlope(v[3]),'µV/ms',2);
  mv(tr('Punto en T','Point on T'),t!=null&&t>j?v[4]:NaN);
  if(t!=null&&j!=null&&t<=j)row('T',tr('Debe seguir a J','Must follow J'));
  mv('J − 10 ms',v[5]);mv('J + 10 ms',v[6]);
  if(!records&&marks.every(i=>i!=null)&&new Set(marks.map(i=>Math.floor(i/80))).size>1)warnings.push(tr('Las marcas pertenecen a latidos distintos.','The markers are on different beats.'));
  if(records)warnings.push(tr('Comprueba que la referencia, J y T pertenecen al mismo latido.','Check that the reference, J and T are on the same beat.'));
 }
 $('warning').hidden=!warnings.length;
 put('warning',warnings.join(' '));
}
function draw(){
 const src=records?(vt?'Leipzig x108':'HUCA '+(number+1)+' / '+records.length):tr('Esquema','Diagram');
 put('source',src+tr(' / Medición en ',' / Measuring ')+r.names[lead]);
 const view=$('plot'),width=Math.max(270,Math.round(view.clientWidth));
 const pair=records?(lead===6?7:6):(lead===0?1:0);
 view.innerHTML=chart(lead,false,width)+chart(pair,true,width);
 $('seek').max=r.n-span;$('seek').value=left;$('seek').disabled=span===r.n;
 $('seek').setAttribute('aria-valuetext',seconds(left)+' – '+seconds(left+span-1));
 put('position',tr('Intervalo visible','Visible interval')+'   '+seconds(left)+' – '+seconds(left+span-1));
 const away=target<left||target>=left+span;
 $('move').hidden=away;$('recenter').hidden=!away;
 $('move').min=left;$('move').max=left+span-1;$('move').value=target;
 $('minus').disabled=away||target===0;$('plus').disabled=away||target===r.n-1;
 put('time',marks[marker]==null?tr('Sin fijar','Unset'):seconds(target));
 const hidden=marks.some(t=>t!==null&&(t<left||t>=left+span));
 put('measure',(vt?tr('Episodio ','Episode ')+(number+1):tr('Amplitud y pendiente','Amplitude and slope'))+' / '+r.names[lead]);
 if(hidden)put('position',$('position').textContent+tr(' (hay marcas fuera de la ventana)',' (some markers are outside the window)'));
 $('move').setAttribute('aria-valuetext',marks[marker]==null?tr('Sin fijar','Unset'):seconds(target));
 readout();
}
function move(t,follow=true){
 target=limit(t,0,r.n-1);marks[marker]=target;
 if(follow)left=limit(left,target-span+1,target);
 draw();
}
function pan(newLeft){
 left=limit(newLeft,0,r.n-span);
 if(marks[marker]==null)target=left+Math.floor(span/2);
 draw();
}
$('plot').onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 const svg=e.target.closest('svg');if(!svg)return;
 const box=svg.getBoundingClientRect();
 const scale=box.width/svg.viewBox.baseVal.width;
 const a=box.left+62*scale,b=box.right-15*scale;
 if(!(b>a))return;
 if(e.clientX<a||e.clientX>b)return;
 drag={a,b,id:e.pointerId,index:marker,prior:marks[marker],position:target};
 $('plot').setPointerCapture(e.pointerId);place(e);
};
function place(e){
 if(!drag||drag.id!==e.pointerId)return;
 move(left+Math.round(limit((e.clientX-drag.a)/(drag.b-drag.a),0,1)*(span-1)),false);
}
$('plot').onpointermove=place;
$('plot').onpointerup=e=>{if(drag?.id===e.pointerId){place(e);drag=null}};
$('plot').onpointercancel=$('plot').onlostpointercapture=e=>{
 if(drag?.id!==e.pointerId)return;
 marks[drag.index]=drag.prior;
 if(marker===drag.index)target=drag.position;
 drag=null;draw();
};
$('case').onchange=e=>choose(+e.target.value);
$('lead').onchange=e=>{lead=+e.target.value;if(vt&&records){clearMarks();selectLabels()}draw()};
$('seek').oninput=e=>pan(+e.target.value);
$('move').oninput=e=>move(+e.target.value);
$('marker').onchange=e=>{
 marker=+e.target.value;target=marks[marker]??(left+Math.floor(span/2));
 if(target<left||target>=left+span)pan(target-Math.floor(span/2));else draw();
};
$('recenter').onclick=()=>{pan(target-Math.floor(span/2));$('move').focus({preventScroll:true})};
$('minus').onclick=()=>move(target-1);$('plus').onclick=()=>move(target+1);
$('zoom').onchange=e=>{
 const center=left+Math.floor(span/2);
 span=nearest(durations()[+e.target.value],r.fs);pan(center-Math.floor(span/2));
};
$('start').onclick=()=>pan(vt?episode.start-Math.round(.32*span):0);
$('end').onclick=()=>pan(vt?episode.end-Math.round(.68*span):r.n-span);
$('reset').onclick=()=>choose(number);
$('lang').onclick=()=>{
 en=!en;
 const code=en?'en':'es';
 try{
  if(location.protocol==='file:')history.replaceState(null,'','#lang='+code);
  else{const u=new URL(location.href);u.searchParams.set('lang',code);history.replaceState(null,'',u.href)}
 }catch{if(location.protocol==='file:')location.hash='lang='+code}
 labels();selectLabels();draw();
};
function wire(button,id){
 $(button).onclick=()=>$(id).click();
 $(id).onchange=async e=>{
  const files=Array.from(e.target.files);e.target.value='';if(!files.length)return;
  if(controller)controller.abort();
  controller=new AbortController();
  const epoch=++seq;busy=true;message='';if(records){records=null;choose(0)}status();
  try{
   const next=await MuleRecords.load(files,vt,controller.signal);
   if(seq===epoch){records=next;choose(0)}
  }catch(err){if(seq===epoch){records=null;message=err.message||'format';choose(0)}}
  finally{if(seq===epoch){controller=null;busy=false;status()}}
 };
}
function closeRecords(){seq++;if(controller)controller.abort();controller=null;busy=false;records=null;message='';drag=null;choose(0)}
function syncView(){en=language();labels();selectLabels();draw()}
window.addEventListener('hashchange',syncView);
window.addEventListener('pageshow',syncView);
$('clear').onclick=closeRecords;
window.addEventListener('pagehide',()=>{if(records||busy)closeRecords()});
wire('open','input');if(!vt)wire('subset','parts');
labels();choose(0);
new ResizeObserver(()=>draw()).observe($('plot'));
})();
