/* Offline viewer. The only inputs are versioned, precomputed projections. */
(()=>{
'use strict';
const data=window.MULE_APD, pairs=data.pairs, $=id=>document.getElementById(id);
const app=document.body.dataset.host==='app',preview=document.body.dataset.preview==='1';
const inputs=new URLSearchParams(location.search);
const state={pair:Object.hasOwn(pairs,inputs.get('pair'))?inputs.get('pair'):'6ml',
 common:inputs.get('scale')!=='each',short:inputs.get('w')==='rec',overlay:inputs.get('view')==='both',
 es:inputs.has('lang')?inputs.get('lang')==='es':preview,
 t:346.5};
const levels=()=>pairs[state.pair].levels, max=()=>levels().length-1;
const level=()=>levels()[state.level], fmtL=n=>n===6?'L6c':'L'+n;
const T=(en,es)=>state.es?es:en;
const channels=['V3','aVF'];
const [left,right]=data.support, duration=right-left;
const index=t=>Math.max(0,Math.min(760,Math.round((t-180)*2)));
const f=(n,d=3)=>n.toFixed(d).replace('.',T('.',','));
const nlevel=Number(inputs.get('l')),nt=Number(inputs.get('t'));
state.level=inputs.has('l')&&Number.isInteger(nlevel)&&nlevel>=0&&nlevel<=max()?nlevel:max();
if(nt>=180&&nt<=560)state.t=180+index(nt)/2;
const translations=Array.from(document.querySelectorAll('[data-es]'),el=>[el,el.textContent]);
const pressed=(id,v)=>$(id).setAttribute('aria-pressed',String(v));
const chartLabel=()=>state.overlay?T('Island and layer','Isla y lámina'):T('Island minus layer','Isla menos lámina');
const sample=(row,j)=>row.I[j]-row.C[j];
function params(){
 return new URLSearchParams({pair:state.pair,l:state.level,w:state.short?'rec':'full',view:state.overlay?'both':'diff',t:state.t,lang:state.es?'es':'en',scale:state.common?"same":"each",v:data.version}).toString();
}
function link(){
 const u=new URL(location.href);u.search=params();u.hash='';return u.href;
}
function sync(){
 const el=$('switchHost');if(el)el.search=params();
 $('copyable').hidden=true;$('msg').textContent='';
 if(location.protocol==='https:'||location.protocol==='http:')history.replaceState(null,'',link()+location.hash);
}
function translate(){
 document.documentElement.lang=T('en','es');
 translations.forEach(([el,en])=>el.textContent=T(en,el.dataset.es));
 document.title=document.querySelector('h1').textContent+' · MULE-M';
 $('lang').textContent=T('Español','English');$('lang').lang=T('es','en');
 $('domain').textContent=(app?T('Laboratory','Laboratorio'):T('Research','Investigación'))+(preview?T(' / Preview',' / Vista previa'):'');
 $('intro').textContent=app?T('Inspect how the mesh and the measurement window affect the difference between two simulated T waves.','Examina cómo influyen la malla y la ventana de medida en la diferencia entre dos ondas T simuladas.'):T('If the same volume of tissue has a longer action potential duration (APD), which lead best distinguishes the two distributions?','Con igual volumen de tejido y la misma prolongación del potencial de acción, ¿qué derivación distingue mejor la isla de la lámina?');
 $('short').textContent=T('Recovery','Recuperación')+' · '+f(duration,2)+' ms';
 $('pair').value=state.pair;
 $('level').replaceChildren(...levels().map((_,i)=>new Option(fmtL(i),i)));
 $('level').value=state.level;
}
function maps(){
 const p=pairs[state.pair];
 ['I','C'].forEach((w,i)=>{
  const svg=$('map'+w),volume=p.volumes[i].reduce((a,b)=>a+b)/1000;
  $('vol'+w).textContent=f(volume,1)+' ml';
  svg.setAttribute('aria-label',(i?T('Layer','Lámina'):T('Island','Isla'))+', '+f(volume,1)+' ml. '+T('Ventricular boundary contact','Contacto con la frontera ventricular')+' '+f(p.area[i],2)+' mm²');
  svg.innerHTML='<path fill="#dbe5ed" fill-rule="evenodd" d="'+p.section.wall+'"/><path fill="'+(i?'#b74a2b':'#00736f')+'" fill-rule="evenodd" d="'+p.section[w]+'"/><rect x="12" y="169" width="79" height="41" rx="3" fill="white" opacity=".93"/><path d="M25 201h50" stroke="#132e45" stroke-width="3"/><text x="50" y="190" font-family="Arial,sans-serif" font-size="17" text-anchor="middle" fill="#132e45">5 mm</text>';
 });
 const [a,b]=p.area.map(v=>f(v,v<1?2:1));
 $('contact').textContent=T('Contact with the ventricular boundary is '+a+' mm² for the island and '+b+' mm² for the layer.','El contacto con la frontera ventricular es de '+a+' mm² en la isla y de '+b+' mm² en la lámina.')+' '+(state.pair==='1ml'?T('The layer has two components.','La lámina tiene dos componentes.'):T('Both regions are connected in 3D.','Ambas regiones son conexas en 3D.'));
}
function compute(series,short){
 // D is evaluated with the time integral fixed. The shorter window contains the entire contrast.
 const scale=short?Math.sqrt(380/duration):1;
 const d=series.D*scale, m=series.margen*scale;
 return {d,tag:d+m<5?'E':d-m>10?'S':'?'};
}
function pairPass(row){return channels.every(ch=>row[ch].cumple===1)}
function showMeasures(){
 const current=level();
 const tags={E:T('Equivalent','Equivalente'),S:T('Separated','Separable'),'?':T('Undetermined','Indeterminada')};
 for(const ch of channels){
  const r=compute(current[ch],state.short),box=$('metric'+ch);
  box.dataset.value=r.d;box.dataset.class=r.tag;box.className='result '+(r.tag==='?'?'U':r.tag);
  box.innerHTML='<small>'+ch+' · RMS</small><strong>'+f(r.d)+' µV</strong><em>'+tags[r.tag]+'</em>';
 }
 const w=state.short?T('Secondary analysis','Análisis secundario'):T('Original protocol','Protocolo original');
 const ov=state.short?T('The signal energy is unchanged. Averaging over less time increases the RMS. The spatial test still uses 380 ms.','La energía de la diferencia se conserva. Al promediar en menos tiempo aumenta el RMS. La prueba espacial mantiene los 380 ms.'):T('The same volume does not imply the same boundary contact. The contrast cannot be attributed to shape alone.','Igual volumen no implica igual contacto con la frontera. El contraste no puede atribuirse solo a la forma.');
 $('interpretation').innerHTML='<b>'+w+' · '+(state.short?f(left,2)+'–'+f(right,2):'180–560')+' ms</b><span>'+ov+'</span>';
 $('rule').textContent=T('D is the RMS difference in the selected window. On this mesh, a lead shows equivalence if its upper bound is below 5 µV and separation if its lower bound exceeds 10 µV. Otherwise the result is undetermined. These experimental criteria are not clinical thresholds.','D es la diferencia RMS en la ventana elegida. En esta malla, para cada derivación hay equivalencia si el límite superior es menor de 5 µV y separación si el inferior supera 10 µV. El resto queda indeterminado. Son criterios experimentales.');
}
function convergence(){
 const pass=state.level>0&&pairPass(level()),twice=state.level>1&&pass&&pairPass(levels()[state.level-1]);
 const test=(ok)=>ok?T('Pass','Cumple'):T('Fail','Falla');
 $('verdict').textContent=fmtL(state.level)+' · '+(!state.level?T('Initial mesh. No previous step.','Malla inicial. Sin salto previo.'):T('Last step','Último salto')+' — '+test(pass)+'. '+T('Two consecutive steps','Dos saltos consecutivos')+' — '+(state.level>1?test(twice):T('insufficient levels','faltan niveles'))+'.');
 $('levels').innerHTML=levels().map((row,i)=>'<tr'+(i===state.level?' class="selected" aria-current="true"':'')+'><td>'+fmtL(i)+'</td>'+channels.map(ch=>'<td>'+f(row[ch].D)+'</td><td>'+(i?f(row[ch].pct,2)+'%':'—')+'</td>').join('')+'<td>'+(i?test(pairPass(row)):'—')+'</td></tr>').join('');
 const a=level().resolution;
 $('resolution').textContent=T('Central thickness divided by the largest crossed edge, island then layer','Espesor central dividido por la mayor arista atravesada, primero isla y después lámina')+' — '+a.map(r=>f(r[0],2)).join(' / ')+'. '+T('Fraction of sampled segments reaching six edge lengths','Fracción de segmentos muestreados que alcanzan seis aristas')+' — '+a.map(r=>f(100*r[1],1)+'%').join(' / ')+'. '+T('Local stability of D does not imply uniform resolution along the edges or convergence of the entire torso.','La estabilidad local de D no certifica la resolución uniforme de los bordes ni la convergencia de todo el torso.');
}
function methods(){
 const r=level(),pair=pairs[state.pair];
 const paras=[
 T('KCL 03, reduced torso. The binary regions are integrated over tetrahedra and projected to nodal fractions. Both patterns use the same prescribed activation map, a 100 mV pulse and APD80 of 280 or 320 ms. Only V3 and aVF are presented. This study is separate from I11-A on KCL 01.','KCL 03, torso reducido. Las regiones binarias se integran en tetraedros y se proyectan a fracciones nodales. Ambos patrones usan el mismo mapa de activación prescrito, pulsos de 100 mV y APD80 de 280 o 320 ms. Solo se presentan V3 y aVF. Este estudio es independiente de I11-A en KCL 01.'),
 T('The two partial sections use one plane per pair and a common scale. They come from the original support and remain fixed across mesh levels. The traces were computed in advance. No active propagation or electrotonic interaction is inferred.','Los dos cortes parciales usan un plano por par y una escala común. Proceden del soporte original y permanecen fijas en cada nivel. Las señales están precalculadas. No se infiere propagación activa ni interacción electrotónica.'),
 T('D = √(∫(I − C)² dt / T). The protocol uses trapezoids at 0.5 ms. The allowance is 0.00001 µV plus the larger deviation at 1 or 2 ms. Classification uses the bounds for the selected mesh. The two-level envelope includes both meshes and their allowances. These bounds have no probabilistic interpretation.','D = √(∫(I − C)² dt / T). El protocolo usa trapecios cada 0,5 ms. El margen suma 0,00001 µV y la mayor desviación a 1 o 2 ms. La clasificación usa los límites de la malla elegida. La envolvente incluye dos niveles consecutivos con sus márgenes. Estos límites son operativos y carecen de interpretación probabilística.'),
 T('The secondary window covers the entire possible difference. Both D and its allowance are multiplied by √(380/T). Traces stay fixed. Shading marks that window. Clear Common scale to inspect each lead on its own scale.','La ventana secundaria cubre toda la diferencia posible. D y su margen se multiplican por √(380/T). Las curvas no cambian. El sombreado delimita esa ventana. Desactiva Escala común para ampliar cada derivación por separado.'),
 T('The main pair and original control were selected from an earlier study of the same torso. Results at L0–L2 were known. The additional control was chosen by geometry before examining its ECG. The controls differ from the main example in both volume and location. We added L6c after we observed the V3 instability in the original control.','El par principal y el control original proceden de un estudio previo del mismo torso. Se conocían los resultados de L0–L2. El control adicional se eligió por su geometría antes de examinar su ECG. Los controles cambian de volumen y posición respecto al caso principal. Se añadió L6c tras observar la inestabilidad de V3 en el control original.'),
 T('The main island touches two ventricular interfaces. The patterns sample different parts of the activation map. At boundary nodes the two prescribed pulses can mix, giving intermediate APD80 values. The findings depend on the reduced torso and its electrode positions. They cannot establish cell identity or which pattern produced a recorded ECG.','La isla principal toca dos interfaces ventriculares. Cada patrón ocupa zonas distintas del mapa de activación. En los nodos de borde se mezclan los dos pulsos y la APD80 puede ser intermedia. Los resultados dependen del torso reducido y sus electrodos. No permiten identificar tipos celulares ni deducir qué patrón originó un ECG registrado.'),
 T('Signed absolute peaks of I − C in the original window','Picos absolutos firmados de I − C en la ventana original')+' — '+channels.map(ch=>ch+' '+f(r[ch].pico_dif)+' µV ('+f(r[ch].t_pico,1)+' ms)').join(' · ')+'.',
 (state.level?T('Two-level bounds, original window','Envolvente de dos niveles, ventana original'):T('Single level bounds','Límites de un nivel'))+' — '+channels.map(ch=>ch+' ['+f(r[ch].lo,5)+' – '+f(r[ch].hi,5)+'] µV').join(' · ')+'.',
 T('Study','Estudio')+' '+data.version+' · '+pair.id+' · '+fmtL(state.level),
 T('Sections and projections derived from Shuang Qian and Martin Bishop, KCL, case 03. Changes include coordinate transformation, remeshing, binary clipping and projection.','Cortes y proyecciones derivados de Shuang Qian y Martin Bishop, KCL, caso 03. Cambios de coordenadas, remallado, corte binario y proyección.')+' <a href="https://doi.org/10.5281/zenodo.7253863" rel="noreferrer">DOI 10.5281/zenodo.7253863</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noreferrer">CC BY 4.0</a>.'
 ];
 $('methodText').innerHTML=paras.map(s=>'<p>'+s+'</p>').join('');
}

const coords={};
function plots(){
 $('legend').innerHTML=state.overlay?'<span class="key island">'+T('Island','Isla')+'</span><span class="key layer">'+T('Layer','Lámina')+'</span>':chartLabel()+' (µV)';
 $('common').checked=state.common;
 channels.forEach(ch=>{
  const row=level()[ch],holder=$('plot'+ch);
  const W=Math.max(210,holder.clientWidth),H=136,L=46,R=W-16,B=H-24,A=10;
  const curves=state.overlay?[row.I,row.C]:[row.I.map((v,j)=>v-row.C[j])];
  const v=state.common?channels.flatMap(lead=>{const r=level()[lead];return state.overlay?[...r.I,...r.C]:r.I.map((y,j)=>y-r.C[j])}):curves.flat(),min=Math.min(0,...v),max=Math.max(0,...v);
  const step=Math.pow(10,Math.floor(Math.log10((max-min)/2)));
  let cut=[1,1.5,2,2.5,3,4,5,6,8,10].find(k=>step*k>=(max-min)/2)*step;
  if(state.common)cut*=.5;
  const low=Math.floor((min+(max-min)*.001)/cut)*cut,high=Math.ceil((max-(max-min)*.001)/cut)*cut;
  const x=t=>L+(R-L)*(t-180)/380,y=v=>B-5-(B-A-10)*(v-low)/(high-low);
  coords[ch]={L,R,x,y};
  let code='<title>'+ch+' · '+chartLabel()+' · µV</title>';
  if(state.short)code+='<rect x="'+x(left)+'" width="'+(x(right)-x(left))+'" y="2" height="'+(B-2)+'" fill="#ecf1fa"/>';
  for(let n=0;n<8;n++){
   const tick=low+n*cut;if(tick>high+1e-8)break;
   code+='<path d="M'+L+' '+y(tick)+'H'+R+'" stroke="'+(Math.abs(tick)<1e-9?'#9aafbe':'#dce4e9')+'"/><text text-anchor="end" x="'+(L-6)+'" y="'+(y(tick)+4)+'">'+f(+tick.toPrecision(4),Math.abs(tick)<1e-9?0:Math.min(4,Math.max(0,Math.ceil(-Math.log10(step))+((cut/step*10)%1>.001?2:cut/step%1>.001?1:0))))+'</text>';
  }
  for(const t of (W>480?[180,240,300,360,420,480,560]:[180,300,420,560])){
   code+='<path d="M'+x(t)+' '+A+'V'+B+'" stroke="#e8eef2"/><text x="'+x(t)+'" y="'+(H-6)+'" text-anchor="middle">'+t+'</text>';
  }
  curves.forEach((ar,k)=>{
   const color=state.overlay?(k?'#b74a2b':'#00736f'):(ch==='V3'?'#155387':'#aa4324');
   code+='<path d="'+ar.map((v,j)=>(j?'L':'M')+x(180+.5*j).toFixed(2)+' '+y(v).toFixed(2)).join('')+'" stroke="'+color+'" stroke-width="2.25" fill="none" '+(k?'stroke-dasharray="6 4"':'')+'/>';
   code+='<circle id="point'+ch+k+'" r="4.3" stroke="white" stroke-width="1.25" fill="'+color+'"/>';
  });
  holder.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img"><g>'+code+'<path id="line'+ch+'" stroke="#24475d" stroke-dasharray="3 3"/></g></svg>';
  holder.firstChild.setAttribute('aria-label',ch+' · '+chartLabel()+'. '+T('Peak difference','Pico de diferencia')+' '+f(row.pico_dif)+' µV · '+f(row.t_pico,1)+' ms');
 });
 cursor();
}
function cursor(){
 const j=index(state.t);
 $('time').value=state.t;$('tOut').textContent=f(state.t,1)+' ms';$('time').setAttribute('aria-valuetext',$('tOut').textContent);
 for(const ch of channels){
  const r=level()[ch],vals=state.overlay?[r.I[j],r.C[j]]:[sample(r,j)];
  const {x,y}=coords[ch];$('line'+ch).setAttribute('d','M'+x(state.t)+' 4V112');
  vals.forEach((v,k)=>{const p=$('point'+ch+k);p.setAttribute('cx',x(state.t));p.setAttribute('cy',y(v))});
  $('read'+ch).textContent=vals.map((v,i)=>(state.overlay?['I ','C '][i]:'Δ ')+f(Math.abs(v)<.0005?0:v)).join('  ·  ')+' µV';
 }
}
function refresh(){
 translate();pressed('protocol',!state.short);pressed('short',state.short);
 pressed('difference',!state.overlay);pressed('overlay',state.overlay);
 maps();plots();showMeasures();convergence();methods();sync();
}
$('level').onchange=e=>{state.level=Number(e.target.value);refresh()};
$('pair').onchange=e=>{state.pair=e.target.value;state.level=max();refresh()};
$('time').oninput=e=>{state.t=Number(e.target.value);cursor()};
$('time').onchange=sync;
$('common').onchange=e=>{state.common=e.target.checked;plots();sync()};
for(const ch of channels){
 const plot=$('plot'+ch);
 const point=e=>{
  const {L,R}=coords[ch],r=plot.getBoundingClientRect();
  state.t=180+.5*index(180+(e.clientX-r.left-L)*380/(R-L));cursor();
 };
 plot.onpointerdown=e=>{plot.setPointerCapture(e.pointerId);point(e)};
 plot.onpointermove=e=>{if(plot.hasPointerCapture(e.pointerId))point(e)};
 plot.onlostpointercapture=sync;
}
for(const [id,k,v] of [['short','short',true],['protocol','short',false],['overlay','overlay',true],['difference','overlay',false]]){
 $(id).onclick=()=>{state[k]=v;refresh()};
}
$('lang').onclick=()=>{state.es=!state.es;refresh()};
$('reset').onclick=()=>{Object.assign(state,{pair:'6ml',level:5,common:true,short:false,overlay:false,t:346.5});refresh()};
$('print').onclick=()=>window.print();
$('share').onclick=async()=>{
 const url=link();
 if(!['https:','http:'].includes(location.protocol)){
  // Do not export the user's file system path.
  $('copyable').value='?'+params();$('copyable').hidden=false;$('copyable').focus();$('copyable').select();
  $('msg').textContent=T('Append these settings to the page address.','Añade estos parámetros a la dirección de la página.');return;
 }
 try{await navigator.clipboard.writeText(url);$('msg').textContent=T('Link copied','Enlace copiado')}
 catch{ $('copyable').value=url;$('copyable').hidden=false;$('copyable').focus();$('copyable').select() }
};
$('csv').onclick=()=>{
 const id=pairs[state.pair].id,w0=state.short?left:180,w1=state.short?right:560;
 const rows=[['study','pair','level','time_ms','window_start_ms','window_end_ms','V3_I_uV','V3_C_uV','V3_I_minus_C_uV','aVF_I_uV','aVF_C_uV','aVF_I_minus_C_uV','D_V3_uV','D_aVF_uV','class_V3','class_aVF','source_sha256']];
 const results=channels.map(ch=>compute(level()[ch],state.short));
 for(let j=0;j<761;j++){
  const cols=channels.flatMap(ch=>{const r=level()[ch];return [r.I[j],r.C[j],+sample(r,j).toFixed(9)]});
  rows.push([data.version,id,fmtL(state.level),180+j/2,w0,w1,...cols,...results.map(r=>r.d),...results.map(r=>r.tag),data.source]);
 }
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
 a.href=url;a.download=[data.version,state.pair,fmtL(state.level),state.short?'rec':'protocol'].join('-')+'.csv';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 $('msg').textContent=T('761 samples · Both leads','761 muestras · Ambas derivaciones');
};
$('convergence').open=app;
refresh();
new ResizeObserver(()=>plots()).observe($('plotV3'));
window.addEventListener('beforeprint',plots);window.addEventListener('afterprint',plots);
})();
if(['#convergence','#task','#methods'].includes(location.hash)){
 const el=document.getElementById(location.hash.slice(1));el.open=true;
 requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
}
