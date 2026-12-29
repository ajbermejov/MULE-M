'use strict';
function drawChart(data,opt={}){
 const {a=0,b=450,time=60,diff=false,first=false,markers=true,unit='µV',label=''}=opt;
 const W=opt.compact?390:620,H=opt.compact?266:305;
 const l=opt.compact?56:64, r=W-22, top=30, bot=H-43;
 const keys=diff?['D']:['X','Y'];
 const values=diff?{D:data.X.map((v,i)=>v-data.Y[i])}:data;
 const all=keys.flatMap(k=>values[k].slice(a,b+1));
 const mn=Math.min(...all),mx=Math.max(...all);
 let size=(mx-mn)/4||1;
 const order=Math.pow(10,Math.floor(Math.log10(size)));
 const inc=([1,1.5,2,2.5,3,4,5,6,8,10].find(i=>order*i>=size)||10)*order;
 const low=Math.floor(mn/inc)*inc, high=Math.ceil(mx/inc)*inc+(mx===low?inc:0);
 const x=t=>l+(r-l)*(t-a)/(b-a), y=v=>bot-(bot-top)*(v-low)/(high-low);
 const tick=v=>dec(v,Math.min(5,Math.max(0,Math.ceil(-Math.log10(inc))+1))).replace(/[.,]0+$/,'');
 let s=`<svg role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" class="chart" viewBox="0 0 ${W} ${H}" data-left="${l}" data-right="${r}" data-end="${b}"><title>${label}</title>`;
 function line(x1,y1,x2,y2,cls='grid'){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`}
 function text(xx,yy,v,anch='middle',c='',color=''){return `<text x="${xx}" y="${yy}" text-anchor="${anch}" class="${c}" ${color?'style="fill:'+color+'"':''}>${v}</text>`}
 const ticks=b===450?(opt.compact?[0,60,150,300,450]:[0,60,120,180,240,300,360,450]):a===40?[40,50,60,70,80]:[0,20,40,60,80,100,120];
 if(a===0)s+=`<rect x="${x(40)}" y="${top}" width="${x(80)-x(40)}" height="${bot-top}" fill="#d9f1ed"/>`;
 for(let i=0;i<10&&low+inc*i<=high+inc*1e-6;i++){
   const v=low+inc*i;s+=line(l,y(v),r,y(v),Math.abs(v)<inc*1e-8?'zero':'grid')+text(l-8,y(v)+4,tick(v),'end');
 }
 for(const v of ticks)s+=line(x(v),top,x(v),bot)+text(x(v),bot+19,v===0&&!opt.shifted?'J*':v);
 s+=line(l,top,l,bot,'axis')+line(l,bot,r,bot,'axis')+text(l-8,17,unit,'end','unit')+text((r+l)/2,H-3,first?tr('Tiempo desde J* (ms)','Time from J* (ms)'):tr('Tiempo desde el marcador (ms)','Time from marker (ms)'),'middle','unit');
 for(const k of keys){
  const z=values[k],col=xy[k]||'#046e67';
  let pts='';
  for(let i=a;i<=b;i++)pts+=(i===a?'M':'L')+x(i).toFixed(2)+' '+y(z[i]).toFixed(3);
  s+=`<path d="${pts}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" ${k==='Y'?'stroke-dasharray="7 4"':''}/>`;
  if(markers&&b===450&&!diff){
   const {max,local}=STMeter.peaks(z);
   for(const i of new Set([...local,max]))s+=`<circle cx="${x(i)}" cy="${y(z[i])}" r="${i===max?5:3.6}" fill="${i===max?col:'white'}" stroke="${col}" stroke-width="1.8"/>`;
   if(max>40 && max<370 && !(time!==null&&Math.abs(x(max)-x(time))<82&&(opt.compact||y(z[max])<48))){
    const shift=k==='X'?-9:9;
    s+=text(x(max)+shift,y(z[max])-11,max+' ms',k==='X'?'end':'start','number',col);
   }
  }
 }
 if(time!==null){
   s+=line(x(time),top,x(time),bot,'cursor');
   for(const k of keys){
    const c=xy[k]||'#046e67';
    s+=`<circle r="${k==='X'?5.4:3.2}" cx="${x(time)}" cy="${y(values[k][time])}" stroke="#fff" stroke-width="1.2" fill="${c}"/>`;
   }
   s+=text(x(time),18,'+'+time+' ms',time>=b*.91?'end':time<8?'start':'middle','number','#02665e');
 }
 return s+'</svg>';
}
