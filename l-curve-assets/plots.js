/* MULE-M | Linked plots. Coordinates are CSS pixels on both axes. */
(function(root){
  'use strict';
  const blue='#0040bd',red='#b10f32',orange='#b43900',green='#00694a',navy='#122f45';
  const es=document.documentElement.lang==='es', tr=(a,b)=>es?b:a;
  const $=id=>document.getElementById(id);
  const dec=(v,n=1)=>v.toFixed(n).replace('.',es?',':'.').replace(/^-0([,.]0+)?$/,'0$1').replace('-','−');
  const limit=(v,min,max)=>Math.max(min,Math.min(v,max));
  const xy=(x,y)=>x.toFixed(2)+','+y.toFixed(2);
  const line=(x,y,X,Y,c,w=1,dash='')=>'<path d="M'+xy(x,y)+'L'+xy(X,Y)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>';
  const stroke=(pts,c,w,dash='')=>'<path d="M'+pts.map(a=>xy(...a)).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'"/>';
  const text=(x,y,str,anchor='middle',c='#405163',size=12,bold=450)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+c+'" font-size="'+size+'" font-weight="'+bold+'">'+str+'</text>';
  const dot=(x,y,r,c,s='white',w=1.6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const diamond=(x,y)=>'<path d="M'+xy(x,y-8)+'l8 8 -8 8 -8 -8Z" fill="'+blue+'" stroke="white" stroke-width="1.5"/>';
  const tri=(x,y)=>'<path d="M'+xy(x,y-8)+'l8 14h-16Z" fill="'+green+'" stroke="white" stroke-width="1.5"/>';
  const chosen=(x,y,near)=>near?dot(x,y,10,'none',red,2.7):dot(x,y,6.1,red);
  function axes(id,small=false){
    const svg=$(id),w=svg.clientWidth,h=svg.clientHeight;
    const L=small?64:58,T=small?13:18,R=w-19,B=h-46,W=R-L,H=B-T;
    return {svg,w,h,L,T,R,B,W,H};
  }
  function frame(a,x,y,xx,yy,xLabel,yLabel,fmtX,fmtY){
    const {w,L,T,R,B,W,H}=a;
    let s='';
    for(const n of xx){
      const X=x(n);
      s+=line(X,T,X,B,'#dfe5eb')+text(X,B+17,fmtX(n));
    }
    for(const n of yy){
      const Y=y(n);
      s+=line(L,Y,R,Y,n===0?'#a1aeb7':'#dfe5eb')+text(L-7,Y+4,fmtY(n),'end');
    }
    s+=line(L,T,L,B,'#93a2af')+line(L,B,R,B,'#93a2af');
    const f=w<365?11.8:13.6;
    s+=text(L+W/2,B+38,xLabel,'middle',navy,f,540);
    s+='<g transform="translate(14 '+(T+H/2)+') rotate(-90)">'+text(0,0,yLabel,'middle',navy,f,540)+'</g>';
    return s;
  }
  function ticks(min,max,steps){
    const target=(max-min)/Math.max(2,steps), base=10**Math.floor(Math.log10(target));
    const d=[1,2,2.5,5,10].find(v=>v*base>=target)*base;
    const values=[];
    for(let i=Math.ceil(min/d-1e-8);i<=Math.floor(max/d+1e-8);i++)values.push(i*d);
    return values;
  }
  const short=v=>dec(v,Math.abs(v-Math.round(v))<1e-6?0:Math.abs(v*10-Math.round(v*10))<1e-6?1:2);
  function paint(a,html,access){
    a.svg.setAttribute('viewBox','0 0 '+a.w+' '+a.h);
    a.svg.setAttribute('aria-label',access);
    a.svg.innerHTML=html;
  }
  function plotCurve(m,p,focus,show){
    const a=axes('curve'),{L,T,R,B,W,H}=a;
    if(W<1||H<1)return;
    const {grid,corner:c,end:q,best:o}=m;
    const first=grid[0],last=grid.at(-1),loc=focus&&c;
    let scale,xMin,yMax;
    if(loc){
      const dx=q.rho-c.rho,dy=c.eta-q.eta;
      scale=Math.min(W/Math.max(1.05,dx*1.50),H/Math.max(0.74,dy*1.73));
      xMin=c.rho-W*.285/scale;
      yMax=c.eta+H*.366/scale;
    }else{
      scale=Math.min((W-24)/(last.rho-first.rho),(H-22)/(first.eta-last.eta));
      xMin=(last.rho+first.rho-W/scale)/2;
      yMax=(first.eta+last.eta+H/scale)/2;
    }
    const x=r=>L+(r-xMin)*scale,y=v=>T+(yMax-v)*scale;
    const xyP=v=>[x(v.rho),y(v.eta)];
    const inside=([u,v])=>u>=L&&u<=R&&v>=T&&v<=B;
    const pts=grid.map(xyP);
    let s=frame(a,x,y,ticks(xMin,xMin+W/scale,W/59),ticks(yMax-H/scale,yMax,H/38),
      tr('Residual','Residuo')+'  ·  log₁₀ R',tr('Penalty','Penalización')+'  ·  log₁₀ P',short,short);
    s+='<defs><clipPath id="windowL"><rect x="'+L+'" y="'+T+'" width="'+W+'" height="'+H+'"/></clipPath></defs>';
    s+='<g clip-path="url(#windowL)">'+stroke(pts,navy,3)+'</g>';
    const [u,v]=xyP(p);
    let near=false;
    if(c){
      const [x0,y0]=xyP(c),[x1,y1]=xyP(q),len=Math.hypot(x1-x0,y1-y0);
      const ang=m.beta*Math.PI/180;
      if(len>46){
        const radius=Math.min(43,len*.42,(R-x0)*.62);
        const mid=Math.min(R-42,x0+Math.max(44,(x1-x0)*.48));
        const endBase=Math.max(x1,x0+radius+12);
        s+='<path d="M'+xy(x0,y0)+'h'+radius+'A'+radius+','+radius+' 0 0 1 '+xy(x0+radius*Math.cos(ang),y0+radius*Math.sin(ang))+'Z" fill="#ffdbbb" stroke="'+orange+'" stroke-width="1.45"/>';
        s+=line(x0,y0,endBase,y0,orange,1.35,'5 4')+line(x1,y0,x1,y1,orange,1.1,'3 4');
        s+=text(mid,y0-10,'β = '+dec(m.beta,2)+'°','middle',orange,14,640);
      }
      s+=line(x0,y0,x1,y1,orange,2.1,'7 3');
      s+='<rect x="'+(x1-4.5)+'" y="'+(y1-4.5)+'" width="9" height="9" fill="#fff" stroke="'+orange+'" stroke-width="2.4"/>';
      s+=diamond(x0,y0);
      near=Math.hypot(x0-u,y0-v)<11||Math.hypot(x1-u,y1-v)<11;
    }
    if(show&&o.lambda&&inside(xyP(o))){
      const [xo,yo]=xyP(o); s+=tri(xo,yo);near=near||Math.hypot(u-xo,v-yo)<12;
    }
    const visible=p.lambda&&inside([u,v]);
    if(visible)s+=chosen(u,v,near);
    else if(p.lambda){
      const left=p.lambda<c.lambda;
      const i=left?pts.findIndex(inside):pts.reduce((idx,v,k)=>inside(v)?k:idx,-1);
      if(i>=0){
        const [X,Y]=pts[i];
        s+=text(limit(X+(left?30:-30),L+23,R-25),limit(Y+4,T+13,B-5),left?'↖ λ':'λ ↘','middle',red,13,650);
      }
    }
    a.svg.pick=(X,Y)=>{
      let best=Infinity,idx=-1;
      pts.forEach(([px,py],i)=>{
        if(!inside([px,py]))return;
        const d=(X-px)**2+(Y-py)**2;
        if(d<best){best=d;idx=i;}
      });
      return idx<0?null:grid[idx].lambda;
    };
    paint(a,s,tr('L-curve, log residual versus log penalty','Curva L, logaritmos del residuo y de la penalización')+(c?', β '+dec(m.beta)+'°':''));
    return !!visible;
  }
  function profile(m,p,show,j){
    const a=axes('profiles',true),{L,T,W,H,B}=a;
    if(W<1)return;
    const top=Math.max(1,...p.x.map(Math.abs),...m.y.map(Math.abs));
    const pow=10**Math.floor(Math.log10(top));
    const amp=[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(v=>v*pow>=top)*pow;
    const x=d=>L+W*d/360,y=v=>T+H*(1-v/(amp*1.07))/2;
    const d=i=>i*360/33;
    const pts=arr=>[...arr,arr[0]].map((v,i)=>[x(d(i)),y(v)]);
    let s=frame(a,x,y,[0,90,180,270,360],amp===1.25?[-amp,0,amp]:[-amp,-amp/2,0,amp/2,amp],
      tr('Angular position (°)','Posición angular (°)'),tr('Potential (a.u.)','Potencial (u. a.)'),short,v=>dec(v,Number.isInteger(v)?0:Math.abs(v*10-Math.round(v*10))<1e-4?1:Math.abs(v*100-Math.round(v*100))<1e-4?2:3));
    s+=line(x(d(j)),T,x(d(j)),B,'#71869a',1.25,'4 3');
    s+=stroke(pts(m.y),blue,1.4)+stroke(pts(p.x),red,2.65);
    if(show)s+=stroke(pts(m.truth),green,2.35,'6 4');
    m.y.forEach((v,i)=>{s+=dot(x(d(i)),y(v),i===j?4.6:2.35,'white',blue,1.55);});
    if(show)s+=dot(x(d(j)),y(m.truth[j]),4.5,green);
    s+=dot(x(d(j)),y(p.x[j]),4.9,red);
    a.svg.pick=X=>Math.round(limit((X-L)/W,0,1)*33)%33;
    paint(a,s,tr('Potential around the rings','Potencial a lo largo de los anillos'));
    rings(m,p,j,amp);
  }
  function rings(m,p,j,amp){
    const svg=$('rings'),w=svg.clientWidth,h=svg.clientHeight;
    const b=Math.min(w*.42,(h-40)/2),cx=w/2,cy=b+8;
    const polar=(i,r)=>[cx+r*Math.cos(i*2*Math.PI/33),cy-r*Math.sin(i*2*Math.PI/33)];
    const shade=v=>{
      const a=v>0?[255,111,39]:[28,146,255],t=Math.min(1,Math.abs(v)/amp);
      return 'rgb('+a.map(v=>Math.round(244+(v-244)*t)).join(',')+')';
    };
    let s='';
    for(let i=0;i<33;i++){
      const [xx,yy]=polar(i,b+5);
      s+=line(cx,cy,xx,yy,'#264056',1);
    }
    s+=dot(cx,cy,b,'none','#567087',1.4)+dot(cx,cy,b*.54,'#10293e','#567087',1.3);
    const [X,Y]=polar(j,b+6);
    s+=line(cx,cy,X,Y,'#ffb481',1.8);
    for(const [values,radius,rad] of [[m.y,b,b*.069],[p.x,.54*b,b*.047]]){
      for(let i=0;i<33;i++){
        const [x,y]=polar(i,radius);
        s+=dot(x,y,rad,shade(values[i]),'#10293e',.65);
        if(i===j)s+=dot(x,y,rad+2,'none','#ffb481',1.7);
      }
    }
    s+=dot(cx,cy,2.5,'white','none',0);
    if(w>2*b+43)s+=text(cx+b+10,cy+4,'0°','start','#e3edf6',11);
    const a=Math.max(12,Math.min(w*.21,63,w/2-36)),lo=cx-a,width=a*2/48,base=h-17;
    for(let i=0;i<48;i++)s+='<rect x="'+(lo+i*width)+'" y="'+base+'" width="'+(width+.5)+'" height="6" fill="'+shade(amp*(i/23.5-1))+'"/>';
    const size=w<157?9.5:11.5;
    s+=text(lo-4,base+6,'−'+short(amp),'end','#f4faff',size)+text(cx+a+4,base+6,'+'+short(amp),'start','#f4faff',size);
    svg.pick=(x,y)=>(Math.round(Math.atan2(cy-y,x-cx)*33/(2*Math.PI))+33)%33;
    paint({svg,w,h},s,tr('Outer measurements and inner estimate','Medidas exteriores y estimación interior'));
  }
  function errors(m,p){
    const a=axes('errorPlot'),{L,T,W,H,B}=a;
    if(!W)return;
    const logE=v=>Math.log10(100*Math.sqrt(v.D));
    const {grid,corner,best}=m;
    const lo=Math.floor(Math.min(...grid.map(logE))),hi=Math.ceil(Math.max(...grid.map(logE)));
    const x=t=>L+5+(W-10)*(t+16)/18,y=d=>T+6+(H-12)*(hi-d)/(hi-lo);
    const sx=v=>x(v.t),sy=v=>y(logE(v));
    let s=frame(a,x,y,W<355?[-16,-10,-4,2]:[-16,-13,-10,-7,-4,-1,2],ticks(lo,hi,H/42),'log₁₀ (λ / σ₁²)',tr('log₁₀ error (%)','log₁₀ error (%)'),short,short);
    s+=stroke(grid.map(v=>[sx(v),sy(v)]),navy,2.7);
    function mark(q,fn,col){
      if(!q||!q.lambda)return;
      s+=line(sx(q),T,sx(q),B,col,1.1,'3 4')+fn(sx(q),sy(q));
    }
    mark(corner,diamond,blue);mark(best,tri,green);
    if(p.lambda)mark(p,(X,Y)=>chosen(X,Y,[corner,best].some(q=>q?.lambda&&Math.hypot(X-sx(q),Y-sy(q))<12)),red);
    a.svg.pick=X=>root.Annulus.absolute(limit((X-L-5)/(W-10)*18-16,-16,2));
    paint(a,s,tr('Log relative error against log relative parameter','Logaritmo del error relativo según el logaritmo del parámetro relativo'));
  }
  root.Plots={plotCurve,profile,errors};
})(globalThis);
