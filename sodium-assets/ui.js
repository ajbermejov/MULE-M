/* No network, storage or remote logging. Synthetic experiments only. */
;(() => {
 'use strict'
 const $=s=>document.querySelector(s)
 const {plain,settings,pairSettings,group,controls,render}=NaExperiments
 const pages=[...document.querySelectorAll('[data-panel]')]
 const ids=pages.map(a=>a.dataset.panel)
 const state=settings()
 let id='pacing',current,job,resize,lastWidth=0
 const params=()=>state[group(id)]
 const root=$('#settings'),notice=$('#feedback'),csv=$('#csv')
 function clearSeedHint(){
   const seed=$('#f-seed')
   if(seed?.getAttribute('aria-describedby')==='feedback')seed.removeAttribute('aria-describedby')
 }
 function error(message){
   clearSeedHint()
   $('#live').textContent=''
   notice.hidden=false
   notice.textContent=message
   csv.disabled=true
   current=null
   $('#primary').replaceChildren()
   $('#results').replaceChildren()
 }
 function paint(){
   clearTimeout(job)
   try{
     const shown=new Map([...document.querySelectorAll('#results details')].map(e=>[e.querySelector('summary').textContent,e.open]))
     const first=document.activeElement,active=first?.closest('#primary')?first:null
     const m=render(id,params())
     for(const k of ['model','question'])$('#'+k).textContent=m[k]
     $('#heading').textContent=m.title
     $('#primary').innerHTML=m.primary
     $('#results').innerHTML=m.results
     for(const el of document.querySelectorAll('#results details')){
       const label=el.querySelector('summary').textContent
       if(shown.has(label))el.open=shown.get(label)
     }
     if(active?.dataset.option){
       const el=[...document.querySelectorAll('#primary button')].find(q=>q.dataset.value===active.dataset.value&&q.dataset.option===active.dataset.option)
       el?.focus({preventScroll:true})
     }
     current=m
     lastWidth=$('.sheet').clientWidth
     $('#live').textContent=m.status
     clearSeedHint()
     notice.hidden=true
     notice.textContent=''
     csv.disabled=false
   }catch(e){
     console.error(e)
     error('The calculation failed. Check the parameters or select Reset.')
   }
 }
 function update(rebuild=true){
   if(rebuild){
     const key=root.contains(document.activeElement)?document.activeElement.id:null
     root.innerHTML=controls(id,params())
     if(key){
       const focus=document.getElementById(key)
       if(focus?.closest('details'))focus.closest('details').open=true
       focus?.focus({preventScroll:true})
     }
   }
   paint()
 }
 function navigate(initial=false){
   const fragment=location.hash.slice(1)
   if(!initial&&!ids.includes(fragment)&&fragment!=='')return
   id=ids.includes(fragment)?fragment:'pacing'
   for(const a of pages){
     if(a.dataset.panel===id)a.setAttribute('aria-current','page')
     else a.removeAttribute('aria-current')
   }
   update()
   if(!initial){
     $('#heading').focus({preventScroll:true})
     if($('.sections').getBoundingClientRect().top<0) $('.sections').scrollIntoView()
   }
 }
 // Browser defaults for step="any" vary. Move to the next grid point in the requested direction.
 function setTick(f,index){
   const step=Number(f.dataset.increment)
   f.step=f.dataset.increment
   f.value=(Number(f.min)+index*step).toFixed(10)
 }
 root.addEventListener('keydown',e=>{
   const f=e.target
   if(f.type!=='range'||f.step!=='any')return
   const dir={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key]
   if(!dir)return
   e.preventDefault()
   const pos=(f.valueAsNumber-Number(f.min))/Number(f.dataset.increment)
   setTick(f,dir>0?Math.floor(pos)+1:Math.ceil(pos)-1)
   for(const kind of ['input','change'])f.dispatchEvent(new Event(kind,{bubbles:true}))
 })
 function changeInput(e){
   const f=e.target,k=f.dataset.key
   if(!k)return
   const p=params()
   if(f.type==='range'){
     if(f.step==='any'&&Math.abs(f.valueAsNumber-p[k])>1e-12)setTick(f,Math.round((f.valueAsNumber-Number(f.min))/Number(f.dataset.increment)))
     if(e.type==='change'&&p[k]===f.valueAsNumber){if(csv.disabled)paint();return}
     p[k]=f.valueAsNumber
     $('#o-'+k).textContent=plain(p[k],6)+' '+f.dataset.unit
     clearTimeout(job)
     csv.disabled=true
     job=setTimeout(paint,id==='pacing'?70:24)
     return
   }
   if(e.type!=='change')return
   if(f.type==='number'){
     if(!f.validity.valid||!Number.isInteger(f.valueAsNumber)){
       f.value=p[k]
       notice.textContent='Enter an integer seed from 1 to 2147483646. The prior seed is retained.'
       notice.hidden=false
       f.setAttribute('aria-describedby','feedback')
       return
     }
     p[k]=f.valueAsNumber
   }else if(k==='pair')state.pacing=pairSettings(f.value)
   else if(k==='family')Object.assign(p,{family:f.value,first:0,second:f.value==='separation'?5:f.value==='tt'?2:1,reveal:true})
   else if(k==='first'||k==='second')p[k]=Number(f.value)
   else p[k]=f.type==='checkbox'?f.checked:f.value
   update(['design','pair','family'].includes(k))
 }
 root.addEventListener('change',changeInput)
 root.addEventListener('input',changeInput)
 function reset(){
   const key=group(id)
   state[key]=settings()[key]
   update()
   if(current)$('#live').textContent='Settings reset. '+current.status
 }
 $('#reset').onclick=reset
 document.addEventListener('click',event=>{
   const button=event.target.closest('button')
   if(!button)return
   const p=params(),{action,option,value}=button.dataset
   if(option){
     p[option]=value
     if(option==='design')update()
     else paint()
     return
   }
   if(!action)return
   switch(action){
    case 'early':p.interval=180;break
    case 'late':p.interval=480;break
    case 'similar':state.pacing={...pairSettings('M'),interval:374};break
    case 'matched':state.pacing={...pairSettings('M'),interval:374,amplitude:36.775449464068515};break
    case 'kinetics':state.vc={...settings().vc,design:'f5',tm:.90};break
    case 'twins':state.pacing={...pairSettings('M'),interval:526,g1:3.79,g2:4.53,k:.94,amplitude:38.5};break
    case 'latePeak':state.pacing={...pairSettings('AB'),g1:3.5,amplitude:26.5,zoom:'s1'};break
    case 'lateCross':state.pacing={...pairSettings('AB'),g1:3.9,amplitude:26,zoom:'s1'};break
    case 'coincident':state.vc={...settings().vc,design:'x19',delay:20,correct:true,noise:1};break
    case 'highError':state.vc={...settings().vc,design:'ideal4',delay:20,correct:true,noise:1,seed:139442824};break
    case 'xA':state.vc={...settings().vc,design:'x19',g:.7,dM:2.5,kappa:1.4,E:60,alpha:.8,tm:1.05,delta:-3};break
    case 'xB':state.vc={...settings().vc,design:'x19',g:1.05,dM:3.9,kappa:1.31,E:60,alpha:.7,kM:.72,tm:1.17,delta:-2.9};break
    case 'short':p.interval=12;break
    case 'mid':p.interval=60;break
    case 'slow':p.kappa=1.4;break
    case 'next':p.seed=p.seed===2147483646?1:p.seed+1;break
    case 'bias':state.vc={...settings().vc,delay:5};break
    case 'noise':p.noise=1;break
    case 'pairS':state.pairs=settings().pairs;break
    case 'pairO':state.pairs={family:'recovery',first:0,second:1,reveal:true};break
    case 'pairT':state.pairs={family:'tt',first:0,second:2,reveal:true};break
    case 'aliasA':
    case 'aliasB':
      state.vc={...settings().vc,design:'ideal4',E:73,...(action==='aliasA'?{}:{g:1.1346344459991009,dM:3,kappa:1.0715424629314112})}
      location.hash='clamp'
      return
    default:return
   }
   update()
   const replacement=[...root.querySelectorAll('button')].find(q=>q.dataset.action===action)
   replacement?.focus({preventScroll:true})
 })
 function serialize(x){
   if(x==null)return ''
   const s=String(x)
   return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
 }
 csv.onclick=()=>{
   if(!current||csv.disabled)return
   const p=params()
   const input=Object.entries(p).filter(([k])=>id==='recovery'?!(Object.hasOwn({design:1,noise:1,delay:1,seed:1,offset:1,correct:1},k)):group(id)!=='vc'||!['interval','voltage'].includes(k))
   const isTable=id==='pairs'
   const model=id==='pacing'?'BR77':isTable&&p.family.startsWith('tt')?'TT06':'ORd'
   const role=model==='BR77'?'Current clamp with paired stimuli':
     model==='TT06'?'Tabulated fast sodium subsystem under voltage clamp':
     isTable?'Tabulated full endocardial model under voltage clamp':'Reduced fast sodium model under voltage clamp'
   const changes=model==='BR77'?'Conditioning and kinetic variants with omitted-pulse controls. Hold each stim_uA_cm2 value from time_ms up to the next sample (right-continuous stimulus).':
     model==='TT06'?'Isolated fast current with prescribed voltage and sodium reversal potential.':
     isTable?'Prescribed voltage with dynamic concentrations and case-specific parameters.':
     'Isolated fast current with fixed sodium reversal potential and phosphorylation weight.'
   const rows=[['MULE-M','sodium/2',id],['type','synthetic','nonclinical'],
     ['software','MULE-M','1.21.6','scientific website','1.14.6'],
     ['model_used',model],
     ['model_role',role],
     ['online_credits','https://mule-m.org/sodium.html#credits'],
     ['sources','sodium.html#credits','sodium-assets/separation/CREDITS.md','sodium-assets/recovery/CREDITS.md'],
     ['attribution','Beeler & Reuter 1977 / CellML by Catherine Lloyd / curated by Penny Noble','O’Hara et al. 2011 / Steven Niederer','ten Tusscher & Panfilov 2006 / Penny Noble'],
     ['covered_models','ORd e65b98c','TT06 5dc42395','https://creativecommons.org/licenses/by/3.0/','BR77 cb090c96 (reference)'],
     ['BR77','https://doi.org/10.1113/jphysiol.1977.sp011853','https://models.cellml.org/e/c1/beeler_reuter_1977.cellml/license_citation','cb090c96','Reconstruction of the action potential of ventricular myocardial fibres'],
     ['CellML_titles','The ORd human ventricular action potential model','Alternans and spiral breakup in a human ventricular tissue model'],
     ['repository','Physiome Model Repository','https://doi.org/10.1093/bioinformatics/btn390'],
     ['ORd','https://doi.org/10.1371/journal.pcbi.1002061','https://models.cellml.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml'],
     ['TT06','https://doi.org/10.1152/ajpheart.00109.2006','https://models.cellml.org/workspace/tentusscher_panfilov_2006/file/5dc42395eef6044fe766786f7bff197dea355eb3/ten_tusscher_model_2006_IK1Ko_epi_units.cellml'],
     ['adaptations',changes],
     ['units','ms','mV','delay_us','noise_percent'],['setting','value'],...input,[],...current.exportRows()]
   const text=rows.map(row=>row.map(serialize).join(',')).join('\r\n')+'\r\n'
   const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'}))
   const a=document.createElement('a')
   a.href=url;a.download='MULE-M-sodium-'+id+'.csv'
   document.body.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(url),2000)
   window.csvSource.record($('#csvRecord'),a.download,'\ufeff'+text,{page:'sodium.html',experiment:id,format:'sodium/2',model})
   $('#live').textContent='CSV generated locally.'
 }
 window.addEventListener('hashchange',()=>navigate())
 window.addEventListener('resize',()=>{
   clearTimeout(resize)
   resize=setTimeout(()=>{if(lastWidth!==$('.sheet').clientWidth)paint()},130)
 })
 navigate(true)
 if(location.hash==='#credits')$('#credits').open=true
 window.addEventListener('hashchange',()=>{if(location.hash==='#credits')$('#credits').open=true})
})()
