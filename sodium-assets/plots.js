/* Pure SVG. All series are calculated locally, with no external assets. */
;(() => {
 'use strict'
 const colors=['#0040bd','#b10f32','#00694a','#112c40']
 const px=x=>+x.toFixed(2)
 const fmt=(x,n=1)=>String(+x.toFixed(n))
 const txt=(x,y,s,a='middle',c='')=>`<text x="${px(x)}" y="${px(y)}" text-anchor="${a}" class="${c}">${s}</text>`
 const line=(x,y,u,v,c='guide')=>`<path d="M${px(x)} ${px(y)}L${px(u)} ${px(v)}" class="${c}"/>`
 const dot=(x,y,c)=>`<circle cx="${px(x)}" cy="${px(y)}" r="4.25" fill="${c}" stroke="white" stroke-width="1.5"/>`
 const path=(pts,c,dashed=false)=>`<path class="line${dashed?' dash':''}" stroke="${c}" d="M${pts.map(([x,y])=>px(x)+','+px(y)).join('L')}"/>`
 const width=()=>Math.min(910,Math.max(302,Math.floor(document.querySelector('.sheet').clientWidth)))
 const svg=(w,h,s,title)=>`<svg role="img" aria-label="${title}" class="plot" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title>${s}</svg>`
 function domain(values, fixed){
   if(fixed)return fixed
   let lo=0,hi=0
   for(const v of values)if(Number.isFinite(v)){lo=Math.min(lo,v);hi=Math.max(hi,v)}
   if(lo===hi)return [0,1]
   const s=(hi-lo)/4, a=10**Math.floor(Math.log10(s))
   const step=([1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(b=>a*b>=s)||10)*a
   return [Math.floor(lo/step)*step,Math.ceil(hi/step)*step]
 }
 function graph({series,xRange,yRange,yName,xName,title,markers=[],bars,labels,level,short=false}){
   const w=width(),h=short?218:Math.round(Math.max(256,w*.356+8))
   const left=w<470?56:60,end=w-17,top=markers.length?47:38,bottom=h-56
   const [x0,x1]=xRange
   const [lo,hi]=domain([...series.flatMap(a=>a.map(p=>p[1])),level],yRange)
   const X=x=>left+(x-x0)/(x1-x0)*(end-left),Y=y=>bottom-(y-lo)/(hi-lo)*(bottom-top)
   let g=txt(6,18,yName,'start','tag')+txt((left+end)/2,h-11,xName,'middle','tag')
   for(let j=0;j<=4;j++){
     let y=lo+(hi-lo)*j/4
     g+=line(left,Y(y),end,Y(y))+txt(left-7,Y(y)+4,Math.abs(y)>0&&Math.abs(y)<.001?y.toExponential(0):fmt(y,hi-lo>=40?1:3),'end')
   }
   if(lo<0&&hi>0)g+=line(left,Y(0),end,Y(0),'axis')
   if(bars){
     const u=(end-left)/labels.length
     labels.forEach((s,i)=>{g+=txt(X(i),bottom+20,s)})
     series.forEach((s,j)=>s.forEach(([i,y])=>{
       const dx=X(i)+(j===0?-.345:.02)*u
       g+=`<rect x="${px(dx)}" y="${px(Math.min(Y(y),Y(0)))}" width="${px(.32*u)}" height="${px(Math.abs(Y(0)-Y(y)))}" fill="${colors[j]}"><title>${labels[i]} · ${fmt(y,6)}</title></rect>`
     }))
   }else{
     const divisions=x1-x0===50?5:w<470?4:6
     for(let i=0;i<=divisions;i++){
       const t=x0+(x1-x0)*i/divisions
       g+=line(X(t),top,X(t),bottom)+txt(X(t),bottom+19,fmt(t,1),i===divisions?'end':i===0?'start':'middle')
     }
     if(level!=null&&level>=lo&&level<=hi)g+=`<path d="M${left} ${px(Y(level))}H${end}" stroke="${colors[2]}" stroke-dasharray="3 4"/>`+txt(end-2,Y(level)-5,fmt(level),'end','tag')
     series.forEach((s,j)=>{
       let block=[]
       const draw=()=>{if(block.length>1)g+=path(block,colors[j],j===1);else if(block.length)g+=dot(...block[0],colors[j]);block=[]}
       for(const [x,y] of s){
         if(!Number.isFinite(y)){draw();continue}
         if(x<x0||x>x1)continue
         const q=[px(X(x)),px(Y(y))]
         if(!block.length||q[0]!==block.at(-1)[0]||q[1]!==block.at(-1)[1])block.push(q)
       }
       draw()
     })
     for(const [x,s,y] of markers){
       if(x<x0||x>x1)continue
       const u=X(x)
       g+=`<path d="M${px(u)} ${top}V${bottom}" stroke="#445a66" stroke-dasharray="4 4"/>`
       if(s)g+=txt(u,top-5,s,(u-left)<25?'start':(end-u)<25?'end':'middle','tag')
       if(Number.isFinite(y))g+=dot(u,Y(y),colors[0])
     }
   }
   return svg(w,h,g,title)
 }
 // Equal-width voltage windows avoid hiding the fast transient behind long holds.
 function clamp(r){
   const w=width(), narrow=w<540, count=r.steps.length, group=narrow?4:7
   const panels=Math.ceil(count/group)
   const h=panels*201, start=53
   const [lo,hi]=domain([...r.steps.flatMap(k=>k.trace.map(p=>p.J)),...r.readings.map(z=>z.observed)])
   let g=''
   for(let row=0;row<panels;row++){
     const top=201*row+34,bottom=top+124
     const n=Math.min(group,count-row*group),u=(w-start-11)/n
     const Y=y=>bottom-(y-lo)/(hi-lo)*124
     for(let j=0;j<3;j++){
       const val=lo+(hi-lo)*j/2
       g+=line(start,Y(val),w-11,Y(val))+txt(start-5,Y(val)+4,fmt(val),'end')
     }
     if(lo<0&&hi>0)g+=line(start,Y(0),w-11,Y(0),'axis')
     for(let j=0;j<n;j++){
       const step=row*group+j,s=r.steps[step],x=start+u*j,span=Math.min(1.3,s.duration)
       const X=t=>x+u*t/span
       g+=line(x,top,x,bottom,'axis')
       g+=txt(x+u/2,top-15,fmt(s.actualV,2),'middle','tag')
       g+=txt(x+u/2,bottom+20,s.trace.length?fmt(span,3):'—')
       const samples=r.readings.filter(a=>a.step===step).sort((a,b)=>a.actualT-b.actualT)
       if(s.trace.length)g+=path(s.trace.map(a=>[X(a.t),Y(a.J)]),colors[0])
       else g+=txt(x+u/2,(top+bottom)/2,'//','middle','tag')
       for(const a of samples)g+=dot(X(a.actualT),Y(a.observed),colors[1])
       if(samples.length)g+=txt(x+u/2,bottom+37,samples.map(q=>r.coincidentDE&&q.label==='d'?'d=e':q.label).join(' · '),'middle','tag')
     }
   }
   return svg(w,h,g,'Step currents and measured samples')
 }
 window.NaPlots={graph,clamp}
})()
