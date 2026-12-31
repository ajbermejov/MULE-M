/* Six linked views. All numbers used as input are synthetic. */
;(() => {
 'use strict'
 const {graph,clamp}=NaPlots
 const guide='sodium-guide.html'
 const fmt=(x,n=2)=>Number.isFinite(x)?(Math.abs(x)<.5*10**(-n)?0:x).toFixed(n):x===Infinity?'∞':'—'
 const plain=(x,n=3)=>Number.isFinite(x)?String(+x.toFixed(n)):'—'
 const sig=x=>!Number.isFinite(x)?fmt(x):x===0?'0':Math.abs(x)<.001||Math.abs(x)>1e4?x.toExponential(2):plain(x,4)
 const yes=x=>x?'Yes':'No'
 const V=NaVC, P=NaPace
 const kNames={g:'g',dM:'Δm',kappa:'κ',E:'Eₙₐ',alpha:'α',kM:'Δkₘ',tm:'sₘ',delta:'δ'}
 const units={g:'',dM:'mV',kappa:'',E:'mV',alpha:'',kM:'mV',tm:'',delta:'mV'}
 const names={g:'Relative conductance',dM:'Activation shift',kappa:'Recovery time scale',E:'Na reversal potential',alpha:'Test time scale',kM:'Activation slope shift',tm:'Activation time scale',delta:'Inactivation shift'}
 const margins={g:5,dM:1,kappa:10,E:2,alpha:10,kM:.5,tm:10,delta:1}
 const protocols={r4:'4 · R at finite times',f5:'5 · F at finite times',ideal3:'3 · Jump without sample m',ideal4:'4 · Jump with sample m',x19:'X · 19 scheduled'}
 const families={separation:'ORd · Four samples',recovery:'ORd · Three peaks',tt:'TT06 · Voltage jump',ttrec:'TT06 · Recovery'}
 function pairSettings(pair){
   const [a,b]=pair==='AB'?['A','B']:['M1','M2']
   return {pair,interval:480,g1:P.presets[a].g,g2:P.presets[b].g,amplitude:P.presets[a].amplitude,k:1,cm:1,signal:'v',zoom:'all'}
 }
 const defaultPairs=()=>({family:'separation',first:0,second:5,reveal:true})
 const nominal=()=>({...V.defaults})
 function settings(){return {pacing:pairSettings('AB'),pairs:defaultPairs(),vc:nominal()}}
 const group=id=>['pacing','pairs'].includes(id)?id:'vc'
 const field=(k,title,body)=>`<div class="field"><label for="f-${k}">${title}</label>${body}</div>`
 function select(p,k,title,opts){
   return field(k,title,`<select id="f-${k}" data-key="${k}">${Object.entries(opts).map(([v,t])=>`<option value="${v}" ${String(p[k])===v?'selected':''}>${t}</option>`).join('')}</select>`)
 }
 const check=(p,k,title)=>`<label class="check"><input type="checkbox" id="f-${k}" data-key="${k}" ${p[k]?'checked':''}>${title}</label>`
 function range(p,k,title,unit,step,lim=V.limits[k]){
   const [lo,hi]=lim
   // Keep exact off-grid presets until the first manual change.
   const onGrid=Math.abs((p[k]-lo)/step-Math.round((p[k]-lo)/step))<1e-8
   return `<div class="field"><div class="row"><label for="f-${k}">${title}</label><output id="o-${k}" for="f-${k}">${plain(p[k],6)} ${unit}</output></div><input aria-describedby="o-${k}" data-unit="${unit}" id="f-${k}" data-key="${k}" type="range" min="${lo}" max="${hi}" step="${onGrid?step:'any'}" data-increment="${step}" value="${p[k]}"></div>`
 }
 const param=(p,k)=>range(p,k,kNames[k]+' · '+names[k],units[k],k==='E'||k==='dM'||k==='delta' ? .1 : .01)
 const action=(id,label,kind='')=>`<button type="button" class="${kind}" data-action="${id}">${label}</button>`
 const opts=(p,k,a)=>'<div class="options">'+Object.entries(a).map(([v,t])=>`<button type="button" data-option="${k}" data-value="${v}" aria-pressed="${p[k]===v}">${t}</button>`).join('')+'</div>'
 const link=(hash,title)=>`<a href="#${hash}" class="jump">${title} →</a>`
 const chapter=(anchor)=>`<p class="help"><a href="${guide}#${anchor}">${'Read the theory'} →</a></p>`
 const keys=(...a)=>'<div class="key">'+a.map((v,j)=>`<span><i class="${['a','b','c'][j]}"></i>${v}</span>`).join('')+'</div>'
 const metrics=(...a)=>'<dl class="metrics">'+a.map(([name,value,unit=''])=>`<div><dt>${name}</dt><dd>${value} <small>${unit}</small></dd></div>`).join('')+'</dl>'
 const note=(s,w=false)=>`<div class="${w?'warn':'note'}">${s}</div>`
 const details=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}</summary>${body}</details>`
 function table(head,rows,label=head[0],cls=''){
   return `<div class="table" tabindex="0" role="region" aria-label="${label}"><table class="${cls}"><thead><tr>${head.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(([x,...y])=>'<tr><th scope="row">'+x+'</th>'+y.map(v=>Array.isArray(v)?'<td class="'+v[1]+'">'+v[0]+'</td>':'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
 }
 const fig=(body,caption)=>`<figure>${body}<figcaption>${caption}</figcaption></figure>`
 function subset(p){return Object.fromEntries(Object.keys(kNames).map(k=>[k,p[k]]))}
 function sampleTable(p){
   const tt=p.family.startsWith('tt'),set=['tt','separation'].includes(p.family)?'separation':'recovery'
   const model=tt?'TT06':'ORd'
   return {tt,set,model,data:NaExamples[set][model],base:'sodium-assets/'+set+'/'}
 }
 function controls(id,p){
   const h=x=>'<h3>'+x+'</h3>', fields=x=>'<div class="fields">'+x+'</div>'
   if(id==='pacing'){
     const [a,b]=p.pair==='AB'?['A','B']:['M1','M2']
     return h('Two preparations')+select(p,'pair','Cell pair',{AB:'A and B · Different conditioning',M:'M1 and M2 · Different kinetics'})+
       fields(range(p,'interval','S₁–S₂ interval','ms',1,[60,800])+range(p,'amplitude','1 ms stimulus','µA/cm²',.5,[15,50]))+
       '<div class="actions">'+action('early','180 ms')+action('similar','M2 · 374 ms')+action('late','480 ms')+'</div>'+
       '<div class="actions">'+action('twins','Similar slopes · 526 ms')+action('matched','Matched peaks · M2')+action('latePeak','Rising at 6 ms')+action('lateCross','Late response')+'</div>'+
       fields(range(p,'g1','GNa · '+a,'mS/cm²',.01,[2.5,5.5])+range(p,'g2','GNa · '+b,'mS/cm²',.01,[2.5,5.5]))+
       details('Potassium and capacitance',range(p,'k','K scale','×',.01,[.6,1.6])+range(p,'cm','Capacitance','µF/cm²',.01,[.8,1.2]))+
       '<p>'+'Both pulses use the same stimulus. Shared controls apply to both cells.'+'</p>'+chapter('s1s2')
   }
   if(id==='pairs'){
     const a=sampleTable(p),choices=a.data.map((q,j)=>q.case_id+' · g = '+plain(q.g,5))
     return h('Compare cases')+select(p,'family','Example set',families)+fields(select(p,'first','First cell',choices)+select(p,'second','Second cell',choices))+check(p,'reveal','Show the held-out measurement')+'<div class="actions">'+action('pairS','S0 / S5')+action('pairO','O1 / O2')+action('pairT','TT06')+'</div><p>'+'Precomputed noise-free results. Voltage simulator settings do not affect these tables.'+'</p>'+chapter('conductance')
   }
   const extra=Object.keys(kNames).slice(4).map(k=>param(p,k)).join('')
   const more=details('Additional kinetics',extra+'<p>'+'α scales h and j time constants above −50 mV. Δkₘ alters the slope denominator. sₘ scales τₘ and δ shifts inactivation.'+'</p>',p.design==='x19'||p.design==='f5'||['alpha','tm','kM','delta'].some(k=>p[k]!==V.defaults[k]))
   const basic=fields(['g','dM','kappa','E'].map(k=>param(p,k)).join(''))
   if(id==='recovery')return h('Recovery interval')+fields(range(p,'interval','Duration','ms',1)+range(p,'voltage','Recovery voltage','mV',1))+
     '<div class="actions">'+action('short','12 ms')+action('mid','60 ms')+action('slow','Slower')+'</div>'+basic+more+'<p>'+'This curve is noise-free. Only channel parameters are shared with voltage clamp.'+'</p>'+chapter('recovery')
   const meas=fields(range(p,'noise','Noise σ','%',.01)+range(p,'delay','Delay at '+(p.design==='r4'||p.design==='f5'?'x':'d'),'µs',1)+range(p,'offset','Voltage offset','mV',.1))+
     check(p,'correct','Use actual times and voltages for fitting')+
     field('seed','Noise seed',`<div class="num"><input id="f-seed" type="number" step="1" min="1" max="2147483646" data-key="seed" value="${p.seed}">${action('next','Next')}</div>`)
   return h('Experimental design')+select(p,'design','Samples and fitting model',protocols)+
     '<div class="actions">'+action('bias','Nominal R · 5 µs')+action('noise','1% noise')+'</div>'+
     '<div class="actions">'+action('coincident','X · d = e')+action('highError','Small residual, large error')+action('xA','X · Case A')+action('xB','X · Case B')+action('kinetics','F · Activation error')+'</div>'+
     (id==='sensitivity'?meas+basic+more:basic+more+details('Noise and calibration',meas,id==='rank'||!!(p.noise||p.delay||p.offset)))+
     '<p>'+'Settings carry over between clamp, sensitivity and identifiability.'+'</p>'+chapter('gradient')
 }
 let cached
 function pacing(p){
   const [a,b]=p.pair==='AB'?['A','B']:['M1','M2']
   const {interval,amplitude,k,cm}=p,base={interval,amplitude,k,cm}
   const inputs=[{...base,preset:a,g:p.g1},{...base,preset:b,g:p.g2}]
   const key=JSON.stringify(inputs)
   if(cached?.key!==key)cached={key,data:inputs.map(q=>P.run(q))}
   const [A,B]=cached.data
   const signals={v:'Voltage',ionic:'Ionic slope',hj:'Availability',na:'−Fast Iₙₐ'}
   const units={v:'V (mV)',ionic:'−ΣIion/Cm (mV/ms)',hj:'h · j',na:signals.na+' (µA/cm²)'}
   const full=p.zoom==='all', t0=p.zoom==='s2'?interval:0
   const data=cached.data.map(r=>r.trace.t.map((t,i)=>[t-t0,r.trace[p.signal][i]]).filter(([t])=>full||t>=0&&t<=12.00001))
   const opt=opts(p,'signal',signals)+opts(p,'zoom',{all:'Whole recording',s1:'S₁ upstroke',s2:'S₂ upstroke'})
   const chart=graph({series:data,xRange:[0,full?interval+600:12],yRange:p.signal==='hj'?[0,1]:null,yName:units[p.signal],xName:'Time from '+(p.zoom==='s2'?'S₂':'S₁')+' (ms)',title:signals[p.signal],markers:full?[[0,interval<90?'':'S₁'],[interval,'S₂']]:[[1,'Pulse ends'],[6,'6 ms']]})
   const ok=[A,B].every(q=>q.s1.captured&&q.s2.captured)
   const capture=q=>({captured:'Yes',not_captured:'No',indeterminate:'Indeterminate'})[q.captureStatus]
   const delta=i=>{
     if([A,B].some(q=>q[i].B==null))return '—'
     const v=Math.abs(B[i].B-A[i].B)
     return v>0&&v<.001?'&lt;0.001':fmt(v,3)
   }
   const cells=[A.s1,B.s1,A.s2,B.s2]
   const summary=metrics(['|ΔB₁|',delta('s1'),'mV/ms'],['|ΔB₂|',delta('s2'),'mV/ms'],['S₂ · '+a,capture(A.s2),'rapid capture'],['S₂ · '+b,capture(B.s2),'rapid capture'])
   const messages=[]
   if(cells.some(q=>q.borderline))messages.push('Rapid capture is numerically indeterminate near a threshold. Dependent estimates are withheld.')
   if(cells.some(q=>q.captureStatus==='not_captured'))messages.push('At least one stimulus fails the 0–6 ms rapid capture criteria.')
   if(cells.some(q=>q.peakTruncated))messages.push('Voltage is still rising at a 6 ms maximum. Compare the 12 ms window. The early maximum sets the repolarization threshold.')
   if(cells.some(q=>q.lateResponse))messages.push('A late response crosses 0 mV after 6 ms. It does not qualify as rapid capture.')
   if(A.bRef===null)messages.push(A.refBorderline?'Reference capture is indeterminate. No estimate is available.':'The reference stimulus fails rapid capture. No estimate is available.')
   const status=messages.join(' ')||'The ionic slope B excludes the stimulus. Compare GNa and the availability h·j immediately before each pulse.'
   const primary=opt+keys(a+' · '+plain(p.g1,5)+' mS/cm²',b+' · '+plain(p.g2,5)+' mS/cm²')+fig(chart,full?'Vertical lines mark stimulus onset. Recording ends 600 ms after S₂.':'The pulse ends at 1 ms. The rapid capture window ends at 6 ms. The next 6 ms show delayed responses.')+summary+note(status,!ok||messages.length>0)
   function reading(q,key,n) {
     if(key==='captureStatus')return capture(q)
     const x=q[key]
     if(typeof x==='boolean')return yes(x)
     const rounded=fmt(x,n)
     if((key==='peak'||key==='peak12'||key==='slopeAt6')&&x!==0&&Number(rounded)===0)
       return (x>0?'+':'')+x.toExponential(6)
     return rounded
   }
   const rows=[['Rapid capture, 0–6 ms','captureStatus'],['Pre-pulse V (mV)','pre'],['h · j','availability',5],['Maximum V, 0–6 ms (mV)','peak',3],['Time of 0–6 ms maximum (ms)','peakAt',5],['B (mV/ms)','B',5],['sup dV/dt (mV/ms)','M',4],['Time of sup dV/dt (ms)','tM',6],['max '+signals.na+' (µA/cm²)','N'],['t(B) (ms)','tB',4],['t₉₀ (ms)','t90'],['APD₉₀ (ms)','apd90'],
     ['Rising maximum at 6 ms','peakTruncated'],['dV/dt at 6 ms (mV/ms)','slopeAt6',4],['Maximum V, 0–12 ms (mV)','peak12',4],['Time of 0–12 ms maximum (ms)','peak12At',5],['Late crossing of 0 mV (ms)','lateZeroCrossingAt',5],['Half-step check','refinementChecked']]
   const detail=table(['Measure',a+' · S₁',b+' · S₁',a+' · S₂',b+' · S₂'],rows.map(([name,key,n])=>[name,...cells.map(q=>reading(q,key,n))]))
   const estimate=table(['Case','GNa','B₂ / Bᵣₑ𝒻','ĜNa','Bias','DI (ms)'],[A,B].map(r=>[r.params.preset,fmt(r.params.g,5),r.gHat==null?'—':fmt(r.gHat/4,4),fmt(r.gHat,4),r.bias==null?'—':fmt(r.bias)+' %',fmt(r.di)]))
   const method=details('How slope and capture are measured','<p>B is max(−ΣIion/Cm) in the first 6 ms. The total derivative also includes Istim/Cm. Voltage and current peaks use the same window. Rapid capture requires a positive peak, both B and max(−fast Iₙₐ)/Cm at least 20 mV/ms, and no such response in the omitted-pulse control. The supremum of dV/dt includes the left limit at pulse offset. The stored trace uses the right limit. Near a capture threshold, a second simulation halves the time steps. Unresolved results are indeterminate.</p><p>The late crossing is the first upward crossing of 0 mV in (6, 12] ms after a negative early maximum. The 12 ms window helps identify delayed responses. It does not affect the rapid capture decision or the diastolic interval.</p><p>t₉₀ is the first 90% return from the early peak toward pre-pulse V, timed from the stimulus. APD₉₀ = t₉₀ − t(B). DI = interval − t₉₀ for S₁. A dash indicates an unavailable value. The estimate requires rapid capture at both stimuli and in the reference.</p>'+
    '<p>A and B start with 40 ms of free evolution. A is held at −85 mV for 500 ms. B is held at −71.78409 mV for 500 ms, then at −85 mV for 16.50077 ms. M1 and M2 start at −80.5 mV with steady h,j multiplied by √0.76 and √0.902008536 respectively. For M2, the model evaluates the h and j rate constants at V + 5.3 mV and divides each rate constant by 1.35.</p>'+
    '<p>'+'BR77 was not developed specifically for human ventricular cells. The RK4 solver uses nominal time steps of 0.00125 ms during the first 6 ms after each stimulus and 0.02 ms thereafter. Both the plot and CSV use 0.005 ms spacing in the first 6 ms after each pulse and 0.2 ms spacing thereafter. The table refines interior peaks by quadratic interpolation. If an endpoint is the largest sample, the solver searches the adjacent interval with partial RK4 steps on the same side of the stimulus edge. The refined maxima can differ from the plotted samples.'+'</p>')
   const results='<h3>'+'Response to each stimulus'+'</h3>'+detail+'<h3>'+'Does S₂ measure conductance?'+'</h3><p>'+'Test the simple rule ĜNa = 4 B₂/Bᵣₑ𝒻. The reference uses S₁ in A with GNa = 4 mS/cm², k = 1, Cₘ = 1 µF/cm², and the same stimulus.'+' Bᵣₑ𝒻 = '+fmt(A.bRef,4)+' mV/ms.</p>'+estimate+
    '<p class="dim">'+'GNa and ĜNa in mS/cm². A small bias in one example does not validate S₂ as a reference in other cells. Presets preserve full precision until a control is adjusted. The CSV retains unrounded values. To calculate charge per unit area, hold each stimulus sample constant until the next sample. The time spacing changes at each pulse.'+'</p>'+method+
    '<div class="actions">'+link('recovery','Explore recovery')+'</div>'
   return {model:'Beeler–Reuter · Current clamp',title:'Can a second stimulus distinguish the cells?',question:'Vary the interval and compare the maximum ionic slope B of each response.',primary,results,status,exportRows:()=>{
     const r=[['model','BR77'],['cell','stimulus','rapid_capture_0_6_ms','pre_mV','hj','max_V_0_6_ms_mV','B_mV_per_ms','M_mV_per_ms','max_fast_INa_inward_uA_cm2','tB_ms','t90_ms','APD90_ms','GNa_mS_cm2','B_ref','G_estimate_S2','bias_percent_S2','DI_ms','capture_status','ref_status','refinement_checked','ref_refinement_checked','rising_max_at_6_ms','slope_at_6_ms_mV_per_ms','max_V_0_12_ms_mV','time_of_12_ms_max_ms','late_crossing_ms','late_response','time_of_6_ms_max_ms']]
     for(const q of [A,B])for(const i of ['s1','s2']){
       const h=q[i]
       r.push([q.params.preset,i,h.borderline?null:h.captured,h.pre,h.availability,h.peak,h.B,h.M,h.N,h.tB,h.t90,h.apd90,q.params.g,q.bRef,...(i==='s2'?[q.gHat,q.bias,q.di]:[null,null,null]),h.captureStatus,q.refStatus,h.refinementChecked,q.refRefinementChecked,h.peakTruncated,h.slopeAt6,h.peak12,h.peak12At,h.lateZeroCrossingAt,h.lateResponse,h.peakAt])
     }
     r.push([],['cell','time_ms','V_mV','hj','dVdt_mV_per_ms','ionic_mV_per_ms','stim_uA_cm2','inward_fast_Na_uA_cm2'])
     for(const q of [A,B])q.trace.t.forEach((v,i)=>r.push([q.params.preset,v,...['v','hj','dv','ionic','stim','na'].map(k=>q.trace[k][i])]))
     return r
   }}
 }
 function recovery(p){
   const r=V.recovery({...subset(p),interval:p.interval,voltage:p.voltage}),s=r.selected
   const availability='Availability before P₂'
   const current='Relative current J₂/J₁'
   const points=r.points, title='Recovery from inactivation'
   const draw=graph({series:['ratio','availability'].map(k=>points.map(z=>[z.interval,z[k]])),xRange:[0,300],
     yRange:[0,Math.max(1,...points.map(q=>q.ratio))],yName:'Fraction',xName:'Recovery interval (ms)',title,markers:[[p.interval,p.interval+' ms',s.ratio]]})
   const blocks=keys(current,availability)+fig(draw,'Every point starts from the same state at the end of pulse one. The two curves may overlap.')+
     metrics(['J₁',fmt(r.J1),'pA/pF'],['J₂',fmt(s.J2),'pA/pF'],['J₂ / J₁',fmt(s.ratio,4)],['Pre-pulse A₂',fmt(s.availability,4)])
   const status='Vary g alone to scale both currents equally while their ratio remains unchanged. Estimating conductance requires absolute amplitudes.'
   const a=[...new Set([0,5,12,30,60,120,300,p.interval])].sort((a,b)=>a-b).map(i=>points[i])
   const table1=table(['Interval (ms)','Pre-pulse A₂','J₂ (pA/pF)','J₂ / J₁'],a.map(q=>[q.interval,fmt(q.availability,5),fmt(q.J2,3),fmt(q.ratio,5)]))
   const results='<h3>'+'The scale lost in the ratio'+'</h3>'+note(status)+
     '<p>'+'After 1 s at −120 mV, two pulses go to −20 mV. P₁ lasts 100 ms. J is the negative of fast Iₙₐ at 0.38 ms in each pulse. Availability A combines h and j branches just before stimulation.'+' Pre-pulse A₁ = '+fmt(r.availability1,5)+'.</p>'+table1+
     '<p class="dim">'+'With zero recovery time there is no new jump. J₂ is a continuation of the first pulse. At voltages ≤ −50 mV, κ scales the h and j time constants, including those of their phosphorylated branches. One voltage does not determine recovery at every voltage.'+'</p>'+
     '<div class="actions">'+link('clamp','Measure at several voltages')+'</div>'
   return {model:'Reduced ORd · Double pulse',title,question:'How much current returns when recovery time and voltage change?',primary:blocks,results,status,exportRows:()=>[['J1_pA_pF',r.J1],['A1_pre',r.availability1],['interval_ms','A2_pre','J2_pA_pF','J2_over_J1'],...points.map(q=>[q.interval,q.availability,q.J2,q.ratio])]}
 }
 function pairs(p){
   const {tt,set,model,data,base}=sampleTable(p),a=data[p.first],b=data[p.second]
   const A=a.case_id,B=b.case_id
   const sep=set==='separation'
   const measured=(sep?(tt?['J1','J2','J3','J4']:['c','d','o','m']):tt?['J1','J2','J3']:['J1','J2','J3','D080']).map(k=>k+'_pA_per_pF')
   const withheld=measured.at(-1),cols=p.reveal?measured:measured.slice(0,-1)
   const nameOf=k=>k.replace('_pA_per_pF','').replace('_mS_per_uF',' (mS/µF)').replace('_mV',' (mV)').replace('_ms',' (ms)').replace('Nai_initial_mM','Initial [Na]ᵢ and [Na]ₛₛ (mM)').replace('kappa','κ').replace('delta','δ').replace('alpha','α')
   const labels=cols.map(nameOf),diff=k=>b[k]-a[k]
   const caseLabel='Fast current at test times'
   const chart=graph({bars:true,labels,title:caseLabel,xRange:[-.5,cols.length-.5],xName:'Measurement',yName:'J (pA/pF)',series:[a,b].map(row=>cols.map((k,i)=>[i,row[k]]))})
   const delta=100*(b.g/a.g-1)
   const max=Math.max(...cols.map(k=>Math.abs(diff(k))))
   const hint=({separation:'Compare S0 and S5. Three parameters were tuned to match c, d and o. Sample m at −32 mV was held out.',
     tt:'Compare T1 and T3. J₁ is similar and J₄ differs in magnitude. In T2, E exceeds +75 mV and J₄ changes sign.',
     recovery:'Compare O1 and O2. All three peaks coincide to six significant digits. D080, at 0.80 ms of P₁, and the width W distinguish kinetics.',
     ttrec:'Switch between T1, T2 and T3. Inspect the extra information in the third peak after a different conditioning voltage.'})[p.family]
   const status=a===b?'You selected the same case twice. Choose another one to see differences.':hint
   const expl=({separation:'Full endocardial ORd. After 1 s at −120 mV, c and d straddle the jump from −20 to +80 mV at 0.38 ms. After the 100 ms test and 12 ms of recovery at −110 mV, the voltage steps to −45, −32, and −10 mV. Samples m and o come from the last two steps, respectively.',
    recovery:'Full ORd, three steps to −20 mV after −120, −110 and −88 mV. J₁, J₂ and J₃ are peaks. W is the full width of J₁ at half maximum.',
    tt:'TT06 subsystem with fixed E. J₁ and J₄ straddle the jump from −20 to +75 mV. J₂ follows 11 ms at −110 mV. J₃ probes −46 mV after 1 s at −120 mV.',
    ttrec:'TT06 subsystem. Peaks are measured at −20 mV after 1,000 ms at −120 mV, 11 ms at −110 mV, and 1,200 ms at −84 mV.'})[p.family]
   const primary=keys(A+' · g = '+plain(a.g,5),B+' · g = '+plain(b.g,5)).replace('class="b"','class="b solid"')+fig(chart,'Shown in teaching order. J = −fast Iₙₐ, with sign.')+
     metrics(['Change in g',fmt(delta),'%'],['Largest visible |ΔJ|',sig(max),'pA/pF'],['Held out',nameOf(withheld),p.reveal?'shown':'hidden'])+
     note(status,a===b)
   const params=Object.keys(a).filter(k=>k!=='case_id'&&!measured.includes(k)&&(p.reveal||k!=='W_ms'))
   const row=k=>[nameOf(k),plain(a[k],8),plain(b[k],8),sig(diff(k))]
   const results='<h3>'+'Samples and unknowns'+'</h3><p>'+expl+'</p>'+
     table(['Current'+' (pA/pF)',A,B,'Δ'],cols.map(row))+table(['Variable',A,B,'Δ'],params.map(row))+
     '<p class="dim">'+'Δ = second cell minus first. g is relative. TT06 rows are numbered separately in each set.'+'</p>'+
     `<p><a href="${base}${model}.csv" download>${'Full table'} · CSV</a> · <a href="${base}CREDITS.md">${'Protocol and credits'}</a></p>`+
     (p.family==='separation'?'<p>'+'Revisit this idea in the reduced model. The two illustrative settings share E = 73 mV and were recalculated for isolated gates. They differ from S0 and S5.'+'</p><div class="actions">'+action('aliasA','Simulate g = 1')+action('aliasB','Simulate g ≈ 1.135')+'</div>':'')
   return {model:families[p.family],title:'Different cells, similar responses',question:'Hide the held-out measurement. What differences remain between the two cells?',primary,results,status,
     exportRows:()=>[['dataset',set,model],['source',base+'CREDITS.md'],['variable',A,B,'second_minus_first'],...[...cols,...params].map(k=>[k,a[k],b[k],diff(k)])]}
 }
 function voltage(p,id){
   const r=V.run(p), valid=r.fit&&r.converged&&!r.boundary
   const rank=id==='rank',sens=id==='sensitivity'
   const uncontrolled=!p.correct&&(p.delay!==0||p.offset!==0)
   const status=!r.fit&&r.labels.length>=r.keys.length?'Insufficient numerical rank. Estimate withheld.':
     !r.fit?'With three samples, the four-column Jacobian cannot have full column rank. Estimate withheld. Add sample m.':
     !r.converged?'The fit did not satisfy this solver’s stopping criteria. '+(r.boundary?'The final iterate also lies at a bound.':'Values are provisional.'):
     r.boundary?'The fit hits a bound. Estimate rejected.':
     r.ok?'The fit meets the margins in this simulation.':
     'The fit misses one or more simulated parameters.'
   const warning=status+' '+(r.mismatch.length?'The fit holds these changed parameters at nominal values'+' ('+r.mismatch.map(k=>kNames[k]).join(', ')+'). ':'')+(uncontrolled?'The fit ignores timing or voltage errors.':'')
   const label=k=>r.coincidentDE&&k==='d'?'d=e':k
   const ordered=a=>[...a].sort((a,b)=>a.step-b.step||a.actualT-b.actualT)
   const timing=r.coincidentDE?'At 20 µs, d and e coincide. One observation at 0.020 ms contributes one noise draw and one residual. The fit uses the time assigned to d.':p.design==='x19'&&p.delay>20?'Sample e precedes d. Labels retain their original meaning.':''
   const note1=note([warning.trim(),timing].filter(Boolean).join(' '),!r.ok||r.mismatch.length||uncontrolled||r.coincidentDE)
   const fitTitle=!r.fit?'Estimate withheld':valid?'Estimate and simulated truth':'Rejected final iteration'
   const params=table(['Parameter','True','Fit','Error magnitude','Margin','Local SD'],r.keys.map(k=>{
     const u=units[k]?' mV':' %',v=r.errors?r.errors[k]*(units[k]?1:100):null
     return [kNames[k]+(units[k]?' (mV)':''),plain(p[k],6),r.fit?plain(r.fit[k],6):'—',r.errors?[fmt(v,3)+u,v>margins[k]?'bad':'']:'—',plain(margins[k])+u,r.stderr?sig(r.stderr[k]):'—']
   }))
   const info='The margins apply to this exercise. Absolute error in mV or relative error in %. Local standard deviation (SD) is in parameter units and propagates only assumed random noise. Zero SD is compatible with systematic bias.'
   const fit='<h3>'+fitTitle+'</h3>'+params+'<p class="dim">'+info+'</p><p><a href="'+guide+'#precision">'+'Compare 2,048 noisy trials per design and noise level'+' →</a></p>'
   const more=table(['Step','V command','V actual','Duration (ms)','Samples'],r.steps.map((s,i)=>[i+1,plain(s.v),plain(s.actualV),plain(s.duration),ordered(s.samples).map(a=>label(a.label)).join(', ')||'—']))
   const readings=table(['J','Step','t (ms)','Actual t (ms)','Clean','Observed','Fit'],ordered(r.readings).map(q=>[label(q.label),q.step+1,plain(q.t),plain(q.actualT),fmt(q.clean,4),fmt(q.observed,4),fmt(q.predicted,4)]))
   const sequence=details('Voltage sequence and actual times','<p>'+'Equilibrium at −88 mV, then 1000 ms at −120 mV before the sequence. Times are relative to each step. Voltage in mV and J in pA/pF.'+'</p>'+more+readings,id==='clamp')
   const scores=metrics(['Rank',r.rank+' / '+r.keys.length],['Condition',sig(r.condition)],['RMS',sig(r.rms),'pA/pF'],['σ',sig(r.sigma),'pA/pF'])
   const legend='R estimates g, Δm, κ and Eₙₐ. F also fits α. X adds Δkₘ, sₘ and δ. Other coordinates remain at nominal values.'
   const note2='J = 75 g (Eₙₐ − V) m³ A. The reduced model holds Eₙₐ constant within each run and weights the phosphorylated and nonphosphorylated gating terms by 0.055 and 0.945, respectively. Eₙₐ reports an activity ratio only under ideal selectivity. Other currents, ion balances and amplifier response are omitted.'
   const help=details('Equations, fitting and perturbations',
     '<p>'+note2+'</p><p>'+legend+'</p><p>'+'GNa = 75 g mS/µF. Δm shifts m∞. κ scales the h and j time constants at V ≤ −50 mV, and α scales them above this threshold. The solver uses bounded damped least squares. RMS is the root mean square residual.</p><p>The solver allows up to 80 iterations. It accepts a sufficiently small scaled residual or projected gradient. If progress stalls, it also tests the undamped step on the free parameters. A small reduction in cost alone does not establish convergence. Other stopping criteria can give a different status for nearly identical fits. Parameter margins are a separate test.'+'</p><p>'+
     'Delay affects only x or d depending on protocol. In X, d and e share one observation at 20 µs. Above 20 µs, e precedes d. The voltage offset affects the test steps, including the step to −45 mV and the return to −20 mV after the jump. Recovery voltages remain unchanged. Correction uses true times and voltages, retaining noise.'+'</p><p>'+
     'σ uses a fixed nominal peak of 1303.50197793 pA/pF. Gaussian noise is generated by sample label via Box–Muller and x′ = 48271 x mod 2147483647, dropping 20 uniforms. The same seed preserves perturbations at retained labels. At coincidence only the draw for d is used.'+'</p><p><a href="sodium-assets/voltage.js">'+'Equations and fitting algorithm'+'</a></p>')
   const spectrum=r.singular.map((v,i)=>i>=r.labels.length?0:v)
   // Read the two sides of the jump independently of the nonlinear fit.
   const extraRows=[]
   let secant='',activation=''
   if(id==='clamp'){
     const c=r.readings.find(x=>x.label==='c'),d=r.readings.find(x=>x.label==='d')
     if(c&&d){
       const left=p.correct?c.actualV:c.v, right=p.correct?d.actualV:d.v
       const open=(c.observed-d.observed)/(right-left)
       const reversal=open>1e-8?left+c.observed/open:null
       const ideal=p.delay===0&&(!p.offset||p.correct)&&reversal!=null
       const explanation=reversal==null?'The estimated conductance is nonpositive or too small. E is omitted.':
         p.delay?'The delay between c and d lets gates evolve. The secant no longer measures the instantaneous slope, even when the dynamic fit uses the correct timing.':
         !ideal?'This calculation ignores the voltage offset and may bias E.':
         'With an instantaneous jump and known voltages, the negative of the slope estimates GNa · m³ · A. Finding GNa also requires the open fraction. Noise affects both estimates.'
       secant='<h3>'+'What c and d alone measure'+'</h3>'+
         metrics(['(c − d) / ΔV',fmt(open,5),'mS/µF'],['Secant E',fmt(reversal,4),'mV'],['GNa',fmt(75*p.g,4),'mS/µF'])+
         '<p>'+'Gopen = −ΔJ/ΔV because J = −Iₙₐ. For frozen gates, E = starting V + c/Gopen. GNa shows the simulated value for comparison.'+'</p>'+note(explanation,!ideal)
       extraRows.push(['secant_mS_per_uF','secant_E_mV','instantaneous_and_calibrated','true_GNa_mS_per_uF'],[open,reversal,ideal,75*p.g])
     }
     const mInf=(v,a,b)=>1/(1+Math.exp(-(v+39.57-a)/(9.871+b)))
     const curve=Array.from({length:121},(_,i)=>[i-100,mInf(i-100,0,0),mInf(i-100,p.dM,p.kM)])
     const title='Steady-state activation'
     activation=details(title,keys('Nominal','Simulated')+
       fig(graph({series:[1,2].map(j=>curve.map(a=>[a[0],a[j]])),xRange:[-100,20],yRange:[0,1],yName:'m∞',xName:'V (mV)',title,short:true}),
       'V½ = −39.57 mV + Δm. The slope denominator is 9.871 mV + Δkₘ. Varying sₘ changes the time to equilibrium. Both curves coincide for zero Δm and Δkₘ.'))
     extraRows.push(['V_mV','m_inf_nominal','m_inf_simulated'],...curve)
   }
   let title,question,primary,results,sweep=[]
   if(rank){
     title='Which parameters can these samples distinguish?'
     question='Compare three and four samples. Inspect the numerical rank and condition number of the scaled Jacobian.'
     const heat=table(['J',...r.keys.map(k=>kNames[k])],r.jacobian.map((row,i)=>[label(r.labels[i]),...row.map(x=>[Math.abs(x)<.0005?'≈0':plain(x,3),Math.abs(x)<.0005?'':(x<0?'neg':'pos')+(Math.abs(x)<.5?1:Math.abs(x)<2?2:3)])]),'Scaled Jacobian','heat')
     primary=opts(p,'design',{ideal3:'3 samples',ideal4:'4 samples',x19:'X · 19 scheduled'})+scores+note1+
       '<h3 class="spaced">'+'Scaled Jacobian'+'</h3>'+heat+'<p class="dim">'+'Blue means an increase, orange a decrease. Shading separates absolute values below 0.5, 0.5 to 2, and 2 or above. Each column represents one fitted parameter.'+'</p>'
     const singular=table(['i',...r.singular.map((_,j)=>j+1)],[['σᵢ',...spectrum.map(sig)]])
     results='<h3>'+'Singular values'+'</h3>'+singular+'<p>'+'For three samples and four unknowns, the column spectrum includes the additional null-space zero. Singular values above 10⁻⁷ contribute to rank. When the scaled Jacobian has full column rank, the condition number is the ratio of the largest to the smallest singular value. Otherwise, the simulator reports ∞. Each column is scaled by the nominal margin (0.05, 1, 0.1, 2, 0.1, 0.5, 0.1, 1), then divided by 13.0350197793 pA/pF. The matrix is evaluated at the last fit or, for three samples, at the simulated four unknowns.'+'</p>'+note('Full rank cannot guarantee global uniqueness. If the amplitude of m is free, replacing m by c·m and g by g/c³ preserves the current at every instant.')+fit+sequence+help
   }else if(sens){
     title='How much does one microsecond matter?'
     question='Compare Eₙₐ errors when the fit uses nominal versus actual sampling times and voltages. Set the voltage offset to zero to isolate the effect of delay.'
     const delays=[...new Set([0,1,2,3,4,5,6,8,10,12,15,20,25,30,35,40,45,50,p.delay])].sort((a,b)=>a-b)
     if(r.fit)for(const d of delays){
       const trials=[false,true].map(correct=>V.run({...p,delay:d,correct}))
       sweep.push([d,...trials.map(q=>q.converged&&!q.boundary?q.errors.E:null)])
     }
     const y='Error |ΔEₙₐ| (mV)'
     const chart=sweep.length?keys('Uncorrected','Actual time and voltage')+fig(graph({series:[1,2].map(j=>sweep.map(t=>[t[0],t[j]])),xRange:[0,50],level:2,yName:y,xName:'Delay (µs)',title,markers:[[p.delay,p.delay+' µs']]}),'Gaps denote rejected fits. The Eₙₐ margin is 2 mV. Lines connect simulated delays.'):''
     primary=chart+scores+note1
     results=fit+note('In R, delay sample x by 5 µs and inspect the residual. Then turn on correction. A near-zero residual can coexist with a large Eₙₐ error. In protocols that include sample d, the voltage steps from −20 to +80 mV. When Eₙₐ = 80 mV and the voltage offset is zero, zero current at d can mask a sampling delay.')+
       (sweep.length?details('Time sweep',table(['Delay (µs)','Uncorrected error (mV)','Corrected error (mV)'],sweep.map(([t,a,b])=>[t,sig(a),sig(b)]))):'')+
       sequence+help+'<div class="actions">'+link('rank','Inspect rank')+'</div>'
   }else{
     title='Separate conductance from driving force'
     question='Measure fast current J = −Iₙₐ at different voltages. Compare the fit with the parameters used to generate the samples.'
     const chart='<div class="key"><span><i></i>J (pA/pF)</span><span><i class="point"></i>'+'Sample'+'</span></div>'+fig(clamp(r),'Actual voltage in mV above. Time shown in ms below, up to 1.3 ms from each step. Time scales differ between panels. // marks a hold or interval omitted from the plot.')
     primary=chart+scores+note1
     results=fit+secant+'<p>'+legend+'</p><p>'+note2+'</p>'+activation+sequence+
       '<div class="actions">'+link('sensitivity','Test errors')+link('rank','Inspect rank')+'</div>'+help
   }
   return {model:'Reduced ORd · Model '+r.law+' · '+r.labels.length+' samples',title,question,primary,results,status:warning+' '+timing,exportRows:()=>[
     ['model','ORd_fast_only','phosphorylation_weight',.055],['rank',r.rank,'condition',r.condition,'rms_pA_pF',r.rms,'sigma_pA_pF',r.sigma],
     ['observation_count',r.labels.length,'coincident_d_e',r.coincidentDE,'merged_label',r.coincidentDE?'d':''],['converged',r.converged,'at_bound',r.boundary,'meets_margins',r.ok,'mismatch',r.mismatch.join(' ')],
     ['parameter','truth','last_fit','error_fraction_or_mV','sd_native'],...r.keys.map(k=>[k,p[k],r.fit?.[k],r.errors?.[k],r.stderr?.[k]]),
     ['step','command_mV','actual_mV','duration_ms'],...r.steps.map((s,i)=>[i+1,s.v,s.actualV,s.duration]),
     ['label','step','t_ms','actual_t_ms','clean_pA_pF','observed_pA_pF','last_fit_pA_pF'],...ordered(r.readings).map(q=>[q.label,q.step+1,q.t,q.actualT,q.clean,q.observed,q.predicted]),
     ['singular_values',...spectrum],['scaled_jacobian',...r.keys],...r.jacobian.map((row,i)=>[r.labels[i],...row]),
     ...extraRows,
     ...(sweep.length?[['delay_us','E_abs_error_uncorrected_mV','E_abs_error_corrected_mV'],...sweep]:[])
   ]}
 }
 function render(id,p){return id==='pacing'?pacing(p):id==='recovery'?recovery(p):id==='pairs'?pairs(p):voltage(p,id)}
 window.NaExperiments={plain,settings,pairSettings,group,controls,render}
})()
