'use strict';
const views={measure:tr('Medición','Measurement'),tissue:tr('Tejido','Tissue'),validation:tr('Validación','Validation')};
const probes={ajustado:tr('Ajustada','Fitted'),conjunto:tr('Conjunta','Joint'),C:'C'};
const grids={48:dec(.25,2)+' mm',60:dec(.20,2)+' mm',72:'1/6 mm'};
const filters={none:tr('Ninguno','None'),causal:tr('Causal','Causal'),center:tr('Centrado','Centred')};
const metrics={apd:'APD90',at:tr('Activación','Activation'),slope:tr('Aporte a la pendiente','Slope contribution'),vm:tr('Voltaje de membrana','Membrane voltage')};
const defaults={pair:'3',probe:'ajustado',grid:'48',view:'measure',time:60,err:0,errY:0,mode:'common',filter:'none',zoom:'all',field:'apd',instant:60};
let state={...defaults},locked=guided,answer='';
const opts={mode:{common:tr('Común a X e Y','Common to X and Y'),separate:tr('Independiente','Independent')},pair:{3:'3',4:'4'},grid:grids,probe:probes,view:views,filter:filters,zoom:{all:tr('Completa','Full'),early:'0–120 ms',diff:'X − Y'},field:metrics};
for(const [k,v] of Object.entries(opts))if(Object.hasOwn(v,args.get(k)))state[k]=args.get(k);
for(const [k,lo,hi] of [['time',0,120],['err',-4,4],['errY',-4,4],['instant',40,80]]){const v=Number(args.get(k));if(args.has(k)&&Number.isInteger(v)&&v>=lo&&v<=hi)state[k]=v}
if(state.mode==='common')state.errY=state.err;
if(locked)state={...defaults,zoom:'early'};
const select=(id,t)=>`<div class="control"><label for="${id}">${t}</label><select id="${id}">${Object.entries(opts[id]).map(([k,v])=>`<option value="${k}" ${k===state[id]?'selected':''}>${v}</option>`).join('')}</select></div>`;
const range=(id,t,min,max)=>`<div class="range"><div><label for="${id}">${t}</label><output id="${id}Val" for="${id}"></output></div><input id="${id}" type="range" min="${min}" max="${max}" step="1" value="${state[id]}"><small><span>${min}</span><span>${max} ms</span></small></div>`;
const pairLabel=tr('Par','Pair'),gridLabel=tr('Malla','Grid'),probeLabel=tr('Sonda','Probe');
const tag=()=>state.pair+state.grid;
const seq=()=>STDATA.series[tag()][state.probe];
const compact=()=>matchMedia('(max-width:560px)').matches;
const meter=()=>STMeter.measure(seq(),state.err,state.filter,state.errY);
const exact=()=>state.err===0&&state.errY===0&&state.filter==='none';
function sync(){
 const url=new URL(location.href);
 for(const [k,v] of Object.entries(state))url.searchParams.set(k,v);
 url.searchParams.set('predict',locked?'1':'0');
 url.searchParams.set('lang',tr('en','es'));$('lng').href=url.href;
 if(['measure','tissue'].includes(state.view))for(const id of ['time','err','errY','instant'])if($(id+'Val')){
   const s=(id.startsWith('err')?signed(state[id]):'+'+state[id])+' ms';
   $(id+'Val').value=s;$(id).setAttribute('aria-valuetext',s);
 }
}
function wire(...keys){
 for(const k of keys)$(k).addEventListener($(k).type==='range'?'input':'change',e=>{
   state[k]=typeof defaults[k]==='number'?Number(e.target.value):e.target.value;
   if(!locked&&k!=='time'&&answer){answer='';$('predictionResult')?.remove()}
   if(state.mode==='common')state.errY=state.err;
   sync();update();
 });
}
function restart(){
 answer='';state={...defaults,zoom:locked?'early':'all'};view('measure');
 $('reset').focus({preventScroll:true});
}
function challenge(){
 $('main').innerHTML=`<section id="challenge">
 <div class="between"><div class="kicker">${tr('Antes de ver el trazado completo','Before seeing the full trace')}</div><button id="reset">${tr('Reiniciar','Reset')} ↺</button></div>
 <h1>${tr('¿Qué señal alcanza primero su máximo?','Which signal reaches its maximum first?')}</h1>
 <p class="muted">${tr('Par 3 · sonda ajustada · 0,25 mm · sin filtro ni desplazamiento. Solo se muestran los primeros 120 ms desde el J* de cada tejido simulado. Compara los tiempos relativos a esas marcas.','Pair 3 · fitted probe · 0.25 mm · no filter or offset. Only the first 120 ms from each simulated tissue’s J* are shown. Compare times relative to those markers.')}</p>
 <figure>${legend}<div id="signal"></div>${range('time',tr('Lectura','Reading'),0,120)}<figcaption id="reading" aria-live="polite"></figcaption></figure>
 <div class="predict"><label for="prediction">${tr('Predice el orden en la ventana de 0 a 450 ms.','Predict the order in the 0 to 450 ms window.')}</label>
 <select id="prediction" autocomplete="off"><option value="">${tr('Elige una opción','Choose an option')}</option><option>X</option><option>Y</option><option value="same">${tr('A la vez','Same time')}</option></select>
 <button id="reveal" disabled>${tr('Registrar y revelar','Record and reveal')}</button></div>
 <p class="muted">${tr('La elección solo se conserva en esta vista. Investigación contiene las respuestas.','The choice is kept only in this view. Research includes answers.')}</p></section>`;
 $('reset').onclick=restart;
 $('prediction').value='';
 $('prediction').onchange=()=>{$('reveal').disabled=!$('prediction').value};
 $('reveal').onclick=()=>{
  const v=$('prediction').value;
  if(!['X','Y','same'].includes(v))return;
  answer=v;locked=false;state.zoom='all';view('measure');$('predictionResult').focus();
 };
 wire('time');sync();preview();
}
function preview(){
 const z=meter(),time=state.time;
 $('signal').innerHTML=drawChart(z,{compact:compact(),time,b:120,first:true,markers:false,label:tr('Vista inicial de X e Y','Early view of X and Y')});
 $('reading').innerHTML=['X','Y'].map(k=>`<strong class="t${k.toLowerCase()}">${k} · ${dec(z[k][time])} µV</strong>`).join('');
}
function outcome(){
 const z=STMeter.measure(STDATA.series['348'].ajustado);
 const x=STMeter.peaks(z.X).max,y=STMeter.peaks(z.Y).max;
 return `<p tabindex="-1" class="note" id="predictionResult">${tr('Predicción inicial para el par 3 ajustado a 0,25 mm','Initial prediction for fitted pair 3 at 0.25 mm')} · <b>${answer==='same'?tr('A la vez','Same time'):answer}</b>. ${tr('Máximos originales desde cada J*','Original maxima from each J*')} · X +${x} ms · Y +${y} ms. ${tr('Un cambio del pico dominante no demuestra un retraso uniforme de la recuperación.','A switch of dominant peak does not establish a uniform delay in recovery.')}</p>`;
}
function view(v){
 if(locked)return challenge();
 if(v!=='measure')answer='';
 state.view=v;
 const head=tr('Medición del ST y repolarización','ST measurement and repolarization');
 $('main').innerHTML=`<div class="labtitle"><div class="between"><div><div class="kicker">${badge} · ORd · 2D</div><h1>${head}</h1></div><div class="inline">${link('student',words.student)}<button id="reset">${tr('Reiniciar','Reset')} ↺</button></div></div><p>${tr('Primer latido simulado. J* se define 12 ms después de la última activación de cada tejido. La sonda bipolar no representa V3.','First simulated beat. J* is 12 ms after each tissue’s last activation. The bipolar probe does not represent V3.')}</p></div>
 ${answer?outcome():''}
 <div class="tabs" role="group" aria-label="${tr('Vistas','Views')}">${Object.entries(views).map(([k,name])=>`<button data-view="${k}" aria-pressed="${v===k}">${name}</button>`).join('')}</div>
 <div id="bodyview"></div><details class="instr"><summary>${tr('Método, datos y límites','Methods, data and limitations')}</summary>
 <p>${tr('La lámina endocárdica de 12 × 8 mm se estimula desde un estado basal común. Cada par tiene dos mapas opuestos de GKr y PCa. Las señales se interpolan cada milisegundo tras restar la media de las primeras 25 muestras originales del ciclo, anteriores a esta ventana. El selector cambia entre trayectorias precalculadas.','The 12 × 8 mm endocardial sheet is stimulated from a common baseline. Each pair uses opposite GKr and PCa maps. Signals are interpolated every millisecond after subtracting the mean of the first 25 original samples of the beat, before this window. The controls select precomputed trajectories.')}</p>
 <p>${tr('La secante de +40 a +80 mide el cambio medio con signo de la señal completa. Las tolerancias son experimentales. El ajuste es transitorio y no permite inferir la aportación aislada de T ni una decisión clínica.','The +40 to +80 secant measures the signed mean change of the entire signal. Tolerances are experimental. The fitted example is transient and cannot establish an isolated T contribution or a clinical decision.')}</p>
 <p>${link('evidence',tr('Consultar el protocolo y las pruebas adversas','See protocol and adverse tests'))}</p>${downloads()}</details>`;
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view(b.dataset.view);document.querySelector('[data-view][aria-pressed=true]').focus({preventScroll:true})});
 $('reset').onclick=restart;
 if(v==='measure')measurement();else if(v==='tissue')tissue();else validation();
 sync();update();
}
function measurement(){
 $('bodyview').innerHTML=`<div class="work"><aside class="controls" aria-label="${tr('Ajustes','Settings')}">
 <h2>${tr('Condiciones','Conditions')}</h2>${select('pair',pairLabel)}${select('probe',probeLabel)}${select('grid',gridLabel)}${select('filter',tr('Filtro','Filter'))}<hr>
 ${range('time',tr('Lectura','Reading'),0,120)}
 <div class="clock">
 ${select('mode',tr('Desplazamiento de J*','J* offset'))}
 ${range('err','X',-4,4)}${range('errY','Y',-4,4)}
 <div class="inline"><button id="both">${tr('+1 ms ambos','+1 ms both')}</button><button id="onlyY">${tr('+1 ms solo Y','+1 ms Y only')}</button><button id="zero">0 ms</button></div>
 <p class="muted">${tr('Un valor positivo lee más tarde. Los botones fijan los desplazamientos y conservan el filtro.','Positive values read later. Buttons set both offsets and keep the filter.')}</p>
 <button class="rwide" id="export">${tr('Exportar lectura','Export readings')} ↓</button></div></aside>
 <div><figure class="experiment"><div class="between plotbar">${legend}<div class="seg" role="group" aria-label="${tr('Ventana','Window')}">${Object.entries(opts.zoom).map(([k,t])=>`<button data-zoom="${k}">${t}</button>`).join('')}</div></div>
 <div class="signalwrap"><div id="signal"></div><div class="at" aria-live="polite" id="reading"></div></div><figcaption id="caption"></figcaption></figure>
 <p id="clocknote" class="muted"></p><div class="analysis"><section><h2>${tr('Medidas tempranas','Early measurements')}</h2><div class="scroll" id="levels"></div></section><section class="peaks"><h2>${tr('Máximo de ventana','Window maximum')} · 0–450 ms</h2><div id="peak"></div></section></div>
 <div class="facts" id="facts"></div><p id="verdict"></p>
 <div class="instr"><details><summary>${tr('Cómo cambian la posición, la malla y el filtro','Probe placement, grid and filter')}</summary><p>${tr('C se fijó antes del ajuste de los tejidos. La sonda ajustada se eligió en 0,25 mm y la conjunta con datos de 0,25 y 0,20 mm. La malla de 1/6 mm se reservó para la prueba sin reajuste. Las posiciones dependen del par, salvo C.','C was fixed before tissue fitting. The fitted probe used the 0.25 mm grid and the joint probe used 0.25 and 0.20 mm. The 1/6 mm grid was held out without refitting. Probe positions vary by pair except for C.')}</p><p>${tr('Se mide en t + error respecto a J*. El filtro causal pondera las muestras de −2, −1 y 0 ms respecto a cada lectura con pesos ¼, ½ y ¼. El centrado usa −1, 0 y +1 ms. Ambos emplean muestras espaciadas 1 ms. Se conserva la referencia previa al filtrado.','Sample at t + error relative to J*. The causal filter uses samples at −2, −1 and 0 ms from the reading with weights ¼, ½ and ¼. The centred filter uses −1, 0 and +1 ms. Both use a 1 ms sampling interval. The pre-filter baseline is retained.')}</p></details></div>
 </div></div>`;
 wire('pair','probe','grid','filter','time','mode','err','errY');
 for(const [id,x,y] of [['both',1,1],['onlyY',0,1],['zero',0,0]])$(id).onclick=()=>{
  answer='';$('predictionResult')?.remove();
  Object.assign(state,{mode:x===y?'common':'separate',err:x,errY:y});
  for(const k of ['mode','err','errY'])$(k).value=state[k];
  sync();inspect();
 };
 $('export').onclick=()=>{
  const z=meter(),{err,errY,filter,probe,time}=state,lag=filter==='causal'?1:0;
  const header=['case','probe','grid_columns','marker_X_ms','marker_Y_ms','filter','reading_ms','t_ms','kX_from_Jstar_ms','kY_from_Jstar_ms','centreX_from_Jstar_ms','centreY_from_Jstar_ms','X_uV','Y_uV','XminusY_uV','slopeX_uV_ms','slopeY_uV_ms','nominal_s_uV'];
  save('ST-T_'+tag()+'_'+probe+'_X'+err+'_Y'+errY+'_'+filter+'.csv',[header,...z.X.map((x,t)=>[tag(),probe,state.grid,err,errY,filter,time,t,t+err,t+errY,t+err-lag,t+errY-lag,x,z.Y[t],x-z.Y[t],z.fx,z.fy,z.s??''])]);
 };
 document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{state.zoom=b.dataset.zoom;sync();update()});
 $('signal').onclick=e=>{
  const svg=$('signal').querySelector('svg'),el=svg.getScreenCTM();if(!el)return;
  const px=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.inverse()).x;
  const {left,right,end}=svg.dataset, t=Math.round((px-left)*end/(right-left));
  if(t>=0&&t<=120){$('time').value=t;$('time').dispatchEvent(new Event('input'))}
 };
}
function inspect(){
 const z=meter(), {time,zoom,probe}=state,early=zoom==='early',diff=zoom==='diff';
 const p=STMeter.peaks(z.X),q=STMeter.peaks(z.Y),shared=state.mode==='common',shifted=!!(state.err||state.errY);
 $('errY').value=state.errY;
 $('errY').disabled=shared;
 $('errY').closest('.range').hidden=shared;
 $('err').closest('.range').classList.toggle('common',shared);
 document.querySelector('label[for="err"]').textContent=shared?tr('Desplazamiento común de X e Y','Common offset of X and Y'):tr('Marca X','X marker');
 document.querySelector('label[for="errY"]').textContent=tr('Marca Y','Y marker');
 document.querySelectorAll('[data-zoom]').forEach(b=>b.setAttribute('aria-pressed',String(zoom===b.dataset.zoom)));
 $('signal').innerHTML=drawChart(z,{compact:compact(),time,shifted,b:early?120:450,diff,label:diff?tr('Diferencia entre los dos registros','Difference of the two recordings'):tr('Potencial bipolar en X e Y','Bipolar potential in X and Y')});
 $('signal').closest('figure').querySelector('.legend').innerHTML=diff?'<b>Δ = X − Y (µV)</b>':legend.split('class="legend">')[1].split('</div>')[0];
 $('reading').innerHTML=`<div class="kicker">${tr('Lectura','Reading')} +${time} ms</div>`+[['X',z.X[time],'tx'],['Y',z.Y[time],'ty'],['X − Y',z.X[time]-z.Y[time],'']].map(([name,value,c])=>`<div class="${c}"><span>${name}</span><strong>${dec(value)}</strong> <small>µV</small></div>`).join('');
 const x=time+state.err,y=time+state.errY,lag=state.filter==='causal'?1:0;
 $('caption').textContent=tr('Banda verde de +40 a +80 ms. Cursor entre 0 y 120 ms. Lectura desde cada J*','Green band from +40 to +80 ms. Cursor from 0 to 120 ms. Reading from each J*')+' · X '+signed(x)+' ms · Y '+signed(y)+' ms · '+filters[state.filter]+(lag?tr('. Centro del filtro','. Filter centre')+' · X '+signed(x-lag)+' ms · Y '+signed(y-lag)+' ms':'')+'.';
 $('clocknote').textContent=tr('Los tiempos del gráfico y los máximos parten de la marca de cada tejido. Desplazar una sola marca puede cambiar su separación en pantalla sin cambiar la actividad celular.','Chart times and peaks refer to each tissue’s marker. Shifting a single marker can change their displayed separation with no change in cell activity.');
 $('levels').innerHTML=`<table><thead><tr><th scope="col">µV</th><th scope="col" class="tx">X</th><th scope="col" class="ty">Y</th><th scope="col">X − Y</th></tr></thead><tbody>`+[0,40,60,80,'g'].map(k=>{
  const slope=k==='g',X=slope?z.fx:z.X[k],Y=slope?z.fy:z.Y[k],n=slope?6:3;
  return `<tr class="${time===k?'picked':''}"><th scope="row">${slope?'<span>µV/ms</span>':k===0?shifted?tr('Marca','Mark'):'J*':'+'+k}</th><td>${dec(X,n)}</td><td>${dec(Y,n)}</td><td>${dec(X-Y,n)}</td></tr>`;
 }).join('')+'</tbody></table><p class="muted">'+tr('Pendiente = (E80 − E40) / 40 ms, antes de redondear.','Slope = (E80 − E40) / 40 ms, before rounding.')+'</p>';
 $('peak').innerHTML='<div class="peak">'+[p,q].map((pk,i)=>`<div><b class="${i?'ty':'tx'}">${i?'Y':'X'}</b><strong>+${pk.max} ms</strong><small>${dec((i?z.Y:z.X)[pk.max],2)} µV</small></div>`).join('')+'</div>'+
 `<p>${tr('Máximos locales','Local peaks')} (ms) · X ${p.local.join(', ')||'—'} &nbsp; Y ${q.local.join(', ')||'—'}<br>${tr('Desde +40, interiores y ≥10 % del máximo.','From +40, interior and ≥10% of maximum.')}</p><p>${probe==='C'?tr('En C el máximo de ventana puede estar en un extremo. No identifica un pico tardío de T.','At C the window maximum can be at an endpoint. It does not identify a late T peak.'):tr('Diferencia Y − X desde las respectivas marcas','Peak time difference Y − X from the respective markers')+' <b>'+signed(q.max-p.max)+' ms</b>. '+tr('Puede cambiar cuál de los picos domina.','The dominant peak can switch.')}</p>`;
 const passLevels=z.d<=.10&&Math.abs(z.g)<=.005, ok=exact()&&passLevels&&Math.abs(z.s)>=.50;
 $('facts').innerHTML=`<b>d = ${dec(z.d,6)} µV</b><b>g = ${dec(z.g,6)} µV/ms</b>`+(exact()?`<b>s = ${dec(z.s,4)} µV</b>`:'');
 $('verdict').className=(exact()?ok:passLevels)?'note':'callout';
 $('verdict').innerHTML=exact()?`<b>${ok?tr('Cumple los tres márgenes.','Meets all three margins.'):tr('Falla al menos un margen.','At least one margin fails.')}</b> ${tr('La forma positiva se evalúa aparte de los criterios de nivel, pendiente y respuesta a GKr.','The level, slope and GKr response criteria are separate from positive morphology.')}`:
 (passLevels?tr('Los dos márgenes observables se cumplen.','Both observation margins pass.'):tr('Falla algún margen observable.','An observation margin fails.'))+' '+tr('Con error o filtro se omiten s, la prueba de tres márgenes y la forma nominal.','With timing error or filtering, s, the three-margin test and nominal shape are omitted.');
 if(exact()){
  const a=STMeter.shape(z.X),b=STMeter.shape(z.Y);
  $('verdict').innerHTML+=' <br>'+tr('Forma positiva','Positive shape')+' · X '+pass(a)+' · Y '+pass(b)+' · <b>'+tr('Tres márgenes y ambas formas','Three margins and both shapes')+' · '+pass(ok&&a&&b)+'</b>.';
 }
 $('verdict').innerHTML+=' '+tr('Consulta Validación para las definiciones.','See Validation for definitions.');
}

