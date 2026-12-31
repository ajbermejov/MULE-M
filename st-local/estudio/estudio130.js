'use strict';
(function(){
const d=E130;
const name={ORd:'Baseline ORd',kr90:'GKr −10 %',kr110:'GKr +10 %',ca90:'PCa −10 %',ca110:'PCa +10 % †',epi:'Epicardial †',ca98:'PCa −2 % ‡',ca102:'PCa +2 % ‡',mitad:'ORd · half step',TT:'TP06',TTt:'TP06 · half step',TTs:'TP06 · alternate seed',TTl:'TP06 · diffusion ÷ 4',ciclo2:'ORd · second beat ¶'};
const code=m=>m==='f_base'?'mitad':m.replace(/^s_/,'');
const exp=(k,label)=>cta('explore',label,'outline','&caso='+k);
const rows=d.principal.map(r=>`<tr><th scope="row">${name[code(r.modelo)]}</th><td><span class="meter130" style="--pct:${100*r.conserva/r.evaluables}%"></span>${r.conserva}/${r.evaluables}</td><td>${r.nuevas}</td><td>${r.A}</td><td>${r.B}</td></tr>`).join('');
const files=[["testigos","Examples and fits"],["principal","Interventions"],["identidades87","87 identities"],["relojes","160 operators"],["radios","Displacements"],["ejemplo","Position 731"],["casos_forma","Shape-qualified matches"],["resumen","Fine grids"],["comunes","Common across fine grids"],["central","Original probe"],["geometria","Coordinates and J*"],["series","Signals · 7.9 MB"]];
const downloads130=files.map(([key,label])=>`<a download href="st-local/estudio/${key}.csv">${label} <small>CSV ↓</small></a>`).join('');
const blocks=[["01","Two criteria","The 87 matches"],["02","Geometry","Move the poles"],["03","Time","Separated peaks"],["04","Kinetics","Change the model"]];
const steps=blocks.map(([n,label,title],i)=>link('explore',`<span>${n} / ${label}</span><strong>${title} ↗</strong>`,'','&caso='+(i+1))).join('');
const example=d.ejemplo.filter(r=>r.tag.startsWith('extra_3')&&r.i==='731').sort((a,b)=>a.tag.length-b.tag.length||a.tag.localeCompare(b.tag));
$('main').innerHTML=`<div class="wrap research">
 <div class="rlead"><div><div class="kicker">Research · Study 130</div>
 <h1>What changes when the probe moves?</h1>
 <p>Two simulated tissues can match in level at +60 ms and in mean change from +40 to +80 ms. What happens if we change where we measure, the tissue resolution or how we model the cell?</p>
 <div class="inline">${cta('explore','Open the lab')}<a href="#datos130">Data and sources ↓</a></div>
 </div><figure class="gridfigure"><figcaption>Matches under rule A</figcaption><div class="bar130">${[46,39,2,0,0,0].map((n,j)=>`<div><div class="stick"><i style="height:${n*1.65}%"><b>${n}</b></i></div><span>${[48,60,72,84,96,120][j]}</span></div>`).join('')}</div>
 <small>Grid columns · 160 operators per bar. Baseline ORd, pair 3, fixed joint probe.</small></figure></div>
 <nav class="step130" aria-label="Four experiments">${steps}</nav>
 <div class="rbody"><aside class="contents130"><p class="kicker">On this page</p>
 ${['metodo','modelo','mover','tiempo','limites','datos'].map((k,i)=>`<a href="#${k}130">0${i+1}  ${['Measurement','Ventricular model','Position and grid','Peaks','Scope','Data and sources'][i]}</a>`).join('')}</aside>
 <article class="rprose">
 <section id="metodo130"><div class="kicker">01 / Measurement</div>
 <h2>Where the 87 matches come from</h2>
 <p>The study compares two opposing spatial patterns (X and Y) of GKr and L-type calcium current scaling in a 12 mm × 8 mm ventricular sheet. A bipolar probe observes the field at P and N. Each tissue’s J* is 12 ms after its last upward crossing of −30 mV. Each mark may shift independently from −4 to +4 ms.</p>
 <p class="formula130">F(t) = X(t) − Y(t)<br>g = [F(80) − F(40)] / 40</p>
 <p>F compares levels after the two marks and common filter have been applied. The secant describes the signed mean rate of change of the whole signal. Equal differences at the two endpoints cancel in g. This can hide how the signal evolves.</p>
 <div class="criteria130"><div><b>Rule A</b><p>|F(60)| ≤ ${dec(.1,2)} µV<br>|g| ≤ ${dec(.005)} µV/ms</p></div><div><b>Rule B</b><p>Meets A and also<br>|F(0)| ≤ ${dec(.1,2)} µV</p></div></div>
 <p>The initial study combined two pairs, three probes and three grids. Each of the 18 conditions used 160 distinct operators with unequal marks. Of 2,880 evaluations, 87 meet A and none meet B. All 87 occur in pair 3 with the joint probe. They represent 71 distinct operators, none shared across all three initial grids.</p>
 <details><summary>Filters, operators and positive shape</summary>
 <p>The mean of 25 prestimulus samples is removed and traces are linearly interpolated every 1 ms relative to each J*. The triangular filter uses [1,2,1]/4. A causal filter is equivalent to centering the kernel 1 ms earlier. Of 216 unequal-mark configurations per condition, 56 are duplicates. This leaves 72 unfiltered and 88 filtered operators.</p>
 <p>Each trace must rise strictly from 40 to 80 ms by more than 1 µV overall. Levels from 0 to the peak must exceed 1 µV. The maximum over 0–450 must occur at 100–350 ms and exceed the level at 80 by more than 5 µV. Drawdown from 80 to the peak may reach 10% of peak height. The minimum cannot fall below −10% of the peak, and absolute values at 425–450 must stay within 5%. Shape is checked before and after the operator, separately from A and B.</p></details>
 ${exp(1,"Check operator 68")}</section>
 <section id="modelo130"><div class="kicker">02 / Ventricular model</div><h2>Which matches persist and which emerge</h2>
 <p>The original probe is fixed. Each match is checked on its original grid with the same filter and centers. GKr varies the rapid delayed rectifier potassium conductance and PCa the L-type calcium permeability of ORd in both arms. TP06 transfers the relative spatial factors to another ionic family with its own preparation. Propagation and shape also change.</p>
 <div class="scroll" tabindex="0" role="region" aria-label="Models"><table id="tabla130"><caption>Original probe · pair 3</caption><thead><tr><th>Condition</th><th>Retains</th><th>New</th><th>A</th><th>B</th></tr></thead><tbody>${rows}</tbody></table></div>
 <p class="tiny">† Only 60 and 72. Calcium inversion failed numerically at 48. ‡ Post hoc sensitivity. ¶ Only 48. Slow diffusion uses D/4. The half step reduces 20/100 to 10/50 µs before and after 100 ms.</p>
 <p>None of the 51 matches that persist with GKr +10% are among the 22 that persist with PCa −10%. These are separate interventions. Changing families cannot isolate the effect of any single current either.</p>
 <div class="inter130"><h3>Track an original match</h3>
 <label for="identidad">Initial grid · operator · X and Y centers (ms)</label>
 <select id="identidad">${d.identidades87.map((r,j)=>option130(j,`${r.n} × ${r.n*2/3} · #${r.id} · (${r.cx}, ${r.cy}) · ${+r.triangular?'triangular':'unfiltered'}`)).join('')}</select>
 <label for="intervencion">Intervention</label><select id="intervencion">${d.principal.map(r=>option130(code(r.modelo),name[code(r.modelo)])).join('')}</select>
 <div id="seguimiento" role="status"></div></div>
 ${exp(4,"Switch ionic family")}</section>
 <section id="mover130"><div class="kicker">03 / Position and grid</div>
 <h2>The match moves</h2>
 <p>With grid refinement, the original probe loses all A matches at 84, 96 and 120 columns, even at half the time step. Direction also matters. Each radius used 256 paired Sobol directions. Only probes with both poles inside the original box and at least 2 mm apart appear below.</p>
 <div class="scroll"><table><caption>Both poles displaced · baseline ORd</caption><thead><tr><th>Radius (mm)</th><th>Admissible</th><th>Median of 87</th><th>Lose all 87</th></tr></thead><tbody>${d.radios.map(r=>`<tr><th>${dec(+r.r,3)}</th><td>${r.N}</td><td>${+r.mediana_conserva}</td><td>${r.ninguna}</td></tr>`).join('')}</tbody></table></div>
 <p>At position 731 each pole moves 0.01 mm. With operator 68 (X +4 ms, Y 0, unfiltered), A fails at 60 and 72 and appears on all three new grids. The initial level still distinguishes X from Y.</p>
 <div class="scroll"><table><caption>Position 731 · operator 68 · standard step</caption><thead><tr><th>n</th><th>F(0) · µV</th><th>F(60) · µV</th><th>g · µV/ms</th></tr></thead><tbody>${example.map(r=>`<tr><th>${r.tag.split('x')[1]}</th><td>${signed(+r.F0,5)}</td><td>${signed(+r.F60,5)}</td><td>${signed(+r.g,7)}</td></tr>`).join('')}</tbody></table></div>
 <p class="rnotice">The follow-up analysis crossed 1,057 admissible local positions with the 71 original operators. On all three new grids, 793 combinations across 50 positions and 68 operators meet A at both time steps and pass nominal and measured shape at the standard step. None meets B on all three grids. Positions and grids changed. These dependent combinations differ from the original 87 rows.</p>
 ${exp(2,"Move the probe 0.01 mm")}</section>
 <section id="tiempo130"><div class="kicker">04 / Time</div>
 <h2>Three similar measures, peaks 80 ms apart</h2>
 <p>A separate search over 15,249 grid positions found an example meeting B at position 3013. For ORd at 72 columns with X +1 ms and Y 0, unfiltered, F(0) ≈ −0.03787 µV, F(60) ≈ +0.02929 µV and g ≈ −0.0041155 µV/ms. X and Y peak at 212 and 132 ms from their respective marks. Without shifts, the peaks are at 213 and 132 ms.</p>
 <p>B persists at the half time step on that grid, where only the early window was computed for that control. B fails at the other five resolutions for all 160 operators. This example was selected after the search.</p>
 ${exp(3,"Overlay X and Y at position 3013")}</section>
 <section id="limites130"><div class="kicker">05 / Scope</div><h2>What the experiment supports</h2>
 <p>The initial level can distinguish records that match at +60 and in the secant. Case 3013 shows that all three measures can still miss later differences. An additional minimax fit achieved B on the three initial grids but failed on the three new ones. Even at 72, the qualifying nominal shape failed after the clock shift.</p>
 <p>Absolute tolerances favor matches when projection attenuates the signal. With nominal TP06 none of the 15,249 grid positions passes the rise criterion in both arms of pair 3. This limits morphological comparability between families. Neither continuum convergence nor tissue periodicity has been established.</p>
 <p class="callout">For teaching and research with simulated signals. J* is a synthetic marker. The secant does not isolate the T wave. Counts do not estimate diagnostic performance or establish the best measurement time in patients.</p></section>
 <section id="datos130"><div class="kicker">06 / Data and sources</div>
 <h2>Repeat the measurements</h2>
 <p>The lab includes 12 positions and 32 model and grid combinations for pair 3. Research tables cover the wider sweep of study 130. Decisions were checked with a separate implementation and traces were reconstructed using two projection methods. Source fields are shared.</p>
 <div class="files">${downloads130}<a href="st-local/estudio/guia-${lang}.txt">Data guide <small>TXT</small></a><a href="st-local/estudio/huellas.sha256" download>SHA-256 ↓</a></div>
 <p>Reference models · <a href="https://doi.org/10.1371/journal.pcbi.1002061" rel="noreferrer">O’Hara et al. (2011)</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/16565318/" rel="noreferrer">ten Tusscher &amp; Panfilov (2006)</a>.</p>
 <p class="tiny">These articles describe the models. The counts come from the simulations in this study.</p>
 ${link('evidence','Return to the 18 original comparisons')}</section></article></div></div>`;
function option130(v,t){return `<option value="${v}">${t}</option>`}
function track(){
 const r=d.identidades87[+$('identidad').value],k=$('intervencion').value,n=r.n;
 const next=new URL($('lng').href);
 next.searchParams.set('n',n);
 next.searchParams.set('operador',r.id);
 next.searchParams.set('intervencion',k);
 next.hash=location.hash;
 $('lng').href=next.href;
 $('seguimiento').innerHTML=['ORd',k].filter((v,j,a)=>a.indexOf(v)===j).map(m=>{
  const z=d.grids[m]?.[n]?.[+r.id];
  if(!z)return `<p><b>${name[m]}</b> · No evaluable pair on this grid.</p>`;
  const [a,b,g]=z,pass=Math.abs(b)<=.10&&Math.abs(g)<=.005;
  return `<p><b>${name[m]} · ${pass?'Passes A':'Fails A'}</b><br>F(0) ${signed(a,7)} µV · F(60) ${signed(b,7)} µV · g ${signed(g,7)} µV/ms</p>`;
 }).join('');
}
const incoming=d.identidades87.findIndex(r=>r.n===args.get('n')&&r.id===args.get('operador'));
const choice=args.get('intervencion');
$('intervencion').value=Array.from($('intervencion').options).some(o=>o.value===choice)?choice:'TT';
$('identidad').value=String(incoming>=0?incoming:d.identidades87.findIndex(r=>r.n==='72'&&r.id==='68'));track();
$('identidad').onchange=track;$('intervencion').onchange=track;
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView())}
})();
