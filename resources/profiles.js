
function Model(d) {
  "use strict";
  const n=d.mass.length, labels="I II III aVR aVL aVF V1 V2 V3 V4 V5 V6".split(" ");
  const f=d.F,a=d.activation,w=d.mass,T=d.transfer,offset=60*Math.acos(-.8)/Math.PI;
  const point=(j,p)=>f[j][0]*p[0]+f[j][1]*p[1]+f[j][2]*p[2]+f[j][3]*p[3];
  const ramp=t=>t<=0?0:t>=1?1:(1-Math.cos(Math.PI*t))/2;
  const vm=(j,r,t)=>100*(ramp((t-a[j]+3)/6)-ramp((t-r[j]+offset)/60));
  function run(p,late=false) {
    if(!Array.isArray(p)||p.length!==4||!p.every(v=>Number.isFinite(v)&&Math.abs(v)<=25))throw Error("I11-P");
    const R=a.map((t,j)=>t+280+point(j,p)),apd=R.map((r,j)=>r-a[j]);
    if(apd.some(x=>x<180-1e-8||x>380+1e-8)||R.some(x=>x+60-offset>600))throw Error("I11-R");
    const v=new Float64Array(n),times=[],contacts=Array.from({length:10},()=>[]),leads=labels.map(()=>[]);
    for(let t=late?180:0;t<=(late?500:600);t+=2){
      times.push(t);
      for(let j=0;j<n;j++)v[j]=vm(j,R,t);
      const h=T.map((row,k)=>{
        let s=0;for(let j=0;j<n;j++)s+=v[j]*row[j];
        contacts[k].push(s);return s*1000;
      });
      const i=h[1]-h[0],ii=h[2]-h[0],ref=(h[0]+h[1]+h[2])/3;
      [i,ii,ii-i,-(i+ii)/2,i-ii/2,ii-i/2,...h.slice(4).map(x=>x-ref)].forEach((value,k)=>leads[k].push(value));
    }
    return {p,R,apd,times,contacts,leads};
  }
  // Integrate the square of a P1 field. The common factor 1/6 cancels on normalization.
  let volumes,volume;
  function integralRMS(x){
    if(!volumes){
      volumes=new Float64Array(d.tet.length);
      volume=0;
      for(let i=0;i<d.tet.length;i++){
        const [u,v,w,t]=d.tet[i],o=d.xyz[u];
        const diff=j=>d.xyz[j].map((z,k)=>z-o[k]);
        const [a,b,c]=diff(v),[e,f,g]=diff(w),[h,j,k]=diff(t);
        const size=Math.abs(a*(f*k-g*j)-b*(e*k-g*h)+c*(e*j-f*h));
        if(!(size>0 && Number.isFinite(size)))throw Error('I11-V');
        volumes[i]=size;
        volume+=size;
      }
    }
    let sum=0;
    for(let i=0;i<volumes.length;i++){
      const tet=d.tet[i];
      const a=x[tet[0]],b=x[tet[1]],c=x[tet[2]],f=x[tet[3]];
      const total=a+b+c+f;
      sum+=volumes[i]*(total*total+a*a+b*b+c*c+f*f);
    }
    return Math.sqrt(sum/(20*volume));
  }
  function metrics(A,B){
    const x=A.R.map((r,i)=>r-B.R[i]),avg=y=>y.reduce((s,z,i)=>s+w[i]*z,0);
    const mean=avg(x),rms=Math.sqrt(avg(x.map(z=>z*z)));
    const byMagnitude=x.map((z,i)=>i).sort((i,j)=>Math.abs(x[i])-Math.abs(x[j]));
    function quantile(p){let c=0;for(let i of byMagnitude){c+=w[i];if(c>=p)return Math.abs(x[i])}return Math.abs(x[byMagnitude.at(-1)])}
    const regions=[];
    for(let j=0;j<4;j++)for(let k=0;k<3;k++){
      const mask=d.coordinates.map(u=>Number(Math.min(2,Math.floor(Math.max(u[j],0)*3))===k));
      const mass=avg(mask);
      regions.push({j,k,mass,rms:mass?Math.sqrt(avg(x.map((v,i)=>mask[i]*v*v))/mass):null,mean:mass?avg(x.map((v,i)=>mask[i]*v))/mass:null});
    }
    const rows=A.leads.map((u,k)=>{
      const v=B.leads[k],residual=u.map((z,i)=>z-v[i]);
      const stats=(start,end)=>{
        let n=end-start+1,sum=0,peak=0,s=0,q=0,ss=0,qq=0,sq=0,ia=start,ib=start;
        for(let i=start;i<=end;i++){
          const a=u[i],b=v[i],z=residual[i];
          sum+=z*z;peak=Math.max(peak,Math.abs(z));s+=a;q+=b;ss+=a*a;qq+=b*b;sq+=a*b;
          if(Math.abs(a)>Math.abs(u[ia]))ia=i;
          if(Math.abs(b)>Math.abs(v[ib]))ib=i;
        }
        let norm=Math.sqrt(Math.max(0,ss-s*s/n)*Math.max(0,qq-q*q/n));
        return {rms:Math.sqrt(sum/n),peak,correlation:norm>1e-8?Math.max(-1,Math.min(1,(sq-s*q/n)/norm)):null,peakLag_ms:Math.max(Math.abs(u[ia]),Math.abs(v[ib]))>1e-6?2*(ia-ib):null};
      };
      return {lead:labels[k],late:stats(90,250),full:stats(0,300),residual};
    });
    let worst=rows.reduce((x,y)=>x.late.rms>y.late.rms?x:y);
    return {rms,integralRms:integralRMS(x),mean,centred:Math.sqrt(Math.max(0,rms*rms-mean*mean)),parameter_ms:Math.hypot(...A.p.map((z,i)=>z-B.p[i])),fraction10:avg(x.map(v=>Number(Math.abs(v)>=10))),p50:quantile(.5),p95:quantile(.95),max:quantile(1),maxNode:rms<1e-10?null:byMagnitude.at(-1),coverage:1,regions,rows,difference:x,worst:worst.late.rms<1e-8?null:worst.lead,uv:worst.late.rms,full:Math.max(...rows.map(z=>z.full.rms))};
  }
  return {run,metrics,labels,vm,integralRMS};
}
function scanPairs(e){
  const {mesh,grid,extras,eps}=e.data,m=Model(mesh),F=mesh.F,M=mesh.mass;
  let found=null,count=0,total=0;
  const score=p=>m.run(p,true).leads;
  const y=grid.map((p,j)=>{if(j%8===0)postMessage({phase:1,index:j,n:grid.length});return score(p)});
  function compare(a,b,x,y){
    ++total;let worst=0;
    for(let k=0;k<12;k++){
      let v=0;for(let t=0;t<x[k].length;t++)v+=(x[k][t]-y[k][t])**2;
      worst=Math.max(worst,Math.sqrt(v/x[k].length));if(worst>eps)return;
    }
    count++;let s=0;
    for(let i=0;i<F.length;i++){
      const f=F[i];let z=0;for(let k=0;k<4;k++)z+=f[k]*(a[k]-b[k]);
      s+=M[i]*z*z;
    }
    if(!found||s>found.dr**2)found={a,b,dr:Math.sqrt(s),uv:worst};
  }
  for(let i=0;i<grid.length;i++){
    if(i%8===0)postMessage({phase:2,index:i,n:grid.length});
    for(let j=i+1;j<grid.length;j++)compare(grid[i],grid[j],y[i],y[j]);
  }
  for(const [a,b] of extras)compare(a,b,score(a),score(b));
  postMessage({phase:3,found,count,total,eps});
}

;
function anatomy(d) {
  const centre=[0,1,2].map(j=>d.xyz.reduce((s,p,i)=>s+d.mass[i]*p[j],0));
  const rel=d.xyz.map(p=>p.map((v,k)=>v-centre[k]));
  const radius=Math.max(...rel.map(p=>Math.hypot(...p)));
  const sub=(p,q)=>p.map((x,j)=>x-q[j]);
  const cross=(p,q)=>[p[1]*q[2]-q[1]*p[2],p[2]*q[0]-q[2]*p[0],p[0]*q[1]-q[0]*p[1]];
  function gradient(R){
    const out=d.xyz.map(()=>0),vol=out.slice();
    for(const t of d.tet){
      const [x,y,z]=t.slice(1).map(i=>sub(d.xyz[i],d.xyz[t[0]]));
      const a=cross(y,z),b=cross(z,x),c=cross(x,y);
      const abs=Math.abs(x.reduce((s,v,j)=>s+v*a[j],0));
      const norm=Math.hypot(...a.map((v,j)=>v*(R[t[1]]-R[t[0]])+b[j]*(R[t[2]]-R[t[0]])+c[j]*(R[t[3]]-R[t[0]])));
      for(const i of t){out[i]+=norm;vol[i]+=abs}
    }
    return out.map((v,i)=>v/vol[i]);
  }
  function geometry(yaw,plane) {
    const rot=yaw*Math.PI/180,cs=Math.cos(rot),sn=Math.sin(rot);
    const points=rel.map(([x,y,z])=>[(x*cs-y*sn)/radius,-z/radius,(x*sn+y*cs)/radius]);
    const depth=plane/100;
    const faces=[];
    const cuts=[],ids=new Map();
    function intersection(a,b){
      const key=Math.min(a,b)*rel.length+Math.max(a,b);
      if(ids.has(key))return ids.get(key);
      const p=points[a],q=points[b],f=(depth-p[2])/(q[2]-p[2]);
      const id=points.length;
      ids.set(key,id);cuts.push([a,b,f]);points.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,depth]);
      return id;
    }
    for(const t of d.faces){
      const v=[];
      for(let j=0;j<3;j++){
        const a=t[j],b=t[(j+1)%3];
        if(points[a][2]<=depth)v.push(a);
        if((points[a][2]>depth)!==(points[b][2]>depth))v.push(intersection(a,b));
      }
      for(let j=2;j<v.length;j++)faces.push([v[0],v[j-1],v[j]]);
    }
    if(plane<100)for(const tet of d.tet){
      const v=[];
      for(let j=0;j<4;j++)for(let k=0;k<j;k++){
        const a=tet[j],b=tet[k],p=points[a],q=points[b];
        if((p[2]>depth)===(q[2]>depth))continue;
        v.push(intersection(a,b));
      }
      if(v.length>=3){
        const x=v.reduce((s,i)=>s+points[i][0],0)/v.length,y=v.reduce((s,i)=>s+points[i][1],0)/v.length;
        const angle=i=>Math.atan2(points[i][1]-y,points[i][0]-x);
        v.sort((a,b)=>angle(a)-angle(b));
        faces.push(v.slice(0,3));if(v.length===4)faces.push([v[0],v[2],v[3]]);
      }
    }
    const bounds=points.slice(0,rel.length),cx=(Math.max(...bounds.map(p=>p[0]))+Math.min(...bounds.map(p=>p[0])))/2;
    const cy=(Math.max(...bounds.map(p=>p[1]))+Math.min(...bounds.map(p=>p[1])))/2;
    return {points:points.map(p=>[p[0]-cx,p[1]-cy,p[2]]),faces,cuts};
  }
  function draw(canvas,geo,values,min,max,signed){
    const [W,H]=[canvas.width,canvas.height],ctx=canvas.getContext("2d");
    const pixels=ctx.createImageData(W,H),buffer=new Float32Array(W*H).fill(-10);
    const palette=signed?[[36,78,143],[84,164,203],[249,249,244],[234,145,72],[159,48,30]]:
      [[56,25,92],[51,91,157],[12,141,137],[114,193,111],[254,221,68]];
    const shades=Array.from({length:257},(_,i)=>{
      const u=i/64,j=Math.min(3,Math.floor(u));
      return palette[j].map((v,k)=>v+(palette[j+1][k]-v)*(u-j));
    });
    let vs=values.concat(geo.cuts.map(([a,b,f])=>values[a]+(values[b]-values[a])*f));
    const s=Math.min(W*.53,H*.55),p=geo.points.map(([x,y,z])=>[W/2+s*x,H/2+s*y,z]);
    for(const [i,j,k] of geo.faces){
      const [x,y,z]=p[i],[u,v,w]=p[j],[h,l,r]=p[k];
      const den=(v-l)*(x-h)+(h-u)*(y-l);
      if(Math.abs(den)<.001)continue;
      const left=Math.max(0,Math.floor(Math.min(x,u,h))),right=Math.min(W-1,Math.ceil(Math.max(x,u,h)));
      const top=Math.max(0,Math.floor(Math.min(y,v,l))),bot=Math.min(H-1,Math.ceil(Math.max(y,v,l)));
      const normal=cross(sub(geo.points[j],geo.points[i]),sub(geo.points[k],geo.points[i]));
      const light=.78+.22*Math.abs((-.25*normal[0]-.35*normal[1]+.9*normal[2])/Math.hypot(...normal));
      for(let row=top;row<=bot;row++)for(let col=left;col<=right;col++){
        const a=((v-l)*(col-h)+(h-u)*(row-l))/den;
        const b=((l-y)*(col-h)+(x-h)*(row-l))/den, c=1-a-b;
        if(a<0||b<0||c<0)continue;
        const id=row*W+col,depth=a*z+b*w+c*r;
        if(buffer[id]>=depth)continue;
        buffer[id]=depth;
        const uv=(a*vs[i]+b*vs[j]+c*vs[k]-min)/(max-min);
        const colr=shades[Math.min(256,Math.max(0,Math.round(uv*256)))];
        for(let q=0;q<3;q++)pixels.data[4*id+q]=colr[q]*light;
        pixels.data[4*id+3]=255;
      }
    }
    ctx.putImageData(pixels,0,0);
  }
  return {draw,geometry,gradient};
}

