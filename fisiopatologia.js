'use strict';
(()=>{
const $=id=>document.getElementById(id);
const {leads,ranges,initial,compute}=STModel;
const colors=['#15579d','#bd4312','#00715e'],dash=['6 4','','2 4'];
const names={amp:['Amplitud A','Amplitude A',' µV'],theta:['Ángulo frontal θ','Frontal angle θ','°'],beta:['Inclinación anterior β','Anterior tilt β','°'],f:['Componente diastólico','Diastolic share',' %'],recovery:['Recuperación','Recovery',' %']};
const english=()=>new URLSearchParams(location.search).get('lang')==='en';
let en=english(),p={...initial},lead=1,zoom=false,offset=20,show=[true,true,true],data=[];
let oppositeTheta=null;
const tr=(a,b)=>en?b:a;
const textNodes=Array.from(document.querySelectorAll('[data-en]'),el=>[el,el.textContent]);
function rounded(n,d=0){
  const k=10**d;
  const x=Math.abs(n)*k;
  const tolerance=8*Number.EPSILON*400*k;
  return Math.sign(n)*Math.round(x+tolerance)/k;
}
const fmt=(n,d=0)=>{
  const v=rounded(n,d);
  return (v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(d).replace('.',en?'.':',');
};
const pressed=(btn,value)=>btn.setAttribute('aria-pressed',String(value));
const buttons=id=>Array.from($(id).querySelectorAll('button'));
const svgText=(x,y,t,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>';
const line=(x,y,X,Y,s='#c7d6e0',w=1,pattern='')=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+s+'" stroke-width="'+w+'" stroke-dasharray="'+pattern+'"/>';
const rect=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>';
const name=i=>tr('Derivación ','Lead ')+leads[i];
function settings(){
  for(const [key,[lo,hi,step]] of Object.entries(ranges)){
    const row=document.createElement('div');
    row.innerHTML='<label for="'+key+'"></label><output id="out-'+key+'" for="'+key+'" aria-hidden="true"></output>';
    const input=document.createElement('input');
    Object.assign(input,{type:'range',autocomplete:'off',id:key,min:lo,max:hi,step,value:p[key]});
    input.oninput=()=>{if(key==='theta')oppositeTheta=null;p[key]=Number(input.value);refresh()};
    $('params').append(row,input);
  }
  for(const [i,l] of leads.entries()){
    const b=document.createElement('button');
    b.innerHTML='<span></span><b>'+l+'</b><svg aria-hidden="true"></svg>';
    b.onclick=e=>{
      lead=i;refresh();
      if(e.detail>0&&matchMedia('(max-width: 650px)').matches)document.querySelector('.plot').scrollIntoView({block:'start'});
    };
    $('leads').append(b);
  }
  buttons('view').forEach((el,i)=>el.onclick=()=>{zoom=!!i;refresh()});
  buttons('times').forEach((el,i)=>el.onclick=()=>{offset=i*20;refresh()});
  buttons('legend').forEach((el,i)=>el.onclick=()=>{
    if(show[i]&&show.filter(Boolean).length===1) return;
    show[i]=!show[i];refresh();
  });
  $('phase').onchange=$('align').onchange=refresh;
  $('reverse').onclick=()=>{
    const before=p.theta;
    p.theta=oppositeTheta??(before>0?before-180:before+180);
    oppositeTheta=before;
    p.beta=-p.beta;
    refresh();
  };
  $('reset').onclick=()=>{oppositeTheta=null;p={...initial};lead=1;zoom=false;offset=20;show=[true,true,true];$('phase').selectedIndex=0;$('align').checked=false;refresh()};
  $('lang').onclick=()=>{
    en=!en;
    try{
      const url=new URL(location.href);
      url.searchParams.set('lang',en?'en':'es');
      history.replaceState(history.state,'',url.href);
    }catch{}
    language();
  };
  $('csv').onclick=csv;
  $('ecg').onclick=e=>{
    const el=$('ecg'),{left,width}=el.getBoundingClientRect();
    const [a,b]=zoom?[50,155]:[-220,380],value=a+(e.clientX-left-48)/(width-65)*(b-a);
    if(value>=45 && value<=135){ offset=Math.max(0,Math.min(3,Math.round((value-60)/20)))*20;refresh() }
  };
  document.querySelector('a[href="#method"]').onclick=openMethod;
  window.addEventListener('popstate',restoreView);
  window.addEventListener('hashchange',restoreView);
  window.addEventListener('pageshow',restoreView);
}
function openMethod(){
  $('model').open=true;
}
function restoreView(){
  const next=english();
  if(next!==en){en=next;language()}
  if(location.hash==='#method')openMethod();
}
function language(){
  const lng=en?'en':'es';
  document.documentElement.lang=lng;
  for(const [el,es] of textNodes)el.textContent=tr(es,el.dataset.en);
  $('lang').textContent=tr('English','Español');$('lang').lang=tr('en','es');
  document.title=tr('Laboratorio ST','ST teaching lab')+' | MULE-M 1.7.0';
  for(const key of Object.keys(names))$('params').querySelector('label[for="'+key+'"]').textContent=names[key][+en];
  for(const key of ['staff','research','home','back'])$(key).href=(key==='home'||key==='back'?'index.html':'staff/index.html')+'?lang='+lng;
  refresh();
}
function dial(){
  const xy=(d,len)=>[Math.cos(d*Math.PI/180)*len,Math.sin(d*Math.PI/180)*len];
  let h='<circle r="54" fill="none" stroke="#b8cbdb"/>';
  [0,60,120,-150,-30,90].forEach((d,i)=>{
    const [x,y]=xy(d,54),[tx,ty]=xy(d,67);
    h+=line(-x,-y,x,y,'#b4c6d6',.9)+svgText(tx,ty+4,leads[i]);
  });
  const a=p.amp*Math.cos(p.beta*Math.PI/180);
  const [x,y]=xy(p.theta,54*a/400);
  h+='<circle r="2.6" fill="#284c66"/>';
  if(a>.001){
    const len=Math.min(8,Math.hypot(x,y)*.52);
    h+=line(0,0,x,y,colors[1],2.7);
    for(const dir of [-1,1]){
      const [u,v]=xy(p.theta+dir*148,len);
      h+=line(x,y,x+u,y+v,colors[1],2.7);
    }
  }
  $('dial').innerHTML=h;
  $('angle').textContent=rounded(a)+' µV';
}
function chart(el,idx,small){
  const w=Math.max(80,el.clientWidth),h=Math.max(36,el.clientHeight);
  const detail=zoom&&!small;
  const [start,end]=detail?[50,155]:[-220,380];
  const [l,r,top,bot]=small?[0,w,1,h-1]:[48,w-17,24,h-28];
  const x=t=>l+(r-l)*(t-start)/(end-start);
  const band=detail?500:1400;
  const y=v=>top+(bot-top)*(band-v)/(2*band);
  let html='';
  if(!small){
    const step=detail?(w>510?10:20):(w>540?100:200);
    for(let i=Math.ceil(start/step)*step;i<end-42*(end-start)/(r-l);i+=step){
      html+=line(x(i),top,x(i),bot,'#dbe5ed',.9)+svgText(x(i),bot+18,String(i).replace('-','−'));
    }
    const vy=detail?200:500;
    for(let i=-vy*2;i<=vy*2;i+=vy)html+=line(l,y(i),r,y(i),i?'#d7e2ea':'#a3b6c5')+svgText(l-7,y(i)+4,fmt(i),'end');
    html+=svgText(l-7,top-9,'µV','end')+svgText(r,bot+18,'ms','end');
    if(!detail)html+=rect(x(-80),top,x(-60)-x(-80),bot-top,'#e1eaf2')+svgText(x(-70),top-8,tr('Ref.','Ref.'));
    html+=rect(x(55+offset),top,x(65+offset)-x(55+offset),bot-top,'#ffecce');
    if(offset)html+=line(x(60),top,x(60),bot,'#8195a5',1,'3 4');
    const t=x(60+offset);
    html+=line(t,top,t,bot,'#684d2e',1,'4 3')+svgText(t,top-8,offset?'J+'+offset:'J');
  }else{
    html+=line(0,y(0),w,y(0),'#cddbe5',.85);
  }
  const aligned=$('align').checked;
  for(const j of [1,2,0]){
    if(!show[j])continue;
    const series=data[idx][j],base=aligned?series.ref:0;
    let path='';
    for(let i=start;i<=end;i+=small?3:1)path+=(i===start?'M':'L')+x(i).toFixed(2)+' '+y(series.signal[i+220]-base).toFixed(2);
    html+='<path stroke="'+colors[j]+'" stroke-width="'+(small?1.45:2.35)+'" stroke-dasharray="'+(small?['4 3','','1.5 3'][j]:dash[j])+'" d="'+path+'"/>';
    if(!small)html+='<circle cx="'+x(60+offset)+'" cy="'+y(series.sample-base)+'" r="4" fill="'+colors[j]+'" stroke="white" stroke-width="1.3"/>';
  }
  el.setAttribute('viewBox','0 0 '+w+' '+h);
  el.innerHTML=html;
}
function draw(){
  chart($('ecg'),lead,false);
  buttons('leads').forEach((b,i)=>chart(b.querySelector('svg'),i,true));
}
function refresh(){
  data=compute(p,offset);
  const which=$('phase').selectedIndex+1;
  $('leadTitle').textContent=name(lead);
  buttons('view').forEach((b,i)=>pressed(b,i===Number(zoom)));
  buttons('times').forEach((b,i)=>pressed(b,offset===i*20));
  buttons('legend').forEach((b,i)=>{
    b.querySelector('b').textContent=fmt(data[lead][i].st,1)+' µV';
    const only=show[i]&&show.filter(Boolean).length===1;
    b.setAttribute('aria-disabled',String(only));
    b.title=only?tr('Mantén una curva visible','Keep one curve visible'):show[i]?tr('Ocultar curva','Hide trace'):tr('Mostrar curva','Show trace');
    pressed(b,show[i]);
  });
  buttons('leads').forEach((b,i)=>{
    const value=fmt(data[i][which].st-data[i][0].st,1);
    b.querySelector('span').textContent=value;
    b.setAttribute('aria-label',name(i)+', ΔST '+value+' µV');
    pressed(b,i===lead);
  });
  for(const key of Object.keys(names)){
    $(key).value=p[key];
    $('out-'+key).textContent=String(p[key]).replace('-','−')+names[key][2];
    $(key).setAttribute('aria-valuetext',$('out-'+key).textContent);
  }
  const f=data[lead][which],ref=$('align').checked?0:f.ref;
  const point=offset?'J+'+offset:'J';
  const field=(title,value)=>title+' '+fmt(value,1)+' µV';
  const current=buttons('legend')[which].querySelector('span').textContent;
  const phaseLabel=current+(show[which]?'':tr(' (curva oculta)',' (trace hidden)'));
  const entries=[phaseLabel,field(tr('Nivel en ','Level at ')+point,f.sample-f.ref+ref),field(tr('Referencia','Baseline'),ref),field('ΔST',f.st-data[lead][0].st)];
  $('caption').replaceChildren(...entries.map(t=>{const el=document.createElement('span');el.textContent=t;return el}));
  $('interpret').textContent=$('align').checked?tr('Al alinear cada fase se resta su referencia previa al QRS. La fracción diastólica deja de distinguirse.','Aligning each phase subtracts its pre-QRS baseline. The diastolic share can no longer be distinguished.'):tr('Al variar la fracción diastólica, el nivel del ST y la referencia previa al QRS se desplazan por igual. Su diferencia se mantiene.','Varying the diastolic fraction shifts the ST level and the pre-QRS baseline equally. Their difference remains constant.');
  dial();draw();
}
function csv(){
  const rows=[['version','source','lead','A_uV','theta_deg','beta_deg','diastolic_pct','recovery_pct','J_offset_ms','before_uV','inflation_uV','after_uV','inflation_minus_before_uV','after_minus_before_uV']];
  data.forEach((v,i)=>{
    const a=v.map(z=>z.st);
    rows.push(['1.7.0','synthetic',leads[i],p.amp,p.theta,p.beta,p.f,p.recovery,offset,...[...a,a[1]-a[0],a[2]-a[0]].map(x=>rounded(x,5))]);
  });
  const anchor=document.createElement('a');
  const url=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
  anchor.href=url;anchor.download='MULE-M_1.7.0_ST_synthetic.csv';document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
settings();
$('align').checked=false;
$('phase').selectedIndex=0;
language();
restoreView();
new ResizeObserver(draw).observe(document.querySelector('.plot'));
})();
