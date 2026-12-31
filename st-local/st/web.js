'use strict';
const main=$('main');
const practice='&predict=1&zoom=early';
const answers='The instructor guide and research section contain the answers.';
function intro(){
 const home=page==='home';
 const txt=home?'What can two signals that match at J* and 60 ms conceal?':'What do we measure at J*+60?';
 const z=STMeter.measure(STDATA.series['348'].ajustado);
 let full=false;
 main.innerHTML=`<div class="wrap hero"><div><div class="kicker">${home?badge+' · ST–T':'Guided lesson · 15 minutes'}</div>
 <h1>${txt}</h1>
 <p class="sub">The two simulated tissues match to the displayed precision at J* and +60 ms and in mean slope from +40 to +80 ms. Explore the first 120 ms and predict the order of the highest peaks in a 450 ms window.</p>
 <div class="inline" id="start"></div>
 <p class="muted">${answers}</p></div>
 <figure><div class="between">${legend}<small class="muted">Pair 3 · Fitted · 0.25 mm</small></div>
 <div id="preview"></div>
 <div class="mini"><label for="reading">Reading</label><input id="reading" min="0" max="120" type="range" value="60" step="1" autocomplete="off"><output for="reading" id="timing"></output></div>
 <div class="between" id="live" aria-live="polite"></div>
 <div id="peakOrder"></div>
 <figcaption>J* is set 12 ms after each tissue’s last activation. The green band spans +40 to +80 ms. Your prediction stays on this page only.</figcaption></figure></div>
 <div class="wrap bridge130"><div><div class="kicker">New · Study 130</div><h2>Put the measurement to the test</h2><p>Explore other positions and models in four experiments. The research section contains answers.</p></div>${cta('study','Open the study','outline')}</div>
 <div class="slab"><div class="wrap paths" id="steps"></div></div>
 <div class="wrap section"><div class="grid2"><div><h2>What can be concluded</h2><p>The secant slope measures the signed mean rate of change of the total signal. These simulations do not isolate the T-wave contribution or establish the best reading time in a clinical ECG.</p></div>
 <div><h2>Teaching resources</h2><div class="inline">${link('student',words.student)}${link('teacher',words.teacher)}${link('evidence','Methods and data')}</div><p class="muted">${answers}</p></div></div></div>`;
 function paths(){
  const lab=full?'&zoom=all':practice;
  const more=(title,query)=>full?link('lab',title,'',query):`<small class="muted">Available after you reveal the traces</small>`;
  $('start').innerHTML=home?cta('lab','Open the ST–T laboratory','primary',lab)+link('edu','15-minute lesson'):cta('student',words.student)+link('lab','Open Measurement','',lab);
  $('steps').innerHTML=(home?[
   ['01 · '+words.lab,'Two signals, three measurements','Compare levels and slope. Move one or both markers and test the filters.',link('lab','Measure ST','',lab)],
   ['02 · '+'Tissue','From cells to the recording','Follow membrane voltage and each region’s contribution to the external signal.',more('Explore maps','&view=tissue')],
   ['03 · '+words.evidence,'A test of robustness','Examine which features persist as resolution changes. Includes exercise results.',link('evidence','Inspect evidence')]
  ]:[
   ['01 · 7 min','Predict and observe','Compare J*, +40, +60 and +80. Calculate the secant, justify your prediction and revisit your explanation after seeing both traces.',link('lab','Open Measurement','',lab)],
   ['02 · 6 min','Change one variable','Move both markers by +1 ms, then shift Y only. Reset and try both filters. Then compare Vm and the external signal.',more('Explore tissue','&view=tissue&field=vm')],
   ['03 · 2 min','Try to disprove it','Keep the probe fixed and change to 1/6 mm. Decide which observations hold.',more('Test the held-out grid','&grid=72')]
  ]).map(([k,h,p,a])=>`<article><div class="kicker">${k}</div><h2>${h}</h2><p>${p}</p>${a}</article>`).join('');
 }
 const reading=$('reading'), order=$('peakOrder');
 function render(){
  const time=Number(reading.value);
  $('timing').value='+'+time+' ms';
  $('preview').innerHTML=drawChart(z,{compact:matchMedia('(max-width:660px)').matches,first:true,time,b:full?450:120,label:'X and Y overlaid from J*'});
  $('live').innerHTML=`<span class="tx">X &nbsp;${dec(z.X[time])} µV</span><span class="ty">Y &nbsp;${dec(z.Y[time])} µV</span>`;
 }
 function stage(record){
  full=Boolean(record);
  reading.max=full?'450':'120';
  if(full)showPeakOrder(order,record,()=>{
   reading.value='60';stage();$('prediction').focus();
  });
  else askPeakOrder(order,stage);
  paths();render();
 }
 reading.oninput=render;
 matchMedia('(max-width:660px)').addEventListener('change',render);
 stage();
}
function worksheet(){
 const student=page==='student';
 main.innerHTML=`<div class="intro"><div class="kicker">ST–T · 15 min · ${badge}</div><h1>${words[page]}</h1>
 <div class="inline">${cta('lab',student?'Predict in the laboratory':words.lab,'primary',student?practice:'&zoom=all')}<button id="print">Print</button>${student?link('teacher',words.teacher):link('student',words.student)}</div>${student?`<p class="muted no-print">${answers}</p>`:''}</div>`+sheets[page][lang];
 $('print').onclick=()=>window.print();
}
function evidence(){
 const section=(title,body)=>`<section><h2>${title}</h2><p>${body}</p></section>`;
 main.innerHTML=`<div class="intro"><div class="kicker">Open research · ${badge}</div><h1>What does the ST slope identify?</h1>
 <p class="lead">If two tissues match in two levels and mean slope, must their recovery match too? This experiment asks what is lost when a curve is reduced to three numbers.</p>
 <div class="inline">${cta('lab','Inspect all 18 comparisons','primary','&view=validation')}${link('study','Study 130 · other probes and models')}<a href="#files">Data and sources ↓</a></div></div>
 ${section("1. Mathematical demonstration","Let F(t) = X(t) − Y(t). Matching the voltages at J* and +60 and the secant means F(0) = F(60) = 0 and F(80) = F(40). Both residuals in the last equality can be nonzero. They are about +0.238 µV each in fitted pair 3.")}
 <p>A rational contraction argument on archived samples, varying three probe coordinates, certified positions satisfying all three equalities for each pair on the 0.25 mm grid. The browser displays rounded numerical centers. Exact equality has not been established for continuous tissue.</p>
 ${section("2. Electrophysiology simulation","A 12 mm × 8 mm endocardial ORd sheet in a homogeneous bath starts from a common baseline. GKr and PCa multipliers vary in space. J* is 12 ms after the last activation of each arm. The bipolar potential is referenced to the mean of the first 25 original samples preceding this window. The development recordings are transient first beats.")}
 <p>The intervention restores GKr while retaining PCa and compares the responses of X and Y at +60. The absolute response differences at the fitted positions are 3.806 and 1.969 µV for pairs 3 and 4 respectively. Changing conductance may also change the time origin.</p>
 <div class="scroll" tabindex="0" role="region" aria-labelledby="morphologyTitle">
 <table id="morphology"><caption id="morphologyTitle">Two pairs × three probes per grid, unfiltered with zero offsets</caption>
 <thead><tr><th scope="col">Grid</th><th scope="col">Three margins</th><th scope="col">Shape in X and Y</th><th scope="col">Margins and shape</th><th scope="col">Role</th></tr></thead>
 <tbody>
 <tr><th scope="row">${dec(.25,2)} mm</th><td>6 / 6</td><td>4 / 6</td><td>4 / 6</td><td>Development</td></tr>
 <tr><th scope="row">${dec(.20,2)} mm</th><td>2 / 6</td><td>4 / 6</td><td>2 / 6</td><td>Joint fit</td></tr>
 <tr><th scope="row">1/6 mm</th><td>0 / 6</td><td>4 / 6</td><td>0 / 6</td><td>Held out</td></tr>
 </tbody></table></div>
 <p>The three margins require d = max(|F(0)|, |F(60)|) ≤ 0.10 µV, |g| ≤ 0.005 µV/ms and |s| ≥ 0.50 µV before rounding. Here g = [F(80) − F(40)]/40 and s = R<sub>X</sub> − R<sub>Y</sub>. Each R subtracts the GKr-restored control voltage from the active voltage. Each is read at +60 from its own J*.</p>
 <p>Probe C was fixed in advance. The other positions were fitted on the first grid or on the first two grids. The counts are dependent. All twelve secant slopes at C are negative. On the first grid, C meets the three margins in both pairs and fails the positive shape criterion in both tissues.</p>
 <details id="shapeRule"><summary>How to reproduce the positive shape criterion</summary>
 <p>Evaluate each signal E separately in µV every 1 ms from its own J*, unfiltered with zero offset. Let p be the first time of the maximum from 0 to 450 ms and H = E(p). All interval endpoints are included. X and Y must each meet every condition.</p>
 <ol>
 <li>E(0) and E(60) exceed 1. E(80) − E(40) exceeds 1.</li>
 <li>E(t) > 1 from 0 to p. All forty 1 ms increments between 40 and 80 are strictly positive.</li>
 <li>100 ≤ p ≤ 350 ms. H − E(80) > 5 µV.</li>
 <li>For every t from 80 to p, the maximum of E from 80 to t minus E(t) is at most 10% of H.</li>
 <li>E(t) ≥ −0.10 H from 0 to 450 and |E(t)| ≤ 0.05 H from 425 to 450.</li>
 </ol>
 <p>This rule describes discrete samples of the total signal. It does not isolate a T wave and has no clinical calibration.</p></details>
 <p class="callout">With the fitted probe in pair 3 the dominant peaks are 78 ms apart on all three grids, measured from each tissue’s own J*. The first peak dominates in X and the second in Y. This gap does not demonstrate a uniform delay in recovery. At this position the early match fails on finer grids.</p>
 <h3>What changes when only one marker moves</h3>
 <p>On the unfiltered 0.25 mm grid, read X(t + δX) and Y(t + δY) from the respective J* markers. Compare d and g only. The response contrast s is available only under nominal conditions.</p>
 <div class="scroll" tabindex="0" role="region" aria-labelledby="clockTitle">
 <table id="clockContrast"><caption id="clockTitle">Two margins in six comparisons and d for fitted pair 3</caption>
 <thead><tr><th scope="col">δX</th><th scope="col">δY</th><th scope="col">Meet d and g</th><th scope="col">d (µV)</th></tr></thead>
 <tbody><tr><th scope="row">0 ms</th><td>0 ms</td><td>6 / 6</td><td>≈ 0</td></tr>
 <tr><th scope="row">+1 ms</th><td>+1 ms</td><td>6 / 6</td><td>${dec(.074391,6)}</td></tr>
 <tr><th scope="row">0 ms</th><td>+1 ms</td><td>0 / 6</td><td>${dec(4.933807,6)}</td></tr>
 <tr><th scope="row">+1 ms</th><td>0 ms</td><td>0 / 6</td><td>${dec(4.859416,6)}</td></tr>
 <tr><th scope="row">−1 ms</th><td>−1 ms</td><td>2 / 6</td><td>${dec(.109676,6)}</td></tr></tbody></table></div>
 <p>Equal shifts preserve the spacing between markers. Moving just one changes the alignment. Sensitivity also depends on the direction of the shift. These figures do not estimate a clinical reader’s error.</p>
 ${section("3. When does slope help?","An ideal observer identifies the order of two known templates with equal priors and independent Gaussian white noise of 0.2 µV per sample. In phase V case v72 at C, adding slope to J* and +60 cut error from 43.67% to 20.40%. Pairs 3 and 4 at C on the 0.25 mm grid remained near chance at 49.95% and 49.99%. This is a synthetic signal ordering task.")}
 <p>In a separate heterogeneous strip, the voltage difference fell below 0.01 mV at beat 564. After 2,000 beats the maximum scaled state change was still 8.48 times the 10⁻⁶ limit. Periodicity of the focal pairs remains unproven.</p>
 ${section("4. Open clinical hypothesis","Full tracings and independent readers would be needed to test whether recordings with similar early measurements differ in late morphology by more than measurement variability. The probe is not equivalent to V3. No example quantifies a T-wave fraction in patients or establishes a diagnostic rule.")}
 <section id="files"><h2>Data, methods and provenance</h2>
 <p>Local downloads. The 36 traces are dependent projections of 12 active simulations. CSV files retain decimal points and X and Y labels. Source hashes identify the phase VI calculation inputs.</p>${downloads()}
 <p><a download href="${assets}datos/metodo.txt">Reproduction guide and dictionary ↓</a> · <a download href="${assets}datos/ruido.csv">Ordering errors ↓</a> · <a download href="${assets}datos/periodo.csv">Beat history ↓</a></p>
 <p><a download href="${assets}datos/anexos.csv">Supplement hashes ↓</a> · <a href="${assets}datos/creditos.txt">ORd references and licenses</a> · <a href="${assets}st/motor.js" download>Measurement code ↓</a></p></section>`;
}
if(page==='home'||page==='edu')intro();else if(page==='evidence')evidence();else worksheet();
