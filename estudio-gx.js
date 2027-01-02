"use strict";
shell(false);
const paper='Same charge. Why does the sign change?';
const seriesTitle=law=>law==='epi'?'Subepicardial reorientation':'Capillary reference';
const sources=[
 ['balance.csv','300 conditions'],['casos.csv','Finite elements'],['vf.csv','Finite volumes'],['parametros.csv','Parameters'],['intervalo.csv','Distance bounds'],['distancia.csv','66 boundary traces · analysis'],['exterior.csv','Spatial orders'],['signos.csv','Sequences'],['origen.sha256','Source study checksums']
];
$('main').innerHTML=`<section class="hero" id="summary"><div><div class="up">Research · Ventricular gradient</div><h1>${paper}</h1>
<p>The reference capillary model keeps the area positive. Changing the orientation of the composite produces two sign changes in some simulations. The outcome depends on how and where it is measured.</p>
<div class="tools"><a id="open" class="button primary" href="${view('c_capilar_7500')}">Open experiment 05</a><a href="#comparison" class="button">Compare methods ↓</a></div></div>
<figure><div class="scope">${polar(60,7,true)}</div><figcaption>Schematic of a sphere with a radius of 20 mm and a cap height of 7 mm. Electrodes at ±60 mm. Effective conductivities represent the vessels. Not to scale.</figcaption></figure></section>
<section class="section" id="comparison"><div class="up">01 / Numerical result</div><h2>A minimum near zero</h2>
<p>Each point represents a different height of the cap paced at −X. Excitatory charge stays at 45.125837 µC per beat. Charge density falls as the cap grows. Finite elements (FE) and finite volumes (FV) use 0.5 mm and 0.025 ms steps.</p>
<div class="tools" id="reading">${[['G45','±45 mm'],['G','±60 mm'],['G90','±90 mm'],['toRT','±60 mm · RT90']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}<span class="small" id="period"></span></div>
<div class="strip">${['capilar','epi'].map(law=>`<figure class="box"><div class="row"><h3>${seriesTitle(law)}</h3><span class="small">Gₓ · mV·ms</span></div><div class="chart mid" id="${law}"></div><figcaption>Cap height in mm · <a id="go${law}" aria-label="Explore ${seriesTitle(law)}">Explore</a></figcaption></figure>`).join('')}</div>
<div class="legend"><span>● FE · green positive, orange negative</span><span style="color:#374d9a">■ FV · dashed line</span><span>Vertical scales differ. Lines only connect samples.</span></div>
<div class="note" role="status" id="result"></div><details class="mid"><summary>See values for both charts</summary><div id="values"></div></details>
<p>A small cap enhances the contribution after the action potential upstroke. For a large cap, the phase before normalized voltage reaches 0.13 gains weight. Orientation and emptying can shift the minimum through zero.</p></section>
<section class="section" id="limits"><div class="strip"><div><div class="up">02 / Sensitivity</div><h2>The grid can decide the sign</h2><p>In the subepicardial scenario at ±60 mm and 7 mm height, halving the time step on the 0.5 mm grid flips the sign. Refining space as well flips it again. The two methods also disagree on the interval of the second sign change.</p>
<div id="refine" class="scroll" tabindex="0" role="region" aria-label="Refinement"></div><p class="small">Fixed primary readout. Full third beat. Choose a row to open the case.</p></div>
<div><div class="up">Numerical check</div><h2>Integrate before downsampling</h2>
<p>Reintegrating one voltage sample per millisecond from the start changes two signs in 300 cases. Plots retain the cumulative integral computed at the native step.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Resampling"><table><thead><tr><th>Height</th><th>Native</th><th>1 ms</th></tr></thead><tbody>${rows.filter(r=>r.sparse*r.G<0).map(r=>`<tr><td><a href="${view(r.id)}#signals">${sep(r.H)} mm</a></td><td>${signed(r.G,6)}</td><td>${signed(r.sparse,6)}</td></tr>`).join('')}</tbody></table></div>
<div class="note caution">These are resampling errors at ±60 mm, in mV·ms. Refining the simulation time step is a separate test.</div></div></div></section>
<section class="section" id="evidence"><div class="up">03 / Scope of evidence</div><h2>What the data establish</h2>
<div class="evidence"><div><h3>Conditional proof</h3><p>For 15 integrated FE boundary traces in the subepicardial scenario, cap heights of 6.5, 7 and 9 mm give +, −, + at every distance from 45 to 59 mm. The common margin exceeds 0.008016 mV·ms. This band was selected after examining the data.</p><p class="mini">The exterior evaluation is bounded. Tissue error and two continuous roots in cap height remain unproven.</p></div>
<div><h3>Numerical observation</h3><p>For the ten subepicardial FE cases at 0.5 mm and 0.025 ms, the dipole stays positive. At 7 mm, higher orders reverse the total at ±60 mm. Moving the electrodes to ±90 mm removes the sign changes in this series.</p><p class="mini"><a href="${view('c_epi_7000')}">Inspect the decomposition</a></p></div>
<div><h3>Physiological hypothesis</h3><p>The entire sphere uses an angular law based on different groups of rat hearts. Group differences in the angular parameter K were not statistically significant. The double reversal is absent in the tested series with vascular reorientation and a fixed myocyte axis.</p><p class="mini">Orientation relative to the fiber during a single beat still needs measurement.</p></div></div>
<details class="box definition"><summary>Inspect the margin from 45 to 59 mm</summary>
<p>Each cell gives a lower bound on magnitude in mV·ms for the entire band, rounded down. Headings give sign and cap height. The proof uses harmonic continuation of integrated FE boundary traces.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Area bounds"><table><thead><tr><th>Mesh and step</th><th>+ ${sep(6.5)} mm</th><th>− 7 mm</th><th>+ 9 mm</th></tr></thead><tbody>${gridOrder.slice(0,5).map(g=>'<tr><td>'+grid(g)+'</td>'+[6500,7000,9000].map(h=>'<td>'+fmt(Math.floor(1e6*ARCHIVO.band.find(x=>x.id===g+'_epi_'+h).lower)/1e6,6)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
<p class="small">The FV bath has a finite outer boundary. At ±45 mm, FV remains negative at 9 mm and returns to positive at 10 mm. This bound does not apply to it.</p>
</details>
</section>
<section class="section" id="cycles"><div class="up">Time check · ±60 mm · 0–800 ms</div><h2>Does the sign change between beats?</h2>
<p>The sign changes between the second and third beats in 8 of the 300 archived conditions. All eight use subepicardial rotation of the composite. This page reports the third beat. Three beats do not establish periodicity.</p>
<p><a href="${view('c_epi_7000')}#cycles">Inspect the three beats at 7 mm</a></p></section>
<section class="section" id="lesson"><div class="up">04 / Classroom</div><h2>What changes if you stop at RT90?</h2><p>Predict the sign at 7 mm for the subepicardial FE model with a 0.5 mm mesh, 0.025 ms step and ±60 mm electrodes. Compare the integral from 0 ms to the last RT90 with the integral over the full beat (0–800 ms).</p>
<div class="tools"><a class="button primary" href="${view('c_epi_7000')}&k=toRT">Test the cutoff</a></div>
<details class="box"><summary>Show explanation</summary><p>The area to the last RT90 is +0.23326 mV·ms. The remaining segment adds −0.23931 mV·ms, giving −0.00605 mV·ms overall. The recovery tail matters when contributions nearly cancel.</p></details></section>
<section class="section" id="data"><div class="up">05 / Reproducibility</div><h2>One lead, one defined interval</h2>
<p>Gₓ integrates the bath potential at +D minus that at −D without additional baseline subtraction. The third 800 ms beat is used. D is measured from the center. This is a simulated bipolar projection. The clinical spatial gradient requires all three components and compatible QRST limits.</p>
<p>Cap height is in mm. In experiment 03, H changes the plateau in mV. In experiment 04, the O’Hara–Rudy gx output subtracts the pre-stimulus signal. Their magnitudes are kept separate.</p>
<div class="tools">${sources.map(([f,n])=>`<a href="gx-local/datos/${f}" class="button" download>${n} ↓</a>`).join('')}</div>
<p class="small">Study 123 archive. The 266 FE and 34 FV conditions include related controls and refinements. These are not independent patient observations. In balance.csv, H is in mm, uC in µC and G, G45, G90 and toRT in mV·ms. The time plots are for visual inspection.</p>
<div class="tools"><a href="gx-local/datos/signos.png">Results figure</a><a href="gx-local/datos/mecanismo.png">Mechanism figure</a><a href="${inApp?'explorar.html?lang='+lang:'reproducibility.html#gx-estudio'}">Other protocols</a></div>
<h3>External references</h3><ul class="refs"><li><a href="https://doi.org/10.1016/j.jelectrocard.2016.07.025">Waks &amp; Tereshchenko (2016)</a> · Definition of the spatial gradient.</li><li><a href="https://www.ahajournals.org/doi/pdf/10.1161/01.RES.70.4.697#page=5">Capillary geometrical changes with fiber shortening in rat myocardium</a> · Source of orientation group means, p. 701.</li><li><a href="https://pubmed.ncbi.nlm.nih.gov/7634473/">Fleischhauer, Lehmann &amp; Kléber (1995)</a> · Vascular and interstitial pathways.</li></ul></section>`;
const readingOf=p=>['G','G45','G90','toRT'].includes(p.get('k'))?p.get('k'):'G'; let reading=readingOf(query); restoreOnHistory(p=>{reading=readingOf(p);compare()});
const casesFor=law=>['c','VF'].map(g=>series(law,g));
const titleFor=(s,k)=>s.map(z=>flips(z,k).join(' / ')||'—');
function compare(){
 const k=reading;
 $('toLab').href=$('open').href=view('c_capilar_7500')+'&k='+k;
 $('period').textContent=k==='toRT'?'Up to last RT90':'Full beat · 800 ms';
 remember({k});
 $('reading').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',k===b.dataset.k));
 let body='';
 for(const law of ['capilar','epi']){
    const s=casesFor(law);graph(law,s,k,null,null,220);
    $('go'+law).href=view(law==='epi'?'c_epi_7000':'c_capilar_7500')+'&k='+k;
    body+=`<h3>${seriesTitle(law)}</h3><div class="scroll" tabindex="0" role="region" aria-label="${law==='epi'?'Subepicardial series':'Capillary series'}"><table><thead><tr><th>mm</th>${s[0].map(r=>`<th>${sep(r.H)}</th>`).join('')}</tr></thead><tbody>${s.map(a=>`<tr><td>${grid(a[0].grid)}</td>${s[0].map(r=>`<td>${a.some(z=>z.H===r.H)?signed(a.find(z=>z.H===r.H)[k],6):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 }
 $('values').innerHTML=body+'<p class="small">'+'A dash marks an uncomputed height. Areas in mV·ms.'+'</p>';
 const s=titleFor(casesFor('epi'),k);
 $('result').textContent=k==='G90'||k==='toRT'?'All ten subepicardial areas are positive in both discretizations shown.':'Subepicardial sign-change intervals. FE '+s[0]+' mm. FV '+s[1]+' mm.';
}
$('refine').innerHTML=`<table><thead><tr><th>Method and steps</th><th>Gₓ (mV·ms)</th></tr></thead><tbody>${gridOrder.flatMap(g=>series('epi',g).filter(r=>r.H===7)).map(r=>`<tr><td><a href="${view(r.id)}">${grid(r.grid)}</a></td><td class="${cl(r.G)}">${signed(r.G,6)}</td></tr>`).join('')}</tbody></table>`;
$('reading').onclick=e=>{if(e.target.dataset.k){reading=e.target.dataset.k;compare()}};
compare();window.addEventListener('resize',compare);
if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
