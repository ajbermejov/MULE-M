'use strict';
(function(){
 const S=window.ST130, M=M130, D=E130;
 const cases=[
  ['ORd',72,0,4,0,'The 87 matches','What changes if the level at the marker must also match?'],
  ['ORd',96,731,4,0,'Move the poles','On the same grid, switch between the original probe and position 731. Each pole moves by 0.01 mm.'],
  ['ORd',72,3013,1,0,'Two peaks','Compare the three early measures and the peaks. Then change resolution without moving the probe.'],
  ['TT',72,0,4,0,'Another model','Change ventricular kinetics while keeping geometry and clocks fixed. Signal shapes can change as well.']];
 const models={ORd:'ORd · reference',mitad:'ORd · half step',TT:'TP06 · endocardial',kr90:'ORd · GKr −10 %',kr110:'ORd · GKr +10 %',ca90:'ORd · PCa −10 %',ca110:'ORd · PCa +10 %',ca98:'ORd · PCa −2 %',ca102:'ORd · PCa +2 %'};
 const tags={0:'Original joint probe',1:'Fitted',731:'Both · 0.01 mm',783:'Both · 0.01 mm',3013:'Grid · peaks',3401:'Grid'};
 const mlist=Object.keys(models).filter(k=>S.series.some(r=>r.modelo===k));
 const grids=k=>[...new Set(S.series.filter(r=>r.modelo===k).map(r=>r.n))].sort((a,b)=>a-b);
 const sel=(id,title,opts)=>`<label class="sfield"><span>${title}</span><select id="${id}" autocomplete="off">${opts}</select></label>`;
 const option=(k,label)=>`<option value="${k}">${label}</option>`;
 const off=Array.from({length:9},(_,i)=>option(i-4,signed(i-4)+' ms')).join('');
 const titles=['Rules','Position','Time','Kinetics'];
 const filterTxt={none:'None',center:"Centered",causal:'Causal'};
 const h=([a,b])=>option(a,b);
 const presets=cases.map((c,i)=>`<button type="button" class="preset" id="caso${i+1}"><span>0${i+1} / ${titles[i]}</span>${c[5]}</button>`).join('');
 $('main').innerHTML=`<div class="wrap rlab">
  <div class="rtitle"><div><div class="kicker">Study 130 · Pair 3 · 2D simulation</div>
  <h1>When do two signals match?</h1></div>
  ${cta('study','Methods and results','outline')}</div>
  <div class="presets" role="group" aria-label="Guided experiments">${presets}</div>
  <div class="challenge"><div id="task"></div><button id="swap"></button></div>
  <div class="rdesk">
   <aside class="rtools"><div class="between"><h2>Conditions</h2><button class="rtext" id="reset130">Reset</button></div>
    ${sel('modelo','Ventricular model',mlist.map(k=>option(k,models[k])).join(''))}
    ${sel('malla','Grid · columns × rows','')}
    ${sel('sonda','Probe · position',S.pos.map(p=>option(p.i,p.i+' · '+(tags[p.i]||p.nombre+' · '+dec(p.r,3)+' mm'))).join(''))}
    <div class="rduo">${sel('dx','δX',off)}${sel('dy','δY',off)}</div>
    ${sel('filtro','Common filter',Object.entries(filterTxt).map(h).join(''))}
    <div class="tiny" id="clockdesc"></div>
    <p class="tiny" id="availability" role="status"></p>
    <details class="rcoords"><summary>Pole positions</summary>
    <svg role="img" id="map130" viewBox="0 0 310 198"></svg><div id="coords"></div>
    <p class="tiny">Schematic plan view. Teal shows the sheet, dark teal the stimulus. Coordinates are x, y, z in mm. Small moves may be invisible at this scale.</p></details>
   </aside>
   <div class="rboard">
    <div class="rplot">
     <div class="between"><div id="plotkey">${legend}</div><div class="rseg" role="group" aria-label="View"><button id="full">0–450 ms</button><button id="early">0–80 ms</button><button id="diff">X − Y</button></div></div>
     <svg id="curva" width="100%" role="img"></svg>
     <div class="rcursor"><label for="lectura">Read at</label><input id="lectura" type="range" min="0" max="450" step="1" value="60" autocomplete="off"><output for="lectura" id="tread"></output></div>
     <div class="rread" id="readout"></div>
     <p class="tiny" id="plotnote"></p>
    </div>
    <div class="rmetrics" id="metrics"></div>
    <div id="resultado" class="rresult" role="status"></div>
    <div class="rrow"><p id="peaks130"></p><button id="csv130">Download CSV ↓</button></div>
   </div>
  </div>
  <section class="rbelow"><div><div class="kicker">One probe · all clocks</div>
   <h2>Try another grid</h2><p>Each row keeps the model and probe. “Now” uses your marks and filter. The final two columns count matches among all 160 distinct operators with unequal marks.</p>
   <div id="grids130"></div><p id="retained" class="rnotice"></p>
   </div><div><div class="kicker">Reading the data</div>
   <h2>Two matching rules</h2>
   <p>F is X minus Y. Rule A requires |F(60)| ≤ 0.10 µV and |g| ≤ 0.005 µV/ms. Rule B also requires |F(0)| ≤ 0.10 µV. Decisions use unrounded values.</p>
   <p>g = [F(80) − F(40)]/40 compares secants of the total signal. Each J* is set 12 ms after the last simulated activation in that tissue.</p>
   <p id="explain130"></p>
   <details><summary>All readings and shape criteria</summary><div id="readings130"></div><p>Shape is checked separately for both arms. Requirements include a rise over 40–80 ms, amplitude, a peak at 100–350 ms and late return. The CSV uses −1 for unavailable results.</p>
   ${link('study','Read the criteria','','#metodo130')}</details>
   <p class="tiny">Precomputed signals at discrete positions. First simulated beat. Experimental thresholds. No diagnostic use.</p>
  </div></section></div>`;
 const ui=['modelo','malla','sonda','dx','dy','filtro'];
 const data=new Map(S.series.map(s=>[[s.modelo,s.n,s.i].join('/'),s]));
 const lookup=(m,n,p)=>data.get([m,n,p].join('/'));
 const answer=(b)=>b===-1?'Unavailable':b?'Yes':'No';
 const flags=b=>b?'<span class="yes">'+'Pass'+'</span>':'<span class="no">'+'Fail'+'</span>';
 const current=()=>[$('modelo').value,+$('malla').value,+$('sonda').value,+$('dx').value,+$('dy').value,$('filtro').value];
 let q,s,challenge=1,mode='full',cursor=60;
 function options(m,n){
  const valid=grids(m);
  $('malla').innerHTML=valid.map(v=>option(v,v+' × '+(2*v/3)+' · '+dec(12/v,4)+' mm')).join('');
  $('malla').value=valid.includes(n)?n:valid.includes(72)?72:valid[0];
  return !valid.includes(n);
 }
 function select(k,custom=false){
  challenge=k;const [m,n,p,x,y]=cases[k-1];
  const val=(id,a)=>custom&&Array.from($(id).options).some(o=>o.value===args.get(id))?args.get(id):a;
  const mod=val('modelo',m);
  $('modelo').value=mod;
  const gridChanged=options(mod,custom&&args.has('malla')?Number(args.get('malla')):n);
  for(const [id,a] of [['sonda',p],['dx',x],['dy',y],['filtro','none']])$(id).value=val(id,a);
  mode=custom&&['full','early','diff'].includes(args.get('vista'))?args.get('vista'):'full';
  const t=custom&&args.has('t')?Number(args.get('t')):60;
  cursor=Number.isInteger(t)&&t>=0&&t<=450?t:60;
  update(gridChanged);
 }
 function langLink(){
  const target=new URL(location.href);
  target.searchParams.set('lang',en?'es':'en');target.searchParams.set('caso',challenge);
  for(const id of ui)target.searchParams.set(id,$(id).value);
  target.searchParams.set('vista',mode);target.searchParams.set('t',cursor);
  $('lng').href=target.href;
 }
 function graph(){
  const end=mode==='full'?q.end:80;
  $('lectura').max=end;cursor=Math.min(cursor,end);$('lectura').value=cursor;
  for(const k of ['full','early','diff'])$(k).setAttribute('aria-pressed',mode===k);
  $('full').disabled=q.end<450;
  $('plotkey').innerHTML=mode==='diff'?'<b class="rteal">F = X − Y · 0–80 ms</b>':legend;
  Draw130.plot($('curva'),q,mode,cursor,t=>{cursor=t;graph()});
  $('tread').textContent=cursor+' ms';
  $('readout').innerHTML=`<span class="tx">X ${signed(q.X[cursor],4)} µV</span><span class="ty">Y ${signed(q.Y[cursor],4)} µV</span><span>F ${signed(q.X[cursor]-q.Y[cursor],7)} µV</span>`;
  $('plotnote').textContent='Time from each mark (ms). Green band from 40 to 80 ms. Adaptive vertical scale.'+(mode==='full'?' White circles mark the peaks.':'');
  langLink();
 }
 function result(){
  const cells=[
   ['F(0)',q.f0,'µV',.1],['F(60)',q.f60,'µV',.1],['g',q.g,'µV/ms',.005]];
  $('metrics').innerHTML=cells.map(([k,a,u,v])=>`<div><span>${k} <small>${u}</small></span><strong>${signed(a,7)}</strong>${flags(Math.abs(a)<=v)} <small>±${dec(v,v===.1?2:3)}</small></div>`).join('');
  const e=$('resultado');
  Object.assign(e.dataset,{a:+q.a,b:+q.b,f0:q.f0,f60:q.f60,g:q.g,px:q.px,py:q.py});
  e.innerHTML=`<div><b>A</b> +60 &amp; g ${flags(q.a)}</div><div><b>B</b> A &amp; origin ${flags(q.b)}</div>`;
  $('peaks130').innerHTML=q.px<0?'Short window. Peaks and full shape unavailable.':`<b>Peaks</b> <span class="tx">X ${q.px} ms</span> · <span class="ty">Y ${q.py} ms</span> · |Δ| = ${Math.abs(q.px-q.py)} ms`;
  $('explain130').textContent=(q.b?'All three experimental measures match here. Other parts of the signal may differ.':q.a?'Requiring the initial level distinguishes these signals here.':'The discrepancy at +60 or in the secant already exceeds its limit.')+' '+'Positive shape in both signals, nominal / measured'+' · '+answer(q.nom)+' / '+answer(q.form)+'.';
  $('readings130').innerHTML=`<div class="scroll"><table><caption>µV · marks applied</caption><thead><tr><th>ms</th><th>X</th><th>Y</th><th>F</th></tr></thead><tbody>${[0,40,60,80].map(j=>`<tr><th>${j}</th><td>${dec(q.X[j],5)}</td><td>${dec(q.Y[j],5)}</td><td>${dec(q.X[j]-q.Y[j],7)}</td></tr>`).join('')}</tbody></table></div><p>J* (ms) · X ${dec(s.Jx,6)} · Y ${dec(s.Jy,6)}</p>`;
 }
 function allGrids(){
  const head='Now';
  let a=0,kept=0,total=0;
  let rows=grids(s.modelo).map(n=>{
   const w=lookup(s.modelo,n,s.i),v=M.measure(w,q.dx,q.dy,q.filter),z=M.sweep(w,S.relojes);
   const nums=[z.filter(t=>t>0).length,z.filter(t=>t===2).length];
   if(n<=72){
    a+=nums[0];for(const d of D.identidades87)if(Number(d.n)===n){total++;kept+=Number(z[d.id]>0)}
   }
   return `<tr class="${n===s.n?'activegrid':''}"><th><button data-n="${n}" aria-pressed="${n===s.n}">${n} × ${n*2/3}</button></th><td>${v.b?'A + B':v.a?'A':'Neither'}</td><td>${nums[0]}</td><td>${nums[1]}</td></tr>`;
  });
  $('grids130').innerHTML=`<div class="scroll"><table><thead><tr><th>Grid</th><th>${head}</th><th>A / 160</th><th>B / 160</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  $('retained').textContent='Available initial grids · retains '+kept+'/'+total+' of the original matches and adds '+(a-kept)+' new ones. Grids from 84 to 120 are assessed separately.';
 }
 function mission(){
  const c=cases[challenge-1];
  for(let i=1;i<=4;i++)$('caso'+i).setAttribute('aria-pressed',challenge===i);
  $('task').innerHTML=`<b>Experiment ${challenge}.</b> ${c[6]}`;
  const swap=$('swap');
  const alt=challenge===1?'Set both to 0':challenge===2?'Use original':challenge===3?'Try 84 columns':'Compare with ORd';
  const matched=current().every((a,i)=>a===(i===5?'none':c[i]));
  swap.textContent=matched?alt:'Back to example';
  swap.onclick=()=>{
   if(!matched){select(challenge);return}
   const [id,v]=[['dx',0],['sonda',0],['malla',84],['modelo','ORd']][challenge-1];
   $(id).value=v;if(id==='modelo')options(v,72);update();
  };
 }
 function update(changed=false){
  const [m,n,i,x,y,f]=current();
  s=lookup(m,n,i);q=M.measure(s,x,y,f);
  if(q.end<450&&mode==='full')mode='early';
  const id=S.relojes.find(r=>r.f===Number(f!=='none')&&r.x===q.cx&&r.y===q.cy);
  $('clockdesc').textContent="Effective centers"+' · X '+signed(q.cx)+' / Y '+signed(q.cy)+' ms. '+(id?'Operator '+id.id+'.':'Equal marks, outside the count of 160.');
  const extra=m==='ca110'?'48 excluded after a calcium computation failed.':m==='mitad'?'Half time step. Early segment only.':m==='TT'?'Different ionic family, same relative spatial factors.':['ca98','ca102'].includes(m)?'Post hoc sensitivity analysis.':'';
  $('availability').textContent=(changed?'Grid unavailable. Now showing 72 columns. ':'')+extra;
  const p=S.pos.find(v=>v.i===i);
  Draw130.map($('map130'),p);
  $('coords').innerHTML=['P','N'].map(k=>`<div><b>${k}</b> ${p[k].map(a=>dec(a,5)).join(' / ')}</div>`).join('');
  mission();graph();result();allGrids();
 }
 for(const i of [1,2,3,4])$('caso'+i).onclick=()=>select(i);
 $('reset130').onclick=()=>select(challenge);
 for(const id of ui)$(id).onchange=()=>{const was=id==='modelo'&&options($('modelo').value,+$('malla').value);update(was)};
 $('grids130').onclick=e=>{const b=e.target.closest('button[data-n]');if(!b)return;$('malla').value=b.dataset.n;update();$('grids130').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
 for(const k of ['full','early','diff'])$(k).onclick=()=>{mode=k;graph()};
 $('lectura').oninput=e=>{cursor=+e.target.value;graph()};
 $('csv130').onclick=()=>save('ST130_'+[s.modelo,s.n,s.i,q.dx,q.dy,q.filter].join('_')+'.csv',M.csv(s,q));
 select([1,2,3,4].includes(+args.get('caso'))?+args.get('caso'):1,true);
 let frame=0;window.addEventListener('resize',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(graph)});
})();
