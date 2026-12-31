'use strict';
const $=id=>document.getElementById(id);
const leads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const col=['#15599d','#b33d0a','#007459'], dash=['6 3','','2 3'];
const fase=i=>['Before','Inflation','After'][i];
function $n(v,d=1,sign=false){
 if(v==null)return '—';
 const unit=10**d;
 const rounded=Math.round(Math.abs(v)*unit)/unit;
 const prefix=rounded===0?'':v<0?'−':sign?'+':'';
 return prefix+rounded.toFixed(d);
}
const med=a=>{a.sort((x,y)=>x-y);return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2};
let datos, caso, lead, vis, ref, mom, focus, zoom;
let raw, curvas, panel, carga='';
let medidas=new WeakMap();
const nums=(f,l)=>f.st?medidas.get(f)[l][mom]:null;
const conMedida=()=>panel.fases.some((f,i)=>vis[i]&&f.j);
const previoOculto=()=>!vis[0]&&conMedida();
const incluirAviso=i=>vis[i]||(i===0&&previoOculto());
const faseAviso=i=>i===0&&previoOculto()?'Pre-inflation trace hidden':fase(i);
function posicionTira(i,start,duration){
 const origin=i===2?45:-15,dp=duration===10000?0:2;
 const l=origin+start/1000,r=origin+(start+duration)/1000;
 const name=i?'deflation':'inflation';
 return {tramo:$n(l,dp,true)+' to '+$n(r,dp,true)+' s',name, label:'from '+$n(l,dp,true)+' to '+$n(r,dp,true)+' s relative to '+name};
}
const cambio=(i,l)=>{const a=nums(panel.fases[i],l),b=nums(panel.fases[0],l);return a==null||b==null?null:a-b};
function decode(s){
 const a=Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 if(a.length!==180000)throw Error('STAFF III');
 const d=new DataView(a.buffer),out=Array.from({length:12},()=>new Float64Array(10000));
 for(let k=0;k<10000;k++){
  for(let n=0;n<9;n++)out[n<6?n+6:n-6][k]=d.getInt16(18*k+n*2,true)*.625;
  const i=out[0][k],ii=out[1][k];
  out[3][k]=-(i+ii)/2;out[4][k]=i-ii/2;out[5][k]=ii-i/2;
 }
 return out;
}
function preparar(){
 panel=datos[caso];
 if(carga!==panel.id){raw=panel.fases.map(f=>decode(f.x));carga=panel.id}
 const [a,b]=ref?[-95,-75]:[-80,-60];
 curvas=panel.fases.map((f,k)=>{
  if(!f.j)return null;
  const st=[];
  const series=raw[k].map((y,l)=>{
   const base=f.ts.map(t=>med(Array.from(y.subarray(t+a,t+b))));
   const aligned=f.ts.map((t,r)=>Array.from(y.subarray(t+f.j-160,t+f.j+181),x=>x-base[r]));
   st.push([0,20,40,60].map((offset,m)=>{
    const value=med(aligned.map(beat=>med(beat.slice(155+offset,166+offset))));
    if(!Number.isFinite(value)||Math.abs(value-f.st[ref][m][l])>.000051)throw Error('STAFF III / ST');
    return value;
   }));
   return Array.from({length:341},(_,n)=>med(aligned.map(beat=>beat[n])));
  });
  medidas.set(f,st);
  return series;
 });
}
function labels(){
 const textos={area:'Local STAFF III viewer',
 home:'Home',lab:'Teaching lab',
 titulo:'Transient ischemia',
 desc:'In the 16-participant STAFF III pilot, 44 of 48 windows yielded ST estimates. Each of the 12 comparisons between baseline and inflation had at least one technical flag.',
 cerrar:'Close file',
 lectura:'Open the private pilot file',
 sinDatos:'The public ZIP includes the viewer without recordings. To view the recordings, you need the original pilot file. The pilot file and importer are private.',
 avisoRed:'To inspect ECG recordings, use a verified local copy of the viewer on an offline device with restricted access. GitHub Pages logs your IP address when you visit the site. If you open the file online, the code served by the site checks and reads it. That code can change.',
 elegir:'Choose file',
 privacidad:'The viewer processes ECGs in memory without saving or sending them. The recordings can still be linked to the source records. Keep files and screenshots out of repositories and issue reports.',
 contacto:'Privacy and contact',
 instrucciones:'If you have the private edition',
 fuente:'Before using the recordings, review the terms of',
 importador:'Use Importador_LOCAL with the extracted official folder. The optional selective download reveals your IP address, paths and requested byte ranges to PhysioNet. Save the result in a private folder with synchronization disabled.',
 comprobar:'Select the unmodified file. The viewer checks its SHA-256 fingerprint and reads the content as JSON without executing it. It cannot open original PhysioNet recordings or other WFDB files.',
 protocolo:'Participant selection, measurements and checks',
 ayuda:'Local use and privacy',
 alternativa:'Open the lab with synthetic ECG traces',
 lbl:'Case',lbref:'Reference',ttlGrid:'Twelve leads',
 beat:'Complex',focus:'ST detail',lt:'Start',tm:'Measurement methods and limitations'};
 for(const [k,v] of Object.entries(textos))$(k).textContent=v;
 document.title='STAFF III | MULE-M 1.19.0';
 mensaje();
 $('prev').setAttribute('aria-label','Previous case');
 $('next').setAttribute('aria-label','Next case');
 $('fases').innerHTML=vis.map((v,i)=>'<button type="button" class="c'+i+'" aria-pressed="'+v+'"><i class="sw"></i>'+fase(i)+'</button>').join('');
 [...$('fases').children].forEach((el,i)=>el.onclick=()=>{
  if(vis[i]&&vis.filter(Boolean).length===1)return;
  vis[i]=!vis[i];pintar();$('fases').children[i].focus({preventScroll:true});
 });
 if(vis.filter(Boolean).length===1)$('fases').children[vis.indexOf(true)].setAttribute('aria-disabled','true');
 $('metodo').innerHTML=('<p><b>Selection.</b> Of 152 inflations, 51 met the criteria for documentation, timing and a single inflation per file. Excluding episodes with injection marks in the main interval left 22. For 16 participants, the durations in the header and annotation sheet agreed within 2 s. Four of these participants had a previous inflation.</p>'+
 '<p><b>Intervals.</b> Timing follows the annotation sheet. The event file marks inflation 1 ms later and deflation at the same time. The baseline spans −15 to −5 s relative to inflation. The other strips span −15 to −5 s and +45 to +55 s relative to deflation. Each interval includes its start and excludes its end. The final window does not establish recovery or reperfusion.</p>'+
 '<p><b>Acquisition.</b> The recordings comprise nine channels sampled at 1,000 Hz with a resolution of 0.625 µV per unit. Limb electrodes were placed in the Mason–Likar positions. Lead III is retained as recorded even when it differs from II − I. The viewer derives aVR = −(I + II)/2, aVL = I − II/2 and aVF = II − I/2 sample by sample.</p>'+
 '<p><b>Beats.</b> Two procedures detected QRS complexes in the same signals. Each window required at least four matched beats. For each beat, the two eligible QRS marks had to be no more than 55 ms apart. During technical review, the end of the QRS complex on each template served as an estimate of the J point. The analysis retained manual exclusions and the caution criteria set after inspection.</p>'+
 '<p><b>Checks.</b> Of 44 windows with estimates, six had no flags, 14 had only supplementary flags and 24 warranted caution on the primary check. All four missing measurements occurred during inflation, which may bias the comparison. Supplementary check B uses its own beats, J point and measurement bands.</p>'+
 '<p><b>Amplitude.</b> For each beat, the viewer subtracts the median voltage in the selected interval before the QRS alignment mark. This baseline may differ from the isoelectric level. Curves show pointwise medians aligned at J. For each beat, the viewer takes the median over ±5 ms around the selected time. The dot shows the median of those values across beats and may lie off the curve. Spread is 1.4826 times the median absolute deviation across beats.</p>'+
 '<p><b>Interpretation.</b> To calculate ΔST, the viewer always subtracts the local pre-inflation value, even if the corresponding trace is hidden. The grid shows changes during inflation while that phase is selected. If you hide it, the grid shows changes after deflation, or the pre-inflation ST level if only the first phase is visible. Medians may hide beat-to-beat changes. Inspect the strips and vary the reference and sampling time. Vessel labels come from the annotation sheet. Injection marks can be incomplete.</p>'+
 '<p><b>Scope.</b> Surface ECG alone cannot separate diastolic shifts from plateau changes. Estimates are exploratory and lack clinical adjudication. This selected sample cannot establish prevalence, lesion location or causality.</p>');
 $('credito').innerHTML='For teaching and research. No clinical validation. The local file contains information from '+
 '<a href="https://physionet.org/content/staffiii/1.0.0/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">STAFF III Database 1.0.0</a> (Leif Sörnmo, PhysioNet, 2017)'+' under '+
 '<a href="https://opendatacommons.org/licenses/by/1-0/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">ODC-By 1.0</a>. <a href="datos/AVISO.txt" target="_blank" rel="noopener noreferrer">'+'Adaptation and references'+'</a>.<br>MULE-M 1.19.0 © 2026 Alejandro Jesús Bermejo Valdés.';
}
function alertas(){
 const a={j:'uncertain J point',hetero:'variable rhythm and morphology',umbral:'QRS offset depends on the detection criterion',ruido:'local noise',deriva:'variable reference',disp:'beat-to-beat spread',base:'reference sensitivity',n:'few comparable beats',serie:'systematic beat-to-beat variation',morf:'two distinct QRS morphologies'};
 const b={rr:'variable RR intervals',forma:'atypical shape',n:'few beats',ruido:'noise',recorrido:'drift',discrepancia:'discordant beat',dispersion:'variability',j:'unstable J point'};
 const grupo=(titulo,clave,avisos)=>{
  const filas=panel.fases.map((f,i)=>{
   if(!incluirAviso(i)||!f[clave].length)return '';
   const uso=f.j||clave==='segunda'?'':' without ST measurement';
   return '<strong>'+faseAviso(i)+uso+'</strong> ('+f[clave].map(k=>avisos[k]).join(', ')+').';
  }).filter(Boolean);
  return '<p><b>'+titulo+'</b> '+(filas.join(' ')||'No flags for these windows.')+'</p>';
 };
 const resumen=grupo('Primary check.','alertas',a)+grupo('Supplementary check B.','segunda',b);
 if($('estado').innerHTML!==resumen)$('estado').innerHTML=resumen;
}
function celda(valor,signo=true,comparacion=false){
 if(valor!=null)return '<td>'+$n(valor,1,signo)+'</td>';
 const motivo=comparacion?'No comparison':'No measurement';
 return '<td aria-label="'+motivo+'">—</td>';
}
function sensibilidad(){
 const altas=panel.fases.map((f,i)=>incluirAviso(i)&&f.mad?.[ref][mom][lead]>40?faseAviso(i):'').filter(Boolean);
 const aviso=altas.length?leads[lead]+', '+altas.join(', ')+'. '+'Spread exceeds 40 µV at the current settings. This sensitivity check leaves the fixed flags unchanged and has no diagnostic significance.':'';
 if($('sensibilidad').textContent!==aviso)$('sensibilidad').textContent=aviso;
 $('criterio').textContent='Flags are fixed per window and may arise from a single lead. The primary spread check uses J+20 ms and the −80 to −60 ms reference. The Spread column gives the beat-to-beat spread at the current settings. It is not a confidence interval for the change.';
}
function nice(n){const k=10**Math.floor(Math.log10(Math.max(1,n)));return [1,1.5,2,2.5,3,4,5,6,8,10].find(a=>a*k>=n)*k}
function line(x1,y1,x2,y2,c,w=1){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
function text(x,y,t,align='middle'){return '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>'}
function plot(l,small,scale,width=480){
 const lo=small?-160:focus?-10:-160,hi=small?180:focus?125:180;
 const active=curvas.map((c,i)=>!c||!vis[i]?null:c[l].slice(160+lo,161+hi));
 const w=small?184:width,h=small?64:233,left=small?1:51,right=w-(small?1:18),top=small?2:28,bottom=h-(small?2:40);
 const x=t=>left+(right-left)*(t-lo)/(hi-lo),y=v=>bottom-(v/scale+1)*(bottom-top)*.5;
 const xx=mom*20;
 let g='';
 if(!active.some(Boolean))return small?'':text(w/2,36,'See the signal strip below');
 if(!small){
  for(const z of [-1,-.5,0,.5,1])g+=line(left,y(z*scale),right,y(z*scale),z?'#dce5eb':'#90a4b0')+text(left-7,y(z*scale)+4,$n(z*scale,0),'end');
  const ticks=focus?(w<355?[0,40,80,120]:[0,20,40,60,80,100,120]):(w<420?[-160,-80,0,80,160]:[-160,-120,-80,-40,0,40,80,120,160]);
  for(const t of ticks)g+=line(x(t),top,x(t),bottom,t?'#e4ecef':'#627b8c')+text(x(t),bottom+16,t===0?'J':t);
  g+=text(left,13,'µV')+text(right,h-5,'ms from J','end');
  g+='<rect x="'+x(xx-5)+'" width="'+(x(xx+5)-x(xx-5))+'" y="'+top+'" height="'+(bottom-top)+'" fill="#466a8420"/>'+text(x(xx),13,xx?'J+'+xx:'J');
 }else g+=line(0,y(0),w,y(0),'#ccd8df')+line(x(0),top,x(0),bottom,'#c7d4da');
 active.forEach((v,i)=>{
  if(!v)return;
  const d=v.map((z,t)=>(t?'L':'M')+x(t+lo).toFixed(2)+' '+y(z).toFixed(2)).join('');
  g+='<path d="'+d+'" stroke="'+col[i]+'" stroke-width="'+(small?1.35:1.9)+'" stroke-dasharray="'+dash[i]+'"/>';
 });
 if(!small)active.forEach((v,i)=>{if(v)g+='<circle cx="'+x(xx)+'" cy="'+y(nums(panel.fases[i],l))+'" r="3.5" stroke="white" fill="'+col[i]+'"/>'});
 return g;
}
function graficas(){
 const measured=conMedida();
 const stripOnly='Strip only';
 const full=nice(Math.max(100,...curvas.map(c=>c?Math.max(...c.flat().map(Math.abs)):0))*1.025);
 const detail=nice(Math.max(75,...curvas.map(c=>c?Math.max(...(focus?c[lead].slice(150,286):c[lead]).map(Math.abs)):0),...panel.fases.map(f=>Math.abs(nums(f,lead)||0)))*1.03);
 const comp=vis[1]?1:vis[2]?2:0;
 $('delta').textContent=!measured?stripOnly:comp?'ΔST '+fase(comp).toLowerCase()+' − before (µV)':'ST before (µV)';
 [...$('leads').children].forEach((b,l)=>{
  const v=comp?cambio(comp,l):nums(panel.fases[0],l);
  b.setAttribute('aria-pressed',lead===l);
  const lectura=v==null?'No comparison':$n(v,1,true);
  b.setAttribute('aria-label',leads[l]+' '+(measured?lectura:stripOnly));
  b.setAttribute('aria-describedby','delta');
  if(!measured){b.innerHTML='<b>'+leads[l]+'</b><span>'+'See strip'+'</span>';return}
  b.innerHTML='<b>'+leads[l]+'</b><span>'+$n(v,1,true)+'</span><svg aria-hidden="true" viewBox="0 0 184 64" preserveAspectRatio="none">'+plot(l,true,full)+'</svg>';
 });
 $('hint').textContent=!measured?'Choose a lead to see its continuous signal.':'Select a lead to see the details. The twelve grid plots share a scale of ±'+full+' µV. Curves are aligned at J.';
 if(comp===1&&!panel.fases[1].j&&vis[2]&&panel.fases[2].j){
  $('hint').textContent='No measurement during inflation. Hide “Inflation” to see the change in ST after deflation in all twelve leads. '+$('hint').textContent;
 }
 $('dest').textContent=leads[lead]+((lead>=3&&lead<=5)?' derived':'');
 $('plot').classList.toggle('sin-curva',!measured);
 const width=Math.max(260,Math.floor($('plot').clientWidth||480));
 $('plot').setAttribute('viewBox','0 0 '+width+(measured?' 233':' 64'));
 $('plot').innerHTML=plot(lead,false,detail,width);
 for(const id of ['ref','momento','beat','focus'])$(id).disabled=!measured;
 $('plot').setAttribute('aria-label',leads[lead]+(measured?', median aligned at J. See table for amplitudes.':', strip only. No ST estimate.'));
 $('tabla').setAttribute('aria-label',leads[lead]+', beats used and amplitudes in µV');
 $('tabla').innerHTML='<thead><tr>'+['Phase','Beats used','ST','ΔST','Spread'].map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+panel.fases.map((f,i)=>{
  if(!vis[i])return '';
  return '<tr class="c'+i+'"><th scope="row"><i class="sw"></i>'+fase(i)+'</th><td>'+f.ts.length+'</td>'+
   celda(nums(f,lead))+celda(i?cambio(i,lead):null,true,true)+celda(f.mad?.[ref][mom][lead],false)+'</tr>';
 }).join('')+'</tbody>';
 sensibilidad();
 $('leyenda').textContent=measured?
 'ST, ΔST, and spread are in µV. The dot summarizes measurements within ±5 ms of the selected time and may lie off the curve. ΔST is the change from the pre-inflation value'+
 (previoOculto()?' even when its curve is hidden.':'.')+
 (vis.some((on,i)=>on&&!panel.fases[i].j)?' A dash indicates an unavailable measurement or comparison. A beat count of zero means ST could not be estimated. A reading of 0.0 µV is valid.':''):
 'No ST estimate. No beats from this phase were used for measurement. A dash indicates an unavailable value.';
}
function tiras(){
 $('original').textContent='Continuous signal in '+leads[lead];
 const desde=zoom?+$('t').value:0,len=zoom?2000:10000;
 $('pan').hidden=!zoom;$('tr').textContent=$n(desde/1000,2)+' – '+$n((desde+len)/1000,2)+' s';
 $('t').setAttribute('aria-valuetext','From '+$n(desde/1000,2)+' to '+$n((desde+len)/1000,2)+' seconds after the start of the strip');
 const caja=$('tiras');caja.replaceChildren();
 const scale=nice(Math.max(...raw.map(c=>Math.max(...c[lead].map(Math.abs))))*1.03);
 panel.fases.forEach((f,i)=>{
  if(!vis[i])return;
  const div=document.createElement('div');div.className='strip c'+i;
  const intervalo=posicionTira(i,desde,len);
  div.innerHTML='<div>'+fase(i)+'<small>'+intervalo.tramo+'<br><span>Relative to '+intervalo.name+'</span></small></div>';
  const cv=document.createElement('canvas');div.append(cv);caja.append(div);
  cv.setAttribute('role','img');cv.setAttribute('aria-label',fase(i)+' '+leads[lead]+', '+intervalo.label);
  const w=cv.clientWidth,h=cv.clientHeight,pr=Math.max(devicePixelRatio,1);
  cv.width=w*pr;cv.height=h*pr;
  const ctx=cv.getContext('2d');ctx.scale(pr,pr);
  const X=t=>4+(w-8)*(t-desde)/len,Y=v=>9+(h-26)*.5*(1-v/scale);
  const y=raw[i][lead];
  ctx.beginPath();ctx.strokeStyle='#d9e3ea';ctx.lineWidth=1;
  for(let k=0;k<=10;k++){const x=X(desde+k*len/10);ctx.moveTo(x,7);ctx.lineTo(x,h-17)}
  ctx.moveTo(0,Y(0));ctx.lineTo(w,Y(0));ctx.stroke();
  ctx.fillStyle=col[i];
  for(const t of f.qrs)if(t>=desde&&t<desde+len){
   const ok=f.ts.some(z=>Math.abs(t-z)<=55);
   ctx.beginPath();ctx.arc(X(t),5,2.4,0,Math.PI*2);ctx.strokeStyle=col[i];ctx.stroke();if(ok)ctx.fill();
  }
  ctx.beginPath();ctx.strokeStyle=col[i];ctx.lineWidth=1.1;ctx.lineJoin='round';
  for(let t=desde;t<desde+len;t++){if(t===desde)ctx.moveTo(X(t),Y(y[t]));else ctx.lineTo(X(t),Y(y[t]))}
  ctx.stroke();ctx.fillStyle='#496170';ctx.font='12px system-ui';
  const ticks=Array.from({length:11},(_,k)=>{
   const t=desde+k*len/10,x=X(t);
   const label=$n(t/1000,zoom?2:0)+(k===10?' s':'');
   const width=ctx.measureText(label).width;
   const left=x-(k===0?0:k===10?width:width/2);
   return {label,x,left,right:left+width};
  });
  const step=[1,2,5,10].find(n=>ticks.every((v,k)=>!k||k%n||v.left-ticks[k-n].right>=6))||10;
  for(let k=0;k<=10;k+=step){
   ctx.textAlign=k===0?'left':k===10?'right':'center';
   ctx.fillText(ticks[k].label,ticks[k].x,h-3);
  }
 });
 $('nota').textContent='Shared scale ±'+scale+' µV, unfiltered. Time is measured from the start of each strip. Filled circles mark beats used for measurement. Open circles mark excluded beats.';
}
function pintar(){
 labels();$('casos').value=caso;
 const art={lad:'Left anterior descending',circ:'Circumflex',rca:'Right coronary'};
 $('info').textContent=art[panel.arteria]+' artery (as annotated). Inflation no. '+panel.orden+'. '+'Mason–Likar limb electrode placement.'+
 (panel.margen?'':' The extended window includes an injection mark.');
 for(const [id,b] of Object.entries({focus,beat:!focus,zoomout:!zoom,zoomin:zoom}))$(id).setAttribute('aria-pressed',b);
 alertas();graficas();tiras()
}
const huella='a9f154fd0c9fde438c5a851cf996c1528bd2a849d8942e1600b9ac6271f4e54f';
let estadoArchivo='', intento=0, frame=0;
function mensaje(estado=estadoArchivo){
 estadoArchivo=estado;
 const avisos={
  leyendo:'Checking the local file…',
  nombre:'Choose the unmodified STAFFIII_48.js file generated by Importador_LOCAL. This viewer cannot open the original PhysioNet files.',
  integridad:'This file does not match the original pilot file. Generate it again with Importador_LOCAL and select it without making any changes.',
  navegador:'The browser cannot check SHA-256. Open the verified local copy in an up-to-date browser.',
  lectura:'Could not read the file. Check that it is available on this device and choose it again.',
  formato:'The pilot data could not be opened. Regenerate the file with the compatible version of Importador_LOCAL.',
  cancelled:'File check canceled. The original remains on disk. Closing the file may leave data in browser memory until the browser releases it.',
  cerrado:'File closed. The original remains on disk. Closing the file may leave data in browser memory until the browser releases it.'
 };
 $('mensaje').textContent=avisos[estado]||'';
 $('mensaje').classList.toggle('error',Boolean(estado)&&!['leyendo','cerrado','cancelled'].includes(estado));
 $('file').disabled=estado==='leyendo';
 $('localState').textContent=datos?'Local STAFF III records open in this tab. Close the file before sharing your screen.':'';
 $('cerrar').hidden=!datos&&estado!=='leyendo';
 $('cerrar').textContent=estado==='leyendo'?'Cancel file check':'Close file';
}
function limpiar(estado=''){
 intento++;
 cancelAnimationFrame(frame);
 datos=raw=curvas=panel=null;
 medidas=new WeakMap();
 carga='';
 caso=6;lead=1;vis=[true,true,true];ref=0;mom=1;focus=false;zoom=false;
 $('ref').value=ref;$('momento').value=mom;$('t').value=4000;
 $('t').removeAttribute('aria-valuetext');
 for(const id of ['casos','info','fases','estado','delta','leads','hint','dest','plot','tabla','criterio','sensibilidad','leyenda','original','tr','tiras','nota']){
  $(id).replaceChildren();
  $(id).removeAttribute('aria-label');
 }
 $('file').value='';
 $('visor').hidden=$('cerrar').hidden=true;
 $('acceso').hidden=false;
 mensaje(estado);
}
function inicio(a){
 datos=a;
 datos.forEach((v,i)=>$('casos').add(new Option(v.id,String(i))));
 leads.forEach((l,i)=>{
  const b=document.createElement('button');
  b.type='button';
  b.onclick=()=>{lead=i;graficas();tiras()};
  $('leads').append(b);
 });
 preparar();
 $('acceso').hidden=true;
 $('visor').hidden=$('cerrar').hidden=false;
 mensaje('');
 pintar();
 $('titulo').focus();
}
async function abrir(e){
 const f=e.target.files[0];
 e.target.value='';
 if(!f)return;
 const actual=++intento;
 if(f.name!=='STAFFIII_48.js')return mensaje('nombre');
 if(!f.size||f.size>15000000)return mensaje('integridad');
 if(!window.crypto?.subtle||!f.arrayBuffer||!window.TextDecoder)return mensaje('navegador');
 mensaje('leyendo');
 let fallo='lectura';
 try{
  const bytes=await f.arrayBuffer();
  if(actual!==intento)return;
  fallo='navegador';
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  if(actual!==intento)return;
  if(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')!==huella)return mensaje('integridad');
  fallo='formato';
  const texto=new TextDecoder('utf-8',{fatal:true}).decode(bytes).trimEnd();
  const marca='const MUESTRA=', pos=texto.indexOf(marca);
  if(pos<0||!texto.endsWith(';'))return mensaje(fallo);
  const a=JSON.parse(texto.slice(pos+marca.length,-1));
  if(!Array.isArray(a)||a.length!==16)return mensaje(fallo);
  inicio(a);
 }catch{
  if(actual===intento)limpiar(fallo);
 }
}
function cambioCaso(v){
 caso=(v+datos.length)%datos.length;
 preparar();pintar();
}
$('file').onchange=abrir;
$('cerrar').onclick=()=>{limpiar(estadoArchivo==='leyendo'?'cancelled':'cerrado');$('file').focus()};
$('casos').onchange=e=>cambioCaso(+e.target.value);
$('prev').onclick=()=>cambioCaso(caso-1);$('next').onclick=()=>cambioCaso(caso+1);
$('ref').onchange=e=>{ref=+e.target.value;preparar();pintar()};
$('momento').onchange=e=>{mom=+e.target.value;graficas()};
$('beat').onclick=()=>{focus=false;pintar()};$('focus').onclick=()=>{focus=true;pintar()};
$('zoomin').onclick=()=>{zoom=true;pintar()};$('zoomout').onclick=()=>{zoom=false;pintar()};
$('t').oninput=tiras;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(frame);
 if(datos)frame=requestAnimationFrame(()=>{if(datos){graficas();tiras()}});
});
window.addEventListener('pagehide',()=>limpiar());
limpiar();
labels();