;
function chart(canvas,series,lo,hi,lim,opts={}){
  const c=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
  const F=opts.large?24:21,l=opts.large?90:80,r=W-22,tt=21,bb=H-35;
  const low=opts.low??-lim,span=lim-low;
  const x=t=>l+(r-l)*(t-lo)/(hi-lo),y=z=>bb-(bb-tt)*(z-low)/span;
  function line(a,b,h,k,col,width=1){
    c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(a,b);c.lineTo(h,k);c.stroke()
  }
  c.clearRect(0,0,W,H);c.fillStyle="#fff";c.fillRect(0,0,W,H);
  if(opts.band){c.fillStyle="#f0f6ff";c.fillRect(x(180),tt,x(500)-x(180),bb-tt)}
  c.font=F+"px system-ui";c.fillStyle="#41576b";c.textAlign="right";
  for(const z of [low,0,lim]){
    line(l,y(z),r,y(z),z===0?"#738ca5":"#dbe3eb",1.3);
    c.fillText(String(z),l-8,y(z)+6);
  }
  c.textAlign="center";
  for(const t of opts.ticks||[lo,(lo+hi)/2,hi]){
    line(x(t),tt,x(t),bb,"#dbe3eb");c.fillText(String(t),x(t)-(t===hi?6:0),H-8);
  }
  for(const {data,col,dash,wide} of series){
    c.strokeStyle=col;c.lineJoin='round';c.lineWidth=wide||(opts.large?4.1:4.5);c.setLineDash(dash||[]);c.beginPath();
    const step=opts.step||2;for(let i=lo/step;i<=hi/step;i++){
      const u=x(i*step),v=y(data[i]);
      if(i===lo/step)c.moveTo(u,v);else c.lineTo(u,v);
    }
    c.stroke();c.setLineDash([]);
  }
  if(opts.now>=lo&&opts.now<=hi)line(x(opts.now),tt,x(opts.now),bb,"#8d173e",2.7)
  c.textAlign="left";c.fillStyle="#142639";c.font="600 "+(F+2)+"px system-ui";
  c.fillText(opts.label||"",l+10,tt+F);
}
function ceilStep(x){
  if(x<=1)return 1;
  const f=10**Math.floor(Math.log10(x));
  return Math.ceil(x*2/f)*f/2;
}
function maximum(list){let m=0;for(let a of list)for(let x of a)m=Math.max(m,Math.abs(x));return m}
function graphCurve(canvas,Q,eps){
  const c=canvas.getContext('2d'),x=u=>65+u*5.2,y=r=>352-r*14;
  c.clearRect(0,0,900,430);c.font='20px system-ui';c.fillStyle='#263e56';
  function line(a,b,h,k,col){c.beginPath();c.strokeStyle=col;c.moveTo(a,b);c.lineTo(h,k);c.stroke()}
  c.lineWidth=1.5;c.textAlign='right';
  for(let m of [0,5,10,15,20]){line(x(0),y(m),x(150),y(m),'#c9d4df');c.fillText(m,52,y(m)+6)}
  c.fillText('ms',52,30);c.textAlign='center';
  for(let u=0;u<=150;u+=25){line(x(u),y(0),x(u),y(22),'#cfdae5');c.fillText(u,x(u),385)}
  c.fillText('µV',450,418);c.lineWidth=2;line(x(eps),y(0),x(eps),y(22),'#b43900');
  for(const [grid,color,style] of [[Q.four,'#0040bd',[]],[Q.two,'#7c3d76',[10,6]]]){
    let prev=null;c.lineWidth=3.5;
    for(const row of grid.curve){
      if(!row.best)continue;
      let a=x(row.margin),b=y(row.best.dr);
      c.setLineDash(style);if(prev)line(...prev,a,b,color);c.setLineDash([]);
      c.beginPath();c.fillStyle=color;c.arc(a,b,6,0,Math.PI*2);c.fill();prev=[a,b];
    }
  }
}
const credits11={
  kcl:{authors:'Shuang Qian, Martin Bishop',title:'Whole Torso Computational Models 1.0, case 01',doi:'https://doi.org/10.5281/zenodo.7253863',license:'https://creativecommons.org/licenses/by/4.0/',changes:'Remeshing, coordinate conversion, registration, ventricular fields and transfer to ten contacts.'},
  ord:{authors:'Thomas O’Hara, László Virág, András Varró, Yoram Rudy',doi:'https://doi.org/10.1371/journal.pcbi.1002061',version:'CellML e65b98c',source:'https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml',license:'https://creativecommons.org/licenses/by/3.0/',changes:'JavaScript translation, gate integration and interpolation of ventricular profiles.',encoding:'The ORd human ventricular action potential model · CellML 1.0 · Steven Niederer',encodingSource:'https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/index.html'}
};
// Match JSON objects by member name and arrays by position.
// Check decoded member names in each object before accepting any session fields.
async function readSession11(file){
 const text=typeof file.arrayBuffer==='function'
  ?new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
  :await file.text();
 const data=JSON.parse(text,(_,value)=>{
  if(typeof value==='number'&&!Number.isFinite(value))throw Error('Non-finite number');
  return value;
 });
 // JSON.parse has checked the grammar. Strings may contain escaped quotes or braces.
 const objects=[],tokens=/["{}]/g,escapes=/["\\]/g,space=/\s*/y;
 let token;
 while((token=tokens.exec(text))){
  if(token[0]==='{'){objects.push(new Set());continue}
  if(token[0]==='}'){objects.pop();continue}
  escapes.lastIndex=tokens.lastIndex;
  while(escapes.exec(text)[0]==='\\')escapes.lastIndex++;
  tokens.lastIndex=space.lastIndex=escapes.lastIndex;
  space.exec(text);
  if(text[space.lastIndex]!==':')continue;
  const name=JSON.parse(text.slice(token.index,tokens.lastIndex));
  const names=objects[objects.length-1];
  if(names.has(name))throw Error('Duplicate JSON member');
  names.add(name);
 }
 return data;
}
// Independently check the saved contact-to-lead identities in µV.
function validLeads11(contacts,leads,factor){
 for(let i=0;i<301;i++){
  const [ra,la,ll,,...chest]=contacts.map(row=>factor*row[i]);
  const I=la-ra,II=ll-ra,ref=(ra+la+ll)/3;
  const derived=[I,II,II-I,-(I+II)/2,I-II/2,II-I/2,...chest.map(v=>v-ref)];
  if(derived.some((value,j)=>Math.abs(value-leads[j][i])>1e-7))return false;
 }
 return true;
}
function sameJSON(expected,actual,tolerance=0){
  if(typeof expected==='number')return Number.isFinite(actual)&&Math.abs(expected-actual)<=tolerance;
  if(expected===null||typeof expected!=='object')return expected===actual;
  if(actual===null||typeof actual!=='object'||Array.isArray(actual)!==Array.isArray(expected))return false;
  if(Array.isArray(expected)){
    return expected.length===actual.length&&expected.every((v,i)=>sameJSON(v,actual[i],tolerance));
  }
  const keys=Object.keys(expected);
  return keys.length===Object.keys(actual).length&&keys.every(k=>
    Object.prototype.hasOwnProperty.call(actual,k)&&sameJSON(expected[k],actual[k],tolerance));
}
// The format identifies the numerical protocol. The producer version identifies the software.
const labSession11={producer:'MULE-M',version:'1.21.6'};
// Website 1.9.1 reads the 1.14.0 profile exporter.
const profileSession11={producer:'MULE-M',version:'1.14.0'};
const previous11=['1.1.0','1.1.1','1.2.0','1.2.1','1.2.2','1.2.3','1.3.0','1.3.1','1.3.2','1.3.3','1.3.4','1.3.5','1.4.0','1.4.1','1.4.2','1.5.0','1.5.1','1.5.2','1.6.0','1.6.1','1.7.0','1.8.0','1.8.1','1.8.2','1.9.0','1.9.1','1.9.2','1.10.0','1.11.0','1.11.1','1.12.0','1.12.1','1.12.2'];
function sessionSource11(x,format){
 if(!('format' in x)&&!('producer' in x)&&previous11.includes(x.version))return 'archive';
 if(x.format!==format)throw Error();
 if(x.producer===labSession11.producer&&[labSession11.version,'1.21.5','1.21.4','1.21.3','1.21.2','1.21.1','1.21.0','1.20.0','1.19.0','1.18.1','1.18.0','1.17.1','1.17.0','1.16.0','1.15.0','1.14.1',profileSession11.version,'1.13.0','1.13.0-rc.3','1.13.0-rc.2','1.13.0-rc.1'].includes(x.version))return 'laboratory';
 if(format==='I11-ORd-fixed/1'&&x.producer==='mule-m-science'&&['1.9.0','1.8.0','1.8.0-rc.3','1.8.0-rc.2','1.8.0-rc.1'].includes(x.version))return 'website';
 throw Error();
}
function validProfileCredits(credits,legacy){
  if(sameJSON(credits11,credits))return true;
  if(!legacy)return false;
  const {encoding,encodingSource,...ord}=credits11.ord;
  return sameJSON({kcl:credits11.kcl,ord},credits);
}
function download(name,obj){
  const href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:"application/json"}));
  const b=document.createElement("a");b.href=href;b.download=name;b.click();setTimeout(()=>URL.revokeObjectURL(href),5000);
}

;
// File exports remain in the browser. Shared by the study and the T-wave tools.
function file12(name,type,data){
 const b=data instanceof Blob?data:new Blob([data],{type});
 const u=URL.createObjectURL(b),anchor=document.createElement('a');
 anchor.href=u;anchor.download=name;anchor.click();setTimeout(()=>URL.revokeObjectURL(u),15000);
}
function artwork12(svg,name,asPng,report){
 const markup=new XMLSerializer().serializeToString(svg);
 if(!asPng){file12(name+'.svg','image/svg+xml',markup);return}
 const src=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'})),img=new Image();
 img.onload=()=>{
   const out=document.createElement('canvas'),box=svg.viewBox.baseVal;
   out.width=3200;out.height=Math.round(out.width*box.height/box.width);
   const ct=out.getContext('2d');ct.fillStyle='white';ct.fillRect(0,0,out.width,out.height);
   ct.drawImage(img,0,0,out.width,out.height);URL.revokeObjectURL(src);
   out.toBlob(b=>b?file12(name+'.png','image/png',b):report(),'image/png');
 };
 img.onerror=()=>{URL.revokeObjectURL(src);report()};img.src=src;
}
function csv12(name,rows){
 const str=rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
 file12(name+'.csv','text/csv;charset=utf-8','\uFEFF'+str+'\r\n');
}
function esc12(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function waveSVG12({series,caption,cursors=[],lo=180,hi=560,step=2,footer='',mobile=false,marks=[],plot=null}){
 const W=plot?.width??(mobile?540:960),H=plot?.height??(mobile?350:326);
 const X=plot?48:72,R=W-(plot?20:23),Y=plot?36:85,B=H-(plot?26:footer?62:34);
 const legend=plot?16:49,font=plot?13:mobile?16:15;
 const x=i=>X+(R-X)*(i*step-lo)/(hi-lo);
 const lim=Math.max(1,...series.flatMap(s=>s.values.slice(lo/step,hi/step+1).map(Math.abs)));
 const L=Math.ceil(lim/10)*10,y=v=>(B+Y)/2-(B-Y)*v/(2*L);
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc12(caption)}" font-family="Arial,sans-serif" font-size="${font}" fill="${plot?'#263e56':'#213950'}"><rect width="100%" height="100%" fill="white"/>${plot?'':`<text x="12" y="23" font-size="18" font-weight="bold">${esc12(caption)}</text>`}<text x="${plot?4:12}" y="${legend+5}">µV</text>`;
 series.forEach((s,j)=>{
   const a=X+j*(plot?Math.min(100,(R-X)/series.length):mobile?125:180);
   svg+=`<path d="M${a} ${legend}h${plot?23:32}" fill="none" stroke="${s.color}" stroke-width="3" stroke-dasharray="${s.dash||'none'}"/><text x="${a+(plot?28:38)}" y="${legend+5}">${esc12(s.name)}</text>`
 });
 for(let v of [-L,-L/2,0,L/2,L]){
   svg+=`<path d="M${X} ${y(v)}H${R}" stroke="${v?'#dbe3eb':'#77899b'}"/><text x="${X-7}" y="${y(v)+5}" text-anchor="end">${v}</text>`
 }
 for(let k=0;k<=4;k++){
   const t=lo+(hi-lo)*k/4,px=x(t/step);
   svg+=`<path d="M${px} ${Y}V${B}" stroke="#dbe3eb"/><text x="${px}" y="${B+21}" text-anchor="middle">${t}</text>`
 }
 for(const s of series){
  const line=s.values.slice(lo/step,hi/step+1).map((v,j)=>x(j+lo/step).toFixed(2)+','+y(v).toFixed(3)).join(' ');
  svg+=`<polyline points="${line}" fill="none" stroke="${s.color}" stroke-width="${plot?2.35:2.65}" stroke-linejoin="round" stroke-dasharray="${s.dash||'none'}"/>`
 }
 cursors.forEach((t,i)=>{
  const a=x(t/step),left=cursors[0]<=cursors[1]?i===0:i===1,color=i?'#b43900':'#0040bd';
  svg+=`<path stroke="${color}" stroke-width="2.05" stroke-dasharray="4 3" d="M${a} ${Y}V${B}"/><text x="${a+(left?-3:3)}" y="${Y-9}" fill="${color}" text-anchor="${left?"end":"start"}" stroke="white" stroke-width="2.5" paint-order="stroke" font-weight="bold">${plot?'':cursors.length===1?'t':i?'B':'A'}</text>`
 });
 marks.forEach(m=>{if(m)svg+=`<circle cx="${x(m.idx)}" cy="${y(m.value)}" r="4.6" stroke="white" fill="${m.color}" stroke-width="1.5"/>`});
 if(plot)return svg+`<text x="4" y="${B+21}">ms</text></svg>`;
 return svg+`<text x="13" y="${B+21}">ms</text><text x="12" y="${H-10}" font-size="${mobile?13:14}">${esc12(footer)}</text></svg>`;
}

