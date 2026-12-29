"use strict";
shell(true);
const names={
 capilar:['Capilar de referencia','Capillary reference'],epi:['Giro subepicárdico del conjunto','Composite subepicardial rotation'],giro:['Giro por deformación','Deformation-driven rotation'],soloepi:['Giro subepicárdico solo vascular','Vascular-only subepicardial rotation'],epicable:['Giro con luz cerrada','Rotation with sealed ends'],fraccion:['Fracción celular de 0,685','Cell fraction 0.685'],quieto:['Conductividad congelada','Frozen conductivity'],normal:['Tensor basal normalizado','Normalized resting tensor'],positivo:['Control histórico sin pared','Historical control without wall'],endo:['Giro subendocárdico','Subendocardial rotation'],
 alineado:['Alineación axial','Axial alignment'],anillo:['Orientación transversal','Transverse orientation'],azar:['Orientación isótropa','Isotropic orientation'],rapido:['Vaciado rápido','Fast emptying'],lento:['Vaciado lento','Slow emptying'],normrap:['Normalización rápida','Fast normalized'],normax:['Normalización axial','Axial normalized'],arteria:['Espesor arterial relativo','Relative arterial wall thickness'],sinpared:['Sin pared','Without wall'],abierta:['Pared conductora','Conductive wall'],poros:['Pared de baja conductividad','Low wall conductivity'],aislante:['Pared aislante','Insulating wall'],sangre:['Sangre a 1 S/m','Blood at 1 S/m'],cable:['Luz con extremos cerrados','Sealed lumen ends'],cableporos:['Luz cerrada y pared resistiva','Sealed lumen, resistive wall'],sinbarrera:['Sin exclusión celular transversal','No transverse cell exclusion'],actual:['Configuración actual','Current configuration'],relleno:['Reposición intersticial','Interstitial replacement'],girorap:['Giro rápido por deformación','Fast affine rotation'],epibasal:['Distribución epi fija','Fixed epicardial distribution'],endobasal:['Distribución endo fija','Fixed endocardial distribution'],endocable:['Endo con extremos cerrados','Endocardial, sealed ends'],epiporos:['Epi con cable y poros','Epicardial, cable and pores'],solo:['Solo vascular, orientación fija','Vascular only, fixed'],sologiro:['Solo vascular, giro afín','Vascular only, affine'],soloendo:['Solo vascular, endo','Vascular only, endocardial'],solocable:['Solo vascular, cable','Vascular only, cable'],soloepicable:['Solo vascular, epi y cable','Vascular only, epicardial cable'],pendiente:['Pendiente sarcomérica','Sarcomere slope'],pendienter:['Pendiente con retardo','Delayed slope'],retardo:['Giro epi con retardo','Delayed epicardial rotation'],paredfina:['Pared fina','Thin wall'],conejo:['Fracciones de conejo','Rabbit fractions']
};
const byId=id=>rows.find(r=>r.id===id);
let state=byId(query.get('id'))||byId('c_capilar_7500'),key=Object.hasOwn(windows(),query.get('k'))?query.get('k'):'G',idx=TRAZAS.t.indexOf(300);
let zoom=false,seriesNow=[],notice=query.has('id')&&!byId(query.get('id'))||query.has('k')&&!Object.hasOwn(windows(),query.get('k'))?T('Parámetro desconocido. Se muestra la selección disponible.','Unknown parameter. Showing the available selection.'):'';
const presets=[['c_capilar_7500','G','Referencia','Reference'],['c_epi_7000','G','Dos alternancias','Two sign changes'],['F_epi_7000','G','Baño mallado','Meshed bath'],['c_epi_7000','toRT','Corte RT90','RT90 cutoff'],['d_epi_7000','G','Muestreo crítico','Sampling test']];
const distance=()=>key==='G45'?45:key==='G90'?90:60;
const prop=(s,v)=>`<div class="labelpair"><span>${s}</span><span>${v}</span></div>`;
const dLabel=T('Cada electrodo al centro','Each electrode to centre');
$('main').innerHTML=`<div class="lead"><div><div class="up">${T('Gradiente ventricular','Ventricular gradient')} / 05</div>
<h1>${T('Carga constante y microcirculación','Fixed charge and microcirculation')}</h1>
<p>${T('Explora el área bipolar del tercer latido en una esfera con tejido homogéneo en reposo.','Explore the third-beat bipolar area in a sphere with uniform resting tissue.')}</p></div><div><span class="tag2">${T('300 condiciones simuladas','300 simulated conditions')}</span></div></div>
<section class="tools" id="presets">${presets.map(([id,k,a,b])=>`<button data-id="${id}" data-k="${k}">${T(a,b)}</button>`).join('')}</section>
<section class="work"><div class="box left">
 <label>${T('Modelo y orientación','Model and orientation')}<select id="law" autocomplete="off">${opts(Object.entries(names).map(([v,n])=>[v,T(...n)]),state.law)}</select></label>
 <label>${T('Método · malla · paso temporal','Method · grid · time step')}<select id="grid" autocomplete="off"></select></label>
 <div><div class="row"><label for="height">${T('Altura del casquete','Cap height')}</label><output id="mm"></output></div><div class="span"><button id="prev" aria-label="${T('Altura anterior','Previous height')}">−</button><input id="height" autocomplete="off" type="range" min="0" step="1"><button id="next" aria-label="${T('Altura siguiente','Next height')}">+</button></div><div class="chips" id="buttons"></div></div>
 <div><div class="lbl">${dLabel} (mm)</div><div class="chips" id="dist">${[45,60,90].map(d=>`<button data-d="${d}">±${d}</button>`).join('')}</div></div>
 <label>${T('Ventana de integración','Integration window')}<select id="window" autocomplete="off"></select></label>
 <div class="small" id="winNote"></div><div class="small">${T('Potencial en +D menos −D, sin restar una línea de base.','Potential at +D minus −D, without baseline subtraction.')}</div>
 <div class="cut"><div class="diagram" id="sphere"></div><div id="dose"></div><p class="small">${T('Esquema sin escala. Pulso excitador de 5 a 6 ms sobre −X.','Not to scale. Excitatory pulse on −X from 5 to 6 ms.')}</p></div>
</div>
<div class="box"><div class="row heading"><h2>${T('Área bipolar en el baño','Bipolar area in the bath')}</h2><span class="mono small" id="code"></span></div>
 <div id="metrics" class="metric" aria-live="polite"></div><div class="row"><div class="lbl">Gₓ (mV·ms)</div><div class="small" id="method"></div></div>
 <div class="chart" id="plot"></div>
 <div class="row small"><span>${T('Altura del casquete','Cap height')} (mm)</span><span>${T('Puntos calculados · línea de guía','Computed points · visual guide')}</span></div>
 <p class="note" id="insight"></p><p class="note caution" id="warn"></p>
 <div class="cut definition"><div class="row"><h3>${T('Cambiar la discretización','Change discretization')}</h3><span class="small" id="sameH"></span></div><div id="other"></div><div class="small">${T('EF usa prolongación armónica y VF un baño mallado. El guion indica un caso sin calcular.','FE uses harmonic continuation and FV a meshed bath. A dash means no result was computed.')}</div></div>
 <p id="status" role="status" class="small mid"></p>
</div></section>
<section class="box" id="cycles"><h2>${T('Comparar tres latidos','Compare three beats')}</h2>
<p class="small">${T('Control fijo a ±60 mm · 0–800 ms · mV·ms. Los otros electrodos y ventanas solo se muestran para el tercer latido. No se ha demostrado periodicidad.','Fixed control at ±60 mm · 0–800 ms · mV·ms. Other electrodes and windows are only shown for the third beat. Periodicity has not been established.')}</p><div id="beatValues" class="tools mid"></div></section>
<section class="box" id="signals"><div class="row"><h2>${T('El tercer latido','The third beat')}</h2><span class="small" id="caption"></span><button aria-pressed="false" id="zoom">${T('Ampliar 390–460 ms','Zoom to 390–460 ms')}</button></div>
<div class="charts">${[T('Potenciales polares','Polar voltages')+' · mV',T('Pseudo-ECG','Pseudo-ECG')+' · mV',T('Integral desde 0','Integral from 0')+' · mV·ms'].map((t,i)=>`<figure><h3>${t}</h3><div class="series" id="wave${i}"></div><figcaption id="reading${i}"></figcaption></figure>`).join('')}</div>
<div class="cursor"><output id="timeLabel" for="tm"></output><input id="tm" autocomplete="off" aria-label="${T('Tiempo en milisegundos','Time in milliseconds')}" type="range" min="0" max="${TRAZAS.t.length-1}" step="1" value="${idx}"></div>
<div class="row"><span class="small">${T('Eje horizontal en ms · verde para −X y azul para +X en los polos.','Horizontal axis in ms · teal for −X and blue for +X at the poles.')}</span><div class="tools">${[6,150,400,800].map(v=>`<button data-t="${v}">${v} ms</button>`).join('')}</div></div><p id="sampling" class="note mid"></p>
<p class="small">${T('Gráficas a 1 ms con detalle de 0,1 ms entre 5 y 12 ms. La franja sombreada indica el intervalo seleccionado. El acumulado siempre parte de 0 ms. Voltajes relativos al reposo en los polos EF o en las celdas polares VF.','Charts at 1 ms with 0.1 ms detail from 5 to 12 ms. Shading indicates the selected interval. The cumulative curve always starts at 0 ms. Rest-relative voltages at FE poles or FV polar cells.')}</p>
</section>
<section class="box"><div class="row"><h2>${T('Descomposición a ±60 mm','Decomposition at ±60 mm')}</h2><span class="tag2">${T('Ciclo completo · referencia fija','Full beat · fixed reference')}</span></div>
 <div class="strip mid"><div><h3>${T('Trayectoria y lectura','Trajectory and readout')}</h3><div id="parts"></div></div><div><h3>${T('Órdenes espaciales','Spatial orders')}</h3><div id="modes"></div></div></div>
 <p class="small">${T('Las tres fases dividen la proyección basal según el ascenso local del voltaje normalizado. La corrección recoge el efecto del operador dinámico sobre la misma trayectoria. Los órdenes espaciales constituyen otra descomposición del mismo total.','The three phases partition the baseline projection using local normalized voltage upstroke. The correction is the effect of the dynamic operator on the same trajectory. Spatial orders give another decomposition of the same total.')}</p>
 <div class="strip mid"><div><h3>${T('Antes y después de la última RT90','Before and after the last RT90')}</h3><div id="tail"></div></div><div><h3>${T('Contribución de la orientación','Orientation contribution')}</h3><div id="angular"></div></div></div>
 <details class="cut definition"><summary>${T('Composición y conductividad en reposo','Resting composition and conductivity')}</summary><div id="parameters"></div></details>
</section>
<section class="box" id="archive"><div class="row"><h2>${T('Resultados por altura','Results by cap height')}</h2><div class="tools"><button id="save">${T('Descargar serie CSV','Download series CSV')}</button><a class="button" download href="gx-local/datos/balance.csv">${T('300 casos','300 cases')} ↓</a></div></div>
 <details class="csvView"><summary>${T('Ver y seleccionar el CSV','View and select CSV')}</summary>
 <div class="row"><label for="csvText" id="csvName"></label><button id="selectCSV" type="button">${T('Seleccionar todo','Select all')}</button></div>
 <textarea id="csvText" rows="6" readonly wrap="off" spellcheck="false"></textarea>
 <p class="small">${T('Puedes copiar el texto seleccionado. El CSV usa comas entre campos y punto decimal. Para cruzar las tablas usa la columna id.','You can copy the selected text. The CSV uses commas between fields and a decimal point. Match records using the id column.')}</p>
 </details>
 <div id="dataTable"></div><p class="small">${T('Áreas en mV·ms. Solo se ofrecen combinaciones calculadas. El sombreado marca la altura seleccionada. No se estiman raíces entre muestras.','Areas in mV·ms. Only computed combinations are shown. Shading indicates the selected height. Roots between samples are not estimated.')}</p>
 <p><a id="localLink">${T('Enlace a esta selección','Link to this selection')}</a> · <a id="toEvidence" href="${web}#evidence">${T('Qué se puede afirmar','Scope of evidence')}</a> · <a href="${inApp?'guia.html#svg-en':'explorar.html?lang='+lang}">${inApp?T('Guía original ampliada','Extended guide'):T('Ambos estudios','Both studies')}</a></p></section>`;

