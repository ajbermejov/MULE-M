(()=>{
'use strict';
const checksum='b8de13b45428323824e307c0f1bcac61fe5889c9b0ed2bb01a59de9bfe83a6ee';
const reference={
 'x108.atr':'84898e0ad310d0dd4c10e16636d14e8192b9e498037c6b0457acac3cc96f1acd',
 'x108.dat':'33da1aa5580e5a065527706af18ff1df28d8d46cfef4b7ea6d7abc3b54c0871d',
 'x108.hea':'7befda37c9fd716996e9db39b21e2558f7b3e05c97588df52b210cc37f1cf5cd'
};
function check(test,reason='format'){if(!test)throw Error(reason)}
const decode=buf=>new TextDecoder().decode(buf);
async function read(file,digest,limit=250000){
 check(file&&digest,'missing');
 check(file.size>0&&file.size<=limit,'size');
 check(globalThis.crypto?.subtle,'crypto');
 const buf=await file.arrayBuffer();
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',buf));
 check(Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')===digest,'digest');
 return buf;
}
function episodes(buf,n){
 const a=new DataView(buf),marks=[];
 let i=0,time=0;
 function next(){const x=a.getUint16(i,true);i+=2;return x}
 while(i+2<=a.byteLength){
  const w=next();if(!w)break;
  const kind=w>>10,len=w&1023;
  if(kind===59)time+=(next()<<16)+next();
  else if(kind===63){
   check(marks.length&&i+len<=a.byteLength);
   marks[marks.length-1].note=decode(new Uint8Array(buf,i,len)).replace(/\0/g,'').trim();
   i+=len+(len%2);
  }else if(kind<59){
   time+=len;check(time>=0&&time<=n);
   marks.push({time,kind,note:''});
  }
 }
 const rhythms=marks.filter(e=>e.kind===28), beats=marks.filter(e=>e.kind===42&&e.note==='VT').map(e=>e.time);
 const list=[];
 rhythms.forEach((m,j)=>{
  if(m.note!=='(VT')return;
  check(rhythms[j+1]);
  const start=m.time,end=rhythms[j+1].time;
  const group=beats.filter(t=>t>=start&&t<end);
  check(group.length>1&&group.every((t,k)=>!k||t>group[k-1]));
  list.push({start,end,beats:group});
 });
 check(list.length===8&&beats.length===883&&list.reduce((s,e)=>s+e.beats.length,0)===883);
 return list;
}
function record(header,buf,vt){
 const lines=decode(header).trim().split(/\r?\n/);
 const [,channels,rate,size]=lines[0].trim().split(/\s+/);
 const fs=+rate,n=+size,c=+channels,width=vt?3:2;
 check(vt?fs===977&&n===1475135&&c===14:fs===100&&n===1200&&c===12);
 check(buf.byteLength===width*n*c);
 const names=[],gains=[],zero=[];
 for(let k=1;k<=c;k++){
  const f=lines[k].trim().split(/\s+/);
  const cal=/^([\d.]+)\((-?\d+)\)\/mV$/.exec(f[2]);
  check(+f[1]===width*8&&cal&&+cal[1]>0);
  names.push(f.at(-1));gains.push(+cal[1]);zero.push(+cal[2]);
 }
 check(names.join(' ')==='I II III aVR aVL aVF V1 V2 V3 V4 V5 V6'+(vt?' ABL12 RVA12':''));
 const view=new DataView(buf);
 function value(k,t){
  if(t<0||t>=n||k<0||k>=c||!Number.isInteger(t))return NaN;
  const p=(t*c+k)*width;
  const d=vt?view.getUint16(p,true)+65536*view.getInt8(p+2):view.getInt16(p,true);
  return d===-(2**(8*width-1))?NaN:(d-zero[k])/gains[k];
 }
 return {fs,n,names,value};
}
async function load(files,vt,signal){
 const active=()=>check(!signal?.aborted,'cancelled');
 active();
 const f=new Map();
 for(const file of files){
  if(!(vt?Object.hasOwn(reference,file.name):/^(?:metadata\.csv|SHA256SUMS\.txt|\d+\.(?:hea|dat))$/.test(file.name)))continue;
  check(!f.has(file.name),'duplicate');f.set(file.name,file);
 }
 if(vt){
  const get=ext=>{active();return read(f.get('x108.'+ext),reference['x108.'+ext],ext==='dat'?62000000:500000)};
  const r=record(await get('hea'),await get('dat'),true);
  r.episodes=episodes(await get('atr'),r.n);
  return [r];
 }
 const lines=decode(await read(f.get('SHA256SUMS.txt'),checksum)).trim().split(/\r?\n/);
 active();
 const hashes=new Map(lines.map(line=>line.trim().split(/\s+/).reverse()));
 const csv=decode(await read(f.get('metadata.csv'),hashes.get('metadata.csv'))).trim().replace(/"/g,'').split(/\r?\n/);
 check(csv.shift()==='patient_id,sudden_death,any_basal_pattern,basal_pattern,brugada'&&csv.length===363);
 const rows=[];
 let seen=0;
 for(const line of csv){
  active();
  const [id,,,pattern,dx]=line.split(',');
  if(!f.has(id+'.hea')&&!f.has(id+'.dat'))continue;
  const group=['21','11','01','00'].indexOf(pattern+dx);check(group>=0);
  const get=ext=>{active();return read(f.get(id+'.'+ext),hashes.get('files/'+id+'/'+(id+'.'+ext)))};
  const r=record(await get('hea'),await get('dat'),false);
  active();r.group=group;rows.push(r);seen+=2;
 }
 check(seen&&seen+2===f.size,'missing');
 return rows.sort((a,b)=>a.group-b.group);
}
function meanCycle(e,fs){
 return (e.beats.at(-1)-e.beats[0])*1000/(fs*(e.beats.length-1));
}
function measure(r,k,ref,j,t){
 const base=r.value(k,ref),delta=p=>1000*(r.value(k,p)-base);
 return [delta(j),delta(j+4),delta(j+8),(r.value(k,j+8)-r.value(k,j))*12.5,delta(t),j-1>ref?delta(j-1):NaN,delta(j+1)];
}
globalThis.MuleRecords=Object.freeze({load,meanCycle,measure});
})();