;
// Windowed measurements on saved lead samples. Peak times stay on the grid.
function peak12(v,kind){
 if(kind==='abs'){
  const p=latePeak01(v);return {idx:p.time/2,value:p.value};
 }
 const sign=kind==='pos'?1:-1,top=Math.max(...v.slice(90,281).map(x=>sign*x));
 if(top<=0)return {error:'absent'};
 const same=[];
 for(let i=90;i<=280;i++)if(top-sign*v[i]<=1e-9)same.push(i);
 if(same.length!==1)return {error:'tie'};
 const i=same[0];
 return i===90||i===280?{error:'edge'}:{idx:i,value:v[i]};
}
function row12(v,kind,A,B){
 const peak=peak12(v,kind);
 let signed=0,absolute=0;
 for(let i=90;i<280;i++){
   const x=v[i],y=v[i+1];
   signed+=x+y;
   absolute+=x*y<0?(x*x+y*y)/(Math.abs(x)+Math.abs(y)):Math.abs(x+y);
 }
 const half=peak.value/2, level=i=>Math.sign(half)*(v[i]-half);
 function cross(d){
   if(!half)return null;
   let i=peak.idx;
   while(i>=90&&i<=280&&level(i)>0)i+=d;
   if(i<90||i>280)return null;
   return 2*(i+d*(half-v[i])/(v[i]-v[i-d]));
 }
 const l=cross(-1),r=cross(1);
 return {peak,A:v[A/2],B:v[B/2],dv:v[B/2]-v[A/2],signed,absolute,width:l===null||r===null?null:r-l};
}
function validTools12(x,leads){
 const fields=['format','lead','kind','A','B','reference_uV','step_ms','window_ms','scale'];
 return x&&Object.keys(x).length===fields.length&&fields.every(k=>Object.hasOwn(x,k))&&
 x.format==='T12/1'&&leads.includes(x.lead)&&['abs','pos','neg'].includes(x.kind)&&
 [x.A,x.B].every(i=>Number.isInteger(i)&&i>=180&&i<=560&&i%2===0)&&
 x.reference_uV===0&&x.step_ms===2&&JSON.stringify(x.window_ms)==='[180,560]'&&x.scale==='symmetric-visible';
}
function measure12({T,lang,leads,lead,ecg,visible,colors,dashes,save,restore}){
 const dlg=document.createElement('dialog'),id=s=>dlg.querySelector('#'+s),leadName=leads[lead];
 dlg.id='measure12';dlg.setAttribute('aria-labelledby','measTitle');
 const f=(v,k=2)=>Number.isFinite(v)?v.toLocaleString(lang,{minimumFractionDigits:k,maximumFractionDigits:k}):'—';
 const series=shortNames01.map((name,i)=>({name,i,color:colors[i],dash:dashes[i].join(' '),values:ecg[i]})).filter(s=>visible(s.i));
 const zone=document.getElementById('distribution').value,base=shortNames01[+document.getElementById('background').value];
 const region=zone==='whole'?('Both ventricles'):[('Inner third'),('Middle third'),('Outer third')][+zone]+(', background ')+base;
 const signed=(v,k=2)=>(Number.isFinite(v)&&v>=.5*10**(-k)?'+':'')+f(v,k);
 const labels={abs:('Largest |V|'),pos:('Positive maximum'),neg:('Negative minimum')};
 const errors={absent:('Absent'),tie:('Ambiguous'),edge:('At edge')};
 const cfg=restore||{format:'T12/1',lead:leadName,kind:'abs',A:300,B:400,reference_uV:0,step_ms:2,window_ms:[180,560],scale:'symmetric-visible'};
 dlg.innerHTML=`<div class="measBody" role="region" aria-labelledby="measTitle" tabindex="0"><div class="measBar"><h2 id="measTitle">${('T wave in')} ${leadName}</h2>
 <select id="pMode" aria-label="${('Peak criterion')}">${Object.entries(labels).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>
 <button id="leave12">${('Back')}</button></div><div id="wave12" aria-label="${region}"></div>
 <div class="waveCaption"><span>${region}</span><span>${('Reference')} 0 µV</span></div>
 <div class="curs12">${['A','B'].map(i=>`<label>${i}<input id="cur${i}" type="range" min="180" max="560" step="2" value="${cfg[i]}"><output id="time${i}"></output></label>`).join('')}<b id="sep12"></b></div>
 <span id="cursorResult122" role="status" aria-atomic="true" class="result122"></span><div id="read12"></div>
 <div class="measMeta"><p class="measWarning">${('Cursor differences use B − A. The interval between surface peaks does not measure ΔAPD90. A dash means the measurement is unavailable.')}</p>
 <details><summary>${('Measurement criteria')}</summary><p>${('Samples are 2 ms apart and the reference is 0 µV. In the 180–560 ms window, “Largest |V|” selects the first sample with the greatest magnitude and retains its sign. A positive maximum or negative minimum must be unique and lie inside the window, away from its endpoints. Interpolation gives the width at half amplitude. Areas cover the full window.')}</p>
 <p>${('To reopen the JSON file, return to “Cell profiles and 12-lead ECG,” open “Method and files,” and select “Import.” On narrow screens, open “More options” (•••) first.')}</p></details></div></div>
 <div class="measBar measExport" role="group" aria-label="${('Export')}">${['SVG','PNG','CSV','JSON'].map(k=>`<button id="ex${k}">${k}</button>`).join('')}<span>${('JSON saves both cursors and the peak criterion.')}</span></div>`;
 document.body.append(dlg);id('leave12').onclick=()=>dlg.close();
 id('pMode').value=cfg.kind;
 const rect=(titles,rows)=>`<div class="measTable"><table><thead><tr>${titles.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,j)=>`<td data-label="${titles[j]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 let csv,figure;
 function render(){
  const {kind,A,B}=cfg;
  id('timeA').textContent=A+' ms';id('timeB').textContent=B+' ms';id('sep12').textContent=`B − A = ${B-A} ms`;
  id('cursorResult122').textContent=`A = ${A} ms, B = ${B} ms, B − A = ${B-A} ms`;
  const rows=series.map(s=>({...row12(s.values,kind,A,B),name:s.name,color:s.color}));
  const marks=rows.filter(s=>!s.peak.error).map(s=>({...s.peak,color:s.color}));
  figure={series,caption:`MULE-M 1.21.6    ${leadName} (${labels[kind]})`,cursors:[A,B],marks};
  id('wave12').innerHTML=waveSVG12({...figure,mobile:dlg.clientWidth<680});
  let html=rect([('Profile'),('Peak µV'),'t ms','A µV','B µV','B − A µV',('Width ms'),'∫V µV·ms','∫|V| µV·ms'],rows.map(r=>[r.name,errors[r.peak.error]||f(r.peak.value),f(r.peak.idx*2,0),f(r.A),f(r.B),signed(r.dv),f(r.width),f(r.signed),f(r.absolute)]));
  const pairs=rows.flatMap((u,i)=>rows.slice(0,i).map(z=>[u.name+' − '+z.name,u.peak.value-z.peak.value,2*(u.peak.idx-z.peak.idx)]));
  if(pairs.length)html+=rect([('Peaks'),'ΔV µV','Δt ms'],pairs.map(([s,x,t])=>[s,signed(x),signed(t,0)]));
  id('read12').innerHTML=html;
  csv=[['version','method','lead','criterion','reference_uV','window_ms','step_ms','cursor_A_ms','cursor_B_ms','zone','background'],['1.21.6','I11-ORd-fixed',leadName,kind,0,'180..560',2,A,B,zone,zone==='whole'?null:base],
   ['profile','status','peak_uV','peak_ms','A_uV','B_uV','B_minus_A_uV','half_width_ms','area_uV_ms','absolute_area_uV_ms'],
   ...rows.map(r=>[r.name,r.peak.error||'ok',r.peak.value,r.peak.error?null:2*r.peak.idx,r.A,r.B,r.dv,r.width,r.signed,r.absolute]),
   ['peaks','delta_uV','delta_ms'],...pairs.map(r=>r.map(x=>Number.isNaN(x)?null:x)),['time_ms',...series.map(s=>s.name+'_uV')],...Array.from({length:191},(_,j)=>[180+2*j,...series.map(s=>s.values[90+j])])];
 }
 for(const i of ['A','B'])id('cur'+i).oninput=e=>{cfg[i]=+e.target.value;render()};
 id('pMode').onchange=e=>{cfg.kind=e.target.value;render()};
 const name='MULE-M-1.21.6-T-'+leadName;
 for(const fmt of ['SVG','PNG'])id('ex'+fmt).onclick=()=>{
   const {A,B}=cfg,exportPlot=document.createElement('div');
   exportPlot.innerHTML=waveSVG12({...figure,footer:`${region}    A = ${A} ms    B = ${B} ms    Δt = ${B-A} ms    ${('Reference')} 0 µV`});
   artwork12(exportPlot.firstChild,name,fmt==='PNG',()=>alert(('Could not export the image.')));
 };
 id('exCSV').onclick=()=>csv12(name,csv);id('exJSON').onclick=()=>save(cfg);
 dlg.onclose=()=>{window.removeEventListener('resize',render);dlg.remove()};
 window.addEventListener('resize',render);dlg.showModal();render();
}

