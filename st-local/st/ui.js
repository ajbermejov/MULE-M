'use strict';
const page=document.body.dataset.page, args=new URLSearchParams(location.search);
const area=document.body.dataset.area;
const assets=area?'st-local/':'';
const routes=area?{
 study:'estudio130.html',explore:'explorar130.html',home:'inicio-st.html',lab:area==='app'?'st.html':'laboratorio-st.html',edu:'educacion-st.html',
 evidence:'evidencia.html',student:'alumno.html',teacher:'profesor.html'
}:{home:'st.html',lab:'app/st.html',edu:'web/educacion-st.html',evidence:'web/evidencia.html',student:'web/alumno.html',teacher:'web/profesor.html'};
const guided=['home','edu','student'].includes(page)||(page==='lab'&&(args.get('predict')==='1'||(args.get('zoom')==='early'&&!args.has('predict'))));
const en=args.get('lang')==='en', tr=(a,b)=>en?b:a, lang=tr('es','en');
document.documentElement.lang=lang;
const $=s=>document.getElementById(s);
const dec=(n,d=3)=>Number(Math.abs(n)<.5*10**(-d)?0:n).toFixed(d).replace('.',tr(',','.'));
const signed=(n,d=0)=>(n>=.5*10**(-d)?'+':'')+dec(n,d);
const path=(key,extra='')=>routes[key]+'?lang='+lang+extra;
const link=(key,label,cls='',extra='')=>`<a class="${cls}" href="${path(key,extra)}" ${page===key?'aria-current="page"':''}>${label}</a>`;
const words={study:tr('Estudio 130','Study 130'),explore:tr('Experimentos','Experiments'),lab:tr('Laboratorio','Laboratory'),edu:tr('Fichas','Worksheets'),evidence:tr('Evidencia','Evidence'),student:tr('Ficha del estudiante','Student worksheet'),teacher:tr('Guía docente','Instructor guide'),home:tr('Inicio','Home')};
const arrow='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 10H17M10 3L17 10L10 17"/></svg>';
const cta=(k,title,cls='primary',ex='')=>link(k,title+arrow,'cta '+cls,ex);
const badge=tr('ST–T y Gₓ','ST–T and Gₓ');
function shell(){
 const version=['lab','explore'].includes(page)?'1.14.0':'1.9.0';
 const other=tr('en','es');
 const url=new URL(location.href);url.searchParams.set('lang',other);
 if(['student','teacher'].includes(page))url.pathname=url.pathname.replace(/-(en|es)\.html$/,'-'+other+'.html');
 $('top').innerHTML=`<a href="#main" class="skip">${tr('Saltar al contenido','Skip to content')}</a><div class="wrap head">
 <a class="brand" href="${path('home')}"><img src="${assets}web/m.svg" alt="" width="34" height="34">MULE-M</a>
 <div class="edition">${['lab','explore'].includes(page)?words.lab:tr('Web científica','Science')} <strong>${version}</strong></div>
 <nav aria-label="${tr('Principal','Main')}">${['lab','edu','evidence','study'].map(k=>link(k,['study','evidence'].includes(k)&&guided?words[k]+tr(' · soluciones',' · answers'):words[k],'',k==='lab'&&guided?'&predict=1&zoom=early':'')).join('')}</nav>
 <a class="lng" id="lng" lang="${other}" href="${url.href}" hreflang="${other}" aria-label="${tr('Switch to English','Cambiar a español')}">${other.toUpperCase()}</a></div>`;
 const baseLab=area==='web'?'':`<a href="${area?'':'app/'}laboratorio.html?lang=en#torax">${tr('Laboratorio principal','Main laboratory')} 1.14.0 (EN)</a>`;
 const baseWeb=area==='app'?'':`<a href="${area?'':'web/'}index.html">${tr('Web científica','Science website')} 1.9.0 (EN)</a>`;
 const hint=tr('Material de docencia e investigación.','For teaching and research.');
 $('bottom').innerHTML=`<div class="wrap foot"><div><b><svg class="mx-emblem" aria-hidden="true" width="26" viewBox="-1 -4 66 36"><path d="M2 23H11.6L15.2 29L20 -1L32 20.6L44 -1L48.8 29L52.4 23H62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>MULE-M · ${badge}</b><br>${tr('Señales simuladas para docencia e investigación. Sin uso clínico.','Simulated signals for teaching and research. No clinical use.')}<br><small>${hint}</small></div><div class="inline"><a href="${area?'explorar.html':'index.html'}?lang=${lang}">${tr('Ambos estudios','Both studies')}</a><a href="${area?(area==='app'?'estudio-gx.html':'vasos.html'):'web/vasos.html'}?lang=${lang}">Gₓ · ${tr('Carga constante','Fixed charge')}</a>${baseLab}${baseWeb}<a href="${assets}datos/creditos.txt">${tr('Créditos','Credits')}</a></div></div>`;
 document.title=words[page]+' · ST–T | MULE-M '+version;
}
shell();
const xy={X:'#0859b8',Y:'#b54713'};
const legend=`<div class="legend"><span class="tx">${tr('Tejido','Tissue')} X</span><span class="ty">${tr('Tejido','Tissue')} Y</span></div>`;
const filename={curvas:tr('Señales','Signals'),picos:tr('Máximos','Peaks'),mapas:tr('Mapas','Maps'),contrastes:tr('Contrastes','Contrasts'),fuentes:tr('Huellas de las fuentes','Source hashes')};
const downloads=()=>`<div class="files">${Object.entries(filename).map(([k,v])=>`<a download href="${assets}datos/${k}.csv">${v} <small>CSV ↓</small></a>`).join('')}</div>`;
function save(name,lines){
 const a=document.createElement('a'); const url=URL.createObjectURL(new Blob([lines.map(row=>row.join(',')).join('\n')+'\n'],{type:'text/csv;charset=utf-8'}));
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}

