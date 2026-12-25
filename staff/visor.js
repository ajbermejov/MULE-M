'use strict';
const $=id=>document.getElementById(id);
let en=new URLSearchParams(location.search).get('lang')==='en';
const txt=(a,b)=>en?b:a;
const leads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const col=['#15599d','#b33d0a','#007459'], dash=['6 3','','2 3'];
const fase=i=>txt(['Previo','Inflado','Posterior'][i],['Before','Inflation','After'][i]);
function $n(v,d=1,sign=false){
 if(v==null)return '—';
 const unit=10**d;
 const rounded=Math.round(Math.abs(v)*unit)/unit;
 const prefix=rounded===0?'':v<0?'−':sign?'+':'';
 return prefix+rounded.toFixed(d).replace('.',en?'.':',');
}
const med=a=>{a.sort((x,y)=>x-y);return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2};
let datos, caso, lead, vis, ref, mom, focus, zoom;
let raw, curvas, panel, carga='';
let medidas=new WeakMap();
const nums=(f,l)=>f.st?medidas.get(f)[l][mom]:null;
const conMedida=()=>panel.fases.some((f,i)=>vis[i]&&f.j);
const previoOculto=()=>!vis[0]&&conMedida();
const incluirAviso=i=>vis[i]||(i===0&&previoOculto());
const faseAviso=i=>i===0&&previoOculto()?txt('Previo oculto','Hidden baseline'):fase(i);
function posicionTira(i,start,duration){
 const origin=i===2?45:-15,dp=duration===10000?0:2;
 const l=origin+start/1000,r=origin+(start+duration)/1000;
 const name=i?txt('desinflado','deflation'):txt('inflado','inflation');
 return {tramo:$n(l,dp,true)+txt(' a ',' to ')+$n(r,dp,true)+' s',name, label:txt('de ','from ')+$n(l,dp,true)+txt(' a ',' to ')+$n(r,dp,true)+txt(' s respecto al ',' s relative to ')+name};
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
function idioma(){
 document.documentElement.lang=en?'en':'es';
 const textos={lang:txt('English','Español'),area:txt('Visor local de STAFF III','Local STAFF III viewer'),
 home:txt('Inicio','Home'),lab:txt('Laboratorio docente','Teaching lab'),
 titulo:txt('Isquemia transitoria','Transient ischaemia'),
 desc:txt('Piloto de STAFF III con 16 personas. Se estimó el ST en 44 de 48 ventanas. Las 12 comparaciones entre el previo y el inflado tienen avisos técnicos.','STAFF III pilot with 16 participants. ST could be estimated in 44 of 48 windows. All 12 comparisons between baseline and inflation have technical flags.'),
 cerrar:txt('Cerrar archivo','Close file'),
 lectura:txt('Abrir el archivo privado del piloto','Open the private pilot file'),
 sinDatos:txt('El ZIP público incluye el visor vacío. Para ver las señales necesitas el archivo exacto del piloto. El ZIP no incluye ese archivo ni el importador.','The public ZIP includes an empty viewer. Viewing the recordings requires the exact pilot file. The ZIP includes neither that file nor the importer.'),
 avisoRed:txt('Para abrir ECG reales, usa una copia local verificada, sin conexión y en un equipo de acceso restringido. Al visitar el sitio, GitHub Pages registra tu IP. El código que sirve el sitio puede cambiar y es el que comprueba y lee el archivo si lo abres en línea.','For real ECGs, use a verified local copy offline on a device with restricted access. GitHub Pages logs your IP address when you visit the site. The code served by the site can change and is what checks and reads the file if you open it online.'),
 elegir:txt('Seleccionar archivo','Choose file'),
 privacidad:txt('El visor lee los ECG en memoria sin guardarlos ni enviarlos. Pueden vincularse con los registros de origen. No compartas archivos ni capturas en repositorios o informes de incidencias.','The viewer reads ECGs in memory without saving or sending them. They may be linked to the source records. Keep files and screenshots out of repositories and issue reports.'),
 contacto:txt('Privacidad y contacto','Privacy and contact'),
 instrucciones:txt('Si tienes la edición privada','If you have the private edition'),
 fuente:txt('Antes de trabajar con los registros, consulta las condiciones de','Before using the recordings, review the terms of'),
 importador:txt('Usa Importador_LOCAL con la carpeta oficial descomprimida. La descarga selectiva opcional comunica a PhysioNet tu IP, las rutas y los intervalos de bytes solicitados. Guarda el resultado en una carpeta privada sin sincronización.','Use Importador_LOCAL with the extracted official folder. The optional selective download reveals your IP address, paths and requested byte ranges to PhysioNet. Save the result in a private folder with syncing disabled.'),
 comprobar:txt('Selecciona el archivo sin modificarlo. El visor verifica su huella SHA-256 y lee el contenido como JSON sin ejecutarlo. No admite los originales de PhysioNet ni otros archivos WFDB.','Select the unmodified file. The viewer checks its SHA-256 fingerprint and reads the content as JSON without executing it. It cannot open original PhysioNet recordings or other WFDB files.'),
 protocolo:txt('Selección, medidas y controles (ES/EN)','Participant selection, measurements and checks (ES/EN)'),
 ayuda:txt('Uso local y privacidad (ES/EN)','Local use and privacy (ES/EN)'),
 alternativa:txt('Explorar el laboratorio docente sin archivo','Explore the teaching lab without a file'),
 lbl:txt('Caso','Case'),lbref:txt('Referencia','Reference'),ttlGrid:txt('Doce derivaciones','Twelve leads'),
 beat:txt('Complejo','Complex'),focus:txt('Detalle ST','ST detail'),lt:txt('Inicio','Start'),tm:txt('Cómo se han medido las señales y qué límites tienen','How the signals were measured and what limits apply')};
 for(const [k,v] of Object.entries(textos))$(k).textContent=v;
 document.title='STAFF III | MULE-M 1.4.1';
 $('lang').lang=en?'es':'en';
 const query='?lang='+document.documentElement.lang;
 $('home').setAttribute('href','../index.html'+query);
 $('contacto').setAttribute('href','../index.html'+query+'#privacy');
 for(const id of ['lab','alternativa'])$(id).setAttribute('href','../fisiopatologia.html'+query);
 mensaje();
 $('prev').setAttribute('aria-label',txt('Caso anterior','Previous case'));
 $('next').setAttribute('aria-label',txt('Caso siguiente','Next case'));
 $('fases').innerHTML=vis.map((v,i)=>'<button type="button" class="c'+i+'" aria-pressed="'+v+'"><i class="sw"></i>'+fase(i)+'</button>').join('');
 [...$('fases').children].forEach((el,i)=>el.onclick=()=>{
  if(vis[i]&&vis.filter(Boolean).length===1)return;
  vis[i]=!vis[i];pintar();$('fases').children[i].focus({preventScroll:true});
 });
 if(vis.filter(Boolean).length===1)$('fases').children[vis.indexOf(true)].setAttribute('aria-disabled','true');
 $('metodo').innerHTML=txt(
 '<p><b>Selección.</b> De 152 inflados quedaron 51 candidatos tras revisar documentación, tiempos y unicidad por archivo. Al excluir marcas de inyección en el intervalo principal quedaron 22. El cotejo de duración con tolerancia de 2 s dejó 16 personas. Cuatro episodios siguieron a otro inflado.</p>'+
 '<p><b>Intervalos.</b> Se usa el tiempo de la hoja de anotaciones. La marca de inflado del archivo de eventos está 1 ms después y la de desinflado coincide. El previo abarca de −15 a −5 s respecto al inflado. Los otros dos tramos abarcan de −15 a −5 s y de +45 a +55 s respecto al desinflado. Se incluye el inicio y se excluye el final. El último tramo no demuestra recuperación ni reperfusión.</p>'+
 '<p><b>Adquisición.</b> Nueve canales a 1.000 Hz y 0,625 µV por unidad. Miembros en posición Mason–Likar. Se conserva III tal como se registró, aunque difiera de II − I. Se calculan aVR = −(I + II)/2, aVL = I − II/2 y aVF = II − I/2 muestra a muestra.</p>'+
 '<p><b>Latidos.</b> Dos procedimientos detectaron QRS en las mismas señales. Se exigieron al menos cuatro pares de marcas aptas con separación máxima de 55 ms. La lectura técnica del final del QRS en cada plantilla fijó un punto J aproximado. Se conservaron exclusiones manuales y criterios de cautela fijados tras la inspección.</p>'+
 '<p><b>Controles.</b> De las 44 ventanas con estimación, seis quedaron sin avisos, 14 solo tuvieron avisos complementarios y 24 exigieron cautela en el control principal. Las cuatro sin medida corresponden al inflado, lo que puede sesgar la comparación. El control complementario B emplea sus propios latidos, J y bandas de medida.</p>'+
 '<p><b>Amplitud.</b> A cada latido se le resta la mediana de la banda elegida antes de la marca de alineación QRS. La referencia es operativa. No garantiza una línea isoeléctrica. La curva representa la mediana por muestra alineada en J. El punto representa la mediana entre latidos de la mediana en ±5 ms. Puede apartarse de la curva. La dispersión es 1,4826 veces la desviación absoluta mediana entre latidos.</p>'+
 '<p><b>Interpretación.</b> ΔST conserva el signo y resta siempre el valor previo, incluso si se oculta la curva previa. La cuadrícula muestra el cambio durante el inflado si está seleccionado. Al ocultarlo, muestra el cambio posterior o el ST previo si es la única fase. La mediana puede ocultar cambios entre latidos. Examina las tiras y modifica la referencia y el instante. La arteria procede de la hoja de anotaciones. Las marcas de inyección pueden ser incompletas.</p>'+
 '<p><b>Alcance.</b> El ECG de superficie no separa el desplazamiento diastólico de un cambio de la meseta. Las cifras son exploratorias y carecen de adjudicación clínica. La muestra seleccionada no permite estimar prevalencia, localizar una lesión ni inferir causalidad.</p>',
 '<p><b>Selection.</b> Of 152 inflations, 51 met the documentation, timing and single-inflation-per-file criteria. Excluding injection marks in the main interval left 22. Checking recording duration within a 2 s tolerance left 16 participants. Four episodes followed an earlier inflation.</p>'+
 '<p><b>Intervals.</b> Timing follows the annotation sheet. The event file marks inflation 1 ms later and deflation at the same time. The baseline spans −15 to −5 s relative to inflation. The other strips span −15 to −5 s and +45 to +55 s relative to deflation. Each interval includes its start and excludes its end. The final window does not establish recovery or reperfusion.</p>'+
 '<p><b>Acquisition.</b> Nine channels at 1,000 Hz and 0.625 µV per unit. Mason–Likar limb placement. Lead III is retained as recorded even when it differs from II − I. The viewer derives aVR = −(I + II)/2, aVL = I − II/2 and aVF = II − I/2 sample by sample.</p>'+
 '<p><b>Beats.</b> Two procedures detected QRS complexes in the same signals. At least four pairs of eligible marks no more than 55 ms apart were required. Technical review of the QRS end on each template set an approximate J point. Manual exclusions and caution criteria set after inspection were retained.</p>'+
 '<p><b>Checks.</b> Of 44 windows with estimates, six had no flags, 14 had only supplementary flags and 24 warranted caution on the primary check. All four missing measurements occurred during inflation, which may bias the comparison. Supplementary check B uses its own beats, J point and measurement bands.</p>'+
 '<p><b>Amplitude.</b> The median of the selected interval before the QRS alignment mark is subtracted from each beat. This operational reference may differ from the isoelectric level. Curves show pointwise medians aligned at J. Dots show medians across beats of the median over ±5 ms. They may lie off the curve. Spread is 1.4826 times the median absolute deviation across beats.</p>'+
 '<p><b>Interpretation.</b> Signed ΔST always subtracts the local pre-inflation value, even if its curve is hidden. The grid shows changes during inflation when selected, then changes after deflation or the initial ST level if it is the only phase selected. Medians may hide beat-to-beat changes. Inspect the strips and vary the reference and sampling time. Vessel labels come from the annotation sheet. Injection marks can be incomplete.</p>'+
 '<p><b>Scope.</b> Surface ECG alone cannot separate diastolic shifts from plateau changes. Estimates are exploratory and lack clinical adjudication. This selected sample cannot establish prevalence, lesion location or causality.</p>');
 $('credito').innerHTML=txt('Uso docente y de investigación. Sin validación clínica. El archivo local contiene información de ','For teaching and research. No clinical validation. The local file contains information from ')+
 '<a href="https://physionet.org/content/staffiii/1.0.0/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">STAFF III Database 1.0.0</a> (Leif Sörnmo, PhysioNet, 2017)'+txt(' bajo ',' under ')+
 '<a href="https://opendatacommons.org/licenses/by/1-0/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">ODC-By 1.0</a>. <a href="datos/AVISO.txt" target="_blank" rel="noopener noreferrer">'+txt('Adaptación y referencias','Adaptation and references')+'</a>.<br>MULE-M 1.4.1 © 2026 Alejandro Jesús Bermejo Valdés.';
}
function alertas(){
 const a={j:txt('punto J incierto','uncertain J point'),hetero:txt('ritmo y morfología variables','variable rhythm and morphology'),umbral:txt('final del QRS sensible al criterio','QRS end varies by criterion'),ruido:txt('ruido focal','local noise'),deriva:txt('referencia variable','variable reference'),disp:txt('dispersión entre latidos','beat-to-beat spread'),base:txt('sensibilidad a la referencia','reference sensitivity'),n:txt('pocos latidos comparables','few comparable beats'),serie:txt('variación sistemática entre latidos','systematic beat-to-beat variation'),morf:txt('dos complejos distintos','two different complexes')};
 const b={rr:txt('RR variable','variable RR'),forma:txt('forma atípica','atypical shape'),n:txt('pocos latidos','few beats'),ruido:txt('ruido','noise'),recorrido:txt('deriva','drift'),discrepancia:txt('latido discordante','discordant beat'),dispersion:txt('variabilidad','variability'),j:txt('J inestable','unstable J')};
 const grupo=(titulo,clave,avisos)=>{
  const filas=panel.fases.map((f,i)=>{
   if(!incluirAviso(i)||!f[clave].length)return '';
   const uso=f.j||clave==='segunda'?'':txt(' sin medida de ST',' without ST measurement');
   return '<strong>'+faseAviso(i)+uso+'</strong> ('+f[clave].map(k=>avisos[k]).join(', ')+').';
  }).filter(Boolean);
  return '<p><b>'+titulo+'</b> '+(filas.join(' ')||txt('Sin avisos en estas ventanas.','No flags for these windows.'))+'</p>';
 };
 const resumen=grupo(txt('Control principal.','Primary check.'),'alertas',a)+grupo(txt('Control complementario B.','Supplementary check B.'),'segunda',b);
 if($('estado').innerHTML!==resumen)$('estado').innerHTML=resumen;
}
function celda(valor,signo=true,comparacion=false){
 if(valor!=null)return '<td>'+$n(valor,1,signo)+'</td>';
 const motivo=comparacion?txt('Sin comparación','No comparison'):txt('Sin medida','No measurement');
 return '<td aria-label="'+motivo+'">—</td>';
}
function sensibilidad(){
 const altas=panel.fases.map((f,i)=>incluirAviso(i)&&f.mad?.[ref][mom][lead]>40?faseAviso(i):'').filter(Boolean);
 const aviso=altas.length?leads[lead]+', '+altas.join(', ')+'. '+txt('La dispersión supera 40 µV en la selección actual. Esta comparación solo explora la sensibilidad al ajuste. No cambia los avisos fijos ni tiene valor diagnóstico.','Spread exceeds 40 µV at the current settings. This comparison only explores sensitivity to the settings. It does not change the fixed flags or have diagnostic significance.'):'';
 if($('sensibilidad').textContent!==aviso)$('sensibilidad').textContent=aviso;
 $('criterio').textContent=txt('Los avisos son fijos por ventana y pueden proceder de una sola derivación. El control principal de dispersión usa J+20 ms y la referencia de −80 a −60 ms. La columna muestra la dispersión del ajuste actual entre latidos. No es un intervalo de confianza del cambio.','Flags are fixed per window and may arise from a single lead. The primary spread check uses J+20 ms and the −80 to −60 ms reference. The column shows beat-to-beat spread at the current settings. It is not a confidence interval for the change.');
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
 if(!active.some(Boolean))return small?'':text(w/2,36,txt('Consulta la tira de señal inferior','See the signal strip below'));
 if(!small){
  for(const z of [-1,-.5,0,.5,1])g+=line(left,y(z*scale),right,y(z*scale),z?'#dce5eb':'#90a4b0')+text(left-7,y(z*scale)+4,$n(z*scale,0),'end');
  const ticks=focus?(w<355?[0,40,80,120]:[0,20,40,60,80,100,120]):(w<420?[-160,-80,0,80,160]:[-160,-120,-80,-40,0,40,80,120,160]);
  for(const t of ticks)g+=line(x(t),top,x(t),bottom,t?'#e4ecef':'#627b8c')+text(x(t),bottom+16,t===0?'J':t);
  g+=text(left,13,'µV')+text(right,h-5,txt('ms desde J','ms from J'),'end');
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
 const stripOnly=txt('Solo trazado','Strip only');
 const full=nice(Math.max(100,...curvas.map(c=>c?Math.max(...c.flat().map(Math.abs)):0))*1.025);
 const detail=nice(Math.max(75,...curvas.map(c=>c?Math.max(...(focus?c[lead].slice(150,286):c[lead]).map(Math.abs)):0),...panel.fases.map(f=>Math.abs(nums(f,lead)||0)))*1.03);
 const comp=vis[1]?1:vis[2]?2:0;
 $('delta').textContent=!measured?stripOnly:comp?'ΔST '+fase(comp).toLowerCase()+txt(' − previo (µV)',' − before (µV)'):txt('ST previo (µV)','ST before (µV)');
 [...$('leads').children].forEach((b,l)=>{
  const v=comp?cambio(comp,l):nums(panel.fases[0],l);
  b.setAttribute('aria-pressed',lead===l);
  const lectura=v==null?txt('Sin comparación','No comparison'):$n(v,1,true);
  b.setAttribute('aria-label',leads[l]+' '+(measured?lectura:stripOnly));
  b.setAttribute('aria-describedby','delta');
  if(!measured){b.innerHTML='<b>'+leads[l]+'</b><span>'+txt('Ver tira','See strip')+'</span>';return}
  b.innerHTML='<b>'+leads[l]+'</b><span>'+$n(v,1,true)+'</span><svg aria-hidden="true" viewBox="0 0 184 64" preserveAspectRatio="none">'+plot(l,true,full)+'</svg>';
 });
 $('hint').textContent=!measured?txt('Elige una derivación para ver su señal continua.','Choose a lead to see its continuous signal.'):txt('Pulsa una derivación para ampliarla. Escala común de ±','Select a lead for detail. Shared scale ±')+full+txt(' µV. Las curvas se alinean en J.',' µV. Curves are aligned at J.');
 if(comp===1&&!panel.fases[1].j&&vis[2]&&panel.fases[2].j){
  $('hint').textContent=txt('Sin medida durante el inflado. Oculta «Inflado» para ver ΔST posterior en las doce derivaciones. ','No measurement during inflation. Hide “Inflation” to see the post-inflation ΔST in all twelve leads. ')+$('hint').textContent;
 }
 $('dest').textContent=leads[lead]+((lead>=3&&lead<=5)?txt(' calculada',' derived'):'');
 $('plot').classList.toggle('sin-curva',!measured);
 const width=Math.max(260,Math.floor($('plot').clientWidth||480));
 $('plot').setAttribute('viewBox','0 0 '+width+(measured?' 233':' 64'));
 $('plot').innerHTML=plot(lead,false,detail,width);
 for(const id of ['ref','momento','beat','focus'])$(id).disabled=!measured;
 $('plot').setAttribute('aria-label',leads[lead]+(measured?txt(', mediana alineada en J. La tabla muestra amplitudes.',', median aligned at J. See table for amplitudes.'):txt(', solo trazado continuo. Sin estimación de ST.',', strip only. No ST estimate.')));
 $('tabla').setAttribute('aria-label',leads[lead]+txt(', latidos usados y amplitudes en µV',', beats used and amplitudes in µV'));
 $('tabla').innerHTML='<thead><tr>'+[txt('Fase','Phase'),txt('Latidos usados','Beats used'),'ST','ΔST',txt('Dispersión','Spread')].map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+panel.fases.map((f,i)=>{
  if(!vis[i])return '';
  return '<tr class="c'+i+'"><th scope="row"><i class="sw"></i>'+fase(i)+'</th><td>'+f.ts.length+'</td>'+
   celda(nums(f,lead))+celda(i?cambio(i,lead):null,true,true)+celda(f.mad?.[ref][mom][lead],false)+'</tr>';
 }).join('')+'</tbody>';
 sensibilidad();
 $('leyenda').textContent=measured?
 txt('En µV. El punto resume una banda de ±5 ms y puede separarse de la curva. ΔST resta el valor previo','In µV. The dot summarises a ±5 ms band and can differ from the curve. ΔST subtracts the pre-inflation value')+
 (previoOculto()?txt(' aunque su curva esté oculta.',' even when its curve is hidden.'):'.')+
 (vis.some((on,i)=>on&&!panel.fases[i].j)?txt(' El guion indica que no hay medida o comparación disponible. Con 0 latidos usados no se estima el ST. Una lectura de 0,0 µV sí es válida.',' A dash indicates an unavailable measurement or comparison. With 0 beats used there is no ST estimate. A reading of 0.0 µV is valid.'):''):
 txt('Sin estimación del ST. No se usaron latidos de esta fase para medirlo. El guion indica que no hay medida disponible.','No ST estimate. No beats from this phase were used for measurement. A dash indicates an unavailable value.');
}
function tiras(){
 $('original').textContent=txt('Señal continua en ','Continuous signal in ')+leads[lead];
 const desde=zoom?+$('t').value:0,len=zoom?2000:10000;
 $('pan').hidden=!zoom;$('tr').textContent=$n(desde/1000,2)+' – '+$n((desde+len)/1000,2)+' s';
 $('t').setAttribute('aria-valuetext',txt('De ','From ')+$n(desde/1000,2)+txt(' a ',' to ')+$n((desde+len)/1000,2)+txt(' segundos desde el inicio de la tira',' seconds from the strip start'));
 const caja=$('tiras');caja.replaceChildren();
 const scale=nice(Math.max(...raw.map(c=>Math.max(...c[lead].map(Math.abs))))*1.03);
 panel.fases.forEach((f,i)=>{
  if(!vis[i])return;
  const div=document.createElement('div');div.className='strip c'+i;
  const intervalo=posicionTira(i,desde,len);
  div.innerHTML='<div>'+fase(i)+'<small>'+intervalo.tramo+'<br><span>Ref. '+intervalo.name+'</span></small></div>';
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
 $('nota').textContent=txt('Escala común de ±','Shared scale ±')+scale+txt(' µV, sin filtrado. Tiempo desde el inicio de cada tramo. Círculo lleno para un QRS usado y hueco para uno omitido.',' µV, unfiltered. Time from each strip start. Filled circles mark beats used, hollow circles mark unused beats.');
}
function pintar(){
 idioma();$('casos').value=caso;
 const art={lad:txt('Descendente anterior','Left anterior descending'),circ:txt('Circunfleja','Circumflex'),rca:txt('Coronaria derecha','Right coronary')};
 $('info').textContent=art[panel.arteria]+txt(' según la hoja. Inflado n.º ',' as annotated. Inflation no. ')+panel.orden+'. '+txt('Miembros en posición Mason–Likar.','Mason–Likar limb leads.')+
 (panel.margen?'':txt(' Hay una marca de inyección en el margen temporal ampliado.',' There is an injection mark in the wider time window.'));
 for(const [id,b] of Object.entries({focus,beat:!focus,zoomout:!zoom,zoomin:zoom}))$(id).setAttribute('aria-pressed',b);
 alertas();graficas();tiras()
}
const huella='a9f154fd0c9fde438c5a851cf996c1528bd2a849d8942e1600b9ac6271f4e54f';
let estadoArchivo='', intento=0, frame=0;
function mensaje(estado=estadoArchivo){
 estadoArchivo=estado;
 const avisos={
  leyendo:txt('Comprobando el archivo local…','Checking the local file…'),
  nombre:txt('Selecciona STAFFIII_48.js tal como lo generó el Importador local. Los archivos originales de PhysioNet no se pueden abrir aquí.','Choose STAFFIII_48.js as generated by the Local importer. This viewer cannot open the original PhysioNet files.'),
  integridad:txt('El archivo no coincide con el piloto. Vuelve a generarlo con el Importador local y selecciónalo sin modificarlo.','This file does not match the pilot. Generate it again with the Local importer and select the unmodified file.'),
  navegador:txt('El navegador no permite verificar la huella SHA-256. Abre la copia local verificada en un navegador actualizado.','The browser cannot check SHA-256. Open the verified local copy in an up-to-date browser.'),
  lectura:txt('No se pudo leer el archivo. Comprueba que esté disponible en el dispositivo y vuelve a seleccionarlo.','Could not read the file. Check that it is available on this device and choose it again.'),
  formato:txt('No se pudieron abrir los datos del piloto. Vuelve a generar el archivo con la versión compatible del Importador local.','The pilot data could not be opened. Regenerate the file with the compatible version of the Local importer.'),
  cerrado:txt('Archivo cerrado. El original sigue en disco. Liberar las referencias no garantiza el borrado inmediato de la memoria.','File closed. The original remains on disk. Releasing references does not guarantee immediate erasure from memory.')
 };
 $('mensaje').textContent=avisos[estado]||'';
 $('mensaje').classList.toggle('error',Boolean(estado)&&!['leyendo','cerrado'].includes(estado));
 $('file').disabled=estado==='leyendo';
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
$('cerrar').onclick=()=>{limpiar('cerrado');$('file').focus()};
$('casos').onchange=e=>cambioCaso(+e.target.value);
$('prev').onclick=()=>cambioCaso(caso-1);$('next').onclick=()=>cambioCaso(caso+1);
$('ref').onchange=e=>{ref=+e.target.value;preparar();pintar()};
$('momento').onchange=e=>{mom=+e.target.value;graficas()};
$('lang').onclick=()=>{
 en=!en;
  try{
    const url=new URL(location.href);
    url.searchParams.set('lang',en?'en':'es');
    history.replaceState(history.state,'',url.href);
  }catch{}
 if(datos)pintar();else idioma();
};
$('beat').onclick=()=>{focus=false;pintar()};$('focus').onclick=()=>{focus=true;pintar()};
$('zoomin').onclick=()=>{zoom=true;pintar()};$('zoomout').onclick=()=>{zoom=false;pintar()};
$('t').oninput=tiras;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(frame);
 if(datos)frame=requestAnimationFrame(()=>{if(datos){graficas();tiras()}});
});
window.addEventListener('pagehide',()=>limpiar());
limpiar();
idioma();
