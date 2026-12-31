(()=>{
'use strict';
const $=id=>document.getElementById(id),vt=document.body.dataset.kind==='vt';
let records=null,seq=0,busy=false,message='',controller=null;
let r,episode,number=0,lead=0,left=0,span=0,marker=0,marks=[],target=0,drag=null;
const put=(id,t)=>{$(id).textContent=t};
const fmt=(x,d=0)=>Number.isFinite(x)?x.toFixed(d):'—';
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
 'Prominent baseline type I pattern',
 'Abnormal baseline pattern, subtype unspecified',
 'Code 0 with recorded diagnosis',
 'Code 0 without recorded diagnosis'
][g]}
function labels(){
 const title=vt?'Ventricular tachycardia':'Brugada pattern';
 document.title=title+' | MULE-M 1.21.1';
 put('title',title);
 put('area','Ventricular pathophysiology');
 put('recenter','Return to marker');
 put('which',vt?'Episode':'Trace');
 put('channels','Measurement channel');put('scale','Window');
 put('start',vt?'Onset':'Record start');
 put('end',vt?'Termination':'Record end');
 put('reset','Reset');
 put('role','Marker');put('minus','−');put('plus','+');
 $('minus').title='One sample earlier';$('plus').title='One sample later';
 for(const id of ['minus','plus'])$(id).setAttribute('aria-label',$(id).title);
 $('move').setAttribute('aria-label','Marker position');
 put('measure',vt?'Episode intervals':'Amplitude and slope');
 put('help','Choose a marker, then click or tap either trace to place it. Drag the marker to reposition it, or use − and + to move one sample at a time. Each channel has its own vertical scale.');
 put('local',vt?'Local Leipzig record':'Local Brugada-HUCA records');
 put('how',vt?'In version 1.0.0, select x108.hea, x108.dat, and x108.atr together. This record includes twelve leads and two intracardiac electrograms.':'Open the extracted version 2.0.0 folder. To open a subset, place SHA256SUMS.txt, metadata.csv, and the matching .hea and .dat files in one folder. Choose “Select files” and select them together.');
 put('open',vt?'Open three files':'Open HUCA folder');
 if(!vt)put('subset','Select files');
 put('clear','Close records and return to diagram');
 if(!vt)$('how').textContent+=' The viewer verifies the entire metadata.csv file even for a subset. It matches records by identifier and uses two other fields, the baseline pattern and the diagnostic label.';
 put('privacy','The viewer accepts only the specified original files and verifies their SHA-256 checksums on this device. It does not send signals or save them to disk.');
 $('privacy').textContent+=' Review records offline using a verified local copy of the viewer. Close records before screen sharing. Avoid taking screenshots or linking records to personal data.';
 put('author',vt?'Klehs et al. (2025). PhysioNet.':'Costa Cortez & Garcia Iglesias (2026). PhysioNet.');
 put('notice','Teaching and research pilot. Not for clinical use.');
 put('other',vt?'Brugada pattern':'Ventricular tachycardia');

}
function status(){
 const errors={
 missing:'Check that you selected all required original files from the same version.',
 digest:'The SHA-256 checksum does not match the original file. Check the dataset version.',
 duplicate:'Duplicate files found.',
 size:'Unsupported file size.',
 crypto:'Verification requires Web Crypto. Open the application in the extracted ZIP folder or use HTTPS.',
 format:'Unable to validate this record.'
 };
 $('status').classList.toggle('error',!!message);
 put('status',busy?'Verifying files…':message?(errors[message]||errors.format)+' The viewer is showing the teaching diagram.':records?'Integrity verified.':'');
 put('clear',busy?'Cancel file check':message?'Reset diagram':'Close records and return to diagram');
 $('clear').hidden=!records&&!busy&&!message;
 $('open').disabled=busy;if(!vt)$('subset').disabled=busy;
}
const durations=()=>vt?[1000,3000,6000]:[600,1200,2400];
function selectLabels(){
 put('aim',vt?(lead>=12?'Mark the A–B interval on the electrogram. Note the beat and interval before switching to a surface lead for comparison.':'Compare onset and termination. Place A and B at the boundaries of a single QRS complex.'):records?'Compare V1 and V2 and quantify the effect of shifting the J point by one sample.':'In the hand-drawn 100 Hz diagram, compare V1 and V2. Move the J marker by one sample (10 ms) and measure the change in voltage.');
 put('badge',records?'Local records open · '+(vt?'Original PhysioNet recording':'HUCA / '+groupName(r.group)):'Teaching diagram with no patient data');
 $('badge').classList.toggle('real',!!records);
 $('closeLocal').hidden=!records;
 const cases=vt?r.episodes.map((e,j)=>String(j+1)+' / '+r.episodes.length+'   '+e.beats.length+' beats'):
 records?records.map((e,j)=>String(j+1)+' / '+records.length+'   '+groupName(e.group)):['Downsloping ST segment and negative T wave','Reference with a positive T wave'];
 choices('case',cases,number);
 choices('lead',r.names.map(n=>['RVA12','ABL12'].includes(n)?n+' (EGM)':n),lead);
 choices('zoom',durations().map(n=>fmt(n/1000,1)+' s'),durations().findIndex(n=>nearest(n,r.fs)===span));
 choices('marker',vt&&lead>=12?['A (EGM)','B (EGM)']:vt?['A. Start','B. End']:['Reference','J','Point on T wave'],marker);
 put('sampling',r.fs+' Hz / '+fmt(1000/r.fs,r.fs===977?3:0)+' ms per sample');
 
 put('explain',vt&&lead>=12?'The interval you mark on an intracardiac electrogram is a local measurement. Use a surface lead to measure QRS duration.':vt?'To find the mean cycle length, divide the time from the first to the last beat marker by the number of intervals. Divide 60,000 by the mean cycle length in ms to obtain the rate in bpm.':'Within one beat, mark an isoelectric reference, the J point, and a point on the T wave. The ST slope is the voltage change from J to J + 80 ms divided by 80 ms. J − 10 ms and J + 10 ms show voltages relative to the reference one sample before and after J.');
 put('limits',vt?(records?'All eight episodes belong to a single recording. The beat markers follow the original annotations. Changing channels clears A and B. Waveform shape alone cannot establish a reentrant circuit.':'Boundaries and markers are illustrative. In this diagram, the voltage in lead II is −0.68 times the voltage in V1. The traces are not independent and do not model tissue propagation.'):(records?'HUCA supplied the baseline classification. Baseline pattern and clinical diagnosis are separate variables. Place the markers manually.':'In this diagram V2 equals 1.26 × V1. The traces are not independent. They cannot establish an electrophysiological mechanism or a diagnosis of Brugada syndrome.'));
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
 if(vt&&(left>=episode.end||left+span<=episode.start))warnings.push('The selected episode is outside the visible window. The beat count, mean cycle length, and rate still refer to that episode.');
 const dl=$('values');dl.replaceChildren();
 function row(name,value){
  const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');
  t.textContent=name;v.textContent=value;d.append(t,v);dl.append(d);
 }
 const mv=(label,x,unit='µV',prec=0)=>row(label,Number.isFinite(x)?fmt(x,prec)+' '+unit:'—');
 if(vt){
  const cycle=MuleRecords.meanCycle(episode,r.fs);
  row('Start',seconds(episode.start));row('End',seconds(episode.end));
  row('Duration',seconds(episode.end-episode.start));
  row('Marked beats',String(episode.beats.length));
  mv('Mean cycle length',cycle,'ms',1);
  mv('Rate',60000/cycle,'bpm',1);
  const [a,b]=marks;
  const key='A–B interval';
  if(a!=null&&b!=null&&b<=a)row(key,'Place A before B');
  else mv(key,a!=null&&b!=null?ms(b-a):NaN,'ms',1);
  if(a!=null&&b!=null&&b>a){
   const count=episode.beats.filter(i=>i>=a&&i<=b).length;
   if(a<episode.start||b>=episode.end)warnings.push('A or B is outside the selected episode.');
   if(count>1)warnings.push('The A–B interval spans more than one beat marker.');
   if(lead<12)warnings.push('Interpret A–B as QRS duration only if both markers delimit a single complex.');
  }
 }else{
  const [base,j,t]=marks;
  const v=base!=null&&j!=null&&j>base?MuleRecords.measure(r,lead,base,j,t):[];
  if(base!=null&&j!=null&&j<=base)row('Reference','Must precede J');
  mv('J',v[0]);mv('J + 40 ms',v[1]);mv('J + 80 ms',v[2]);
  mv('ST slope',roundSlope(v[3]),'µV/ms',2);
  mv('Point on T wave',t!=null&&t>j?v[4]:NaN);
  if(t!=null&&j!=null&&t<=j)row('T','Must follow J');
  mv('J − 10 ms',v[5]);mv('J + 10 ms',v[6]);
  if(!records&&marks.every(i=>i!=null)&&new Set(marks.map(i=>Math.floor(i/80))).size>1)warnings.push('The markers are on different beats.');
  if(records)warnings.push('Check that the reference, J and T are on the same beat.');
 }
 $('warning').hidden=!warnings.length;
 put('warning',warnings.join(' '));
}
let plotWidth=0,plotPending=false;
function draw(){
 const src=records?(vt?'Leipzig x108':'HUCA '+(number+1)+' / '+records.length):'Diagram';
 put('source',src+' / Measuring '+r.names[lead]);
 const view=$('plot'),width=Math.max(270,Math.round(view.clientWidth));
 const pair=records?(lead===6?7:6):(lead===0?1:0);
 plotWidth=width;
 view.innerHTML=chart(lead,false,width)+chart(pair,true,width);
 $('seek').max=r.n-span;$('seek').value=left;$('seek').disabled=span===r.n;
 $('seek').setAttribute('aria-valuetext',seconds(left)+' – '+seconds(left+span-1));
 put('position','Visible interval'+'   '+seconds(left)+' – '+seconds(left+span-1));
 const away=target<left||target>=left+span;
 $('move').hidden=away;$('recenter').hidden=!away;
 $('move').min=left;$('move').max=left+span-1;$('move').value=target;
 $('minus').disabled=away||target===0;$('plus').disabled=away||target===r.n-1;
 put('time',marks[marker]==null?'Unset':seconds(target));
 const hidden=marks.some(t=>t!==null&&(t<left||t>=left+span));
 put('measure',(vt?'Episode '+(number+1):'Amplitude and slope')+' / '+r.names[lead]);
 if(hidden)put('position',$('position').textContent+' (some markers are outside the window)');
 $('move').setAttribute('aria-valuetext',marks[marker]==null?'Unset':seconds(target));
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
 drag={id:e.pointerId,index:marker,prior:marks[marker],position:target};
 $('plot').setPointerCapture(e.pointerId);place(e);
};
function place(e){
 if(!drag||drag.id!==e.pointerId)return;
 const svg=$('plot').querySelector('svg');
 if(!svg)return;
 const box=svg.getBoundingClientRect(),scale=box.width/svg.viewBox.baseVal.width;
 const a=box.left+62*scale,b=box.right-15*scale;
 if(!(b>a))return;
 move(left+Math.round(limit((e.clientX-a)/(b-a),0,1)*(span-1)),false);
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
function syncView(){labels();selectLabels();draw()}
window.addEventListener('hashchange',syncView);
window.addEventListener('pageshow',syncView);
$('clear').onclick=()=>{closeRecords();$('open').focus()};
$('closeLocal').onclick=()=>{closeRecords();$('title').focus()};
window.addEventListener('pagehide',()=>{if(records||busy)closeRecords()});
wire('open','input');if(!vt)wire('subset','parts');
labels();choose(0);
// Drawing both traces also changes the height. Defer and coalesce width changes.
function fitPlot(){
 const width=$('plot').clientWidth;
 if(width>0&&Math.max(270,Math.round(width))!==plotWidth)draw();
}
function requestPlotFit(){
 if(plotPending)return;
 plotPending=true;
 setTimeout(()=>{plotPending=false;fitPlot()},0);
}
new ResizeObserver(requestPlotFit).observe($('plot'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fitPlot()});
})();