;
// Rescale the drawing surface only. Every stored sample keeps its original time and voltage.
function trace01(canvas,series,lo,hi,top,now,label,lang){
 const ap=!label,low=ap?-100:-top;
 const {width:w,height:h}=canvas.getBoundingClientRect();
 if(w<10||h<10)return;
 const scale=Math.min(4,Math.max(2,window.devicePixelRatio||1));
 const pw=Math.round(w*scale),ph=Math.round(h*scale);
 if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
 const c=canvas.getContext('2d');
 c.setTransform(pw/w,0,0,ph/h,0,0);
 c.clearRect(0,0,w,h);
 const tiny=h<76||w<114,mini=h<113||w<200;
 const f=tiny?9:mini?10:w>=300?12:11;
 const font=(size,bold=450)=>{c.font=bold+' '+size+'px system-ui, sans-serif'};
 font(f);
 const tick=v=>String(v).replace('-','−');
 const left=ap?Math.ceil(c.measureText('−100').width)+8:Math.max(c.measureText(tick(-top)).width+6,mini?24:32);
 const compactAP=ap&&(mini||w<=245||h<125);
 const right=w-(compactAP?29:mini?10:15);
 const y0=ap?(mini?10:19):tiny?6:mini?15:23, y1=h-(tiny?12:mini?16:22);
 if(y1<=y0||left>=right)return;
 const x=t=>left+(right-left)*(t-lo)/(hi-lo),y=v=>y0+(top-v)*(y1-y0)/(top-low);
 const align=v=>(Math.round(v*scale)+.5)/scale;
 const line=(u,v,a,b,col,weight=.65)=>{
    c.strokeStyle=col;c.lineWidth=weight;c.beginPath();c.moveTo(align(u),align(v));c.lineTo(align(a),align(b));c.stroke();
 };
 const text=(s,x,y,align='left',color='#41576b')=>{
   c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
 };
 c.lineCap='butt';c.setLineDash([]);
 const detailedAP=ap&&w>340&&h>=100;
 const divisions=detailedAP?12:8;
 for(let k=0;k<=divisions;k++){
   const u=left+(right-left)*k/divisions;
   line(u,y0,u,y1,k%2?'#e3e9ee':'#dbe3eb',k%2 ? .54:.7);
 }
 const yticks=ap?[-100,-80,-60,-40,-20,0,20,40,60]:[-top,-top*.75,-top*.5,-top*.25,0,top*.25,top*.5,top*.75,top];
 for(const v of yticks){
   line(left,y(v),right,y(v),v===0?'#8ba2b6':'#dbe3eb',v===0 ? .95:.63);
   if(ap?(h>=210||v===-100||v===0||v===60):Math.abs(v)===top||(!mini&&v===0)){
     if(!ap&&tiny&&v<0&&h<46)continue;
     text(tick(v),left-5,y(v),'right');
   }
 }
 const ticks=detailedAP?[0,100,200,300,400,500,600]:[lo,(lo+hi)/2,hi];
 for(const t of ticks)text(tick(t),x(t)+(t===hi&&mini?-3:0),h-(tiny?5:mini?6:8),'center');
 if(ap){
   if(compactAP){
     text('mV',w-2,y0+1,'right');
     text('ms',w-2,h-(tiny?5:mini?6:8),'right');
   }else{
     text('mV',left,8);
     text(('ms from stimulus'),right,8,'right');
   }
 }else{
   font(tiny?10:mini?12:14,670);
   text(label,tiny?3:left,tiny?h*.47:mini?6:10,'left','#142639');
   if(!tiny&&w>=152&&now>=lo&&now<=hi){
     const sel=series.at(-1),v=sel.data[now/2];
     font(f,550);
     text(v.toLocaleString(lang,{maximumFractionDigits:1}).replace(/^-/,'−')+' µV',right,mini?6:10,'right',sel.col);
   }
 }
 if(now>=lo&&now<=hi){
   c.setLineDash([2.5,2.5]);line(x(now),y0,x(now),y1,'#923051',1.25);c.setLineDash([]);
 }
 const step=ap ? .1:2;
 c.save();c.beginPath();c.rect(left-1.6,y0-1.6,right-left+3.2,y1-y0+3.2);c.clip();
 c.lineCap='round';c.lineJoin='round';
 for(const {data,col,dash,wide} of series){
   c.strokeStyle=col;c.lineWidth=wide*(ap?1.12:tiny ? .72:mini ? .89:1);
   c.setLineDash(dash);c.beginPath();
   for(let i=lo/step;i<=hi/step;i++){
     if(i===lo/step)c.moveTo(x(i*step),y(data[i]));
     else c.lineTo(x(i*step),y(data[i]));
   }
   c.stroke()
 }
 c.restore();
 if(now>=lo&&now<=hi){
   const sel=series.at(-1),u=now/step,i=Math.floor(u),j=Math.min(i+1,sel.data.length-1);
   const v=sel.data[i]+(u-i)*(sel.data[j]-sel.data[i]);
   c.beginPath();c.arc(x(now),y(v),tiny?2.15:mini?2.85:3.65,0,2*Math.PI);
   c.fillStyle=sel.col;c.fill();c.lineWidth=1;c.strokeStyle='#fff';c.stroke()
 }
 canvas.timeAt=clientX=>lo+Math.min(1,Math.max(0,(clientX-canvas.getBoundingClientRect().left-left)/(right-left)))*(hi-lo);
}

;
// Use the same signed extremum and sampling interval as the measurement table.
const late01={low:180,high:560,step:2};
function latePeak01(samples){
 const {low,high,step}=late01;
 let i=low/step;
 for(let j=i+1;j<=high/step;j++)if(Math.abs(samples[j])>Math.abs(samples[i]))i=j;
 return {time:i*step,value:samples[i]};
}

const peakPairs01=[[1,0],[2,0],[2,1]];
function oppositePeaks01(peaks,pair){
 const [a,b]=peakPairs01[pair];
 return peaks[a].value*peaks[b].value<0;
}
const shortNames01=['Endo','M','Epi'];
// Use the original signed peak samples for every comparison in both views.
function peakDisplay01(lang){
 const fmt=new Intl.NumberFormat(lang,{maximumFractionDigits:2,minimumFractionDigits:2});
 const voltage=v=>fmt.format(Math.abs(v)<.005?0:v).replace('-','−');
 function difference(peaks,pair){
   const [a,b]=peakPairs01[pair];
   const dv=peaks[a].value-peaks[b].value,dt=peaks[a].time-peaks[b].time;
   return [(dv>=.005?'+':'')+voltage(dv),(dt>0?'+':'')+String(dt).replace('-','−')];
 }
 return {voltage,difference};
}
function tWaveMarkup01({names,leads,colors,swatch,T,closeBtn}){
 return `<dialog id="tWave" aria-labelledby="twTitle twLeadName" aria-describedby="twNotes">
  <div class="twTop">
   <h2 id="twTitle">${('T wave')}</h2>
   <div class="twGroup">
    <button id="twPrev" aria-label="${('Previous lead')}">‹</button>
    <select id="twLead" aria-label="${('Lead')}">${leads.map((name,i)=>`<option value="${i}">${name}</option>`).join('')}</select>
    <button id="twNext" aria-label="${('Next lead')}">›</button>
   </div>
   <span id="twRegion"></span>
   <div class="twGroup" id="twZoom" role="group" aria-label="${('Time zoom')}">
     ${[1,2,4].map(z=>`<button data-zoom="${z}" title="${('Zoom around cursor')}" aria-pressed="false">${z}×</button>`).join('')}
   </div>
   <button id="twMeasure" aria-label="${('Measure with two cursors')}"><span>${("Measure")} </span>Δ</button>
   ${closeBtn}
  </div>
  <div class="twPlots">
   <svg id="twGraph" role="img" aria-labelledby="twTitle twLeadName" aria-describedby="twNotes" xmlns="http://www.w3.org/2000/svg"></svg>
   <label class="twTime"><span>${('Ventricular time')}</span>
    <input id="twTime" type="range" min="180" max="560" step="2" value="340" aria-label="${('Ventricular time in ms')}">
    <output for="twTime" id="twClock"></output>
   </label>
  </div>
  <div class="twReadings" role="group" aria-label="${('Profiles visible in both plots')}">
   <div class="twCaption"><strong id="twLeadName"></strong><span>${('Cursor values')}</span></div>
   <div class="twCols"><span>${('Profile')}</span><span>Vₘ (mV)</span><span>ECG (µV)</span><span>${('Peak')} (µV)</span></div>
   ${names.map((name,k)=>`<div class="twRow" style="--ink:${colors[k]}">
    <div class="twHeading">
     <label class="twName"><input class="twToggle" type="checkbox" checked aria-controls="twGraph" aria-label="${name+(', action potential and T wave')}">${swatch(k)}<span>${name}</span><b>${shortNames01[k]}</b></label>
     <button type="button" class="twSolo" aria-controls="twGraph"></button>
    </div>
    <div class="twVm"><span>Vₘ</span><strong></strong><span>mV</span></div>
    <div class="twEcg"><span>ECG</span><strong></strong><span>µV</span></div>
    <button class="twPeak" data-off="${('Hidden')}"><span>${('Go to peak')}</span><b></b><span>µV</span><time></time></button>
   </div>`).join('')}
  </div>
  <div id="twCompare" role="group" aria-labelledby="twCompareTitle">
   <div class="twCompareTitle">
    <strong id="twCompareTitle">${('Peak differences')}</strong>
    <span id="twDeltaSummary" aria-live="polite"></span>
   </div>
   <div id="twPairs">
   ${peakPairs01.map(([a,b])=>`<button type="button" class="twPair" aria-controls="twGraph" data-pair="${a}-${b}">
    <span class="twOrder"><b style="color:${colors[a]}">${shortNames01[a]}</b> − <b style="color:${colors[b]}">${shortNames01[b]}</b></span>
    <span>ΔV <strong class="twDV"></strong> µV</span>
    <span>Δt <strong class="twDT"></strong> ms</span>
   </button>`).join('')}
   </div>
   <span id="twNoPair" role="status" hidden>${('Enable another profile to compare peaks.')}</span>
  </div>
  <div id="twNotes">
   <span>${('Potentials align with the earliest activation. Each lead has its own scale. ▲ marks opposite signs. Δt may span different lobes and does not measure ΔAPD90.')}</span>
   <span>${('Peaks correspond to the greatest voltage magnitude over 180–560 ms. ΔV uses unrounded signed voltages. The window does not define clinical T-wave boundaries.')}</span>
  </div>
 </dialog>`;
}

