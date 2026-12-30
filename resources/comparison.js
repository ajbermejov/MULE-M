function cellComparison(host,d,ord,T,lang){
 const names=[('Subendocardial'),('Midmyocardial'),('Subepicardial')];
 const colors=['#0040bd','#762eba','#b43900'],dashes=[[],[6,3],[1.4,3.1]];
 const ids=['endo','M','epi'],leads=Model(d).labels;
 const num=x=>x.toLocaleString(lang,{maximumFractionDigits:2}).replace(/^-/,'−');
 const order=ord.profiles;
 const options=(k)=>names.map((n,j)=>`<option value="${j}" ${j===k?'selected':''}>${n}</option>`).join('');
 document.body.classList.add('cellView');
 const title=document.createElement('span');
 title.className='cellModule';
 title.textContent='01   '+('Cell profiles and ECG');
 document.getElementById('home').after(title);
 const swatch=k=>`<svg width="26" height="10" aria-hidden="true" viewBox="0 0 26 10"><path d="M1 5H25" stroke="${colors[k]}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${dashes[k].join(' ')||'none'}"/></svg>`;
 const closeBtn=`<button class="dismiss" aria-label="${('Close')}">×</button>`;
 host.innerHTML=`
 <div class="printTitle01"><strong>MULE-M ${document.querySelector('#home small').textContent}　 Cell profiles and 12-lead ECG</strong><div id="printRegion01"></div><div id="printChoice01"></div></div>
 <div class="cellTools">
  <label><span>${('Region')}</span><select id="distribution" aria-label="Region"><option value="whole">${('Both ventricles')}</option><option value="0">${('Inner third')}</option><option value="1">${('Middle third')}</option><option value="2">${('Outer third')}</option></select></label>
  <label id="baseCell"><span>${('Background')}</span><select id="background" aria-label="Background profile">${options(0)}</select></label>
  <div class="profileTools" role="group" aria-label="${('Profile visibility')}">
   <button id="bioSolo" aria-controls="action bioLeads peakTables"></button>
   <button id="bioAll" aria-controls="action bioLeads peakTables" aria-label="${('Show all three profiles')}">${('All')}</button>
  </div>
  <span id="protocol01">The ORd profiles use a separate pacing protocol.</span>
  <div class="auxTools">
   <button id="anatomyBtn" aria-haspopup="dialog">${('Ventricular section')}</button>
   <button id="measureBtn" aria-haspopup="dialog">${('Measurements')}</button>
   <button id="methodBtn" aria-haspopup="dialog">${('Method and files')}</button>
  </div>
  <button id="moreBtn" aria-haspopup="dialog" aria-label="${('More options')}">•••</button>
 </div>
 <div class="cellWork">
  <div class="cellSource">
   <div class="cellTitle"><h2>${('Action potentials')}</h2><span id="currentVm"></span></div>
   <div class="traceFrame"><canvas id="action" aria-label="${('ORd action potentials in mV, with time measured from the stimulus')}"></canvas></div>
   <div id="types" role="group" aria-label="${('Visible profiles, highlighted profile and durations in ms')}">
    <div class="apKeys"><span><span class="apLabel">${('Cell profile')}</span><span class="apUnit">APD (ms)</span></span><span>APD<sub>30</sub></span><span>APD<sub>50</sub></span><span>APD<sub>90</sub></span></div>
    ${names.map((n,k)=>`<div class="apRow" style="--ink:${colors[k]}">
     <label class="apCheck"><input class="apToggle" type="checkbox" checked aria-controls="action bioLeads peakTables" aria-label="${n+(', action potential and 12 leads')}"></label>
     <button data-type="${k}" aria-pressed="false"><span>${swatch(k)}<span class="longName">${n}</span><span class="shortName">${['Endo','M','Epi'][k]}</span></span>${[30,50,90].map(t=>'<span>'+num(order[k].metrics['APD'+t])+'</span>').join('')}</button></div>`).join('')}
   </div>
   <p class="apInfo">${('APD is measured in ms from the upward crossing of −30 mV on the first beat without pre-pacing.')}</p>
  </div>
  <div class="cellOutput">
   <div class="cellTitle">
    <h2>${('12-lead ECG')}</h2>
    <span class="twHint">${('Select a lead to enlarge the T wave')}</span>
    <div class="ecgSettings">
     <select id="gain" aria-label="${('Vertical scale')}"><option value="common">${('Common scale')}</option><option value="lead">${('Per lead (µV)')}</option></select>
     <select id="bioWindow" aria-label="${('ECG window')}"><option value="0">0–600 ms</option><option value="180" selected>180–560 ms</option><option value="20">20–140 ms</option></select>
    </div>
    <span id="scaleAdvice" hidden>Use the common scale to compare amplitudes.</span>
   </div>
   <div id="bioLeads">${leads.map(n=>`<div class="traceFrame" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${('Enlarge T wave in ')+n}" title="${('Enlarge T wave in ')+n}"><canvas aria-label="${n} µV"></canvas></div>`).join('')}</div>
  </div>
  ${peakGridMarkup01()}
 </div>
 <div id="clockDock"><div id="cellTransport">
  <button id="bioPlay">${('Play beat')}</button>
  <label for="bioTime" class="clockName">${('Ventricular time')}</label>
  <input id="bioTime" type="range" min="0" max="600" step="2" value="340" aria-label="${('Ventricular time in ms')}"><output id="bioClock" for="bioTime" title="The ECG traces show the highlighted profile’s voltage at the cursor."></output>
  <span id="bioScale"></span>
 </div></div>
 <div class="cellFoot"><span id="bioExplanation"></span><span>ORd 2011 &nbsp; / &nbsp; KCL 01 &nbsp; / &nbsp; ${('Nonclinical use')}</span></div>
 <dialog id="actions01" aria-labelledby="optionsTitle"><div class="dialogHead"><strong id="optionsTitle">${('Options')}</strong>${closeBtn}</div><div class="popActions"></div></dialog>
 <dialog id="bioSpatial" aria-labelledby="spTitle"><div class="dialogHead"><h2 id="spTitle">${('Ventricular section and torso contacts')}</h2>${closeBtn}</div>
 <div id="spDock"></div> <div class="ctrl"><label>${('Rotation')} <b id="bioAngle"></b><input type="range" min="-180" max="180" value="0" id="bioYaw"></label>
 <label>${('Section plane')} <b id="bioDepth"></b><input type="range" min="-65" max="100" value="0" id="bioPlane"></label>
 <p id="bioCutNote" role="status" hidden>${('Both ventricles are outside the visible section. Set “Section plane” to −50% or higher.')}</p>
 <span class="note">${('At 0° the anterior surface faces you. Depth is the percentage of the radius measured from the center.')}</span></div>
 <div class="bioPanel">
 <figure><strong>${('Assigned nodal profiles')}</strong><canvas id="bioNodes" width="424" height="336" aria-label="${('Visible ventricular nodes')}"></canvas><div id="bioKey" class="note"></div></figure>
 <figure><strong id="bioInstant"></strong><canvas id="bioVm" width="424" height="336" aria-label="${('Change from resting potential')}"></canvas><div class="scale"></div><div class="range"><span>−10</span><span>ΔVₘ (mV)</span><span>140</span></div></figure>
 <div><strong>${('Three virtual recording sites')}</strong><div id="bioReadings"></div>
 <p class="note">${('Each wall third contributes one node. The reference for φₑ and the ten contact potentials is the mean skin potential.')}</p></div></div>
 <div class="scroll" id="bioContacts"></div>
 <p class="note">${('Changing the section affects only the display. Calculations include both ventricles. ΔVₘ is the change from the local resting potential. Each dot represents one node without interpolation between cell types. The three virtual sites sample the model without invasive electrodes.')}</p></dialog>
 <dialog id="measures01" aria-labelledby="measureTitle"><div class="dialogHead"><h2 id="measureTitle">${('Measurements')}</h2>${closeBtn}</div>
 <div class="scroll"><table><thead><tr><th>${('Cell')}</th><th>APD30</th><th>APD50</th><th>APD90</th></tr></thead><tbody id="metricsBio"></tbody></table></div>
 <p id="cellread" aria-live="polite"></p>
 <p class="note">${('Durations are measured in ms from the upward crossing of −30 mV on the first beat without pre-pacing. The M profile is a model hypothesis and does not imply a distinct anatomical layer.')}</p>
 <div id="bioExtrema" class="scroll"></div></dialog>
 <dialog id="method01" aria-labelledby="methodTitle"><div class="dialogHead"><h2 id="methodTitle">${('Method and files')}</h2>${closeBtn}</div>
 <div class="row"><button id="bioSave">${('Export signals')}</button><label class="file">${('Import')}<input id="bioLoad" type="file" accept=".json,application/json"></label><a href="identificabilidad.html?lang=${lang}#tejido" target="_blank" rel="noopener">${('Currents and tissue')} ↗</a></div>
 <p>To compare profiles on <a href="https://mule-m.org/cell.html#profiles?grid=1" target="_blank" rel="noopener noreferrer">the twelve-lead grid at mule-m.org</a>, export the signals here and open the JSON file there. The profile file keeps the 1.14.0 exporter version for compatibility. <a href="https://mule-m.org/reproducibility.html#session-checks" target="_blank" rel="noopener noreferrer">Check session compatibility</a>.</p>
 <p>${('Each checkbox shows or hides one action potential and the corresponding traces in all twelve leads. Select a name to highlight a profile. “Only” isolates the highlighted profile and “All” restores all three. Drag across a plot to place the cursor. Select a lead to enlarge the T wave. Both views share the selection. Compare all twelve leads in the overview table. Select a difference to open the corresponding lead and pair. With a single profile, select a peak to open that lead. “M − Endo” subtracts Endo from M for peak voltage (ΔV) and peak time (Δt). The detail view aligns cell traces to the earliest ventricular activation and fits the vertical scale to that lead. Each lead displays the selected profile’s value. Per-lead scaling adjusts each vertical axis separately. Use the common scale to compare amplitudes across leads.')}</p>
 <p>${('First beat without pre-pacing. The M cell represents a functional hypothesis. The assigned cell types do not identify histological layers.')}</p>
 <p>${('We compare peaks of greatest absolute voltage from 180 to 560 ms, retaining their signs. ▲ marks opposite polarities. Δt measures the separation between extrema that may belong to different lobes. It is not a difference in APD90.')}</p>
 <p>${("An isolated cell has no ECG of its own. Each profile is projected over the 2,195 ventricular nodes of KCL 01 with fixed activation. Regional mode replaces the profile only in the specified third of the approximate wall coordinate. Each trace shows both ventricles with a different distribution of cell profiles. The other thirds use the background cell. Geometry, contacts and conductivities stay fixed.")}</p>
 <p>${("Starting at pulse onset, the model linearly interpolates cell traces sampled every 0.1 ms. It subtracts each resting potential and aligns the upward crossing of −30 mV with activation at each node. The cell cursor shows the selected profile as if activated at the earliest nodal time. The inner, middle, and outer thirds of the wall coordinate contain 74.08%, 18.95%, and 6.98% of the volume, respectively. The finite element operator gives ten potentials relative to the skin mean and twelve leads every 2 ms. The model omits electrotonic feedback and rate adaptation. The browser combines precomputed ORd curves locally.")}</p>
 <p><a href="DERECHOS.md">ORd 2011, CellML e65b98c (CC BY 3.0)</a> &nbsp; KCL 01 (CC BY 4.0). ${('For teaching and research.')}</p></dialog><div class="cellNotice" role="status" id="bioMessage"></div>`;
 host.insertAdjacentHTML('beforeend',tWaveMarkup01({names,leads,colors,swatch,T,closeBtn}));
 const $=id=>host.querySelector('#'+id);
 // Keep all three regions distinguishable on narrow screens with a background cell.
 const compact=window.matchMedia('(max-width:480px)');
 const fullRegions=[...$('distribution').options].map(o=>o.textContent);
 const shortRegions=[fullRegions[0],('Inner'),('Middle'),('Outer')];
 function fitSelectors(){
   for(const [id,full,short] of [['distribution',fullRegions,shortRegions],['background',names,['Endo','M','Epi']]]){
     [...$(id).options].forEach((option,i)=>{
       option.textContent=compact.matches?short[i]:full[i];
       option.setAttribute('aria-label',option.textContent===full[i]?full[i]:option.textContent+' ('+full[i]+')');
     });
   }
 }
 compact.addEventListener('change',fitSelectors);
 fitSelectors();
 const pop=id=>{
   const modal=$(id);if(!modal.open)modal.showModal();
   if(id==='bioSpatial'){$('spDock').append($('cellTransport'));drawSpatial()}
 };
 for(const [btn,modal] of [['anatomyBtn','bioSpatial'],['measureBtn','measures01'],['methodBtn','method01']]){
   $(btn).onclick=()=>pop(modal);
   const item=document.createElement('button');item.textContent=$(btn).textContent;
   item.onclick=()=>{$('actions01').close();pop(modal)};
   host.querySelector('.popActions').append(item);
 }
 if(window===window.parent){
   const menu=host.querySelector('.popActions');
   for(const name of ['lab','headerStudy','headerGuide']){
     const link=document.createElement('a');
     const destination=document.getElementById(name);
     link.href=destination.getAttribute('href');
     link.textContent=destination.textContent;
     menu.append(link);
   }
   const note=document.createElement('small');
   note.textContent=('Teaching and research. Not for clinical use.');
   menu.append(note);
 }
 $('moreBtn').onclick=()=>pop('actions01');
 for(const modal of host.querySelectorAll('dialog')){
   modal.querySelector('.dismiss').onclick=()=>modal.close();
   modal.addEventListener('click',e=>{
     if(e.target!==modal)return;
     const r=modal.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
   });
 }
 $('bioSpatial').onclose=()=>{if(!$('bioSpatial').open)$('clockDock').append($('cellTransport'))};
 let messageTimer;
 function message(text){
   clearTimeout(messageTimer);
   $('bioMessage').textContent=text;
   messageTimer=setTimeout(()=>$('bioMessage').textContent='',3400);
 }
 let active=0,clock=340,raf,signals,lastMix,leadPeaks;
 const display=peakDisplay01(lang);
 let shown=ids.map(()=>true);
 const profileButtons=[...$('types').querySelectorAll('[data-type]')];
 const syncChecks=profileChecks01([...$('types').querySelectorAll('.apToggle')],names,T,changeProfiles);
 function changeProfiles(mask,highlight=active){
   shown=mask;
   active=shown[highlight]?highlight:shown.indexOf(true);
   refresh();
   return active;
 }
 function syncOverview(){
   syncChecks(shown);
   const count=shown.filter(Boolean).length;
   $('bioSolo').textContent=('Only ')+['Endo','M','Epi'][active];
   $('bioSolo').title=('Show only ')+names[active];
   $('bioSolo').setAttribute('aria-label',$('bioSolo').textContent+' ('+names[active]+')');
   $('bioSolo').setAttribute('aria-pressed',String(count===1));
   $('bioAll').setAttribute('aria-pressed',String(count===ids.length));
   profileButtons.forEach((button,k)=>{
     button.closest('.apRow').classList.toggle('apOff',!shown[k]);
     button.setAttribute('aria-pressed',String(k===active));
     button.title=(shown[k]?('Highlight '):('Show and highlight '))+names[k];
     button.setAttribute('aria-label',button.title);
   });
 }
 const modelTime=performance.now();
 const matrix=Array.from({length:3},()=>order.map(()=>Array.from({length:10},()=>new Float64Array(301))));
 const mass=[0,0,0];
 function at(u,x){
   if(x<50)return u.metrics.rest;
   let a=x/ord.dt_ms,k=Math.floor(a);
   return u.v[k]+(a-k)*(u.v[k+1]-u.v[k]);
 }
 for(let j=0;j<d.mass.length;j++){
   let section=Math.min(2,Math.max(0,Math.floor(d.coordinates[j][0]*3)));
   mass[section]+=d.mass[j];
   for(let z=0;z<3;z++){
     const profile=order[z],pot=matrix[section][z],origin=profile.metrics.activation-d.activation[j];
     for(let k=0;k<=300;k++){
       let v=at(profile,k*2+origin)-profile.metrics.rest;
       for(let ch=0;ch<10;ch++)pot[ch][k]+=d.transfer[ch][j]*v*1000;
     }
   }
 }
 const initCost=performance.now()-modelTime;
 function projection(i,zone=$('distribution').value,rest=+$('background').value){
   const mix=[0,1,2].map(j=>zone==='whole'||j===+zone?i:rest);
   const contacts=matrix[0][0].map((row,l)=>Array.from(row,(_,k)=>mix.reduce((v,s,b)=>v+matrix[b][s][l][k],0)));
   let ecg=leads.map(()=>[]);
   for(let k=0;k<301;k++){
     const h=contacts.map(r=>r[k]),I=h[1]-h[0],II=h[2]-h[0],ref=(h[0]+h[1]+h[2])/3;
     [I,II,II-I,-(I+II)/2,I-II/2,II-I/2,...h.slice(4).map(x=>x-ref)].forEach((v,j)=>ecg[j].push(v));
   }
   return {profile:ids[i],thirds:mix.map(i=>ids[i]),contact_uV:contacts,lead_uV:ecg};
 }
 const cell=order.map(u=>u.v.slice(500,6501));
 const cells=host.querySelectorAll('#bioLeads canvas');
 const first=Math.min(...d.activation);
 const s=I11.spatial,maps=anatomy(d);
 let geo,geoKey='',sortedNodes;
 const third=d.coordinates.map(u=>Math.min(2,Math.max(0,Math.floor(u[0]*3))));
 function drawSpatial(){
   if(!$('bioSpatial').open)return;
   const mix=signals[active].thirds.map(id=>ids.indexOf(id)),nodeType=third.map(g=>mix[g]);
   const vm=nodeType.map((v,j)=>{const u=order[v];return at(u,clock+u.metrics.activation-d.activation[j])-u.metrics.rest});
   const yaw=+$('bioYaw').value,plane=+$('bioPlane').value,key=yaw+'@'+plane;
   if(geoKey!==key){
     geo=maps.geometry(yaw,plane);geoKey=key;
     sortedNodes=third.map((_,j)=>j).filter(j=>geo.points[j][2]<=plane/100).sort((a,b)=>geo.points[a][2]-geo.points[b][2]);
     $('bioCutNote').hidden=!!(geo.faces.length&&sortedNodes.length);
   }
   $('bioAngle').textContent=yaw+'°';$('bioDepth').textContent=plane+' %';
   $('bioInstant').textContent=('Change from rest at ')+clock+' ms';
   maps.draw($('bioVm'),geo,vm,-10,140,false);
   const cv=$('bioNodes'),ct=cv.getContext('2d'),scale=Math.min(cv.width*.53,cv.height*.55);
   ct.clearRect(0,0,cv.width,cv.height);
   const shapes=['●','■','▲'];
   for(const j of sortedNodes){
     const u=geo.points[j],x=cv.width/2+scale*u[0],y=cv.height/2+scale*u[1],v=nodeType[j];
     ct.fillStyle=colors[v];ct.beginPath();
     if(!v)ct.arc(x,y,3.8,0,Math.PI*2);
     else if(v===1)ct.rect(x-3.5,y-3.5,7,7);
     else {ct.moveTo(x,y-5);ct.lineTo(x-4.4,y+3.5);ct.lineTo(x+4.4,y+3.5);ct.closePath()}
     ct.fill()
   }
   $('bioKey').innerHTML=[...new Set(mix)].map(k=>'<span style="color:'+colors[k]+'">'+shapes[k]+' '+names[k]+'</span>').join('&emsp;');
   const table=(header,rows)=>'<table><thead><tr>'+header.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
   const zones=[('Inner'),('Middle'),('Outer')];
   $('bioReadings').innerHTML=table([('Third'),'ΔVₘ (mV)','φₑ (mV)'],s.nodes.map((j,k)=>[zones[k]+' '+shapes[nodeType[j]],num(vm[j]),num(s.readout[k].reduce((z,x,i)=>z+x*vm[i],0))]));
   $('bioContacts').innerHTML=table(['µV','RA','LA','LL','RL','C1','C2','C3','C4','C5','C6'],[[clock+' ms',...signals[active].contact_uV.map(r=>num(r[clock/2]))]]);
 }
 $('bioSpatial').ontoggle=drawSpatial;
 $('bioPlane').oninput=$('bioYaw').oninput=drawSpatial;
 function draw(){
   drawSpatial();
   const lo=+$('bioWindow').value,hi=lo===0?600:lo===20?140:560;
   const vis=[0,1,2].filter(j=>shown[j]&&j!==active).concat(active);
   const perLead=$('gain').value==='lead';
   const limits=leads.map((_,i)=>ceilStep(maximum(signals.map(o=>o.lead_uV[i].slice(lo/2,hi/2+1)))));
   const lim=Math.max(...limits);
   const lines=get=>vis.map(j=>({data:get(j),col:colors[j],dash:dashes[j],wide:j===active?2.36:1.75}));
   trace01($('action'),lines(j=>cell[j]),0,600,60,clock-first+order[active].metrics.activation-50,null,lang);
   $('bioClock').textContent=clock+' ms';
   const sample=(clock-first+order[active].metrics.activation-50)*10;
   const i=Math.floor(sample);
   $('currentVm').style.color=colors[active];
   $('currentVm').textContent=sample<0?'ORd 2011':num(cell[active][i]+(sample-i)*(cell[active][i+1]-cell[active][i]))+' mV';
   cells.forEach((canvas,i)=>trace01(canvas,lines(j=>signals[j].lead_uV[i]),lo,hi,perLead?limits[i]:lim,clock,leads[i],lang));
   const scaleText=perLead?('Individual lead scales (µV)'):('Common scale')+' ±'+num(lim)+' µV';
   $('bioScale').style.color=colors[active];
   $('bioScale').textContent=names[active];
   $('gain').options[0].textContent='±'+num(lim)+' µV ('+('common')+')';
   if($('scaleAdvice').hidden===perLead){
     $('scaleAdvice').hidden=!perLead;
     if(perLead)$('gain').setAttribute('aria-describedby','scaleAdvice');
     else $('gain').removeAttribute('aria-describedby');
   }
   $('gain').classList.toggle('different',perLead);
   $('bioLeads').setAttribute('aria-label',scaleText);
   $('gain').title=scaleText;
   const metric=order[active].metrics;
   $('cellread').textContent=names[active]+'\u2003'+('Rest ')+num(metric.rest)+' mV\u2003ΔV '+num(metric.amplitude)+' mV\u2003dV/dtₘₐₓ '+num(metric.maxSlope)+' mV/ms\u2003'+('Plateau ')+num(metric.plateau100)+' mV';
 }
 function seek(e){
   const el=e.currentTarget;
   if(!el.timeAt)return;
   stop();
   const shift=el===$('action')?first-order[active].metrics.activation+50:0;
   clock=Math.min(600,Math.max(0,2*Math.round((el.timeAt(e.clientX)+shift)/2)));
   $('bioTime').value=clock;draw();
 }
 const openWave=installTWave01({save:cfg=>export01(cfg),$,names,leads,colors,dashes,T,lang,order,at,first,dt:ord.dt_ms,onProfiles:changeProfiles,display,peaksForLead:i=>leadPeaks[i]});
 const updatePeakGrid=installPeakGrid01({$,T,names,leads,colors,display,draw,
   open:(lead,pair)=>{stop();openWave(lead,signals,clock,active,shown,pair)}
 });
 for(const [idx,canvas] of [$('action'),...cells].entries()){
   const isLead=canvas!==$('action');
   let start,dragged=false;
   canvas.onpointerdown=e=>{
     if(e.button!==0||!e.isPrimary)return;
     start=[e.clientX,e.clientY];dragged=false;
     canvas.setPointerCapture(e.pointerId);
     if(!isLead)seek(e);
   };
   canvas.onpointermove=e=>{
     if(!start||!canvas.hasPointerCapture(e.pointerId))return;
     if(isLead&&!dragged&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<5)return;
     dragged=true;seek(e);
   };
   canvas.onlostpointercapture=()=>{start=null};
   if(!isLead)continue;
   const frame=canvas.parentElement,lead=idx-1;
   const open=()=>{stop();frame.focus({preventScroll:true});openWave(lead,signals,clock,active,shown)};
   frame.onclick=e=>{if(!dragged||!e.detail)open();dragged=false};
   frame.onkeydown=e=>{
     if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)open()}
   };
 }
 function refresh(){
   const start=performance.now();
   const mixKey=$('distribution').value+'/'+$('background').value;
   if(mixKey!==lastMix){
     signals=order.map((_,k)=>projection(k));
     leadPeaks=leads.map((_,i)=>signals.map(s=>latePeak01(s.lead_uV[i])));
     lastMix=mixKey;
   }
   updatePeakGrid(leadPeaks,shown);
   const zone=$('distribution').value;
   $('background').disabled=zone==='whole';$('baseCell').hidden=zone==='whole';
   $('bioExplanation').textContent=(zone==='whole'?('Each profile is applied throughout both ventricles.'):('The modified region accounts for ')+num(mass[+zone]*100)+('% of volume.'))+' '+('Prescribed activation without cell coupling.');
   $('metricsBio').innerHTML=order.map((o,j)=>`<tr class="${j===active?'hi':''}"><td>${names[j]}</td>${[30,50,90].map(k=>'<td>'+num(o.metrics['APD'+k])+'</td>').join('')}</tr>`).join('');
   syncOverview();
   draw();$('bioExtrema').innerHTML='<table><thead><tr><th>'+('Signed max |V|, 180–560 ms (µV)')+'</th>'+names.map(z=>'<th>'+z+'</th>').join('')+'</tr></thead><tbody>'+leads.map((lead,i)=>'<tr><td>'+lead+'</td>'+signals.map((s,k)=>'<td class="'+(k===active?'hi':'')+'">'+num(leadPeaks[i][k].value)+'</td>').join('')+'</tr>').join('')+'</tbody></table><p class="note">'+('Largest absolute deflection between 180 and 560 ms, retaining its sign. The table uses this window at every zoom level.')+'</p>';host.dataset.updateMs=String(performance.now()-start);host.dataset.initMs=String(initCost);
 }
 profileButtons.forEach((button,k)=>button.onclick=()=>{
   const single=shown.filter(Boolean).length===1;
   changeProfiles(shown.map((on,j)=>j===k||(!single&&on)),k);
 });
 $('bioSolo').onclick=()=>changeProfiles(ids.map((_,k)=>k===active));
 $('bioAll').onclick=()=>changeProfiles(ids.map(()=>true));
 for(let id of ['distribution','background','bioWindow'])$(id).onchange=refresh;
 $('gain').onchange=draw;
 $('bioTime').oninput=e=>{stop();clock=+e.target.value;draw()};
 function stop(){$('bioPlay').classList.remove('pause');cancelAnimationFrame(raf);raf=0;$('bioPlay').textContent=('Play beat')}
 $('bioPlay').onclick=()=>{
   if(raf)return stop();
   let prev=performance.now();if(clock===600)clock=0;
   $('bioPlay').classList.add('pause');$('bioPlay').textContent=('Pause');
   function tick(t){
     if(t-prev>45){clock=Math.min(600,clock+10);prev=t;$('bioTime').value=clock;draw()}
     if(clock===600)return stop();raf=requestAnimationFrame(tick);
   }
   raf=requestAnimationFrame(tick);
 };
 const windows={'0':[0,600],'20':[20,140],'180':[180,560]};
 $('bioLoad').onchange=async e=>{
  try{
   const f=e.target.files[0];if(!f)return;if(f.size>6000000)throw Error();
   const x=await readSession11(f),k=ids.indexOf(x.selected),b=ids.indexOf(x.background);
   const source=sessionSource11(x,'I11-ORd-fixed/1');
   const legacy=x.version==='1.1.0';
   if('web_view' in x&&(x.web_view!=='grid'||!(source==='website'||source==='archive'&&x.version==='1.8.2')))throw Error();
   if(source!=='archive'){
    const fields='format producer version method credits profiles spatial section selected scale mesh contact_order lead_order dt_ms window_ms zone background cursor_ms overlay visible_profiles signals limits'.split(' ');
    if('analysis' in x)fields.push('analysis');
    if('web_view' in x)fields.push('web_view');
    if(!sameJSON(fields.sort(),Object.keys(x).sort())||x.limits!=='First beat. Fixed activation, assigned thirds and no coupling.')throw Error();
   }
   const v=Object.keys(windows).find(j=>sameJSON(windows[j],x.window_ms));
   if(k<0||b<0||!v||((!legacy||'scale' in x)&&!['common','lead'].includes(x.scale))||x.method!=='I11-ORd-fixed'||x.dt_ms!==2||x.contact_order!=='RA LA LL RL C1 C2 C3 C4 C5 C6'||!['whole','0','1','2'].includes(x.zone)||typeof x.overlay!=='boolean'||!Number.isInteger(x.cursor_ms)||x.cursor_ms%2||x.cursor_ms<0||x.cursor_ms>600)throw Error();
   // Earlier 1.1 files stored only the all/single overlay flag.
   const list=legacy&&x.visible_profiles===undefined?(x.overlay?ids:[x.selected]):x.visible_profiles;
   if(!Array.isArray(list)||!list.includes(x.selected)||new Set(list).size!==list.length||
      list.some(id=>!ids.includes(id))||x.overlay!==(list.length>1))throw Error();
   const mask=ids.map(id=>list.includes(id));
   if(source!=='archive'&&!sameJSON(list,ids.filter((id,j)=>mask[j])))throw Error();
   if((!legacy||'credits' in x)&&!validProfileCredits(x.credits,legacy))throw Error();
   for(const [a,r] of [[x.profiles,ord],[x.mesh,d],[x.lead_order,leads]])if(!sameJSON(r,a))throw Error();
   if(!Array.isArray(x.signals)||x.signals.length!==3)throw Error();
   for(let j=0;j<3;j++){
    const expected=projection(j,x.zone,b),saved=x.signals[j];
    if(source!=='archive'&&!sameJSON(Object.keys(expected).sort(),Object.keys(saved).sort()))throw Error();
    if(saved.profile!==ids[j]||!sameJSON(expected.thirds,saved.thirds))throw Error();
    for(let n of ['contact_uV','lead_uV']){
      if(!Array.isArray(saved[n])||saved[n].length!==expected[n].length)throw Error();
      for(let h=0;h<saved[n].length;h++)if(!Array.isArray(saved[n][h])||saved[n][h].length!==301||saved[n][h].some((y,l)=>!Number.isFinite(y)||Math.abs(y-expected[n][h][l])>1e-7))throw Error();
    }
    if(!validLeads11(saved.contact_uV,saved.lead_uV,1))throw Error();
   }
   const view=legacy&&x.section===undefined?{open:false,angle:0,depth:0}:x.section;
   if('analysis' in x&&(view.open||['1.1.0','1.1.1'].includes(x.version)||!validTools12(x.analysis,leads)))throw Error();
   if(source!=='archive'&&!sameJSON(['angle','depth','open'],Object.keys(view).sort()))throw Error();
   if(typeof view.open!=='boolean'||!Number.isInteger(view.angle)||Math.abs(view.angle)>180||!Number.isInteger(view.depth)||view.depth< -65||view.depth>100)throw Error();
   if((!legacy||'spatial' in x)&&!sameJSON(s,x.spatial))throw Error();
   if($('method01').open)$('method01').close();
   if(!view.open&&$('bioSpatial').open)$('bioSpatial').close();
   $('gain').value=x.scale==='lead'?'lead':'common';$('bioPlane').value=view.depth;$('bioYaw').value=view.angle;
   stop();$('distribution').value=x.zone;$('background').value=b;shown=mask;$('bioWindow').value=v;active=k;clock=x.cursor_ms;$('bioTime').value=clock;refresh();
   if(x.analysis)openWave(leads.indexOf(x.analysis.lead),signals,clock,active,shown,undefined,x.analysis);
   if(view.open)pop('bioSpatial');message(('The recalculated signals match the file.'));
  }catch{if($('method01').open)$('method01').close();message(('Could not load the signals. Select an unmodified JSON file of 6 MB or less exported from “Cell profiles and 12-lead ECG.”'))}
  finally{e.target.value=''}
 };
 $('bioSave').onclick=()=>export01();
 if(parent!==window)window.addEventListener('message',event=>{
   if(event.source!==parent || (location.protocol==='file:'?!['null','file://'].includes(event.origin):event.origin!==location.origin))return;
   if(event.data==='mule-cell:pause')stop();
   if(event.data==='mule-cell:export')export01();
 });
 const export01=analysis=>download('MULE-M-'+profileSession11.version+'-ORd-ECG.json',{format:'I11-ORd-fixed/1',...profileSession11,analysis,method:'I11-ORd-fixed',credits:credits11,profiles:ord,spatial:s,section:{open:$('bioSpatial').open,angle:+$('bioYaw').value,depth:+$('bioPlane').value},selected:ids[active],scale:$('gain').value,mesh:d,contact_order:'RA LA LL RL C1 C2 C3 C4 C5 C6',lead_order:leads,dt_ms:2,window_ms:windows[$('bioWindow').value],zone:$('distribution').value,background:ids[+$('background').value],cursor_ms:clock,overlay:shown.filter(Boolean).length>1,visible_profiles:ids.filter((_,k)=>shown[k]),signals,limits:('First beat. Fixed activation, assigned thirds and no coupling.')});
 refresh();
 window.addEventListener('beforeprint',()=>{
   const zone=$('distribution');
   const region=fullRegions[zone.selectedIndex]+(zone.value==='whole'?'':' with '+names[+$('background').value].toLowerCase()+' background');
   const selected=shortNames01.filter((_,k)=>shown[k]).join(', ');
   $('printRegion01').textContent=region+'. The ORd profiles use a separate pacing protocol.';
   $('printChoice01').textContent='Visible profiles: '+selected+'. Highlighted profile: '+names[active]+'. Cursor at '+clock+' ms.';
   $('bioLeads').previousElementSibling.dataset.scale=$('gain').title+' / '+$('bioWindow').selectedOptions[0].textContent;
   document.body.classList.add('paper01');
   draw();
 });
 const observer=new ResizeObserver(()=>draw());
 observer.observe($('action'));observer.observe(cells[0]);
 window.addEventListener('resize',draw);
}