function tissue(){
 $('bodyview').innerHTML=`<h2 class="plot">${tr('¿Por qué sube la señal si baja el voltaje celular?','Why can the signal rise as membrane voltage falls?')}</h2>
 <p class="note">${tr('Esta vista utiliza la malla de 0,25 mm y la sonda ajustada de cada par. Se muestran las señales originales sin error ni filtro. El par elegido se comparte con Medición. Los demás ajustes se conservan allí.','This view uses the 0.25 mm grid and the fitted probe of each pair. The signals have no marker error or filtering. The pair is shared with Measurement. Other settings are kept there.')}</p>
 <div class="mapsettings">${select('pair',pairLabel)}${select('field',tr('Mapa','Map'))}${range('instant',tr('Tiempo desde J*','Time from J*'),40,80)}</div>
 <div id="mapshow"></div><div class="charts section"><figure><h2 class="plot">${tr('Mediana de Vm','Median Vm')}</h2><div id="inside"></div></figure><figure><h2 class="plot">${tr('Potencial bipolar','Bipolar potential')}</h2><div id="outside"></div></figure></div>
 <p class="note">${tr('En ambos tejidos, entre +40 y +80 ms, descienden los potenciales de membrana de todos los volúmenes del interpolante y sube la proyección bipolar. La sonda pondera las diferencias espaciales entre vecinos. La mediana por sí sola no determina la señal.','In both tissues, from +40 to +80 ms, interpolated membrane potentials fall in every volume while the bipolar projection rises. The probe weights spatial differences between neighbours. The median alone does not determine the signal.')}</p>`;
 wire('pair','field','instant');
}
function maps(){
 const {field,instant,pair}=state,k=pair+'48',maps=STDATA.maps[k], slope=field==='slope',vm=field==='vm';
 const zs=['X','Y'].map(a=>vm?maps[a].vm[instant-40]:maps[a][field]);
 const unit=slope?'nV/ms':vm?'mV':'ms';
 let lo=Math.floor(Math.min(...zs[0],...zs[1])),hi=Math.ceil(Math.max(...zs[0],...zs[1]));
 if(vm){lo=0;hi=50;for(const arm of [maps.X,maps.Y])for(const a of arm.vm){lo=Math.min(lo,Math.floor(Math.min(...a)));hi=Math.max(hi,Math.ceil(Math.max(...a)))}}
 if(slope){hi=Math.ceil(1000*Math.max(...zs[0].map(Math.abs),...zs[1].map(Math.abs))*10)/10;lo=-hi}
 const colors=slope?[[15,73,141],[247,248,247],[167,36,29]]:[[31,35,90],[40,102,152],[19,153,149],[143,202,112],[254,226,101]];
 const titles={at:tr('Cruce ascendente de −30 mV desde el inicio del ciclo.','First upward crossing of −30 mV from cycle start.'),apd:tr('Duración desde la activación hasta el 90 % de recuperación local.','Duration from activation to 90% local recovery.'),slope:tr('Contribución media a la secante 40–80. Cada vecino recibe la mitad de la contribución de la cara compartida.','Mean contribution to the 40–80 secant. Each neighbour receives half of its shared face contribution.'),vm:tr('Potencial transmembrana en el instante seleccionado.','Membrane potential at the selected instant.')};
 const unitformat=v=>dec(v,slope?1:0)+' '+unit;
 const summ=a=>a.reduce((x,y)=>x+y,0);
 $('mapshow').innerHTML=`<div class="between bmap"><h2 class="plot">${metrics[field]}${vm?' · +'+instant+' ms':''}</h2>${legend}</div><div class="mapbox">`+
 zs.map((v,i)=>{
  const arm=i?'Y':'X', contributions=maps[arm].slope, pos=summ(contributions.filter(x=>x>0)),neg=summ(contributions.filter(x=>x<0));
  return `<figure><h3 class="${i?'ty':'tx'}">${tr('Tejido','Tissue')} ${arm}</h3>
  <canvas width="48" height="32" role="img" aria-label="${metrics[field]} · ${arm}, ${unitformat(lo)} – ${unitformat(hi)}" id="canvas${arm}"></canvas>
  <div class="maplegend"><div class="bar" style="background:linear-gradient(to right,${colors.map(c=>'rgb('+c.join(',')+')').join(',')})"></div><div class="between"><span>${unitformat(lo)}</span>${slope?'<span>0</span>':''}<span>${unitformat(hi)}</span></div></div>
  <div class="mval">Vm₅₀ = ${dec(maps[arm].median[instant-40],2)} mV<br>E = ${dec(STDATA.series[k].ajustado[arm][instant+8])} µV</div>
  ${slope?`<div class="mval">Σ = ${dec(pos)} − ${dec(-neg)} ≈ ${dec(pos+neg)} µV/ms</div>`:''}</figure>`;
 }).join('')+`</div><p class="map-text">${titles[field]} ${vm?'':tr('Este mapa es fijo. El cursor mueve los dos gráficos y las lecturas inferiores.','This map is fixed. The cursor moves the two charts and their readouts.')}</p><p class="muted">${tr('Escala compartida. De izquierda a derecha, x de 0 a 12 mm. De abajo arriba, y de −4 a 4 mm. Vm₅₀ es la mediana espacial.','Shared scale. Left to right, x from 0 to 12 mm. Bottom to top, y from −4 to 4 mm. Vm₅₀ is the spatial median.')} <a href="${assets}datos/mapas.csv" download>${tr('Descargar AT, APD90 y aportes','Download AT, APD90 and contributions')} ↓</a></p>`;
 zs.forEach((v,i)=>{
  const g=$('canvas'+(i?'Y':'X')).getContext('2d');
  v.forEach((value,j)=>{
   const a=Math.max(0,Math.min(1,((slope?value*1000:value)-lo)/(hi-lo)))*(colors.length-1);
   const p=Math.min(colors.length-2,Math.floor(a));
   const c=colors[p].map((x,z)=>Math.round(x+(colors[p+1][z]-x)*(a-p)));
   g.fillStyle='rgb('+c.join(',')+')';g.fillRect(j%48,31-Math.floor(j/48),1,1);
  });
 });
 const pad=v=>Array(40).fill(0).concat(v);
 const op={a:40,b:80,time:instant,first:true,compact:compact()};
 $('inside').innerHTML=drawChart({X:pad(maps.X.median),Y:pad(maps.Y.median)},{...op,unit:'mV',label:tr('Mediana de los potenciales de membrana','Median membrane potential')});
 $('outside').innerHTML=drawChart(STMeter.measure(STDATA.series[k].ajustado),{...op,label:tr('Señal de la sonda ajustada','Fitted probe signal')});
}
function pass(v){return v?tr('Sí','Yes'):tr('No','No')}
function validation(){
 const yes=tr('Cumple','Pass'),no=tr('Falla','Fail');
 const rows=[],sums=[];
 for(const n of Object.keys(grids)){
  let count=0,positive=0,joint=0;
  for(const p of ['3','4'])for(const [l,nm] of Object.entries(probes)){
   const z=STMeter.nominal(STDATA.series[p+n][l]);
   const both=z.formaX&&z.formaY;
   count+=Number(z.ok);positive+=Number(both);joint+=Number(z.ok&&both);
   rows.push(`<tr data-selected="${tag()===p+n&&state.probe===l}"><td>${grids[n]}</td><td>${p}</td><td>${nm}</td><td>${dec(z.d,6)}</td><td>${dec(z.g,6)}</td><td>${dec(z.s,4)}</td><td class="${z.ok?'ok':'fail'}">${z.ok?yes:no}</td><td data-shape="${+z.formaX}${+z.formaY}">${pass(z.formaX)} / ${pass(z.formaY)}</td><td data-joint="${+(z.ok&&both)}">${pass(z.ok&&both)}</td><td><button data-load="${p+n}" data-probe="${l}" aria-label="${tr('Reproducir','Replay')} ${p} · ${nm} · ${grids[n]}">${tr('Ver','View')} →</button></td></tr>`);
  }
  sums.push(`<tr><th scope="row">${grids[n]}</th><td>${count}/6</td><td>${positive}/6</td><td>${joint}/6</td></tr>`);
 }
 $('bodyview').innerHTML=`<h2 class="plot">${tr('Prueba sin reajuste en una malla reservada','Held-out grid test without refitting')}</h2>
 <p class="callout">${tr('En la malla de 1/6 mm fallan los seis contrastes. El certificado de coincidencia exacta solo cubre el operador de observación sobre las muestras de desarrollo y con posiciones ajustables.','All six comparisons fail at 1/6 mm. The exact matching certificate covers only the observation operator on the development samples with adjustable probe coordinates.')}</p>
 <div class="scroll"><table id="validationTotals"><caption>${tr('Primer ciclo · seis contrastes dependientes por malla','First beat · six dependent comparisons per grid')}</caption>
 <thead><tr>${[gridLabel,tr('Tres márgenes','Three margins'),tr('Forma en ambos','Both shapes'),tr('Todo','All')].map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead><tbody>${sums.join('')}</tbody></table></div>
 <section class="section"><h2>${tr('Tres márgenes nominales','Three nominal margins')}</h2><p>${tr('F es X menos Y, en µV. El máximo absoluto de F en J* y +60 es d. La diferencia de pendientes es g = (F80 − F40) / 40. Para cada tejido, se resta al activo su control con GKr restaurada y PCa conservada, a +60 de sus propios relojes. La diferencia entre esas respuestas es s.','F is X minus Y in µV. The maximum absolute F at J* and +60 is d. The slope difference is g = (F80 − F40) / 40. Each active signal minus its control with GKr restored and PCa retained is measured at +60 on their respective clocks. The difference between these responses is s.')}</p>
 <p><b>d ≤ ${dec(.1,2)} µV &nbsp; · &nbsp; |g| ≤ ${dec(.005)} µV/ms &nbsp; · &nbsp; |s| ≥ ${dec(.5,2)} µV</b></p>
 <p class="muted">${tr('Primer ciclo sin filtro ni error de marcador. Cada fila usa dos activos y dos controles. Se decide con los valores sin redondear. «Ver» carga esas condiciones y restablece el cursor en +60.','First cycle without filtering or marker error. Each row uses two active signals and two controls. Decisions use unrounded values. “View” loads these settings and resets the cursor to +60.')}</p></section>
 <details class="instr"><summary>${tr('Cómo se decide la forma positiva','How positive shape is determined')}</summary>
 <p>${tr('En muestras enteras de 0 a 450 ms, p es el primer máximo global y M = E(p) en µV. Se exige p entre 100 y 350 ms inclusive, E > 1 hasta p inclusive, E80 − E40 > 1, los 40 incrementos de +40 a +80 estrictamente positivos y M − E80 > 5. Desde +80 hasta p la caída respecto al máximo acumulado desde +80 no puede superar el 10 % de M. El mínimo global debe ser ≥ −10 % de M y |E| ≤ 5 % de M entre +425 y +450, ambos incluidos.','On integer samples from 0 to 450 ms, p is the first global maximum time and M = E(p) in µV. Require p from 100 to 350 ms inclusive, E > 1 through p, E80 − E40 > 1, all 40 increments from +40 to +80 strictly positive and M − E80 > 5. Between +80 and p, drawdown from the running maximum since +80 must be at most 10% of M. The global minimum must be ≥ −10% of M and |E| ≤ 5% of M from +425 through +450.')}</p>
 <p>${tr('«Todo» exige tres márgenes y forma positiva en X e Y. Es una regla operativa de la simulación sobre la señal total.','“All” requires three margins and positive shape in X and Y. This is an operational simulation rule applied to the total signal.')}</p></details>
 <div class="scroll transfer" tabindex="0"><table><caption>${tr('Márgenes, forma por brazo y conjunción','Margins, shape by arm and joint decision')}</caption>
 <thead><tr>${[gridLabel,pairLabel,probeLabel,'d (µV)','g (µV/ms)','s (µV)',tr('Tres márgenes','Three margins'),tr('Forma X / Y','Shape X / Y'),tr('Todo','All'),words.lab].map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>
 <p class="note">${tr('Los dos mapas se ajustaron en C a 0,25 mm. Las sondas ajustadas se buscaron sobre esa misma malla. Las conjuntas emplearon además la de 0,20 mm. La forma positiva es una prueba separada. En C el máximo nominal aparece al inicio de la ventana.','Both maps were fitted at C at 0.25 mm. The fitted probes were searched on this grid. Joint probes also used 0.20 mm. Positive morphology is a separate test. At C the nominal maximum occurs at the start of the window.')}</p>
 <div class="section inline">${cta('evidence',words.evidence)}<a download href="${assets}datos/contrastes.csv">${tr('Tabla de contrastes','Comparison table')} ↓</a></div>`;
 document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{
  const t=b.dataset.load; answer=''; state={...defaults,pair:t[0],grid:t.slice(1),probe:b.dataset.probe};view('measure');
  window.scrollTo(0,0);$('pair').focus({preventScroll:true});
 });
}
function update(){if(locked)return preview();if(state.view==='measure')inspect();else if(state.view==='tissue')maps()}
view(state.view);
matchMedia('(max-width:560px)').addEventListener('change',update);
