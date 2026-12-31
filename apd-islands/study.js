/* KCL study, edition 2. All projections are precomputed. */
(()=>{
'use strict';
const data=window.APD_KCL,S=data.studies,$=k=>document.getElementById(k);
const tabs=[...$('kcl-tabs').children],names=tabs.map(x=>x.id.slice(4));
const cases=['E3','E1','E2','E4','E5','S2','S4','C1','C5'],leads=['V3','aVF'];
const sea='#006c68',rust='#a74221',blue='#18558b',purple='#704581',grey='#576d7e';
const T=en=>en;
const F=(x,n=3)=>Number(x).toFixed(n).replace('.','.');
const signed=(x,n=2)=>(x>0?'+':'')+F(x,n);
const answer=b=>b==null?'—':b?'Yes':'No';
const fmt=n=>n.toLocaleString('en-US');
const avg=m=>m.d+m.m<5?'E':m.d-m.m>10?'S':'?';
const wave=w=>{const a=Array(761).fill(0);w.slice(1).forEach((v,i)=>a[i+w[0]]=v);return a};
const label=s=>'KCL 0'+s[1]+(s==='E3'?' · Calibration':s[0]==='C'?' · Joint fit':s[0]==='S'?' · Reflected':'');
const end=s=>S[s].length-1;
const casesLabel=s=>'0'+s[1]+(s==='E3'?' · Reference':s[0]==='C'?' · Joint':s[0]==='S'?' · Reflected':'');
const legend=(i,c,label)=>'<span class="k-key"><svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 7H20" stroke="'+c+'" stroke-width="2.7" '+(i?'stroke-dasharray="4,3"':'')+'/></svg>'+label+'</span>';
const line=(x,y,r,s,c='#dbe4ea')=>'<path d="M'+x+' '+y+' L'+r+' '+s+'" stroke="'+c+'"/>';
const txt=(x,y,s,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+s+'</text>';
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'"/>';
const axis=(body,h,alt)=>'<svg class="k-fig" viewBox="0 0 480 '+h+'" role="img" aria-label="'+alt+'">'+body+'</svg>';
const path=(a,c,d)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.4" '+(d?'stroke-dasharray="6 4"':'')+' points="'+a.map(([x,y])=>Fxy(x)+','+Fxy(y)).join(' ')+'"/>';
const Fxy=x=>Number(x).toFixed(2);
function chart(lines,alt,isTime=true,count=0,precision=2){
 const ys=lines.flatMap(a=>a.y),lo=isTime?Math.min(0,...ys):Math.min(...ys),hi=Math.max(0,...ys),pad=Math.max(hi-lo,.0001)*.07;
 const Y=v=>217-196*(v-lo+pad)/(hi-lo+2*pad),X=i=>73+387*i/(isTime?760:count-1);
 let g='';
 for(let i=0;i<5;i++){
  const h=lo+(hi-lo)*i/4;
  g+=line(73,Y(h),460,Y(h))+txt(64,Y(h)+4,F(h,precision),'end');
 }
 if(lo<=0)g+=line(73,Y(0),460,Y(0),'#8296a7');
 if(isTime){
  for(const ms of [180,275,370,465,560])g+=txt(X((ms-180)*2),238,ms);
  g+=txt(466,258,'ms','end');
 }else for(let i=0;i<count;i++)g+=txt(X(i),240,'L'+(4+i));
 for(const a of lines){
  const co=a.y.map((y,i)=>[X((a.offset||0)+i),Y(y)]);
  g+=path(co,a.c,a.dash);
  if(!isTime)g+=co.map(([x,y])=>dot(x,y,a.c)).join('');
 }
 return '<div class="k-legend">'+lines.map(a=>legend(a.dash,a.c,a.name)).join('')+'</div>'+axis(g,isTime?260:250,alt);
}
function table(title,cols,body){
 return '<div class="tablewrap" tabindex="0" role="region" aria-label="'+title+'"><table><caption>'+title+'</caption><thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+body.map(r=>'<tr'+(r.active?' class="selected" aria-current="true"':'')+'>'+r.cells.map((c,i)=>i?'<td>'+c+'</td>':'<th scope="row">'+c+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const choose=(s,t)=>'<button type="button" class="k-choose" data-choose="'+s+'">'+t+'</button>';
const note=t=>'<p class="k-note">'+t+'</p>';
const box=(t,b)=>'<article class="panel"><h2>'+t+'</h2>'+b+'</article>';
const call=(title,t)=>'<div class="k-call"><b>'+title+'</b><p>'+t+'</p></div>';
const grid=(a,b)=>'<div class="k-grid">'+a+b+'</div>';
const num=(name,n,unit)=>'<div><small>'+name+'</small><strong>'+n+'</strong> <span>'+unit+'</span></div>';
const pairName=s=>({O:'Original',A:'Connected',J:'Interior A',K:'Interior B',R:'Original',P:'Matched footprint',Q:'Matched variances',X:'Larger redistribution'})[s];
const titlePair=s=>s+' · '+('OAJK'.includes(s)?1:6)+' mL · '+pairName(s);
const steps=()=>'Every lead in each pair must meet the following criteria for two consecutive refinement steps. The absolute change in D must be less than both 1 µV and 10% of D at the finer level. The classification must remain the same at both levels and throughout their combined bounds.';
function jumpInfo(s,n){
 if(n<2)return 'Two steps need three levels.';
 let failures=[];
 for(let j=n-1;j<=n;j++)for(const [q,vals] of Object.entries(S[s][j].pairs))for(const lead of leads){
  const r=vals[lead];if(!r.ok)failures.push(q+' '+lead+' L'+(j-1)+'→L'+j+' · '+F(r.pct,2)+'%');
 }
 return failures.length?'Failed steps'+' — '+failures.join(' / '):'Two valid steps in V3 and aVF.';
}
const state={tab:'original',s:'E3',n:6,ch:'aVF',q:'P',face:false};
const allowed=t=>t==='contact'?[...'RPQXOAJK']:t==='refinement'?['O','A']:t==='robustness'?['K','Q']:cases;
function selectTab(t,params){
 const s=allowed(t);state.tab=t;
 state.s=s.includes(params?.get('s'))?params.get('s'):s[0];
 const last=end(state.s),n=Number(params?.get('n'));
 state.n=t!=='robustness'&&params?.get('n')&&Number.isInteger(n)&&n>=0&&n<=last?n:last;
 state.ch=params?.get('lead')==='V3'?'V3':'aVF';state.face=params?.get('src')==='face';
 state.q=params?.get('pair')==='X'?'X':'P';
 if(t==='robustness'&&!params?.has('lead'))state.ch=state.s==='K'?'aVF':'V3';
}
function fromURL(){
 const [tab,query]=location.hash.slice(1).split('?');
 selectTab(names.includes(tab)?tab:'original',new URLSearchParams(query));
}
function changeTab(t){
 const old={...state};
 selectTab(t);
 if(['anatomy','polarity'].includes(old.tab)&&['anatomy','polarity'].includes(t))Object.assign(state,{s:old.s,n:old.n,face:old.face,q:old.q});
 show();
}
function hash(){
 if(state.tab==='original')return ['#convergence','#task','#methods','#experiment'].includes(location.hash)?location.hash:'';
 return '#'+state.tab+'?'+new URLSearchParams({s:state.s,n:state.n,lead:state.ch,pair:state.q,src:state.face?'face':'node'});
}
function sync(){
 const fragment=hash(),host=$('switchHost');
 if(host)host.hash=fragment;
 if(location.hash!==fragment&&/^(https?|file):$/.test(location.protocol)){
  // A local file may change its fragment, but not its query string.
  try{history.replaceState(history.state,'',fragment||'#')}catch{}
 }
 return location.hash===fragment;
}
function controls(){
 const {tab,s,n,ch,face}=state,an=cases.includes(s),rob=tab==='robustness';
 function select(id,title,list,sel,name){
  return '<label><span>'+title+'</span><select id="k-'+id+'" data-control="'+id+'">'+list.map(x=>'<option value="'+x+'"'+(x===sel?' selected':'')+'>'+name(x)+'</option>').join('')+'</select></label>';
 }
 return '<div class="k-controls">'+select('s',an?'Anatomy and design':'Pair',allowed(tab),s,an?label:titlePair)+
 (rob?'':select('n','Mesh',S[s].map((r,i)=>i),n,i=>'L'+i+(an&&i===6?' · Adaptive':s==='O'&&i>=6?'c':s==='A'&&i>=6?'a':'')))+
 (an?select('src','Area method',['node','face'],face?'face':'node',v=>v==='face'?'Clipped faces':'Nodal projection'):select('ch','Lead',leads,ch,x=>x))+
 '<button type="button" id="k-reset">'+'Reset'+'</button></div>';
}
function plotPair(s,n,ch){
 const v=S[s][n].pairs[s][ch];
 return box(s+' · '+ch+' · '+'Difference'+' (µV)',chart([
 {y:wave(v.w[0]),name:'Nodal',c:sea},{y:wave(v.w[1]),name:'Clipped faces',c:rust,dash:true}],ch+' · I − C (µV)')+
 '<div class="k-numbers">'+num('Nodal D'+' · '+avg(v),F(v.d,5),'µV')+num('Face D',F(v.face,5),'µV')+'</div>'+note('Traces share one conductor solution at this level. The source representation changes.'));
}
function refinement(){
 const {s,n,ch}=state;
 const rows=S[s].map((r,j)=>{
  const v=r.pairs[s];return {active:n===j,cells:[choose(j,'L'+j+(j>=6?(s==='O'?'c':'a'):'')),...leads.flatMap(h=>[F(v[h].d,5),j?F(v[h].pct,2)+'%':'—']),answer(r.ok)]};
 });
 return call('Both 1 mL controls pass at L7','The original layer has two components. Both regions of the auxiliary pair are connected. From L6 each control follows its own refinement path.')+
 grid(box(titlePair(s),table('D in µV and relative change',['Level','V3','Δ V3','aVF','Δ aVF','Two steps'],rows)+note('L'+n+' · '+fmt(S[s][n].n)+' nodes. '+jumpInfo(s,n))),plotPair(s,n,ch))+
 note(steps()+' '+'The original tab preserves the earlier stopping levels and secondary window. This extension always uses 180–560 ms.');
}
function contact(){
 const {s,n,ch}=state;
 const rows=allowed('contact').map(t=>{
  const r=S[t].at(-1),v=r.pairs[t];
  return {active:t===s,cells:[choose(t,t+' · '+('OAJK'.includes(t)?1:6)+' mL'),'L'+end(t),...data.contacts[t].map(x=>F(x,2)),F(v.V3.d,4),F(v.aVF.d,4),answer(r.ok)]};
 });
 return call('Final aVF D exceeded 10 µV in R and stayed below 5 µV in P, Q and X','The 6 mL reference R has unequal contact. P, Q and X match the footprint within each pair. Q matches activation time and depth variances but fails the full-interface stability test. The comparison also changes the supports, so it cannot isolate a causal effect of contact.')+
 grid(box('Final levels · KCL 03',table('Contact in mm² and nodal D in µV',['Pair','L','I','C','V3','aVF','Two steps'],rows)+note('The table always shows the last level of each separate sequence. P and X share the same footprint. J and K have no boundary contact.')),
 plotPair(s,n,ch))+note(titlePair(s)+' · L'+n+' · '+jumpInfo(s,n)+' '+'The Anatomies tab recomputes P and X together on one mesh per case.');
}
const A=(r,q)=>r.pairs[q].aVF[state.face?'af':'area'];
const method=()=>state.face?'Clipped faces':'Nodal';
const signRule=()=>'Support requires the same nodal sign at three consecutive levels, a final change smaller than the absolute fine area, and agreement with the clipped faces for each pair. A replication also requires P < 0, X > 0 and two valid D steps.';
function anatomy(){
 const {s,n}=state,sh=data.shapes[s],values=cases.flatMap(k=>['P','X'].map(q=>A(S[k][n],q)));
 const u=Math.max(100,Math.ceil(Math.max(...values.map(Math.abs))/100)*100);
 const x=v=>265+194*v/u;
 let g='';
 for(const a of [-1,-.5,0,.5,1])g+=line(x(a*u),7,x(a*u),288,a?'#dbe4ea':grey)+txt(x(a*u),308,F(a*u,0));
 const rows=cases.map((k,i)=>{
  const r=S[k][n],p=A(r,'P'),z=A(r,'X'),y=22+30*i+(i>4?10:0);
  if(k===s)g+='<rect x="1" y="'+(y-14)+'" width="477" height="28" fill="#006d68" opacity=".09"/>';
  if(i===5)g+=line(5,y-20,472,y-20,grey);
  g+=txt(31,y+4,k)+line(x(p),y-3,x(z),y+3,'#9babb4')+dot(x(p),y-3,sea)+'<rect x="'+(x(z)-4)+'" y="'+(y-1)+'" width="8" height="8" fill="'+rust+'"/>';
  return {active:k===s,cells:[choose(k,k+' · '+casesLabel(k)),signed(p),signed(z),answer(r.support),answer(r.ok)]};
 });
 return call('L6 · 0 of 4 primary transfers reproduced the direction seen in 03','At L6, both areas were positive in 01 and 02, with stable D. Case 04 reversed the direction. Cases 04 and 05 failed the two-step D test. The four variants below the line reuse these anatomies.')+
 grid(box('aVF · '+method()+' · L'+n+' (µV·ms)','<div class="k-legend"><b class="k-sea">● P</b><b class="k-rust">■ X</b></div>'+axis(g,318,'Signed areas by case, detailed in the table')+
 note('E3 is the calibration. E1, E2, E4 and E5 are the four primary transfers. S reflects the design angle and C fits both pairs jointly.')),
 box('Select a case',table('Areas in µV·ms · D always nodal',['Case','P','X','Support','Two steps'],rows)))+
 box(s+' · '+label(s)+' · L'+n+' · '+fmt(S[s][n].n)+' nodes',
 '<div class="k-numbers">'+num('Shared contact',F(sh.contacto_total,2),'mm²')+num('Displaced P',F(100*sh.f_P,2),'%')+num('Displaced X',F(100*sh.f_X,2),'%')+num('Flattening P / X',F(sh.r_P)+' / '+F(sh.r_X),'')+'</div>'+
 note(jumpInfo(s,n))+
 note('Within each design the four regions share volume (6 mL), centroid, mean activation time, mean depth and boundary footprint. The fraction displaced and the excess flattening ratio above 1 match the targets in 03 within 10%.')+
 note('The joint fit C1 recovers the direction at L6 but fails stability. The footprint can change between designs, as in E1 and C1. The five reduced torsos cannot establish population frequencies.'))+note(signRule());
}
function polarity(){
 const {s,n,face}=state,r=S[s][n];
 return call('Which difference changes sign?','Integrate the simulated island minus layer signal in aVF over 180–560 ms. A negative result means the negative part outweighs the positive part. This contrast does not measure clinical T-wave polarity.')+
 grid(box(s+' · aVF · '+method()+' · L'+n+' (µV)',chart(['P','X'].map((q,i)=>({name:q+' · I − C',y:wave(r.pairs[q].aVF.w[+face]),c:i?rust:sea,dash:i})),'aVF · P, X (µV)')+
 '<div class="k-numbers">'+['P','X'].map(q=>num(q,signed(A(r,q)),'µV·ms')).join('')+'</div>'),
 box('Shared meshes',table('Areas in µV·ms and nodal D in µV',['L','P','X','D P · V3','D P · aVF','D X · V3','D X · aVF'],S[s].map((v,i)=>({active:i===n,cells:[choose(i,'L'+i),signed(A(v,'P')),signed(A(v,'X')),...['P','X'].flatMap(q=>leads.map(ch=>F(v.pairs[q][ch].d)))]})))+
 note(jumpInfo(s,n))))+
 box('Why the area is informative','<p class="k-eq">AΔ = 40 ms × v × (μ₊ − μ₋)</p>'+note('Each pulse has the same integral and lies entirely inside the window. For the nodal method, v is the effective exchanged volume in mL and μ₊ and μ₋ are the average lead sensitivities in µV/mL weighted by the positive and negative occupancy changes. Shifting activation within the window may change D and the peak while preserving the area.')+
 note('Check E3, P at L2 and L3. The nodal sign changes between levels. Clipped faces already give a negative sign at L2.'));
}
function robustness(){
 const {s,ch}=state,keys=[s,s+'D',s+'S'],z=data.z[s],dz=z.d[leads.indexOf(ch)],val=r=>r.pairs[s][ch];
 const lines=keys.map((k,i)=>({name:['All interfaces','D · Targeted','S · Partial'][i],c:[sea,rust,blue][i],y:S[k].slice(i?5:4).map(r=>val(r).d),dash:i===2,offset:i?1:0}));
 const d7=val(S[s][7]).d;
 lines.push({name:'Z · Fixed adjoint',c:purple,y:[d7,dz],offset:3,dash:true});
 const rows=keys.map(k=>{
  const a=S[k],r=a.at(-1),v=val(r);return {cells:[k+' · L'+end(k),F(v.d,5),F(v.face,5),F(val(a.at(-2)).pct,2)+'%',F(v.pct,2)+'%',answer(r.ok)]};
 });
 rows.push({cells:[s+'Z · L8',F(dz,5),'—','—',F(100*Math.abs(d7/dz-1),2)+'%','—']});
 return call('Q passes on the targeted path. K still fails.','Neither full-interface sequence passes both final steps. The partial path passes in both pairs, yet KS7 exceeds K7 in aVF by 64.8% relative to K7. Local stability alone does not establish spatial convergence.')+
 grid(box(s+' · '+ch+' · D (µV)',chart(lines,s+' · D (µV)',false,Math.max(5,end(s+'D')-3),4)+note('L measures local depth. The full path covers all interfaces from L5. Paths split after L5. Each solves the conductor again except Z.')),
 box('Final values by path',table(ch+' · D (µV)',['Path','D','Faces','Δ₁','Δ₂','Two steps'],rows)+note('Δ₁ and Δ₂ are the two latest changes, relative to the finer D. The test includes both leads. Z8 reuses the L7 adjoint on '+fmt(z.n)+' nodes and is excluded from the test.')+
 note('D targets nodes with large discrepancies between nodal and face coefficients. S targets cuts on ancestral faces, leaving other parts at earlier resolution.')))+
 note(steps());
}
function methods(){
 return '<details class="below"><summary>'+'Methods, criteria and limits'+'</summary><div class="detail">'+
 note('I and C denote the island and layer designs. Layer denotes the intended flatter design. The names do not guarantee connectivity. P and X differ in the fraction of tissue exchanged and the ratio of flattening (second to smallest principal standard deviation, C relative to I). Topology varies between torsos.')+
 note('The prescribed source has a 100 mV amplitude and APD80 of 280 or 320 ms. Activation uses four foci. A linear finite-element torso conductor projects the difference to V3 and aVF by reciprocity. Clipping the triangular faces gives an alternative source representation with the same adjoint.')+
 note('D is the root mean square of I − C over 180–560 ms. We integrate by trapezoids every 0.5 ms. The margin adds 0.00001 µV to the largest deviation from the 1 and 2 ms estimates. E means the upper bound is below 5 µV, and S means the lower bound exceeds 10 µV. Other results are indeterminate. This numerical margin does not estimate physiological uncertainty. The thresholds apply only to this experiment.')+
 note(steps())+note(signRule())+
 note('The simulations use reduced anatomies and projected electrodes. Refinement preserves the initial geometry. The last common step for P and X is adaptive and partial. The transfers were selected by geometric criteria. The study does not include dynamic electrotonic coupling, ion remodeling, or clinical recordings. Results cannot establish a histological substrate.')+
 note('Meshes adapted from '+'Shuang Qian &amp; Martin Bishop, <a href="https://doi.org/10.5281/zenodo.7253863">Whole Torso Computational Models</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.')+
 note('The metrics file includes every solved level. Paths D and S reuse levels up to L5. The signal file includes both methods for the selected level, rounded to nine decimal places. In Robustness it uses the full-interface L7 solution. Z8 is a sensitivity check only.')+
 '<code>SHA-256 · '+'Data before adding the hash'+' · '+data.sha256+'</code></div></details>';
}
function exportCSV(metrics){
 const {s,n}=state,r=S[s][n],rows=[];
 if(metrics){
  rows.push(['study','series','state','level','nodes','pair','volume_ml','lead','D_uV','margin_uV','class','D_faces_uV','area_uV_ms','area_faces_uV_ms','change_pct','step_valid','two_steps_all','support_both','data_sha256']);
  for(const [k,levels] of Object.entries(S))levels.forEach((v,i)=>{
   for(const [q,vals] of Object.entries(v.pairs))for(const ch of leads){
    const m=vals[ch];rows.push([data.version,k,v.id,i,v.n,q,'OAJK'.includes(q)?1:6,ch,m.d,m.m,avg(m),m.face,m.area,m.af,m.pct,m.ok,v.ok,v.support,data.sha256]);
   }
  });
 }else{
  const columns=[];
  for(const [q,vals] of Object.entries(r.pairs))for(const ch of leads)for(const j of [0,1])columns.push({name:q+'_'+ch+(j?'_faces':'_nodal')+'_I_minus_C_uV',values:wave(vals[ch].w[j])});
  rows.push(['study','series','state','level','time_ms',...columns.map(c=>c.name),'data_sha256']);
  for(let i=0;i<761;i++)rows.push([data.version,s,r.id,n,180+i/2,...columns.map(c=>c.values[i]),data.sha256]);
 }
 const file=new Blob([rows.map(x=>x.join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='APD-KCL-r2-'+(metrics?'metrics':s+'-L'+n)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function actions(){
 return '<div class="k-actions"><button type="button" id="k-signals">'+'Signals'+' · '+state.s+' L'+state.n+' · CSV</button><button type="button" id="k-metrics">'+'All metrics'+' · CSV</button><button type="button" id="k-link">'+'Show settings link'+'</button><button type="button" id="k-print">'+'Print'+'</button></div><input id="k-url" readonly hidden aria-label="'+'Settings'+'">';
}
let intro=$('intro').textContent;
function show(focus){
 const {tab}=state,original=tab==='original';
 for(const [i,t] of names.entries()){
  const active=t===tab,panel=$('kcl-'+t);
  tabs[i].setAttribute('aria-selected',String(active));tabs[i].tabIndex=active?0:-1;
  panel.hidden=!active;
  if(t!=='original'&&!active)panel.replaceChildren();
 }
 $('kcl-origin').textContent=original?'KCL 03':'KCL 01–05';
 $('edition').textContent=original?'KCL 03 · r1':'KCL 01–05 · r2';
 $('intro').textContent=original?intro:'Compare the effect of geometry on two simulated leads. Explore one mesh sequence at a time, or follow the sign of the integrated difference across five anatomies.';
 document.querySelector('.skip').href=original?'#experiment':'#kcl-'+tab;
 const saved=sync();
 if(!original){
  const panel=$('kcl-'+tab),opened=panel.querySelector('details')?.open;
  panel.innerHTML=controls()+({refinement,contact,anatomy,polarity,robustness})[tab]()+actions()+methods();
  if(!saved){
   const warning=document.createElement('p');warning.setAttribute('role','status');
   warning.textContent='The address could not be updated. Use Show settings link to keep this selection.';
   $('k-link').parentElement.after(warning);
  }
  if(opened)panel.querySelector('details').open=true;
  if(focus)panel.querySelector(focus)?.focus({preventScroll:true});
 }
}
tabs.forEach((b,i)=>{
 b.onclick=()=>{if(names[i]!==state.tab)changeTab(names[i])};
 b.onkeydown=e=>{
  const j={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
  if(j==null)return;e.preventDefault();tabs[j].click();tabs[j].focus();
 };
});
function pick(k,v){
 if(k==='s'){
  state.s=v;if(!cases.includes(v))state.n=end(v);
  if(state.tab==='robustness')state.ch=v==='K'?'aVF':'V3';
 }else if(k==='src')state.face=v==='face';
 else if(k==='n')state.n=Number(v);
 else if(k==='ch')state.ch=v;
}
document.addEventListener('change',e=>{
 const k=e.target.dataset.control;if(!k||!e.target.closest('.kcl-study'))return;
 pick(k,e.target.value);show('#k-'+k);
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.kcl-study'))return;
 const v=e.target.dataset.choose;
 if(v!=null){pick(['refinement','polarity'].includes(state.tab)?'n':'s',v);show('[data-choose="'+v+'"]');return}
 switch(e.target.id){
  case 'k-reset':selectTab(state.tab);show('#k-reset');break;
  case 'k-print':window.print();break;
  case 'k-signals':case 'k-metrics':exportCSV(e.target.id==='k-metrics');break;
  case 'k-link':{
   const url=$('k-url');url.hidden=false;
   const link=new URL(location.href);link.hash=hash();
   url.value=/^https?:$/.test(link.protocol)?link.href:'?lang='+document.documentElement.lang+link.hash;
   url.focus();url.select();break;
  }
 }
});
document.querySelector('.skip').addEventListener('click',e=>{
 if(state.tab!=='original'){e.preventDefault();$('kcl-'+state.tab).focus()}
});
function restore(){fromURL();show()}
window.addEventListener('hashchange',restore);
window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
fromURL();show();
})();
