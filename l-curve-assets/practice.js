/* MULE-M | Noise and the L-curve */
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const es=document.documentElement.lang==='es', tr=(a,b)=>es?b:a;
  const {experiment,absolute,N,unit}=window.Annulus;
  const {plotCurve,profile,errors}=window.Plots;
  const locale=$('locale').getAttribute('href');
  const label=(id,value)=>{$(id).textContent=value;};
  const dec=(v,n=1)=>v.toFixed(n).replace('.',es?',':'.').replace(/^-0([,.]0+)?$/,'0$1').replace('-','−');
  const fmt=v=>{
    if(v==null)return '—';
    if(v===0)return '0';
    if(v>=0.001&&v<1000)return dec(v,Math.max(0,3-Math.floor(Math.log10(v))));
    const [base,exp]=v.toExponential(2).split('e');
    return base.replace('.',es?',':'.')+'·10'+[...String(+exp)].map(d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
  };
  const error=p=>p&&Math.sqrt(p.D)*100;
  const pct=p=>p?(error(p)===0?'0':error(p)<0.01?fmt(error(p)):dec(error(p),error(p)>=100?1:2))+' %':'—';
  let m,p,lambda,seed,snr,silent,zoom,revealed,saved,j;
  function reset(readUrl=false){
    const args=new URLSearchParams(readUrl?location.search:'');
    function read(name,min,max,base,int=true){
      const v=Number(args.get(name));
      return args.get(name)&&Number.isFinite(v)&&v>=min&&v<=max&&(!int||Number.isInteger(v))?v:base;
    }
    function readL(name,base){
      const v=read(name,0,absolute(2),base,false);
      return v===0||v>=absolute(-16)?v:base;
    }
    lambda=readL('lambda',absolute(-2.87));
    seed=read('seed',1,9999,12);snr=read('snr',0,50,20);
    silent=read('exact',0,1,0)===1;zoom=!read('full',0,1,0);
    j=read('j',0,32,7);revealed=!!read('show',0,1,0);
    saved=revealed?readL('saved',lambda):null;
    $('snr').value=snr;$('silent').checked=silent;
    refresh();
  }
  function url(){
    const args=new URLSearchParams({seed,snr,lambda,j,full:+!zoom,exact:+silent,show:+revealed});
    if(revealed)args.set('saved',saved);
    $('locale').href=locale+'?'+args;
  }
  function refresh(){
    m=experiment(silent?null:snr,seed);
    $('seed').value=seed;
    $('snr').disabled=$('newNoise').disabled=silent;
    $('focus').disabled=$('useL').disabled=!m.corner;
    label('snrVal',silent?'∞ dB':snr+' dB');
    $('snr').setAttribute('aria-valuetext',silent?tr('No noise','Sin ruido'):snr+' dB');
    $('triangle').hidden=!m.corner;
    if(m.corner){
      for(const [name,q] of [['a',m.corner],['b',m.end]]){
        label(name+'Lambda',fmt(q.lambda));label(name+'Rho',dec(q.rho,4));label(name+'Eta',dec(q.eta,4));
      }
      const dx=m.end.rho-m.corner.rho,dy=m.corner.eta-m.end.eta;
      label('slope',tr('Drop / run','Descenso / avance')+' ≈ '+dec(dy,4)+' / '+dec(dx,4)+' ≈ '+dec(dy/dx,4)+'  →  β ≈ '+dec(m.beta,2)+'°');
    }
    label('corner',fmt(m.corner?.lambda));
    label('beta',m.beta===null?'—':dec(m.beta,2)+'°');
    draw();
  }
  function compare(){
    const pred=m.at(saved);
    for(const [key,q] of [['saved',pred],['chosen',p],['corner',m.corner],['best',m.best]]){
      label(key+'L',fmt(q?.lambda));label(key+'E',pct(q));
    }
    const diff=Math.max(0,error(p)-error(m.best));
    label('feedback',m.snr===null?
      tr('With exact data, λ = 0 recovers the source. Its zero residual lies outside the logarithmic plot.','Con datos exactos, λ = 0 recupera la fuente. Su residuo nulo queda fuera de la gráfica logarítmica.'):
      diff<0.005?tr('Your current error is within 0.005 percentage points of the minimum.','Tu error actual coincide con el mínimo con una tolerancia de 0,005 puntos porcentuales.'):
      tr('Your current error exceeds the minimum by '+dec(diff,2)+' percentage points. '+(lambda<m.best.lambda?'Try a larger λ.':'Try a smaller λ.'),
         'Tu error supera al mínimo en '+dec(diff,2)+' puntos porcentuales. '+(lambda<m.best.lambda?'Prueba una λ mayor.':'Prueba una λ menor.')));
    label('errorText',tr('Select a point to change λ. Both axes are logarithmic. The limit λ = 0 is not plotted.','Elige un punto para cambiar λ. Ambos ejes son logarítmicos. El límite λ = 0 no se representa.'));
    errors(m,p);
  }
  function probe(){
    label('angle',dec(j*360/N)+'°');
    $('probe').setAttribute('aria-valuetext',$('angle').textContent);$('probe').value=j;
    for(const [name,v] of [['readX',p.x[j]],['readY',m.y[j]],['readT',m.truth[j]]])
      label(name,name==='readT'&&!revealed?'':dec(v,Math.abs(v)>=10?1:3));
    profile(m,p,revealed,j);
    url();
  }
  function draw(){
    p=m.at(lambda,true);
    const focus=!!(zoom&&m.corner);
    $('lambda').value=lambda===0?-16.001:p.t;
    label('lVal',fmt(lambda));
    $('lambda').setAttribute('aria-valuetext',fmt(lambda));
    $('focus').setAttribute('aria-pressed',String(focus));$('all').setAttribute('aria-pressed',String(!focus));
    $('reveal').setAttribute('aria-pressed',String(revealed));
    label('reveal',revealed?tr('Hide source','Ocultar fuente'):tr('Reveal source','Ver fuente'));
    $('task').hidden=revealed;$('comparison').hidden=!revealed;
    for(const e of document.querySelectorAll('.showTruth'))e.hidden=!revealed;
    for(const e of document.querySelectorAll('.key .cor,.key .sec'))e.hidden=!m.corner;
    for(const e of document.querySelectorAll('.key .opt'))e.hidden=!revealed||m.best.lambda===0;
    label('res',fmt(p.R));label('pen',fmt(p.P));
    const visible=plotCurve(m,p,focus,revealed);
    const context=!m.corner?tr('No positive interior corner was found. β is undefined.','No se encontró una esquina interior positiva. β queda sin definir.'):
      m.peaks.length>1?tr(m.peaks.length+' positive peaks. β uses the largest signed curvature.',m.peaks.length+' picos positivos. β usa el de mayor curvatura con signo.'):
      tr('β depends on the curve. Moving λ alone leaves the angle unchanged.','β depende de la curva. Mover solo λ deja el ángulo sin cambios.');
    const extra=lambda===0?tr('λ = 0 gives R = 0, outside the log scale. ','Con λ = 0, R = 0 queda fuera de la escala logarítmica. '):
      visible?'':tr('Your λ is outside this view. Select Full curve. ','Tu λ queda fuera de la vista. Elige Curva completa. ');
    label('explain',extra+context);
    probe();
    if(revealed)compare();
  }
  function choose(v){if(v!==null){lambda=v;draw();}}
  function reveal(){
    revealed=!revealed;
    saved=revealed?lambda:null;
    draw();
    label('status',revealed?tr('Source shown. Relative error ','Fuente visible. Error relativo ')+pct(p):tr('Source hidden.','Fuente oculta.'));
  }
  const listen=(id,event,fn)=>$(id).addEventListener(event,fn);
  const click=(id,fn)=>listen(id,'click',fn);
  click('reveal',reveal);
  click('check',()=>{reveal();$('comparison').focus();});
  click('restore',()=>choose(saved));
  click('useL',()=>{zoom=true;choose(m.corner?.lambda??null);});
  click('useEnd',()=>{zoom=true;choose(m.end?.lambda??null);});
  click('optimum',()=>choose(m.best.lambda));
  click('focus',()=>{zoom=true;draw();});
  click('all',()=>{zoom=false;draw();});
  click('reset',()=>{reset();label('status',tr('Default settings restored.','Valores iniciales restaurados.'));});
  listen('lambda','keydown',e=>{
    const delta=({ArrowLeft:-.05,ArrowRight:.05,PageDown:-1,PageUp:1})[e.key];
    if(delta==null||e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    let t=lambda===0?(delta>0?-16:-17):p.t+delta;
    choose(t<-16?0:absolute(Math.min(t,2)));
  });
  listen('lambda','input',()=>{const t=+$('lambda').value;choose(t<-16?0:absolute(t));});
  listen('probe','input',()=>{j=+$('probe').value;probe();});
  listen('snr','input',()=>{snr=+$('snr').value;refresh();});
  listen('silent','change',()=>{silent=$('silent').checked;refresh();});
  click('newNoise',()=>{
    seed=1+seed%9999;
    refresh();
    label('status',tr('New noise sample. Seed ','Nueva muestra de ruido. Semilla ')+seed);
  });
  listen('seed','change',()=>{
    if(!$('seed').checkValidity()){$('seed').reportValidity();return;}
    seed=+$('seed').value;refresh();
  });
  listen('seed','keydown',e=>{if(e.key==='Enter')$('seed').blur();});
  for(const [id,value] of [['ten',10],['thirty',30],['weak',20],['exact',null]]){
    click(id,()=>{
      silent=value===null;
      if(!silent)snr=value;
      if(id==='weak'){lambda=absolute(-5);zoom=false;}else zoom=true;
      $('snr').value=snr;$('silent').checked=silent;refresh();
      $('lambda').focus({preventScroll:true});
      document.querySelector('.settings').scrollIntoView({block:'start'});
    });
  }
  function handle(id,fn){
    const svg=$(id);
    function pick(e){
      if(!svg.pick)return;
      const r=svg.getBoundingClientRect();
      fn(svg.pick(e.clientX-r.left-svg.clientLeft,e.clientY-r.top-svg.clientTop));
    }
    listen(id,'pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      svg.setPointerCapture(e.pointerId);pick(e);
    });
    listen(id,'pointermove',e=>{if(svg.hasPointerCapture(e.pointerId))pick(e);});
    listen(id,'click',e=>{if(e.detail===0)pick(e);});
  }
  for(const id of ['rings','profiles'])handle(id,value=>{j=value;probe();});
  for(const id of ['curve','errorPlot'])handle(id,choose);
  function csv(profiles){
    const data=[],name=profiles?'profiles':'curve';
    const meta=['annulus_1',seed,silent?'no_noise':snr,unit,lambda,m.corner?.lambda,m.end?.lambda,m.beta,m.best.lambda,saved];
    const head=['model','seed','snr_db','sigma1_squared','chosen_lambda','corner_lambda','secant_lambda','beta_deg','best_lambda','prediction_lambda'];
    if(profiles){
      data.push([...head,'index','angle_deg','source','outer_clean','outer_y','inner_estimate']);
      m.y.forEach((v,i)=>data.push([...meta,i,360*i/N,m.truth[i],m.clean[i],v,p.x[i]]));
    }else{
      data.push([...head,'point','lambda','log10_lambda_relative','R','P','log10_R','log10_P','signed_kappa','squared_relative_error','relative_error_percent']);
      const row=(tag,v)=>{if(v)data.push([...meta,tag,v.lambda,v.t,v.R,v.P,v.rho,v.eta,v.kappa,v.D,error(v)]);};
      m.grid.forEach(v=>row('grid',v));
      row('selected',p);row('corner',m.corner);row('secant',m.end);row('minimum',m.best);
      if(saved!==null)row('prediction',m.at(saved));
      for(const q of m.peaks)if(q!==m.corner)row('secondary',q);
    }
    const href=URL.createObjectURL(new Blob([data.map(row=>row.join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.download='MULE-M_'+name+'_s'+seed+'_'+(silent?'exact':snr+'dB')+'.csv';
    link.href=href;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),3000);
  }
  click('export',()=>csv(false));click('signals',()=>csv(true));
  reset(true);
  const observer=new ResizeObserver(()=>draw());
  for(const id of ['curve','profiles','rings','errorPlot'])observer.observe($(id));
  window.addEventListener('beforeprint',draw);
})();