function resetTo(law,g,h){
 let list=series(law,g);
 if(!list.length){g=gridOrder.find(x=>series(law,x).length);list=series(law,g)}
 let chosen=list.reduce((a,b)=>Math.abs(a.H-h)<=Math.abs(b.H-h)?a:b);
 if(state.grid!==chosen.grid||chosen.H!==h)notice=T('Combinación disponible','Available combination')+' · '+grid(g)+' · '+sep(chosen.H)+' mm';
 state=chosen;paint()
}
function dataRows(){
 return seriesNow.map(r=>[r.id,r.H,grid(r.grid),distance(),key,r[key],r.G45,r.G,r.G90,r.toRT,r.RT,r.uC,r.V,r.sparse])
}
function paint(){
 const r=state,{law,grid:g,H}=state,d=distance(),v=r[key],p=params[law];
 const s=seriesNow=series(law,g),i=s.indexOf(r),options=gridOrder.filter(x=>series(law,x).length),fs=flips(s,key);
 $('grid').innerHTML=opts(options.map(x=>[x,grid(x)]),g);$('law').value=law;
 $('mm').textContent=sep(H)+' mm';$('height').max=s.length-1;$('height').value=i;$('height').disabled=s.length===1;
 $('height').setAttribute('aria-valuetext',sep(H)+' mm');$('prev').disabled=!i;$('next').disabled=i===s.length-1;
 $('buttons').innerHTML=s.map(t=>`<button aria-pressed="${t===r}" data-pick="${t.id}">${sep(t.H)}</button>`).join('');
 $('dist').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));
 $('window').innerHTML=opts(Object.entries(windows()).filter(([k])=>d===60?!['G45','G90'].includes(k):k===key),key);
 $('window').disabled=d!==60;
 $('winNote').textContent=(d===60?T('Última RT90','Last RT90')+' · '+fmt(r.RT,2)+' ms':T('Solo ciclo completo aquí. Para otras ventanas elige ±60 mm.','Full beat only here. Choose ±60 mm for other windows.'));
 $('sphere').innerHTML=polar(d,H);
 $('dose').innerHTML=prop(T('Carga por ciclo','Charge per beat'),fmt(r.uC,6)+' µC')+prop(T('Volumen discreto','Discrete volume'),fmt(r.V,1)+' mm³')+prop(T('Densidad de carga¹','Charge density¹'),fmt(r.density,3)+' nC/mm³')+`<div class="small mid">¹ ${T('Carga excitadora dividida por el volumen discreto del casquete.','Excitatory charge divided by discrete cap volume.')}</div>`;
 $('code').textContent=r.id;$('method').textContent=grid(g);
 const interval=key==='toRT'?T('0–RT90 final','0–last RT90'):({to400:'0–400 ms',to450:'0–450 ms',after6:'6–800 ms'})[key]||'0–800 ms';
 const sense='±'+d+' mm · '+interval;
 $('metrics').innerHTML=`<div><div class="mainnum ${cl(v)}">${signed(v,6)}</div><small id="metricWindow">mV·ms · ${sense}</small></div><div><strong>${sep(H)} mm</strong><small>${T('Casquete','Cap')}</small></div><div><strong>${s.length===1?'—':fs.length} / ${s.length-1}</strong><small>${T('Intervalos con cambio','Intervals with a sign change')}</small></div>`;
 $('insight').textContent=s.length===1?T('Control de un solo punto. No permite evaluar cambios de signo.','Single-point control. It cannot assess sign changes.'):fs.length?T('El signo cambia al variar la altura en ','The sign changes across heights at ')+fs.join(' / ')+' mm.':T('No se detecta cambio entre las alturas calculadas. Podrían existir cruces entre muestras.','No change between the sampled heights. Crossings between samples remain possible.');
 $('warn').textContent=law==='epi'?T('Exploratorio. La orientación del conjunto se interpola en toda la esfera entre medias de grupos de ratas. En el ciclo completo (0–800 ms) a ±60 mm, el signo a 7 mm depende del refinamiento.','Exploratory. The entire sphere uses a composite orientation interpolated between rat group means. For the full beat (0–800 ms) at ±60 mm, the sign at 7 mm depends on refinement.'):law==='fraccion'?T('La inversión observada a 7,5 mm en EF de 0,5 mm no se mantiene en EF de ⅓ mm ni en VF en la lectura principal.','The reversal at 7.5 mm on the 0.5 mm FE grid is absent on the ⅓ mm FE grid and in FV for the primary readout.'):law==='positivo'?T('Control histórico sin pared explícita. No se cuenta como predicción vascular.','Historical control without an explicit wall. Excluded as a vascular prediction.'):law==='capilar'?T('Referencia con orientación fija. En las alturas ensayadas a ±60 mm el área del ciclo sigue positiva.','Fixed-orientation reference. Full-beat areas at ±60 mm stay positive across the sampled heights.'):T('Control de sensibilidad. Los parámetros no se estimaron conjuntamente en miocardio humano.','Sensitivity control. Parameters were not jointly measured in human tissue.');
 const same=rows.filter(x=>x.law===law&&x.H===H);
 if(same.some(x=>x[key]*v<0))$('warn').textContent+=' '+T('En esta selección hay signos opuestos entre discretizaciones.','Discretizations disagree in sign for this selection.');
 $('sameH').textContent=sep(H)+' mm · ±'+d+' mm';
 $('other').innerHTML=`<div class="scroll" tabindex="0" role="region" aria-label="${T('Comparación entre discretizaciones','Comparison across discretizations')}"><table><thead><tr><th>${T('Método y pasos','Method and steps')}</th><th>mV·ms</th></tr></thead><tbody>${options.map(x=>{
 const o=series(law,x).find(q=>q.H===H);return `<tr class="${x===g?'active':''}"><td>${o?`<button data-pick="${o.id}">${grid(x)}</button>`:grid(x)}</td><td class="${o?cl(o[key]):''}">${o?signed(o[key],6):'—'}</td></tr>`}).join('')}</tbody></table></div>`;
 $('beatValues').innerHTML=[r.G1,r.G2,r.G].map((v,i)=>`<span>${T('Latido','Beat')} ${i+1} &nbsp;<b data-beat="${i+1}" class="mono ${cl(v)}">${signed(v,6)}</b></span>`).join('');
 $('parts').innerHTML=[[T('Hasta 0,13','To 0.13'),r.pre13],[T('De 0,13 a 0,50','0.13 to 0.50'),r.sub],[T('Después de 0,50','After 0.50'),r.post],[T('Corrección dinámica','Dynamic correction'),r.Gcorr],['Gₓ (mV·ms)',r.G]].map(([l,x])=>prop(l,signed(x,6))).join('');
 $('modes').innerHTML=r.L1==null?`<p class="note mid">${T('VF no incluye la descomposición armónica del baño esférico infinito. Selecciona EF para verla.','FV has no harmonic expansion of an infinite spherical bath. Select FE to inspect it.')}</p>`: ['L1','L3','L5','higher','G'].map((k,j)=>prop([T('Dipolo','Dipole'),T('Orden 3','Order 3'),T('Orden 5','Order 5'),T('Órdenes ≥ 7','Orders ≥ 7'),'Gₓ (mV·ms)'][j],signed(r[k],6))).join('');
 $('tail').innerHTML=prop(T('Hasta la última RT90','To the last RT90'),signed(r.toRT,6))+prop(T('Tramo restante','Remaining interval'),signed(r.tail,6))+prop('Gₓ (mV·ms)',signed(r.G,6));
 $('angular').innerHTML=r.turn==null?'<p class="small mid">'+T('Esta condición no tiene un desglose angular archivado.','No angular breakdown is archived for this case.')+'</p>':prop(T('Al omitir el término angular','Omitting the angular term'),signed(r.G-r.turn,6))+prop(T('Término angular','Angular term'),signed(r.turn,6))+prop('Gₓ (mV·ms)',signed(r.G,6))+'<p class="small mid">'+T('Se mantiene la trayectoria calculada. Una nueva propagación sin giro podría dar otro resultado.','The trajectory stays fixed. A new propagation without rotation could give a different result.')+'</p>';
 $('parameters').innerHTML=`<div class="strip"><div>${['fi','fe','fv','pw'].map((k,j)=>prop([T('Célula','Cell'),T('Intersticio','Interstitium'),T('Sangre','Blood'),T('Pared','Wall')][j],fmt(100*p[k],3)+' %')).join('')}</div><div>${prop(T('Exterior axial','Extracellular axial'),fmt(p.x,5)+' S/m')+prop(T('Exterior transversal','Extracellular transverse'),fmt(p.y,5)+' S/m')+prop(T('Pared','Wall'),p.pw?sep(p.h)+' S/m':'—')+prop(T('Tiempo vascular','Vascular time'),law==='quieto'?'—':sep(p.tv)+' ms')}</div></div><p class="small mid">${T('Al cambiar de ley pueden cambiar varias propiedades. Valores del modelo, sin calibración clínica. El tensor intracelular inicial es de 0,17 S/m y el baño de 0,60 S/m.','A change of law can change several properties. Model values without clinical calibration. The resting intracellular tensor is 0.17 S/m and the bath is 0.60 S/m.')}</p>`;
 $('dataTable').innerHTML=`<div class="scroll" tabindex="0" role="region" aria-label="${T('Resultados por altura','Results by height')}"><table><thead><tr><th>${T('Altura','Height')} (mm)</th><th id="tableWindow">${T('Selección','Selection')}<br><span class="windowLabel">${sense}</span></th><th>±45 mm</th><th>±60 mm</th><th>±90 mm</th><th>±60 · RT90</th></tr></thead><tbody>${s.map(x=>`<tr class="${x===r?'active':''}"><td><button data-pick="${x.id}">${sep(x.H)}</button></td>${[key,'G45','G','G90','toRT'].map(t=>`<td class="${cl(x[t])}">${signed(x[t],6)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 $('presets').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===r.id&&b.dataset.k===key));
 $('csvName').textContent=csvName();
 $('csvText').value=csvText();
 $('status').textContent=notice;notice='';
 refresh();
}
function selectHeight(h){state=seriesNow.find(x=>x.H===h);paint()}
function refresh(){
 graph('plot',[seriesNow],key,state,selectHeight,224);waves()
}
function waves(){
 const r=state,w=TRAZAS[r.id],t=TRAZAS.t,d=distance(),pair=w[atD(d)];
 const lo=key==='after6'?6:0,hi=key==='toRT'?r.RT:key==='to400'?400:key==='to450'?450:800;
 $('caption').textContent=fmt(lo,0)+' – '+(Number.isInteger(hi)?hi:fmt(hi,2))+' ms · ±'+d+' mm';
 [[w.L,w.R],pair&&[pair[0]],pair&&[pair[1]]].forEach((list,j)=>{
  let root=$('wave'+j),W=Math.max(210,root.clientWidth),H=149;
  if(!list){root.innerHTML=`<p class="note mid">${T('Solo se archivó el área para esta distancia en VF. La serie temporal está disponible a ±60 mm.','Only the area is archived at this FV distance. Select ±60 mm for time series.')}</p>`;return}
  let l=zoom?52:40,b=H-24,a=14,end=W-13,x=v=>l+(end-l)*(zoom?(Math.min(460,Math.max(390,v))-390)/70:v/800);
  const first=zoom?t.indexOf(390):0,last=zoom?t.indexOf(460):t.length-1;
  const sample=list.flatMap(v=>v.slice(first,last+1));
  const min=Math.min(0,...sample),max=Math.max(0,...sample),y=v=>b-(b-a)*(v-min)/(max-min||1);
  let body=`<rect x="${x(lo)}" y="${a}" width="${x(hi)-x(lo)}" height="${b-a}" fill="#e1eeef"/>`;
  for(let v of [max,min])body+=label(l-5,y(v)+3,v===0?'0':fmt(v,Math.abs(v)<0.01?5:Math.abs(v)<1?3:Math.abs(v)<10?1:0),'end','#446474',11);
  for(let v of zoom?[390,425,460]:[0,400,800])body+=label(x(v),H-6,v);
  body+=line(l,y(0),end,y(0),'#829aab');
  list.forEach((vals,k)=>{
    const col=k?'#455c9d':'#006e66';
    body+=`<path d="${vals.slice(first,last+1).map((z,i)=>(i?'L':'M')+x(t[first+i]).toFixed(2)+','+y(z).toFixed(2)).join(' ')}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round"/>`;
    body+=`<circle cx="${x(t[idx])}" cy="${y(vals[idx])}" r="3" fill="${col}"/>`;
  });
  body+=line(x(t[idx]),a,x(t[idx]),b,'#b14b17',1.25);
  root.innerHTML=svg(W,H,body,root.previousElementSibling.textContent)
 });
 $('reading0').textContent='−X '+fmt(w.L[idx],2)+' / +X '+fmt(w.R[idx],2);
 $('reading1').textContent=pair?signed(pair[0][idx],6):'—';
 $('reading2').textContent=pair?signed(pair[1][idx],6):'—';
 $('timeLabel').textContent=sep(t[idx])+' ms';$('tm').value=idx;$('tm').setAttribute('aria-valuetext',$('timeLabel').textContent);
 const shared=['G','G45','G90','toRT'].includes(key);
 const studyLink=web+'&k='+(shared?key:'G');
 $('toStudy').href=studyLink;
 $('toData').href=studyLink+'#data';
 $('toEvidence').href=studyLink+'#evidence';
 $('toStudy').textContent=T('Estudio','Study')+(shared?'':T(' · ±60 mm, ciclo completo',' · ±60 mm, full beat'));
 const sample=TRAZAS.t[idx];
 remember({id:r.id,k:key,...(sample===300?{}:{ms:String(sample)}),...(zoom?{zoom:'1'}:{})});
 const mismatch=r.sparse*r.G<0;
 $('sampling').classList.toggle('caution',mismatch);
 $('sampling').innerHTML=`<strong>${T('Control a ±60 mm · 0–800 ms','Check at ±60 mm · 0–800 ms')}</strong> · ${T('Área nativa','Native area')} ${signed(r.G,6)} mV·ms. ${T('Si se reintegra una muestra de voltaje por cada ms','Reintegrating one voltage sample per ms gives')} ${signed(r.sparse,6)} mV·ms. ${mismatch?T('¡El signo cambia! La lectura principal conserva el paso nativo.','The sign flips! The primary value retains the native step.'):T('La lectura principal conserva el paso nativo.','The primary readout retains the native step.')}`;
}
$('law').onchange=e=>resetTo(e.target.value,state.grid,state.H);
$('grid').onchange=e=>resetTo(state.law,e.target.value,state.H);
bindSlider($('height'),e=>{state=seriesNow[+e.target.value];paint()});
$('prev').onclick=()=>{state=seriesNow[seriesNow.indexOf(state)-1];paint()};
$('next').onclick=()=>{state=seriesNow[seriesNow.indexOf(state)+1];paint()};
$('window').onchange=e=>{key=e.target.value;paint()};
$('main').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const q=b.dataset;
 if(q.pick){let par=b.closest('[id]').id;state=byId(q.pick);paint();$(par)?.querySelector('[data-pick="'+state.id+'"]')?.focus({preventScroll:true})}
 if(q.id){state=byId(q.id);key=q.k;setZoom(false);paint()}
 if(q.d){if(+q.d!==distance()){key=atD(+q.d);paint()}}
 if(q.t){idx=TRAZAS.t.indexOf(+q.t);if(zoom&&+q.t!==400)setZoom(false);waves()}
});
function setZoom(z){
 zoom=z;$('zoom').setAttribute('aria-pressed',z);$('tm').min=z?TRAZAS.t.indexOf(390):0;$('tm').max=z?TRAZAS.t.indexOf(460):TRAZAS.t.length-1;
 if(z&&(TRAZAS.t[idx]<390||TRAZAS.t[idx]>460))idx=TRAZAS.t.indexOf(400)
}
$('zoom').onclick=()=>{setZoom(!zoom);waves()};
bindSlider($('tm'),e=>{idx=+e.target.value;waves()});
function csvText(){
 return [['id','height_mm','grid','D_mm','key','selected_mVms','G45','G60','G90','G60_RT90','RT90_ms','Q_uC','volume_mm3','reintegrated_1ms_G60'],...dataRows()].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
}
function csvName(){return 'Gx_'+state.law+'_'+state.grid+'_'+key+'.csv'}
$('selectCSV').onclick=()=>{const text=$('csvText');text.focus();text.select()};
$('save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([csvText()],{type:'text/csv;charset=utf-8'}));link.download=csvName();link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
function restoreCursor(p){
 const raw=p.get('ms');
 idx=TRAZAS.t.indexOf(raw?.trim()&&TRAZAS.t.includes(Number(raw))?Number(raw):300);
 setZoom(p.get('zoom')==='1');
}
restoreOnHistory(p=>{
 state=byId(p.get('id'))||byId('c_capilar_7500');
 key=Object.hasOwn(windows(),p.get('k'))?p.get('k'):'G';
 restoreCursor(p);
 paint();
});
restoreCursor(query);
paint();if(location.hash)$(location.hash.slice(1))?.scrollIntoView();window.addEventListener('resize',refresh);