function installTWave01({save,$,names,leads,colors,dashes,T,lang,order,at,first,dt,onProfiles,display,peaksForLead}){
 const {low,high,step}=late01;
 const modal=$('tWave'),graph=$('twGraph'),slider=$('twTime'),select=$('twLead');
 const rows=[...modal.querySelectorAll('.twRow')],zoomButtons=[...$('twZoom').children];
 const toggles=rows.map(row=>row.querySelector('.twToggle'));
 const peakButtons=rows.map(row=>row.querySelector('.twPeak'));
 const visible=k=>toggles[k].checked;
 const num=display.voltage;
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 let signals,lead,selected,ecg,peaks,now,zoom,lo,hi,axis;
 // Each profile is shown as if its activation coincided with the first nodal activation.
 const offsets=order.map(u=>first-u.metrics.activation);
 const vm=(k,t)=>at(order[k],t-offsets[k]);
 const syncChecks=profileChecks01(toggles,names,T,changeProfiles);
 function changeProfiles(mask){
   selected=onProfiles(mask);
   syncProfiles(mask);
   updatePairs();
   plot();
 }
 function syncProfiles(mask){
   syncChecks(mask);
   const count=mask.filter(Boolean).length;
   rows.forEach((row,k)=>{
     const on=visible(k),only=on&&count===1;
     const solo=row.querySelector('.twSolo');
     row.classList.toggle('twOff',!on);
     solo.textContent=only?('All'):('Only');
     solo.setAttribute('aria-label',only?('Show all three profiles'):('Show only ')+names[k]);
     peakButtons[k].disabled=!on;
     peakButtons[k].title=on?peakButtons[k].getAttribute('aria-label')||'':'';
     peakButtons[k].setAttribute('aria-hidden',String(!on));
   });
 }
 function chooseLead(i){
   lead=(i+leads.length)%leads.length;
   select.value=String(lead);
   $('twLeadName').textContent=('Lead ')+leads[lead];
   ecg=signals.map(s=>s.lead_uV[lead]);
   peaks=peaksForLead(lead);
   updatePairs();
   rows.forEach((row,k)=>{
     const p=peaks[k],b=peakButtons[k];
     b.querySelector('b').textContent=num(p.value);
     b.querySelector('time').textContent=p.time+' ms';
     b.setAttribute('aria-label',('Go to peak for ')+names[k]+', '+num(p.value)+' µV, '+p.time+' ms');
     b.title=visible(k)?b.getAttribute('aria-label'):'';
   });
 }
 // Differences use the stored signed peak samples, never the rounded legend values.
 const pairButtons=[...$('twPairs').querySelectorAll('button')];
 let chosen=0;
 function updatePairs(){
   const available=peakPairs01.map(([a,b])=>visible(a)&&visible(b));
   if(!available[chosen])chosen=available.indexOf(true);
   $('twPairs').hidden=chosen<0;
   $('twPairs').classList.toggle('onePair',available.filter(Boolean).length===1);
   $('twNoPair').hidden=chosen>=0;
   const opposite=chosen>=0&&oppositePeaks01(peaks,chosen);
   $('twCompareTitle').classList.toggle('polarity',opposite);
   $('twCompareTitle').textContent=opposite?('▲ Opposite polarity'):('Peak differences');
   pairButtons.forEach((button,j)=>{
     button.hidden=!available[j];
     button.classList.remove('opposite');
     button.setAttribute('aria-pressed',String(j===chosen));
     const dv=button.querySelector('.twDV'),dt=button.querySelector('.twDT');
     if(button.hidden){
       dv.textContent=dt.textContent=button.title='';
       button.removeAttribute('aria-label');
       return;
     }
     const [a,b]=peakPairs01[j];
     [dv.textContent,dt.textContent]=display.difference(peaks,j);
     const opposite=oppositePeaks01(peaks,j);
     button.classList.toggle('opposite',opposite);
     const label=names[a]+(' minus ')+names[b]+', ΔV '+dv.textContent+' µV, Δt '+dt.textContent+' ms'+(opposite?('. Opposite polarity. These may be different lobes'):'');
     button.setAttribute('aria-label',label);
     button.title=label+'. '+('Select to mark both peaks.');
   });
 }
 function pairInView(){
   return chosen>=0&&peakPairs01[chosen].every(k=>peaks[k].time>=lo&&peaks[k].time<=hi);
 }
 function pairGuide(x,y){
   const note=$('twDeltaSummary');
   if(chosen<0){note.textContent='';return ''}
   const [a,b]=peakPairs01[chosen],p=peaks[a],q=peaks[b];
   const dt=p.time-q.time;
   if(!pairInView()){
     note.textContent=('Select the pair to see both peaks');
     return '';
   }
   note.textContent=dt===0
     ?shortNames01[a]+(' and ')+shortNames01[b]+(' peak at the same time')
     :shortNames01[a]+' '+Math.abs(dt)+' ms '+(dt>0?('after '):('before '))+shortNames01[b];
   const x1=x(q.time),y1=y(q.value),x2=x(p.time),y2=y(p.value);
   const path=`M${x1} ${y1}H${x2}V${y2}`;
   return `<g id="twCaliper" aria-hidden="true" pointer-events="none" fill="none">
     <path d="${path}" stroke="white" stroke-width="2.5" opacity=".55"/>
     <path d="${path}" stroke="#314961" stroke-dasharray="4 3" stroke-width="1.25"/>
     <circle cx="${x1}" cy="${y1}" r="8" stroke="${colors[b]}" opacity=".75"/>
     <circle cx="${x2}" cy="${y2}" r="8" stroke="${colors[a]}" opacity=".75"/>
   </g>`;
 }
 pairButtons.forEach((button,j)=>button.onclick=()=>{
   chosen=j;
   updatePairs();
   if(!pairInView()){zoom=1;focusWindow()}
   else plot();
 });
 function focusWindow(){
   const width=(high-low)/zoom;
   lo=clamp(now-width/2,low,high-width);hi=lo+width;
   zoomButtons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.zoom===zoom)));
   plot();
 }
 function seek(t,recenter=false){
   now=clamp(step*Math.round(t/step),low,high);
   if(recenter||now<lo||now>hi)focusWindow();
   else read();
 }
 function read(){
   slider.value=now;
   $('twClock').textContent=now+' ms';
   const {x,ys,bounds}=axis||{};
   const px=axis?x(now):0;
   const dot=(k,y)=>`<circle data-profile="${k}" cx="${px}" cy="${y}" r="3.9" fill="${colors[k]}" stroke="#fff" stroke-width="1.3"/>`;
   let markers=`<path d="${(bounds||[]).map(([a,b])=>`M${px} ${a}V${b}`).join('')}" stroke="#923051" stroke-width="1.45" stroke-dasharray="4 3"/>`;
   rows.forEach((row,k)=>{
     if(!visible(k)){
       row.querySelector('.twVm strong').textContent='—';
       row.querySelector('.twEcg strong').textContent='—';
       peakButtons[k].classList.remove('atPeak');
       return;
     }
     const v=vm(k,now),u=ecg[k][now/step];
     row.querySelector('.twVm strong').textContent=num(v);
     row.querySelector('.twEcg strong').textContent=num(u);
     peakButtons[k].classList.toggle('atPeak',peaks[k].time===now);
     if(axis)markers+=dot(k,ys[0](v))+dot(k,ys[1](u));
   });
   if(axis)$('twCursor').innerHTML=markers;
 }
 // Fix the scale from all three profiles over the complete late window.
 function plot(){
   if(!modal.open)return;
   const {width:w,height:h}=graph.getBoundingClientRect();
   if(w<100||h<80){axis=null;graph.replaceChildren();read();return;}
   const narrow=w<460,short=h<285,tiny=h<198;
   const font=narrow||short?10:12,left=narrow?38:53,right=w-(narrow?14:22);
   const top=tiny?15:short?21:30,bottom=h-(short?16:24);
   const gap=tiny?20:short?26:36;
   const middle=top+(bottom-top-gap)*.36;
   const x=t=>left+(right-left)*(t-lo)/(hi-lo);
   const ys=[],bounds=[[top,middle],[middle+gap,bottom]];
   const orderShown=[0,1,2].filter(k=>k!==selected).concat(selected).filter(visible);
   const panelNames=[('Action potentials')+'  (mV)','ECG  '+leads[lead]+'  (µV)'];
   const tx=(u,v,str,align='middle',title=false)=>`<text x="${u}" y="${v}" text-anchor="${align}" font-size="${title?font+1:font}" font-weight="${title?630:450}" fill="${title?'#142639':'#41576b'}">${str}</text>`;
   const label=n=>String(+n.toFixed(2)).replace('-','−').replace('.',('.'));
   const tickStep=(size,n)=>{const a=size/n,b=10**Math.floor(Math.log10(a));return b*[1,2,2.5,5,10].find(t=>t*b>=a)};
   const tick=tickStep(hi-lo,Math.max(3,Math.floor((right-left)/(narrow?46:65))));
   const ticks=[lo,hi];
   for(let t=Math.ceil(lo/tick)*tick;t<hi;t+=tick){
     if(x(t)-left>font*3.25&&right-x(t)>font*3.25)ticks.push(t);
   }
   let svg=ticks.map(t=>tx(x(t),h-3,label(t))).join('');
   for(const [panel,[a,b]] of bounds.entries()){
     const pool=panel?ecg.flatMap(r=>r.slice(low/step,high/step+1)):null;
     const min=panel?Math.min(0,...pool):-90,max=panel?Math.max(0,...pool):40;
     const pad=Math.max((max-min)*.075,.05);
     const lower=min-pad,upper=max+pad;
     const y=v=>a+(b-a)*(upper-v)/(upper-lower);
     ys.push(y);
     svg+=tx(left,a-(tiny?4:8),panelNames[panel],'start',true);
     if(panel)svg+=tx(right,a-(tiny?4:8),('Time (ms)'),'end');
     svg+=`<clipPath id="twClip${panel}"><rect x="${left}" y="${a}" width="${right-left}" height="${b-a}"/></clipPath>`;
     for(const t of ticks)svg+=`<path d="M${x(t)} ${a}V${b}" stroke="#e3e9ee" stroke-width=".8"/>`;
     const dy=tickStep(upper-lower,Math.max(2,Math.floor((b-a)/(short?17:28))));
     for(let j=Math.ceil(lower/dy);j<=Math.floor(upper/dy);j++){
       const py=y(j*dy);
       svg+=`<path d="M${left} ${py}H${right}" stroke="${j===0?'#859aac':'#dbe3eb'}" stroke-width="${j===0?1.1:.8}"/>`;
       svg+=tx(left-6,py+font*.33,label(j*dy),'end');
     }
     svg+=`<g clip-path="url(#twClip${panel})" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
     for(const k of orderShown){
       const data=panel?ecg[k]:order[k].v,delta=panel?step:dt,offset=panel?0:offsets[k];
       const start=Math.max(0,Math.floor((lo-offset)/delta)),end=Math.min(data.length-1,Math.ceil((hi-offset)/delta));
       let path='';
       for(let j=start;j<=end;j++){
         path+=(j===start?'M':'L')+x(offset+j*delta).toFixed(2)+' '+y(data[j]).toFixed(2);
       }
       svg+=`<path class="twTrace" data-profile="${k}" d="${path}" stroke="${colors[k]}" stroke-width="${(orderShown.length===1||k===selected?2.7:2.08)*(short||narrow ? .8 : 1)}" stroke-dasharray="${dashes[k].join(' ')||'none'}"/>`;
     }
     svg+='</g>';
   }
   svg+=pairGuide(x,ys[1]);
   peaks.forEach(({time,value},k)=>{
     if(!visible(k)||time<lo||time>hi)return;
     svg+=`<circle class="twMarker" data-profile="${k}" cx="${x(time)}" cy="${ys[1](value)}" r="5" stroke="${colors[k]}" fill="white" stroke-width="2.1"/>`;
   });
   graph.setAttribute('viewBox',`0 0 ${w} ${h}`);
   graph.innerHTML=svg+'<g id="twCursor"></g>';
   axis={x,ys,bounds,left,right};
   read();
 }
 function position(e){
   if(!axis)return;
   const frac=(e.clientX-graph.getBoundingClientRect().left-axis.left)/(axis.right-axis.left);
   seek(clamp(lo+frac*(hi-lo),Math.ceil(lo/step)*step,Math.floor(hi/step)*step));
 }
 graph.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   e.preventDefault();graph.setPointerCapture(e.pointerId);position(e);
   slider.focus({preventScroll:true});
 };
 graph.onpointermove=e=>{if(graph.hasPointerCapture(e.pointerId))position(e)};
 slider.oninput=()=>seek(+slider.value,zoom>1);
 slider.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();seek(now+(e.key==='ArrowRight'?step:-step));
   }
 };
 rows.forEach((row,k)=>{
   row.querySelector('.twSolo').onclick=()=>{
     const showAll=visible(k)&&toggles.filter(input=>input.checked).length===1;
     changeProfiles(toggles.map((_,j)=>showAll||j===k));
   };
   peakButtons[k].onclick=()=>seek(peaks[k].time,true);
 });
 zoomButtons.forEach(b=>b.onclick=()=>{zoom=+b.dataset.zoom;focusWindow()});
 select.onchange=()=>{chooseLead(+select.value);plot()};
 $('twPrev').onclick=()=>{chooseLead(lead-1);plot()};
 $('twNext').onclick=()=>{chooseLead(lead+1);plot()};
 new ResizeObserver(plot).observe(graph);
 const measure=restore=>measure12({T,lang,leads,lead,ecg,visible,colors,dashes,save,restore});
 $('twMeasure').onclick=()=>measure();
 return (index,currentSignals,clock,active,mask,pair,restore)=>{
   if(pair!==undefined)chosen=pair;
   signals=currentSignals;selected=active;
   const region=$('distribution');
   $('twRegion').textContent=region.selectedOptions[0].getAttribute('aria-label')+(region.value==='whole'?'':(', background cell ')+names[+$('background').value].toLocaleLowerCase(lang));
   syncProfiles(mask);chooseLead(index);
   now=clock>=low&&clock<=high?clock:peaks[active].time;
   zoom=1;
   modal.showModal();focusWindow();
   slider.focus({preventScroll:true});if(restore)measure(restore);
 };
}

;
function peakGridMarkup01(){
 return `<aside id="peakGrid" aria-labelledby="peakTitle">
   <div class="peakBar">
     <h2 id="peakTitle"></h2>
     <span id="peakWindow">max |V|, ${late01.low}–${late01.high} ms</span>
     <span id="peakHelp"></span><span id="peakPolarity" hidden></span>
     <button type="button" id="peakToggle" aria-expanded="false" aria-controls="peakTables"></button>
   </div>
   <div id="peakTables" hidden></div>
 </aside>`;
}

function installPeakGrid01({$,T,names,leads,colors,display,open,draw}){
 const grid=$('peakGrid'),tables=$('peakTables'),toggle=$('peakToggle');
 const work=grid.parentElement,frames=[...$('bioLeads').children];
 const small=window.matchMedia('(max-width:760px), (max-height:539px)');
 const state={wide:true,compact:false};
 const mode=()=>small.matches?'compact':'wide';
 let previous,selection,marked;
 function highlight(i){
   if(marked)marked.classList.remove('peakMatch');
   marked=frames[i];
   if(marked)marked.classList.add('peakMatch');
 }
 function layout(){
   const expanded=state[mode()];
   work.classList.toggle('tableInstead',small.matches&&expanded);
   tables.hidden=!expanded;
   toggle.setAttribute('aria-expanded',String(expanded));
   toggle.textContent=expanded?(small.matches?('Show ECG'):('Hide table')):('Show table');
   if(!expanded)highlight();
 }
 toggle.onclick=()=>{
   state[mode()]=!state[mode()];
   layout();
   draw();
 };
 small.addEventListener('change',()=>{if(!document.body.classList.contains('paper01')){layout();draw()}});
 window.addEventListener('afterprint',()=>{
   document.body.classList.remove('paper01');
   layout();draw();
 });
 layout();
 function colorName(k,short){
   return `<span style="color:${colors[k]}">${short?shortNames01[k]:names[k]}</span>`;
 }
 function header(pair,solo){
   const text=solo!==-1?colorName(solo,false):peakPairs01[pair].map(k=>colorName(k,true)).join(' − ');
   const delta=solo===-1?'Δ':'';
   return `<th scope="col"><div class="peakNames">${text}</div>
      <div class="peakNumbers"><span>${delta}V (µV)</span><span>${delta}t (ms)</span></div></th>`;
 }
 function reading(i,peaks,pair,solo){
   const [v,t]=solo===-1?display.difference(peaks,pair):[display.voltage(peaks[solo].value),String(peaks[solo].time)];
   const order=solo===-1?peakPairs01[pair].map(k=>names[k]).join((' minus ')):names[solo];
   const delta=solo===-1?'Δ':'';
   const opposite=solo===-1&&oppositePeaks01(peaks,pair);
   const label=leads[i]+', '+order+', '+delta+'V '+v+' µV, '+delta+'t '+t+' ms'+(opposite?('. Opposite polarity. Δt may compare different lobes.'):'');
   return `<td><button class="peakNumbers${opposite?' opposite':''}" type="button" data-channel="${i}" data-pair="${pair}"
     aria-haspopup="dialog" aria-label="${label}" title="${label}">
     <span class="peakV">${v}</span><span class="peakTime">${t}</span>
   </button></td>`;
 }
 function table(start,peaks,columns,solo){
   const group=start===0?('Limb leads'):('Precordial leads');
   return `<table aria-label="${group}" aria-describedby="peakTitle peakWindow peakHelp peakPolarity">
    <thead><tr><th scope="col">ECG</th>${columns.map(pair=>header(pair,solo)).join('')}</tr></thead>
    <tbody>${leads.slice(start,start+6).map((lead,n)=>{
      const i=start+n;
      return `<tr data-lead="${i}"><th scope="row">${lead}</th>${columns.map(pair=>reading(i,peaks[i],pair,solo)).join('')}</tr>`;
    }).join('')}</tbody>
   </table>`;
 }
 frames.forEach((frame,i)=>{
   const match=on=>tables.querySelector('[data-lead="'+i+'"]')?.classList.toggle('linkedLead',on);
   frame.addEventListener('pointerenter',()=>match(true));
   frame.addEventListener('pointerleave',()=>match(false));
   frame.addEventListener('focus',()=>match(true));
   frame.addEventListener('blur',()=>match(false));
 });
 tables.onpointerover=tables.onfocusin=e=>{
   const button=e.target.closest('button');
   highlight(button?+button.dataset.channel:undefined);
 };
 tables.onpointerleave=tables.onfocusout=()=>highlight();
 tables.onclick=e=>{
   const button=e.target.closest('button');if(!button)return;
   const i=+button.dataset.channel,pair=+button.dataset.pair;
   button.focus({preventScroll:true});
   open(i,pair<0?undefined:pair);
   $('tWave').addEventListener('close',()=>{
     // A change of profiles in the enlarged view may have replaced this control.
     if(!button.isConnected||tables.hidden){
       const target=tables.hidden?toggle:tables.querySelector('[data-channel="'+i+'"]');
       target.focus({preventScroll:true});
     }
   },{once:true});
 };
 return (peaks,shown)=>{
   const key=shown.join();
   if(peaks===previous&&selection===key)return;
   previous=peaks;selection=key;highlight();
   const pairs=peakPairs01.map((_,j)=>j).filter(j=>peakPairs01[j].every(k=>shown[k]));
   const solo=pairs.length?-1:shown.indexOf(true);
   const columns=solo===-1?pairs:[-1];
   $('peakPolarity').hidden=solo!==-1||!peaks.some(row=>pairs.some(j=>oppositePeaks01(row,j)));
   $('peakPolarity').textContent=$('peakPolarity').hidden?'':('▲ Opposite signs');
   $('peakTitle').innerHTML=solo===-1
     ?('<span>T-wave peak differences</span><span class="peakShort">T-peak Δ</span>')
     :('T-wave peaks');
   $('peakHelp').textContent=solo===-1?'ΔV uses signed peak voltages. Δt may compare different lobes.':'Peaks retain their voltage sign.';
   tables.innerHTML=table(0,peaks,columns,solo)+table(6,peaks,columns,solo);
 };
}

;
// Both the overview and the enlarged lead always have at least one visible profile.
function profileChecks01(boxes,names,T,onChange){
 boxes.forEach(box=>{
   box.onclick=e=>{if(box.getAttribute('aria-disabled')==='true')e.preventDefault()};
   box.onchange=()=>{
     if(!boxes.some(b=>b.checked))box.checked=true;
     onChange(boxes.map(b=>b.checked));
   };
 });
 return mask=>{
   const single=mask.filter(Boolean).length===1;
   boxes.forEach((box,k)=>{
     const only=single&&mask[k];
     box.checked=mask[k];
     box.setAttribute('aria-disabled',String(only));
     box.closest('label').title=only
       ?('Enable another profile before hiding this one.')
       :(mask[k]?('Hide '):('Show '))+names[k];
   });
 };
}
;
(()=>{
'use strict';
const qs=new URLSearchParams(location.search),lang='en',en=true,T=(a,b)=>(b);
document.documentElement.lang='en-US';
 const research=document.getElementById('headerStudy');
 research.textContent=('Bounds and sensitivity');
 research.href='investigacion.html?lang='+lang;
const phone=qs.get('mode')==='cell',$=id=>document.getElementById(id);
const {kernel:d,search:q,design,verification:checks,ord}=I11;
const from=qs.get("from")||"",moduleLink=v=>"laboratorio.html?lang="+lang+"#"+v;
$('home').href='index.html?lang='+lang;
$('lab').href=moduleLink(/^[a-z0-9]{2,25}$/.test(from)?from:'celula');
$('lab').textContent=from?("Back to module"):('Laboratory');
const lesson=window.muleLesson.context();
if(lesson){
 $('lab').href=lesson[1];
 $('lab').textContent='← '+lesson[0];
 $('lab').referrerPolicy='no-referrer';
}
$('headerCell').textContent=("Cell profiles (standalone)");
$('headerCell').href='identificabilidad.html?lang='+lang+'&mode=cell';
$('headerGuide').textContent=("Guide");$('headerGuide').href='guia.html#i11-'+lang;
$('endText').textContent=("Teaching and research. No diagnostic use.");
const fmt=(x,n=2)=>Number.isFinite(x)?x.toLocaleString(lang,{minimumFractionDigits:n,maximumFractionDigits:n}):'—';
const host=$('app');
if(phone){
 document.title='MULE-M | Cell profiles and 12-lead ECG (standalone)';
 $('headerCell').textContent=("Identifiability");$('headerCell').href='identificabilidad.html?lang='+lang;
 if(parent!==window){
   document.querySelector('header').hidden=true;document.querySelector('footer').hidden=true;
   document.body.classList.add('embedded');
 }
 host.setAttribute('aria-busy','true');
 muleResources.load('comparison').then(()=>cellComparison(host,d,ord,T,lang)).catch(muleResources.problem).finally(()=>host.removeAttribute('aria-busy'));return;
}
document.title='MULE-M | '+('Identifiability');
const model=Model(d),maps=anatomy(d);
const axes=[('Transmural'),('Apicobasal'),('Interventricular'),('Posterior to anterior')];
const bound=q.four.curve[4].best;
const presets=[q.candidate,bound,q.contrast,q.control,q.two.curve[4].best];
const presetLabels=[('Q  Least error with nodal RMS ≥ 10 ms'),('P  Greatest nodal RMS at 25 µV'),('Distinguishable control'),('Homogeneous reference'),('Two axes at 25 µV')];
const fieldLabels=[("Recovery"),("Activation"),"APD90",("Membrane voltage"),("Magnitude of ∇R"),...axes,('Anteroposterior σᵢ'),('Anteroposterior σₑ')];
const options=arr=>arr.map((x,j)=>`<option value="${j}">${x}</option>`).join('');
host.innerHTML=`<div class="heading"><div><p class="kicker">KCL 01 (I11-A)</p>
<h1>${("Repolarization identifiability")}</h1></div>
<div class="links"><a href="#signals">ECG</a><a href="#frontier">${("Search")}</a><a href="#tejido">${("Cell and tissue")}</a><a href="#guide">${("Method")}</a></div></div>
<p class="intro">${("How much can ventricular recovery change while every lead stays within the chosen margin? Compare two distributions with the same activation and electrodes.")}</p>
<div class="row tools"><label>${('Pair')} <select id="preset">${options(presetLabels)}<option value="-1" disabled>${('Custom')}</option></select></label>
<button id="restoreQ">${('Reproduce Q at 50 µV')}</button>
<button id="reset">${('Reset all')}</button><button id="copy">B → A</button>
<button id="save">${('Export pair')}</button><label class="file">${('Import')}<input id="load" type="file" accept=".json,application/json"></label>
<span id="error" role="status"></span></div>
<div class="layout"><section><h2>${("APD90 gradients")}</h2><p class="note">${("Range per axis in ms. Lock a row to retain both values.")}</p>
<div class="matrix"><b class="a">A</b><b class="b">B</b><span>${("Lock")}</span>
${axes.map((name,i)=>`<div class="axis">${name}</div>${['a','b'].map(k=>`<label class="${k}"><output id="o${k+i}"></output><input aria-label="${name} ${k.toUpperCase()} (ms)" type="range" id="${k+i}" min="-25" max="25" step="any"></label>`).join('')}<input type="checkbox" id="lock${i}" aria-label="${('Lock')} ${name}">`).join('')}
</div><div class="ctrl"><label><input id="freeze" type="checkbox"> ${('Keep A fixed')}</label></div>
<p class="note">${("Changing the pair clears the locks and keeps the selected margin.")}</p>
<div class="ctrl"><label>${("Margin per lead")} <b id="epsilon"></b><input type="range" min="5" max="150" step="1" value="50" id="margin"></label></div>
<p class="formula">APD₉₀ = 280 + Σ θᵢ fᵢ &nbsp; ms</p></section>
<div><div class="metrics" id="metrics"></div>
<div id="status" class="status"></div><span class="result122" role="status" aria-atomic="true"></span>
<div class="row"><label>${('Map')} <select id="field">${options(fieldLabels)}</select></label><span class="note">${('Drag to rotate all maps')}</span></div>
<div class="maps">${['A','B','A − B'].map((k,i)=>`<figure><strong>${k}</strong><canvas id="map${i}" width="520" height="424" aria-label="${('Ventricular map')} ${k}"></canvas><div class="scale ${i===2?'diff':''}"></div><div id="range${i}" class="range"></div></figure>`).join('')}</div>
<div class="ctrl">${[['yaw',('Rotation'),-180,180,0,1],['slice',('Section'),-50,100,100,1],['time',('Time'),0,600,340,2]].map(([key,l,min,max,v,step])=>`<label>${l} <b id="o${key}"></b><input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('')}</div>
<p class="note" id="mapNote"></p><details><summary>${('Regional differences and coverage')}</summary><div id="summary"></div></details>
</div></div>
<section id="signals"><h2>${('Twelve leads and residual')}</h2>
<div class="legend"><span class="a">━━ A</span><span class="b">┄┄ B</span><span>${("Pale blue (180–500 ms)")}</span></div>
<p class="note" id="cal"></p>
<div class="grid" id="leads">${model.labels.map((v,i)=>`<button aria-label="${('Enlarge')} ${v}" data-i="${i}"><canvas width="710" height="220"></canvas></button>`).join("")}</div>
<div class="row"><label>${('Enlarge')} <select id="focusLead">${options(model.labels)}</select></label><span>${('Late window')} (180–500 ms)</span></div>
<div class="twocol"><figure><canvas id="zoom" role="img" aria-label="Traces A and B in microvolts" width="1040" height="350"></canvas><figcaption>${('Traces A and B')} (µV)</figcaption></figure><figure><canvas id="diff" role="img" aria-label="Residual A minus B in microvolts" width="1040" height="350" style="width:100%"></canvas><figcaption>${('Residual')} A − B (µV)</figcaption></figure></div>
<p class="note">${("The enlarged view has its own scale. Maroon lines indicate the selected time.")}</p>
<div class="scroll"><table><thead><tr><th>ECG</th><th>RMS 180–500 (µV)</th><th>RMS 0–600 (µV)</th><th>max |Δ| (µV)</th><th>r</th><th>Δt (ms)</th><th>≤ ε</th><th>${('Omission (25 µV)')}</th></tr></thead><tbody id="leadsTable"></tbody></table></div>
<p class="note">${('In the late window, max |Δ| is the largest absolute difference between traces, r is their correlation, and Δt is the difference in peak times (A − B) using the largest absolute voltage in each trace. Omission counts additional pairs that meet the 25 µV limit when that lead is excluded. The electrode stays in place.')}</p>
<details><summary>${('Torso potentials at the contacts')}</summary><div id="contacts"></div></details>
</section>
<section id="frontier"><h2>${('Effect of increasing the signal margin')}</h2>
<div class="twocol"><div><canvas id="curve" role="img" aria-label="Largest nodal RMS difference in milliseconds by signal margin in microvolts" aria-describedby="frontier-note" width="900" height="430"></canvas>
<div class="legend"><span class="a">━━ ${("Four axes")}</span><span style="color:#7c3d76">┄┄ ${("Wall and apicobasal axes")}</span></div>
<p class="note" id="frontier-note">${("Each curve shows the largest nodal RMS at each margin in a finite set of pairs. Lines only guide the eye. The orange line marks ε.")}</p></div>
<div><p>${("At 25 µV, 35 of 56,635 four-axis pairs met the margin. Their largest nodal RMS was 5.19 ms, below the 10 ms target. The same configuration can occur in multiple pairs.")}</p>
<p class="note">${("Repeat the search over stored configurations. Signals are recomputed locally on fixed meshes. You can cancel the search.")}</p>
<div class="row"><select id="set" aria-label="${('Design')}"><option value="four">${('4 axes, 56,635 pairs')}</option><option value="two">${("2 axes, 7,260 pairs")}</option></select><button id="run">${("Search")}</button><button id="cancel" disabled>${("Cancel")}</button></div>
<output id="searchResult"></output><button hidden id="use">${('View selected pair')}</button>
<details><summary>${("Frontier by margin")}</summary><div id="frontTable"></div></details></div></div>
<h3>${('Checks on the two reference pairs')}</h3>
<p class="note">${('P maximizes nodal RMS at 25 µV. Q has the lowest electrical discrepancy among pairs with nodal RMS ≥ 10 ms in the finite four-axis search.')}</p>
<div id="referenceTable"></div>
<p class="note">${('At 50 µV, Q reaches the 10 ms target with nodal RMS but falls below it with integral RMS. Both values use the same KCL 01 mesh. The search and curves retain the nodal definition.')}</p>
<h3>${('Sensitivity to geometry and parameters')}</h3>
<div id="checkTable"></div><p class="note">${("Each row gives nodal recovery RMS (ms) and the maximum of the twelve late RMS values (µV). Coefficients transfer across anatomies without node matching. Resolution can change the classification. These checks do not bound the error in the physiological template.")}</p></section>
<details id="tejido"><summary>${("Ventricular cell and transmural tissue")}</summary><div id="cellPanel"></div></details>
<details id="guide"><summary>${("Method, units and limitations")}</summary>
<p>${("I11-A uses prescribed action potentials and passive finite element transfer. Isolated cell and tissue controls are separate experiments. The comparator APD90 distributions do not come from ORd.")}</p>
<p>${("The activation time at each node equals 30 ms plus the travel time from the nearest of four sites at 1.5 mm/ms. The rise lasts 6 ms and the fall 60 ms. The 90% recovery crossing defines R = activation + APD90. Fields are volume-centered. Wall depth and the interventricular axis are harmonic graph approximations. The two other axes are linear projections.")}</p>
<p>${("Each tetrahedron contributes one quarter of its volume to each of its four nodes. Nodal RMS can exceed the exact integral-based RMS of the linear field. Gradient magnitude uses volume-weighted nodal averages of the element norms. A − B subtracts these magnitudes. The two recovery maps are compared without realignment. Each lead must meet the chosen margin. III, aVR, aVL and aVF depend on I and II. A hypothetical margin does not imply clinical equivalence.")}</p>
<p>${('Nodal RMS is the primary I11-A measure. Integral RMS uses the same ΔR field, interpolated linearly in each tetrahedron. For nodal values xᵢ, its element mean square is [(Σ xᵢ)² + Σ xᵢ²] / 20. Average these mean squares by volume before taking the square root. The result depends on the mesh.')}</p>
<p><a href="I11.md">${('Protocol and reproduction')}</a> &emsp; <a href="DERECHOS.md">${('Data and licenses')}</a></p></details>`;

let pair,A,B,M,geometry,sourceKey,job,result,lastMs=0;
const table=(fields,rows)=>'<div class="scroll"><table><thead><tr>'+fields.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const eps=()=>+$('margin').value,clock=()=>+$('time').value;
function displayMaps(){
 const field=+$('field').value,rotation=+$('yaw').value,slice=+$('slice').value;
 for(const id of ['time','yaw','slice'])$('o'+id).textContent=$(id).value+({time:" ms",yaw:"°",slice:" %"})[id];
 const key=rotation+'@'+slice;
 if(sourceKey!==key){geometry=maps.geometry(rotation,slice);sourceKey=key}
 const select=X=>field===0?X.R:field===1?d.activation:field===2?X.apd:field===3?X.R.map((v,i)=>model.vm(i,X.R,clock())-85):field===4?maps.gradient(X.R):field>=9?I11.spatial.fibre_y2.map(y=>field===9 ? .019+(.174-.019)*y:.236+(.625-.236)*y):d.coordinates.map(row=>row[field-5]);
 let a=select(A),b=select(B),c=a.map((z,i)=>z-b[i]);
 const unit=['ms','ms','ms','mV','ms/mm'][field]||(field>=9?'S/m':'');
 let mn=Math.floor(Math.min(...a,...b)),mx=Math.ceil(Math.max(...a,...b));
 if(field===3){mn=-85;mx=15}
 if(field>=5){mn=0;mx=1}
 if(field===9){mn=.019;mx=.174}
 if(field===10){mn=.236;mx=.625}
 if(mn===mx)mx++;
 const v=ceilStep(maximum([c]));
 [a,b,c].forEach((data,k)=>{
   const lo=k===2?-v:mn,hi=k===2?v:mx;
   maps.draw($('map'+k),geometry,data,lo,hi,k===2);
   $('range'+k).innerHTML=`<span>${lo}</span><span>${unit}</span><span>${hi}</span>`;
 });
 $('mapNote').textContent=field>=9?('The map shows the anteroposterior component of the conductivity tensor. At each node, the calculation uses the volume-weighted mean of the squared anteroposterior component of the fiber direction. A and B use the same tensor.'):('Common A and B scale. A − B uses a symmetric scale. Section as % of radius from center. At 0° the anterior surface faces the viewer. Time controls the ECG cursor and membrane voltage.');
}
function drawECG(){
 const time=clock(),lim=ceilStep(maximum([...A.leads,...B.leads]));
 const series=k=>[{data:A.leads[k],col:'#0040bd'},{data:B.leads[k],col:'#b43900',dash:[13,6]}];
 const focus=+$('focusLead').value;
 host.querySelectorAll('#leads button').forEach((b,k)=>{
   b.setAttribute('aria-pressed',String(k===focus));
   chart(b.firstElementChild,series(k),0,600,lim,{label:model.labels[k],band:true,now:time});
 });
 $('cal').textContent=('Time in ms. Common scale')+' ±'+lim+' µV. '+('Select a lead to enlarge it.');
 const opt={now:time,ticks:[180,260,340,420,500],large:true,label:model.labels[focus]};
 const zoommax=x=>ceilStep(maximum(x.map(a=>a.slice(90,251))));
 chart($('zoom'),series(focus),180,500,zoommax([A.leads[focus],B.leads[focus]]),opt);
 const r=M.rows[focus].residual;
 chart($('diff'),[{data:r,col:'#007669'}],180,500,zoommax([r]),opt);
 $('contacts').innerHTML=table(['mV ('+time+' ms)','A','B','A − B'],'RA LA LL RL C1 C2 C3 C4 C5 C6'.split(' ').map((l,k)=>{
    const a=A.contacts[k][time/2],b=B.contacts[k][time/2];return [l,...[a,b,a-b].map(x=>fmt(x,4))]
 }));
}
function recoveryCriteria(m,margin){
 const electrical=m.uv<=margin,nodal=m.rms>=10,integral=m.integralRms>=10;
 return {electrical,nodal,integral,primary:electrical&&nodal,secondary:electrical&&integral};
}
function evaluate(){
 syncComparisonLinks();
 const test=recoveryCriteria(M,eps());
 $('epsilon').textContent=eps()+' µV';
 $('metrics').innerHTML=[[('Nodal RMS'),fmt(M.rms)+' ms'],[('Integral RMS'),fmt(M.integralRms)+' ms'],[('Max RMS 180–500 ms'),fmt(M.uv)+' µV'],[('Limiting lead'),M.uv<1e-8?'—':M.worst],[('Max RMS 0–600 ms'),fmt(M.full)+' µV']].map(([l,x])=>`<span class="metric"><small>${l}</small><b>${x}</b></span>`).join('');
 const ok=M.rows.filter(z=>z.late.rms<=eps()).length;
 const known=[q.candidate,bound,q.contrast,q.control].find(m=>m.a.every((v,i)=>v===pair.a[i])&&m.b.every((v,i)=>v===pair.b[i]));
 const status=$('status');
 status.classList.toggle('ok',test.primary&&test.secondary);
 status.classList.toggle('partial',!(test.primary&&test.secondary)&&(test.electrical||test.nodal||test.integral));
 const verdict=(met)=>met?'<span class="met">'+('met')+'</span>':('not met');
 const split=test.nodal!==test.integral;
 const explanation=split
   ?('Only nodal RMS reaches the 10 ms threshold.')
   :test.nodal?('Both recovery measures reach the 10 ms threshold.'):('Neither measure reaches 10 ms.');
 const info=('To pass either test, the pair must meet the margin in all 12 leads and reach 10 ms with the corresponding recovery measure.');
 status.innerHTML=`<strong>${ok}/12 ${('within the margin of')} ${fmt(eps(),0)} µV</strong>
 <span class="criterion">${('Nodal (primary)')} &ensp; ${verdict(test.primary)}</span>
 <span class="criterion">${('Integral')} &ensp; ${verdict(test.secondary)}</span>
 <p class="note"><b>${explanation}</b> ${info}</p>
 <p class="note">${known?('A direct solution verified this pair with algebraic error < 0.00001 µV.'):('The numerical error for this pair has not been checked.')} ${('Convergence under mesh refinement has yet to be verified.')}</p>`;
 status.nextElementSibling.textContent=Array.from(status.querySelectorAll('strong,.criterion'),x=>x.textContent.trim()).join('. ');
 $('leadsTable').innerHTML=M.rows.map((v,i)=>`<tr class="${v.late.rms>eps()?'hi':''}"><td>${v.lead}</td><td>${fmt(v.late.rms)}</td><td>${fmt(v.full.rms)}</td><td>${fmt(v.late.peak)}</td><td>${fmt(v.late.correlation,3)}</td><td>${fmt(v.late.peakLag_ms,0)}</td><td>${v.late.rms<=eps()?'✓':'×'}</td><td>${q.four.newly_compatible_on_omission[i]}</td></tr>`).join('');
 graphCurve($('curve'),q,eps());
}
function locks(){
 for(let i=0;i<4;i++)for(let s of ['a','b'])$(s+i).disabled=$('lock'+i).checked||s==='a'&&$('freeze').checked;
}
const cache=new Map();
function one(p){
 const key=p.join(',');
 if(!cache.has(key)){if(cache.size>7)cache.delete(cache.keys().next().value);cache.set(key,model.run(p))}
 return cache.get(key);
}
function show(m,resetLocks=false){
 const t0=performance.now();
 const a=one(m.a),b=one(m.b),metrics=model.metrics(a,b);
 pair={a:[...m.a],b:[...m.b]};A=a;B=b;M=metrics;
 if(resetLocks)$('freeze').checked=false;
 for(let i=0;i<4;i++){
  if(resetLocks)$('lock'+i).checked=false;
  for(let k of ['a','b']){
    $(k+i).value=pair[k][i];$('o'+k+i).textContent=fmt(pair[k][i])+' ms';
  }
 }
 locks();$('preset').value=presets.findIndex(z=>['a','b'].every(k=>z[k].every((v,i)=>v===pair[k][i])));
 $('summary').innerHTML=`<p>Δθ = ${fmt(M.parameter_ms)} ms\u2003ΔR̅ = ${fmt(M.mean)} ms\u2003RMS₀ = ${fmt(M.centred)} ms\u2003P50/P95 = ${fmt(M.p50)} / ${fmt(M.p95)} ms\u2003max |ΔR| = ${fmt(M.max)} ms\u2003(x,y,z) = (${M.maxNode===null?'—':d.xyz[M.maxNode].map(v=>fmt(v,1)).join(', ')}) mm\u2003|ΔR| ≥ 10 ms = ${fmt(100*M.fraction10)} %\u2003${('Coverage')} 100 %</p>`+
 table([("Axis"),('Third'),'Vol %','RMS (ms)','ΔR̅ (ms)'],M.regions.map(r=>[axes[r.j],r.k+1,fmt(r.mass*100),fmt(r.rms),fmt(r.mean)]));
 evaluate();displayMaps();drawECG();
 lastMs=performance.now()-t0;host.dataset.displayMs=String(lastMs);
}
$('frontTable').innerHTML=table(['ε (µV)',('Nodal, 2 axes (ms)'),('Nodal, 4 axes (ms)'),('Pairs (4 axes)')],q.four.curve.map((row,i)=>[row.margin,fmt(q.two.curve[i].best?.dr),fmt(row.best?.dr),row.count]));
function referenceRow(name,row){
 const x=d.F.map(f=>f.reduce((sum,z,k)=>sum+z*(row.a[k]-row.b[k]),0));
 return [name,fmt(row.dr),fmt(model.integralRMS(x)),fmt(row.uv)];
}
$('referenceTable').innerHTML=table(['KCL 01',('Nodal RMS (ms)'),('Integral RMS (ms)'),('Max late RMS (µV)')],[referenceRow('P',bound),referenceRow('Q',q.candidate)]);
$('checkTable').innerHTML=table([('Condition'),'P  RMS nodal (ms)','P  max (µV)','Q  RMS nodal (ms)','Q  max (µV)'].map(s=>(s.replace('RMS nodal','Nodal RMS'))),[
 ['main','KCL 01 (2 ms)'],['dt1','KCL 01 (1 ms)'],['electrodes',('Chest targets +10 mm')],['speed',('1.2 mm/ms')],['body',('0.25 S/m')],['coarse',('Coarse mesh')],['fine6','KCL 01 (6 mm)'],['reference','Gerach / BodyParts3D']
 ].map(([key,title])=>[title,...['boundary','candidate'].flatMap(k=>{
    const row=checks.records.find(x=>x.name===key&&x.case===k);
    return [fmt(row.ms),fmt(row.late)];
 })]));
for(let i=0;i<4;i++){
 $('lock'+i).onchange=locks;
 for(let k of ['a','b'])$(k+i).oninput=e=>{
  let m={a:[...pair.a],b:[...pair.b]};m[k][i]=+e.target.value;show(m);
 };
}
$('freeze').onchange=locks;
$('preset').onchange=e=>show(presets[+e.target.value],true);
$('copy').onclick=()=>show({a:pair.a.map((x,i)=>$('lock'+i).checked||$('freeze').checked?x:pair.b[i]),b:pair.b});
$('reset').onclick=()=>{stopJob();$('margin').value=50;$('error').textContent='';$('field').value=0;$('yaw').value=0;$('slice').value=100;$('time').value=340;$('focusLead').value=10;show(presets[0],true)};
$('margin').oninput=()=>{stopJob();evaluate()};
$('field').onchange=displayMaps;
for(let k of ['yaw','slice'])$(k).oninput=displayMaps;
$('time').oninput=()=>{displayMaps();drawECG()};
$('focusLead').onchange=drawECG;
host.querySelectorAll('#leads button').forEach((b,k)=>b.onclick=()=>{$('focusLead').value=k;drawECG();$('zoom').scrollIntoView({block:'center'})});
for(let i=0;i<3;i++){
 const c=$('map'+i);let drag;
 c.onpointerdown=e=>{drag=[e.clientX,+$('yaw').value];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(drag){$('yaw').value=((drag[1]+e.clientX-drag[0]+540)%360)-180;displayMaps()}};
 c.onlostpointercapture=()=>drag=null;
}
function validPairTrace(calculated,saved){
 if(!saved||!sameJSON(Object.keys(calculated).sort(),Object.keys(saved).sort()))return false;
 if(!sameJSON(calculated.p,saved.p)||!sameJSON(calculated.times,saved.times))return false;
 if(!['R','apd','leads'].every(key=>sameJSON(calculated[key],saved[key],1e-7)))return false;
 // Contacts in this protocol are in mV. Convert to µV before applying the signal tolerance.
 if(!Array.isArray(saved.contacts)||saved.contacts.length!==10)return false;
 for(let j=0;j<10;j++){
  const row=saved.contacts[j];
  if(!Array.isArray(row)||row.length!==301||row.some((v,i)=>!Number.isFinite(v)||
    Math.abs(1000*v-1000*calculated.contacts[j][i])>1e-7))return false;
 }
 return validLeads11(saved.contacts,saved.leads,1000);
}
function verificationFor(a,b){
 return ['candidate','boundary','contrast','control'].find((s,i)=>presets[i].a.every((x,j)=>x===a.p[j])&&presets[i].b.every((x,j)=>x===b.p[j]))||false;
}
function save(){
 const params={format:'I11-A/1',...labSession11,protocol:'I11-A',geometry:d.info.sha256,eps_uV:eps(),late_ms:[180,500],full_ms:[0,600],step_ms:2,threshold_ms:10,parameters:pair,axes:['wall','apicobasal','RV-LV','posterior-anterior'],limits_ms:[-25,25],
 reference:'skin mean',units:{xyz:'mm',time:'ms',leads:'uV',contacts:'mV',conductivity:'S/m'},contacts:'RA LA LL RL C1 C2 C3 C4 C5 C6',leads:model.labels,source:{type:'prescribed',rest_mV:-85,peak_mV:15,up_ms:6,down_ms:60,APD90_ms:280,first_ms:30,activation:'nearest focus',initial:'rest',cycles:1},seeds:[1101,1102,1103]};
 const checked=verificationFor(A,B),test=recoveryCriteria(M,eps());
 return {...params,credits:{kcl:credits11.kcl},mesh:d,spatial:I11.spatial,A,B,metrics:M,verified:checked||false,verification:checked?checks.records.filter(r=>r.case===checked):[],marginMet:test.electrical,criteriaMet:test.primary,integralCriteriaMet:test.secondary,primaryMetric:'nodalRms',integralMetric:'P1-volume-RMS',warning:('Prescribed sources. Spatial convergence unresolved. Nonclinical use.')};
}
$('save').onclick=()=>download('MULE-M-I11-A.json',save());
$('load').onchange=async e=>{
 try{
  const file=e.target.files[0];if(!file)return;if(file.size>7000000)throw Error();
  const x=await readSession11(file);
  const legacy=x.version==='1.1.0';
  const source=sessionSource11(x,'I11-A/1');
  if(x.protocol!=='I11-A'||x.geometry!==d.info.sha256||!Number.isInteger(x.eps_uV)||x.eps_uV<5||x.eps_uV>150)throw Error();
  if(!sameJSON(['a','b'],Object.keys(x.parameters).sort()))throw Error();
  const a=model.run(x.parameters.a),b=model.run(x.parameters.b),m=model.metrics(a,b);
  const close=(a,b)=>sameJSON(a,b,1e-7);
  const {integralRms,...priorMetrics}=m;
  if((!legacy||'spatial' in x)&&!sameJSON(I11.spatial,x.spatial))throw Error();
  if(!close(legacy?priorMetrics:m,x.metrics)||!validPairTrace(a,x.A)||!validPairTrace(b,x.B)||!sameJSON(d,x.mesh))throw Error();
  const saved=x.metrics;
  for(const key of ['coverage','maxNode'])if(saved[key]!==m[key])throw Error();
  m.regions.forEach((v,i)=>{
   if(saved.regions[i].j!==v.j||saved.regions[i].k!==v.k)throw Error();
  });
  m.rows.forEach((v,i)=>{
   for(const key of ['late','full'])if(saved.rows[i][key].peakLag_ms!==v[key].peakLag_ms)throw Error();
  });
  const conf=save(),checked=verificationFor(a,b);
  if(source!=='archive'&&(!sameJSON(Object.keys(conf).sort(),Object.keys(x).sort())||conf.warning!==x.warning))throw Error();
  if((!legacy||'credits' in x)&&!sameJSON({kcl:credits11.kcl},x.credits))throw Error();
  if(x.verified!==checked||!sameJSON(checked?checks.records.filter(r=>r.case===checked):[],x.verification))throw Error();
  for(let k of ['axes','limits_ms','source','leads','contacts','reference','units','full_ms','late_ms','step_ms','threshold_ms','seeds'])if(!sameJSON(conf[k],x[k]))throw Error();
  const test=recoveryCriteria(m,x.eps_uV);
  if(test.electrical!==x.marginMet||test.primary!==x.criteriaMet)throw Error();
  if(legacy){
    if(['integralCriteriaMet','primaryMetric','integralMetric'].some(k=>k in x))throw Error();
  }else if(x.primaryMetric!==conf.primaryMetric||x.integralMetric!==conf.integralMetric||test.secondary!==x.integralCriteriaMet)throw Error();
  stopJob();$('margin').value=x.eps_uV;show(x.parameters,true);$('error').textContent=('Pair reproduced.');
 }catch{$('error').textContent=('Incompatible file or inconsistent results.')}
 finally{e.target.value=''}
};
function stopJob(text=''){
 if(job)job.terminate();job=null;$('run').disabled=false;$('set').disabled=false;$('cancel').disabled=true;$('searchResult').textContent=text;$('use').hidden=true;
}
$('set').onchange=()=>stopJob();
$('run').onclick=()=>{
 stopJob();const start=performance.now(),k=$('set').value;
 const url=URL.createObjectURL(new Blob([Model.toString(),'\nself.onmessage=',scanPairs.toString()],{type:'text/javascript'}));
 try{
  job=new Worker(url);$('cancel').disabled=false;$('run').disabled=true;$('set').disabled=true;
  const fail=()=>stopJob(('The search could not finish. Select “Search” to try again.'));
  job.onerror=fail;
  job.onmessage=e=>{
   const r=e.data;
   if(r.phase!==3){$('searchResult').textContent=(r.phase===1?('Signals'):('Pairs'))+'\u2003'+Math.floor(100*r.index/r.n)+' %';return}
   result=r.found;
   stopJob(r.count+' / '+r.total+'\u2003'+(result?('Nodal RMS ')+fmt(result.dr)+' ms\u2003'+fmt(result.uv)+' µV':('No matches'))+'\u2003'+fmt((performance.now()-start)/1000)+' s');
   $('use').hidden=!result;
  };
  job.postMessage({mesh:d,grid:design[k],extras:q[k].refinements,eps:eps()});
 }catch{stopJob(('This calculation is unavailable in this browser.'))}
 finally{URL.revokeObjectURL(url)}
};
$('use').onclick=()=>{show(result,true);$('metrics').scrollIntoView({block:'center'})};
$('cancel').onclick=()=>stopJob(('Search canceled.'));
window.addEventListener('pagehide',()=>stopJob());
function syncComparisonLinks(){
 const selection=new URLSearchParams({margin:String(eps())})
 const which=$('preset').value
 if(which!=='-1')selection.set('pair',which)
 else selection.set('ab',[...pair.a,...pair.b].join(','))
 if(qs.get('scenario')==='inv'){
   if(eps()===60&&which==='-1'&&qs.get('ab')===selection.get('ab'))selection.set('scenario','inv')
   else qs.delete('scenario')
 }
 research.href='investigacion.html?lang='+lang+'&'+selection

}
function startComparison(){
 const value=Number(qs.get('margin'))
 $('margin').value=Number.isInteger(value)&&value>=5&&value<=150?value:50
 const raw=qs.get('ab')?.split(',')||[]
 const valid=raw.length===8&&raw.every(s=>s.trim()!==''&&Number.isFinite(+s)&&Math.abs(+s)<=25)
 const key=qs.get('pair')
 const use=key!==null&&/^[0-4]$/.test(key)?Number(key):0
 show(valid?{a:raw.slice(0,4).map(Number),b:raw.slice(4).map(Number)}:presets[use],true)
}
$('restoreQ').onclick=()=>{
 stopJob()
 $('margin').value=50
 $('error').textContent=''
 show(presets[0],true)
}

if(qs.get('view')==='v3'){
 $('field').value=3;
 $('yaw').value=55;$('slice').value=10;
 $('time').value=window.muleLesson.v3;$('focusLead').value=model.labels.indexOf('V3');
}else $('focusLead').value=10;
startComparison();
window.addEventListener('hashchange',syncComparisonLinks);
document.querySelector('.links a[href="#guide"]').addEventListener('click',()=>{$('guide').open=true});
if(location.hash==='#tejido'||location.hash==='#guide'){
 const detail=$(location.hash.slice(1));detail.open=true;requestAnimationFrame(()=>detail.scrollIntoView());
}
})();


// Load the isolated cell and cable experiment when its section is opened.
(() => {
  const panel = document.getElementById('tejido');
  if (!panel) return;
  function requestCells() {
    if (!panel.open && location.hash !== '#tejido') return;
    panel.setAttribute('aria-busy','true');
    muleResources.load('cell-cable').then(() => {
      panel.removeEventListener('toggle',requestCells);
      window.removeEventListener('hashchange',requestCells);
    },muleResources.problem).finally(() => panel.removeAttribute('aria-busy'));
  }
  panel.addEventListener('toggle',requestCells);
  window.addEventListener('hashchange',requestCells);
  requestCells();
})();