// Initial reasoning belongs to the original pair even after the controls change.
function askPeakOrder(el, reveal){
 const choices={
  X:tr('X primero','X first'), Y:tr('Y primero','Y first'),
  same:tr('A la vez','At the same time'), insufficient:tr('Datos insuficientes','Insufficient data')
 };
 el.innerHTML=`<div class="predict">
  <label for="prediction">${tr('¿Qué señal alcanza antes su máximo entre 0 y 450 ms desde su propio J*?','Which signal reaches its maximum sooner in the 0–450 ms window after its own J*?')}</label>
  <select id="prediction" autocomplete="off" required><option value="">${tr('Elige una opción','Choose an option')}</option>${Object.entries(choices).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>
  <label for="predictionReason">${tr('Justifica tu elección con los datos disponibles.','Explain your choice using the available data.')}</label>
  <textarea id="predictionReason" required autocomplete="off" spellcheck="false" rows="2" maxlength="600"></textarea>
  <button type="button" id="reveal" disabled>${tr('Registrar y revelar','Record and reveal')}</button>
 </div>`;
 const choice=$('prediction'), reason=$('predictionReason'), button=$('reveal');
 const ready=()=>Object.hasOwn(choices,choice.value)&&reason.value.trim().length>0;
 choice.onchange=reason.oninput=()=>{button.disabled=!ready()};
 button.onclick=()=>{
  if(!ready())return;
  reveal({choice:choice.value,label:choices[choice.value],reason:reason.value.trim(),revision:''});
  $('predictionResult').focus();
 };
}

function showPeakOrder(el, record, reset){
 const z=STMeter.measure(STDATA.series['348'].ajustado);
 const x=STMeter.peaks(z.X).max,y=STMeter.peaks(z.Y).max;
 const observed=x===y?'same':x<y?'X':'Y';
 const feedback=record.choice==='insufficient'
  ?tr('Los niveles y la pendiente iniciales no fijan el orden. Un empate exigiría que ambos máximos ocurrieran al mismo tiempo relativo.','The early levels and slope do not determine the order. A tie would require both maxima at the same relative time.')
  :record.choice===observed
   ?tr('El orden observado coincide con tu predicción en este par.','The observed order matches your prediction for this pair.')
   :tr('El orden observado en este par difiere de tu predicción.','The observed order for this pair differs from your prediction.');
 const context=tr('ST–T · Par 3 · sonda ajustada · 0,25 mm · sin filtro ni desplazamiento','ST–T · Pair 3 · fitted probe · 0.25 mm · no filter or offset');
 const initial=tr('Predicción inicial','Initial prediction');
 const why=tr('Justificación inicial','Initial reasoning');
 const actual=tr('Máximos originales desde cada J*','Original maxima from each J*')+` · X +${x} ms · Y +${y} ms`;
 const revision=tr('Revisión','Revision');
 el.innerHTML=`<div class="note peakRecord">
  <div id="predictionResult" tabindex="-1">
   <strong>${context}</strong>
   <p>${initial} · <strong id="recordedChoice"></strong></p>
   <p>${why} · <span id="recordedReason"></span></p>
   <p>${actual}. ${feedback}</p>
   <p>${tr('El cambio de pico dominante no demuestra un retraso uniforme de la recuperación.','A switch in the dominant peak does not establish a uniform delay in recovery.')}</p>
  </div>
  <label for="revision"><strong>${revision}</strong> · ${tr('¿Qué mantienes o cambias al ver las curvas completas y por qué?','What do you keep or change after seeing the full traces, and why?')}</label>
  <textarea id="revision" rows="2" maxlength="600" autocomplete="off" spellcheck="false" required></textarea>
  <p class="printRevision"></p>
  <p class="no-print">${tr('Las respuestas se conservan al ajustar los controles. Descárgalas antes de reiniciar o salir de la página.','Your answers stay here as you adjust the controls. Download them before resetting or leaving the page.')}</p>
  <div class="peakActions">
   <button id="savePrediction" type="button" disabled>${tr('Descargar predicción y revisión (TXT)','Download prediction and revision (TXT)')}</button>
   ${reset?`<button id="reveal" type="button">${tr('Reiniciar predicción','Reset prediction')}</button>`:''}
  </div>
 </div>`;
 $('recordedChoice').textContent=record.label;
 $('recordedReason').textContent=record.reason;
 const field=$('revision'), button=$('savePrediction');
 field.value=record.revision;
 field.oninput=()=>{
  record.revision=field.value;
  button.disabled=!record.revision.trim();
  el.querySelector('.printRevision').textContent=record.revision;
 };
 field.oninput();
 button.onclick=()=>{
  const text=[context,initial,record.label,why,record.reason,actual,revision,record.revision.trim()].join('\n\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text+'\n'],{type:'text/plain;charset=utf-8'}));
  a.download='ST-T_'+lang+'.txt';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 };
 if(reset)$('reveal').onclick=reset;
}
