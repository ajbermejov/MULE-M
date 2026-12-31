/* A trial exists only for this page's lifetime. Values are never submitted. */
(() => {
'use strict';

const $ = id=>document.getElementById(id);
const {path, valid, MIN, MAX} = PathModel;
const free = new URLSearchParams(location.search).get("mode")==="free";
$(free?"free":"guided").setAttribute("aria-current","page");
const letters=["A","B"];
const presets={
  original:["Original",92.4,87.78,140,2,0],
  reversed:["Reverse",92.4,87.78,133,2,1],
  boundary:["Boundary",92.4,113.6,140,2,0],
  empty:["No fit for B",92.4,120,140,2,0],
  neither:["Neither fits",120,124,140,2,null]
};
const verdicts=["A only","B only","Both","Neither"];
let cfg, trial, previous, preset, detailed=false;
const canonical=x=>{
 const [a,b=""]=String(x).trim().replace(",",".").split(".");
 const d=b.replace(/0+$/,"");
 return (a.replace(/^0+/,"")||"0")+(d?"."+d:"");
};
function configure(values,generator){
 const raw=values.map(canonical);
 const [a,b,t,e]=raw.map(Number);
 return {L:[a,b],t,e,g:generator,raw,models:raw.slice(0,2).map(l=>path(l,raw[2],raw[3]))};
}
const pathLength=i=>{
 const raw=cfg.raw[i];
 return (raw.split(".")[1]||"").length<=2?fmt(cfg.L[i],2):raw;
};
const targetText=()=>cfg.raw[2], toleranceText=()=>cfg.raw[3];
const workspace=$("workspace");
function choose(key) {
  preset=key;
  const [,a,b,t,e,g]=presets[key];
  cfg=configure([a,b,t,e],g);
  trial={v:[.60,.60],choice:["0.6","0.6"],tried:[false,false],pred:"",why:"",verdict:""};
}
function reset(focus=true) {
  detailed=false; previous=null; choose("original");
  if(free)fit(focus);else predict(focus);
}
const fmt=(n,d=3)=>n.toFixed(d);
function human(n,d=12) {
  const x = Number(n.toFixed(d));
  if(!x && n!==0)return n.toExponential(2);
  return x.toString();
}
function sign(x,d=3) {
  return (x<0?"−":x>0?"+":"")+(x!==0 && Math.abs(x)<.5*10**(-d)?Math.abs(x).toExponential(2):fmt(Math.abs(x),d));
}

const esc=x=>String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const sol=i=>cfg.models[i].solution;
const possible=i=>sol(i).low!==null;
const read=i=>cfg.models[i].at(trial.choice[i]);
const computed=i=>["low","high","closest"].includes(trial.choice[i]);
const speedDisplay=i=>{
 const c=trial.choice[i];
 if(!computed(i) && canonical(c).split(".")[1]?.length>6)return canonical(c);
 return fmt(trial.v[i],6);
};
const originNote=i=>{
 const c=trial.choice[i];
 if(!computed(i))return "";
 if(c==="closest")return read(i).exact?"Exact ratio":"Closest allowed speed";
 if(sol(i).kind==="singleton")return "Only admissible speed";
 return c==="low"?"Lower limit":"Upper limit";
};
const pathLabel=i=>`<span class="letter l${i}">${letters[i]}</span>`;
const button=(id,label,cls="btn")=>`<button id="${id}" class="${cls}" type="button">${label}</button>`;
function focusTitle(focus=true){
 if(!focus)return;
 const title=$("stageTitle");
 if(!title)return;
 title.focus({preventScroll:true});
 if(title.getBoundingClientRect().top+window.scrollY>window.innerHeight*.65){
  title.scrollIntoView({block:"start"});
 }else window.scrollTo(0,0);
}
function ribbon(stage) {
 if(free)return "";
 return `<ol class="steps" aria-label="Guided practice">${["Predict","Fit both paths","Decide","Reveal"].map((label,i)=>
 `<li${stage===i?' aria-current="step"':''} class="${i<stage?'done':''}"><span>${i<stage?'✓':i+1}</span>${label}</li>`).join("")}</ol>`;
}
function target() {
 return `<div class="target"><span>Target <b>${targetText()} ms</b></span><span>Tolerance <b>±${toleranceText()} ms</b></span><span>Speed <b>0.400 to 0.800 m/s</b></span></div>`;
}
function optionSet(name,opts,selected=""){
 return opts.map((o,i)=>`<label class="opt"><input type="radio" name="${name}" value="${i}" ${selected===o?"checked":""}>${o}</label>`).join("");
}
// Link the active message to its own control or radio group only.
function problemFields(key){
 return $(key)?[$(key)]:Array.from(document.getElementsByName(key));
}
function clearProblem(key){
 const box=$("problem");
 if(!box || !key || box.dataset.owner!==key)return;
 for(const el of problemFields(key)){
  const ids=(el.getAttribute("aria-describedby")||"").split(" ").filter(id=>id && id!=="problem");
  if(ids.length)el.setAttribute("aria-describedby",ids.join(" "));
  else el.removeAttribute("aria-describedby");
  el.removeAttribute("aria-invalid");
 }
 delete box.dataset.owner;
 box.textContent="";
}
function showProblem(key,message){
 const box=$("problem");
 clearProblem(box.dataset.owner);
 const fields=problemFields(key);
 box.dataset.owner=key;
 for(const el of fields){
  const help=el.getAttribute("aria-describedby");
  el.setAttribute("aria-describedby",help?help+" problem":"problem");
  el.setAttribute("aria-invalid","true");
 }
 box.textContent=message;
 fields[0].focus();
}
workspace.addEventListener("change",e=>{
 if(e.target.type==="radio" && e.target.checked)clearProblem(e.target.name);
});
workspace.addEventListener("input",e=>{
 const field=e.target;
 if((field.id==="estimate" || field.id==="fastest") && valid(field.value,"time"))clearProblem(field.id);
});
function hint() {
 let n=0;
 const sequence=["What happens to travel time when you double speed?","Hold time fixed and shorten the path. Think about the distance covered each millisecond.","1 m/s equals 1 mm/ms. Fill in the missing value in time = length ÷ ____."];
 $("hint").onclick=()=>{
  const text=sequence[n++];
  if(n<sequence.length){
   $("clue").textContent=text;
   $("hint").textContent="Next hint";
   return;
  }
  // Focus the last clue once. Tab now leads to Record prediction.
  const final=document.createElement("p");
  final.id="clue";
  final.tabIndex=-1;
  final.setAttribute("role","group");
  final.setAttribute("aria-labelledby","lastHintText");
  const copy=document.createElement("span");
  copy.id="lastHintText";
  copy.textContent=text;
  final.append(copy);
  $("clue").replaceWith(final);
  final.focus();
  $("hint").textContent="All hints shown";
  $("hint").disabled=true;
 };
}
function predict(focus=true) {
 const rev=!!previous;
 const lines=cfg.L.map((x,i)=>`<text x="0" y="${29+i*85}" fill="${i?'#ffbf90':'#77e4cf'}" font-size="17">Path ${letters[i]}</text><text x="456" y="${29+i*85}" text-anchor="end" fill="#fff" font-size="17">${pathLength(i)} mm</text>
 <line x1="8" x2="${8+437*x/92.4}" y1="${55+i*85}" y2="${55+i*85}" stroke="${i?'#ffb27b':'#75e0cc'}" stroke-width="4" ${i?'stroke-dasharray="9 5"':''}/>
 ${[0,1].map(k=>`<circle cx="${8+437*x/92.4*k}" cy="${55+i*85}" r="6" fill="#153448" stroke="${i?'#ffb27b':'#75e0cc'}" stroke-width="3"/>`).join("")}`).join("");
 workspace.innerHTML=ribbon(0)+`<div class="predictLayout"><section class="introBox">
 <div class="kicker">${rev?"Round 2 · Reverse the experiment":"Round 1 · The observation"}</div>
 <h2 id="stageTitle" tabindex="-1">${rev?"A new travel time":"One observation"}</h2>
 <div class="metric">${rev?"?":targetText()} <span>ms</span></div>
 <p id="observation">${rev?"Path B now generates the target at the previous true speed of 0.660 m/s. Predict the new time first.":"This model gives one travel time. The generating path and speed are hidden."}</p>
 <svg viewBox="0 0 465 161" role="img" aria-label="Path A is 92.40 mm. Path B is 87.78 mm.">${lines}</svg>
 <div class="boxFoot">Allowed speed &nbsp; 0.400 to 0.800 m/s &nbsp; · &nbsp; ±2 ms tolerance</div>
 </section><section class="panel"><h2>${rev?"Predict the new target":"Make a prediction"}</h2>
 ${rev?'<label class="blockLabel" for="estimate">Your predicted time (ms)</label><input id="estimate" aria-describedby="observation" type="text" inputmode="decimal" autocomplete="off" placeholder="Time in ms">':""}
 <fieldset><legend>${rev?"To match this new time, how fast must the wave travel on A compared with B?":"To match the same time, how fast must the wave travel on B compared with A?"}</legend>
 <div class="opts">${optionSet("prediction",["Faster","Slower","The same","Unsure"])}</div></fieldset>
 <label for="why" class="blockLabel">Why do you think so? <span>Optional</span></label>
 <textarea rows="2" id="why" maxlength="400" autocomplete="off" placeholder="Explain your reasoning"></textarea>
 <p id="clue" role="status"></p><div class="alert" role="alert" id="problem"></div>
 <div class="actions">${button("toFit","Record prediction →")}${button("hint","Get a hint","textLink")}</div></section></div>`;
 hint();
 $("toFit").onclick=()=>{
  const pred=document.querySelector('[name="prediction"]:checked');
  if(rev&&!valid($("estimate").value,"time")){
   showProblem("estimate","Enter 0.001 to 10000 ms, with up to 12 decimal places.");return;
  }
  if(!pred){showProblem("prediction","Select a prediction or choose Unsure.");return;}
  trial.pred=pred.parentElement.textContent;
  trial.why=$("why").value.trim();
  if(rev)trial.estimate=canonical($("estimate").value);
  fit();
 };
 focusTitle(focus);
}
function settings(){
 const fields=[["len0","Path A (mm)",cfg.L[0]],["len1","Path B (mm)",cfg.L[1]],["time","Target (ms)",cfg.t],["tolerance","Tolerance (ms)",cfg.e]];
 return `<section class="settings panel"><div class="presetRow"><h2 id="stageTitle" tabindex="-1">Set the observation</h2><div class="presets">${Object.entries(presets).map(([id,[label]])=>`<button type="button" class="preset" data-case="${id}" aria-pressed="${preset===id}">${label}</button>`).join("")}</div></div>
 <div class="fields">${fields.map(([id,label],j)=>`<div class="field"><label for="${id}">${label}</label><input type="text" data-min="${id==='tolerance'?0:.001}" value="${cfg.raw[j]}" aria-describedby="error-${id} customNote" inputmode="decimal" autocomplete="off" id="${id}"><div id="error-${id}" class="alert"></div></div>`).join("")}${button("apply","Apply changes","btn subtle")}</div>
 <div role="status" id="customNote">${cfg.g===null?"No known generator. Only travel-time errors are available.":"Choose a preset or enter your own values. Custom observations have no known generator."}</div></section>`;
}
function attachSettings(){
 document.querySelectorAll(".preset").forEach(el=>el.onclick=()=>{
  choose(el.dataset.case); fit(false); document.querySelector(`[data-case="${preset}"]`).focus();
 });
 const fields=[...document.querySelectorAll(".fields input")];
 const acceptable=el=>valid(el.value,el.id==="tolerance"?"tolerance":"time");
 function fieldError(el,invalid){
  const error=$("error-"+el.id);
  if(invalid){
   el.setAttribute("aria-invalid","true");
   error.textContent=el.labels[0].textContent+" must be from "+(el.dataset.min==="0"?"0":"0.001")+" to 10000. Use up to 12 decimal places.";
  }else{
   el.removeAttribute("aria-invalid");
   error.textContent="";
  }
 }
 fields.forEach(el=>{
  el.oninput=()=>{
   $("bench").hidden=true;
   const instruction="Apply changes to start a new comparison with these values.";
   if($("customNote").textContent!==instruction)$("customNote").textContent=instruction;
   document.querySelectorAll(".preset").forEach(b=>b.setAttribute("aria-pressed","false"));
   if(acceptable(el))fieldError(el,false);
  };
  el.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)$("apply").click()};
 });
 $("apply").onclick=()=>{
  for(const el of fields)fieldError(el,!acceptable(el));
  const bad=fields.find(el=>!acceptable(el));
  if(bad){
   $("bench").hidden=true;
   if(document.activeElement===bad)$("customNote").textContent="Check the highlighted fields before applying changes.";
   bad.focus();return;
  }
  const input=fields.map(x=>x.value);
  choose("original");preset="custom";cfg=configure(input,null);fit(false);
  $("benchTitle").focus();
 };
}
function speedCard(i) {
 const s=sol(i), letter=letters[i];
 return `<section class="speedCard panel c${i}" aria-labelledby="path${i}">
 <div class="row"><h3 id="path${i}">${pathLabel(i)} Path ${letter} <small>${pathLength(i)} mm</small></h3><span class="badge" id="badge${i}"></span></div>
 <div class="speedLine"><label for="v${i}">Speed <span>(m/s)</span></label>
 <div class="number"><button type="button" id="minus${i}" aria-label="Decrease speed for path ${letter}">−</button><input id="v${i}" type="text" inputmode="decimal" autocomplete="off" aria-label="Path ${letter} speed in meters per second" aria-describedby="warn${i} source${i}" value="${trial.v[i]}"><button type="button" id="plus${i}" aria-label="Increase speed for path ${letter}">+</button></div>
 ${button("exact"+i,s.error===0?"Use exact match":"Use closest speed","textLink")}</div>
 <div class="alert" id="warn${i}" role="alert"></div>
 <div class="slider"><svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="band${i}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="currentColor" stroke-width="2"/></pattern></defs>
 ${s.low===null?"":`<rect x="${(s.low-MIN)*1000}" y="0" width="${Math.max(1,(s.high-s.low)*1000)}" height="20" fill="url(#band${i})"/>`}</svg>
 <input type="range" min="0.4" max="0.8" step="0.001" id="slide${i}" aria-label="Path ${letter} speed slider in meters per second" aria-describedby="gridNote${i}"></div>
 <span class="sr" id="gridNote${i}"></span>
 <div class="endpoints"><span>0.400</span><span>0.800 m/s</span></div>
 <div class="measured" id="measure${i}"></div>
 <div class="choiceInfo"><span id="source${i}"></span>${free?"":button("keep"+i,"Keep 0.600","keep")}</div></section>`;
}
function endpointButtons(i){
 const s=sol(i);
 if(s.low===null)return "";
 const one=s.kind==="singleton";
 const pick=(which,label)=>'<button type="button" class="endButton" id="'+which+i+'" aria-label="Path '+letters[i]+': use '+label.toLowerCase()+'">'+label+'</button>';
 return '<div class="ends">'+pick("low",one?"Only speed":"Lower limit")+(one?"":pick("high","Upper limit"))+'</div>';
}
function preciseError(i){
 const r=read(i),value=r.error;
 if(Math.abs(Math.abs(value)-cfg.e)<.00051&&value!==0) {
  if(r.contact)return sign(value,detailed?6:3);
  return sign(value,Math.max(6,Math.min(12,1-Math.floor(Math.log10(Math.abs(Math.abs(value)-cfg.e))))));
 }
 return sign(value,detailed?6:3);
}
function bandText(i){
 const s=sol(i);
 if(s.low===null)return "No allowed speed";
 if(s.kind==="singleton")return fmt(s.low,6)+" only";
 if(fmt(s.low,6)===fmt(s.high,6))return "Narrow interval near "+fmt(s.low,6);
 return fmt(s.low,6)+" to "+fmt(s.high,6);
}
function graph(){
 const w=540,h=265,left=67,right=519,top=22,bottom=219,xx=v=>left+(v-MIN)/(MAX-MIN)*(right-left);
 const ma=Math.max(...cfg.L)/MIN,mi=Math.min(...cfg.L)/MAX;
 const max=Math.max(ma,cfg.t),min=Math.min(mi,cfg.t);
 const low=Math.max(0,min-.10*(max-min)),high=max+.10*(max-min);
 const yy=y=>bottom-(y-low)/(high-low)*(bottom-top);
 const band1=yy(Math.min(high,cfg.t+cfg.e)),band2=yy(Math.max(low,cfg.t-cfg.e));
 let html=`<rect x="${left}" y="${band1}" width="${right-left}" height="${Math.max(.5,band2-band1)}" fill="#9cd0cf" opacity=".29"/>`;
 for(let n=0;n<5;n++){
  const x=xx(.4+n/10),y=top+(bottom-top)*n/4;
  const val=high-(high-low)*n/4;
  html+=`<path d="M${x} ${top}V${bottom} M${left} ${y}H${right}" fill="none" stroke="#436276" stroke-width=".8"/>
  <text x="${x}" y="241" text-anchor="middle">${fmt(.4+n/10,1)}</text>
  <text x="${left-10}" y="${y+4}" text-anchor="end">${val<.01?val.toExponential(1):human(val,val<=1?3:val<=10?2:val<=50?1:0)}</text>`;
 }
 html+=`<path d="M${left} ${yy(cfg.t)}H${right}" stroke="white" stroke-dasharray="3 4" stroke-width="1.5"/><text x="9" y="12">ms</text><text x="294" y="262" text-anchor="middle">Speed (m/s)</text>`;
 for(const i of [0,1]){
  const c=i?"#ffb477":"#70e1c9";
  const pts=Array.from({length:161},(_,j)=>{const v=.4+.4*j/160;return fmt(xx(v),2)+","+fmt(yy(cfg.L[i]/v),2)}).join(" ");
  html+=`<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.85" ${i?'stroke-dasharray="8 5"':""}/>`;
  if(trial.v[i]!==null) {
   const x=xx(trial.v[i]),y=yy(read(i).time);
   html+=`<line x1="${x}" x2="${x}" y1="${y}" y2="${bottom}" stroke="${c}" opacity=".72" stroke-dasharray="2 4"/>`;
   html+=i?`<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="${c}" stroke="#153047" stroke-width="2"/>`:`<circle cx="${x}" cy="${y}" r="6.8" fill="${c}" stroke="#153047" stroke-width="2"/>`;
  }
 }
 $("plot").innerHTML=html;
}


function fit(focus=true){
 workspace.innerHTML=ribbon(1)+(free?settings():"")+`<section id="bench">
 <div class="row headingRow"><h2 id="${free?'benchTitle':'stageTitle'}" tabindex="-1">${previous?'Round 2 · ':''}Fit both paths</h2>
 <label class="precision"><input id="precision" type="checkbox" ${detailed?"checked":""}> Show six decimals</label></div>
 ${target()}
 <p class="instruction">Choose a speed for each path. Hatching marks the accepted range. The slider moves in steps of 0.001 m/s. Buttons use the unrounded values. Use a period or comma as the decimal separator.</p>
 <div class="gridLab"><div class="speeds">${speedCard(0)}${speedCard(1)}</div>
 <div class="rightLab">
 <figure class="curve"><div class="row"><h3>Travel time vs speed</h3><span class="tag">T = L / v</span></div>
 <svg id="plot" role="img" aria-label="Travel time decreases as speed increases. The shaded band marks the target tolerance. Rounded speed intervals follow in the table." viewBox="0 0 540 270"></svg>
 <figcaption><span>● &nbsp;A · solid</span><span>■ &nbsp;B · dashed</span><span>Target ${targetText()} ± ${toleranceText()} ms</span></figcaption></figure>
 <section class="panel interval"><h3>Compatible speeds</h3><p>Use a limit to test its unrounded speed. Both endpoints count. Re-entering a rounded value can change the verdict.</p>
 <table><thead><tr><th>Path</th><th>Accepted range (m/s)</th></tr></thead><tbody>${letters.map((l,i)=>`<tr><th scope="row">${pathLabel(i)}</th><td>${bandText(i)}${possible(i)?"":`<small>Closest error ${sign(sol(i).error)} ms at ${fmt(sol(i).closest)} m/s</small>`}${endpointButtons(i)}</td></tr>`).join("")}</tbody></table>
 </section></div></div>
 <p id="benchFeedback" aria-hidden="true"></p><div id="reading" class="sr" role="status" aria-atomic="true"></div><div class="alert" role="alert" id="problem"></div><div class="row bottomBar"><p>Match the target within the tolerance, or identify why a fit is impossible.</p>${button("next","Compare choices →")}</div>
 <details class="math"><summary>How are the bounds calculated?</summary>
 <p>With length L in millimeters and speed v in meters per second, the time L/v is in milliseconds. Use |L/v − T| ≤ ε with target T and tolerance ε.</p><p>Start at L/(T + ε). End at L/(T − ε) if ε is smaller than T. Otherwise there is no upper limit from time alone. Intersect this range with [0.400, 0.800] m/s. A single shared endpoint still counts. The range is a tolerance rule, not a confidence interval.</p></details></section>`;
 if(free)attachSettings();
 for(let i=0;i<2;i++){
  const input=$("v"+i),slider=$("slide"+i);
  function set(v,reformat=true){
   trial.choice[i]=v; trial.tried[i]=v!==null;
   trial.v[i]=v===null?null:read(i).speed;
   clearProblem("v"+i);
   $("benchFeedback").textContent="";
   const message=update(i,reformat);
   graph();
   $("reading").textContent=message;
  }
  input.oninput=()=>set(valid(input.value,"speed")?canonical(input.value):null,false);
  input.onblur=()=>update(i,true);
  input.onchange=()=>update(i,true);
  input.onkeydown=e=>{
   if(["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();nudge(e.key==="ArrowUp"?1:-1)}
  };
  slider.oninput=()=>set(+slider.value);
  const nudge=inc=>set(cfg.models[i].step(trial.choice[i]??.6,inc));
  $("minus"+i).onclick=()=>nudge(-1);
  $("plus"+i).onclick=()=>nudge(1);
  const exact=$("exact"+i);
  exact.setAttribute("aria-label",exact.textContent+" for path "+letters[i]);
  exact.onclick=()=>set("closest");
  if(!free){
   const keep=$("keep"+i);
   keep.setAttribute("aria-label","Keep 0.600 meters per second for path "+letters[i]);
   keep.onclick=()=>{set(.6);input.focus()};
  }
  for(const key of ["low","high"]) if($(key+i))$(key+i).onclick=()=>{
   set(key);
   $("benchFeedback").textContent=$("reading").textContent;
  };
  update(i,true);
 }
 graph();
 $("precision").onchange=()=>{
  detailed=$("precision").checked;
  for(let i=0;i<2;i++)update(i,true);
 };
 $("next").onclick=()=>{
  const invalid=trial.v.indexOf(null);
  if(invalid>=0) {
   update(invalid,true);
   $("v"+invalid).focus();return;
  }

  const missing=trial.tried.indexOf(false);
  if(!free && missing!==-1){
   showProblem("v"+missing,"Choose a speed for path "+letters[missing]+" or select Keep 0.600 to use the starting value.");
   return;
  }
  decide();
 };
 focusTitle(focus);
}
function update(i,reformat){
 const v=trial.v[i],input=$("v"+i),slide=$("slide"+i),badge=$("badge"+i),out=$("measure"+i),invalid=v===null;
 const gridNote=$("gridNote"+i);
 const unchosen=$("problem").dataset.owner==="v"+i;
 const warning=$("warn"+i);
 const reportInvalid=invalid&&(reformat||warning.textContent!=="");
 input.setAttribute("aria-invalid",String(unchosen||reportInvalid));
 if(!free)$("keep"+i).hidden=trial.tried[i]||invalid;
 const warnText=reportInvalid?"Choose a speed from 0.400 to 0.800 m/s, with up to 12 decimal places.":"";
 if(warning.textContent!==warnText)warning.textContent=warnText;
 if(invalid){
  $("source"+i).textContent="";badge.textContent="Check speed"; badge.className="badge"; out.textContent="No calculation available.";
  slide.setAttribute("aria-valuetext","Choose a valid speed");
  gridNote.textContent="Invalid speed. No time has been calculated. Move the slider to select a valid speed.";
  return "";
 }
 const r=read(i),s=sol(i);
 const exact=r.exact;
 if(reformat){
  input.value=!detailed && Number.isInteger(v*1000)?fmt(v):speedDisplay(i);
 }
 const origin=originNote(i);
 const full=speedDisplay(i);
 const rounded=computed(i) && cfg.models[i].at(full);
 const changed=rounded && (rounded.accepted!==r.accepted || rounded.exact!==r.exact);
 const approximate=rounded && (Number(full)!==v || changed || rounded.contact!==r.contact);
 const caution=!changed?"":!rounded.accepted?"Retyping these digits falls outside tolerance.":
  rounded.exact?"Retyping these digits gives an exact match.":"Retyping these digits loses the exact match but stays within tolerance.";
 const note=$("source"+i);
 note.textContent=origin?origin+" · Computed before rounding"+(caution?" · "+caution:""):(!free&&!trial.tried[i]?"Choose a speed or keep this value.":(full.length>9?"Selected speed "+full+" m/s":"Selected speed"));
 note.classList.toggle("rounding",Boolean(changed));
 slide.value=v;
 const offGrid=v!==+slide.value || Boolean(approximate);
 const chosen=(approximate?"approximately ":"")+full+" meters per second";
 const selected=offGrid?" Actual speed "+chosen+".":"";
 slide.setAttribute("aria-valuetext",fmt(+slide.value)+" meters per second on the slider grid."+selected);
 gridNote.textContent="Grid step 0.001 meters per second."+selected+(offGrid?" Moving the slider selects a grid value.":"")+(caution?" "+caution:"");
 badge.textContent=exact?"Exact match":r.accepted?"Within tolerance":s.low===null?"No possible fit":"Outside tolerance";
 badge.className="badge"+(r.accepted?" yes":"");
 out.innerHTML=`<div><span>Travel time</span> <b>${fmt(r.time,detailed?6:3)} ms</b></div><div><span>Signed error</span> <b>${preciseError(i)} ms</b></div>`;
 const source=origin?"Computed "+origin.toLowerCase()+", ":"";
 return "Path "+letters[i]+". "+source+chosen+". "+badge.textContent+". "+(caution?caution+" ":"")+"Time "+fmt(r.time,6)+" ms. Signed error "+preciseError(i)+" ms.";
}
function chosenTable(){
 return `<div class="tabWrap"><table class="choices"><thead><tr><th scope="col">Path</th><th scope="col">Speed (m/s)</th><th scope="col">Time (ms)</th><th scope="col">Error (ms)</th><th scope="col">Selected speed</th></tr></thead>
 <tbody>${letters.map((l,i)=>`<tr><th scope="row">${pathLabel(i)}</th><td>${speedDisplay(i)}${computed(i)?`<small>${originNote(i)}</small>`:""}</td><td>${fmt(read(i).time)}</td><td>${preciseError(i)}</td><td>${read(i).accepted?"Within tolerance":possible(i)?"Outside tolerance":"No allowed fit"}</td></tr>`).join("")}</tbody></table></div>`;
}
function decide(){
 workspace.innerHTML=ribbon(2)+`<div class="review"><h2 id="stageTitle" tabindex="-1">Which paths can fit?</h2>
 ${target()}<section class="panel"><h3>Your speed choices</h3>${chosenTable()}
 <p>Consider every speed in the domain. The table shows rounded results. If one choice misses, a different speed might still fit.</p>
 <fieldset><legend>Which paths admit at least one speed within tolerance?</legend>
 <div class="opts">${optionSet("decision",verdicts,trial.verdict)}</div></fieldset><div class="alert" role="alert" id="problem"></div>
 <div class="actions">${button("lock","Lock my choices")}${button("back","Edit speeds","btn subtle")}</div></section></div>`;
 document.querySelectorAll(".choices tbody tr").forEach(row=>[...row.querySelectorAll("td")].forEach((el,k)=>{
   const label=document.createElement("span");
   label.className="cellLabel";label.setAttribute("aria-hidden","true");
   label.textContent=document.querySelectorAll(".choices thead th")[k+1].textContent;
   const content=document.createElement("span");
   while(el.firstChild)content.append(el.firstChild);
   el.append(label,content);
 }));
 $("back").onclick=()=>fit();
 $("lock").onclick=()=>{
  const answer=document.querySelector('[name="decision"]:checked');
  if(!answer){showProblem("decision","Select one conclusion before locking.");return;}
  trial.verdict=verdicts[+answer.value];
  document.querySelector("fieldset").disabled=true;
  clearProblem("decision");
  $("lock").parentElement.innerHTML=`<strong id="lockState">Choices locked</strong>${button("reveal","Reveal results →")}`;
  $("reveal").setAttribute("aria-describedby","lockState");
  $("reveal").onclick=reveal;$("reveal").focus();
 };
 focusTitle();
}
function reviewPath(i,truth){
 const s=sol(i),r=read(i),known=truth!==null;
 const exact=s.error===0;
 const percent=v=>cfg.models[i].percent(v,truth);
 const biasRange=!known||s.low===null?"":s.kind==="singleton"?sign(percent("low"))+"%":sign(percent("low"))+"% to "+sign(percent("high"))+"%";
 const row=(name,val)=>`<div><dt>${name}</dt><dd>${val}</dd></div>`;
 return `<section class="panel result c${i}"><h3>${pathLabel(i)} Path ${letters[i]} <small>${pathLength(i)} mm</small></h3><dl>
 ${row("Your speed",speedDisplay(i)+" m/s")}${row("Your time error",preciseError(i)+" ms")}
 ${known?row("Your speed bias",sign(percent(trial.choice[i]))+"%"):""}
 ${row("Compatible speeds",bandText(i)+(possible(i)?" m/s":""))}
 ${row("Exact speed",exact?fmt(s.exact,6)+" m/s":"Outside domain")}
 ${!exact?row("Closest time error",sign(s.error)+" ms at "+fmt(s.closest)+" m/s"):""}
 ${known&&exact?row("Exact-match bias",sign(percent("closest"))+"%"):""}
 ${known&&possible(i)?row("Compatible biases",biasRange):""}
 </dl><p>${r.accepted?"Your selection satisfies the timing rule.":possible(i)?"Your selection missed, but another speed fits.":"No speed in the domain fits this path."}</p></section>`;
}
function reveal(){
 const truth=cfg.g===null?null:sol(cfg.g).exact;
 const verdict=possible(0)?possible(1)?"Both":"A only":possible(1)?"B only":"Neither";
 const headline={Both:"Both paths can fit",Neither:"Neither path can fit","A only":"Only A can fit","B only":"Only B can fit"}[verdict];
 const message={Both:"Timing alone cannot distinguish these two paths.",Neither:"The allowed speed domain rules out both candidates.","A only":"Only A has a compatible speed in the allowed domain.","B only":"Only B has a compatible speed in the allowed domain."}[verdict];
 const compare=previous?`<section class="panel pairing"><h3>Compare the two rounds</h3><p>When A generated 140 ms, you chose ${fmt(previous.v[1],6)} m/s for B and answered “${previous.verdict}”. When B generated 133 ms, you chose ${fmt(trial.v[0],6)} m/s for A.</p><p>For exact fits the speed ratio equals the assumed length divided by the generating length. At a ratio of 0.95, the fitted speed is lower by 5% (<b>−5.000%</b>). At 1/0.95 it is higher by about 5.263% (<b>+5.263%</b>). The reference length changes.</p></section>`:"";
 workspace.innerHTML=ribbon(3)+`<section class="answer">
 <div id="verdict" class="kicker">${trial.verdict===verdict?"Correct conclusion":"Review your conclusion"} · You chose ${trial.verdict}</div>
 <h2 tabindex="-1" id="stageTitle" aria-describedby="verdict">${headline}</h2><p>${message}</p>
 <p class="generator">${truth===null?"Custom comparison · No known generating path or speed.":`Generated by path ${letters[cfg.g]} at ${fmt(truth,3)} m/s · ${targetText()} ms`} &nbsp; / &nbsp; Tolerance ±${toleranceText()} ms</p></section>
 ${!free?`<div class="reflection"><b>Your prediction</b> &nbsp;${trial.pred}${previous?" · "+trial.estimate+" ms":""}. ${previous?"The longer path A needs a higher speed.":"The shorter path B needs a lower speed."}${trial.why?"<p>"+esc(trial.why)+"</p>":""}</div>`:""}
 <div class="resultGrid">${reviewPath(0,truth)}${reviewPath(1,truth)}</div>
 ${truth!==null?'<p class="instruction">Here bias means the signed error for this synthetic case. Signed speed bias (%) = 100 × (speed / generating speed − 1). Calculations use unrounded speeds.</p>':""}
 ${compare}<div class="actions">${free?button("again","Edit comparison"):previous?button("challenge","Try the final challenge →")+'<a class="textLink" href="?mode=free">Explore freely</a>':button("reverse","Reverse the experiment →")}${button("restart","Start over","btn subtle")}</div>
 <details class="math"><summary>Work through the calculation</summary>
 <p>The target is ${targetText()} ms. Divide each assumed length by this time to obtain the exact speed. An exact speed outside the permitted domain may still leave a compatible interval.</p>
 ${letters.map((l,i)=>`<p><b>Path ${l}</b> &nbsp; ${pathLength(i)} / ${targetText()} ≈ ${fmt(sol(i).exact,6)} m/s. ${sol(i).error===0?"This value is allowed.":"The unrounded ratio lies outside the speed range. The closest allowed speed is "+fmt(sol(i).closest,6)+" m/s."}</p>`).join("")}
 ${truth===null?"":`<p>For an exact fit, divide the assumed length by the generating length. This gives the speed ratio. A common change in length and speed leaves their ratio unchanged. Here the generating length is ${pathLength(cfg.g)} mm.</p>`}
 </details>${free?`<details class="math"><summary>What extra measurement could help?</summary><p>An independent measurement of the actual length would fix speed for an exact travel time. A measured speed would instead constrain length. QRS duration on a surface ECG cannot be interpreted as the travel time down one known path.</p></details>`:""}`;
 if($("challenge"))$("challenge").onclick=challenge;
 if($("reverse"))$("reverse").onclick=()=>{previous=trial;choose("reversed");predict()};
 if(free)$("again").onclick=()=>{trial.verdict="";fit()};
 $("restart").onclick=()=>reset();
 focusTitle();
}

// The last worksheet question uses attainable time, independently of the speed interval plot.
function challenge(){
 workspace.innerHTML=`<div class="challengeHead"><div class="kicker">Guided practice · Final challenge</div>
 <h2 tabindex="-1" id="stageTitle">When does a fit become impossible?</h2>
 <p>Keep the original target of <b>140 ± 2 ms</b>. The wave can travel at any speed from 0.400 to 0.800 m/s.</p></div>
 <div class="testGrid">
 <section class="panel testEntry"><h3>Try a 120 mm path</h3>
 <label for="fastest" class="blockLabel">What is the shortest possible travel time (ms)?</label>
 <input id="fastest" type="text" inputmode="decimal" autocomplete="off" aria-describedby="reasonTip" placeholder="Time in ms">
 <p id="reasonTip">Use the fastest permitted speed.</p>
 <fieldset><legend>Can any allowed speed fit this path?</legend><div class="opts">${optionSet("feasibility",["Yes","No"])}</div></fieldset>
 <div class="alert" role="alert" id="problem"></div><div class="actions">${button("testAnswer","Check prediction →")}${button("returnSummary","Back to results","textLink")}</div></section>
 <section class="introBox testing"><div class="kicker">Check by hand</div>
 <h3>Compare two time ranges</h3>
 <div class="checkFormula">L / 0.800 &nbsp; to &nbsp; L / 0.400</div>
 <p>This is the range of times the model can produce. For a fit, it must share at least one time with the target range of 138 to 142 ms.</p></section></div>`;
 $("returnSummary").onclick=reveal;
 $("testAnswer").onclick=()=>{
  const pred=document.querySelector('[name="feasibility"]:checked');
  if(!valid($("fastest").value,"time")){
   showProblem("fastest","Enter a positive time between 0.001 and 10000 ms.");return;
  }
  if(!pred){showProblem("feasibility","Select Yes or No before checking.");return}
  exploreLimit(canonical($("fastest").value),pred.value==="1");
 };
 focusTitle();
}
function exploreLimit(estimate,noFit){
 const first=path("120","140","2").solution;
 const actual=first.error+140;
 const correct=estimate===String(actual)&&noFit;
 workspace.innerHTML=`<section class="challengeHead"><div class="kicker">Guided practice · Final challenge</div>
 <h2 id="stageTitle" tabindex="-1">${correct?"Correct. No speed fits 120 mm.":"Even the fastest wave takes 150 ms."}</h2>
 <p>You predicted ${estimate} ms and chose ${noFit?"No":"Yes"}. At 120 mm, the shortest time is <b>${actual} ms</b>. That is ${human(first.error)} ms over the target and ${human(first.error-2)} ms beyond its upper limit.</p></section>
 <div class="testGrid"><section class="panel limitControls"><h3>Find the last length that fits</h3>
 <div class="limitRead"><label for="lengthRange">Path length<span class="sr"> in millimeters</span></label><b id="lengthValue"></b></div>
 <input id="lengthRange" type="range" min="105" max="125" step="0.1" value="120">
 <div class="endpoints"><span>105 mm</span><span>125 mm</span></div>
 <div class="presets">${["110.0","113.6","120.0"].map((x,i)=>`<button type="button" class="preset" data-length="${x}" id="testLength${i}">${x} mm</button>`).join("")}</div>
 <div class="limitStatus" role="status" id="limitStatus" aria-atomic="true"></div>
 </section><figure class="curve limitPlot"><h3>Which times overlap?</h3>
 <svg id="rangePlot" viewBox="0 0 450 226" role="img"></svg><figcaption>Time in ms · Window from 125 to 165 ms. The full model range continues to the right.</figcaption></figure></div>
 <section class="panel exitQuestion"><div class="kicker">Exit question</div>
 <fieldset><legend>What would distinguish the two paths that both matched 140 ms?</legend>
 <div class="opts">${optionSet("extra",["A more precise reading of the same travel time","An independent measurement of the actual length","A different tolerance for accepting a fit"])}</div></fieldset>
 <div class="alert" role="alert" id="problem"></div>
 <div class="actions">${button("checkExit","Check answer")}${button("backSummary","Back to results","textLink")}</div>
 <div id="exitResponse" role="status"></div>
 <div id="finish" hidden><div class="actions"><a class="btn" href="?mode=free">Explore freely →</a>${button("startAgain","Start over","btn subtle")}</div></div></section>`;
 const range=$("lengthRange");
 function updateLimit(){
  const raw=range.value;
  const model=path(raw,"140","2"),earliest=model.at(MAX).time,latest=model.at(MIN).time;
  const kind=model.solution.kind;
  $("lengthValue").textContent=fmt(+raw,1)+" mm";
  range.setAttribute("aria-valuetext",fmt(+raw,1)+" millimeters");
  document.querySelectorAll("[data-length]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.length===+raw)));
  const label=kind==="empty"?"No overlap":kind==="singleton"?"One shared time":"A shared interval";
  const detail=kind==="empty"?"The earliest arrival is "+human(earliest-142)+" ms beyond the latest allowed time.":kind==="singleton"?"Only 0.800 m/s works. The wave arrives at 142 ms, exactly on the boundary.":"Both ranges include "+human(Math.max(138,earliest))+" to 142 ms.";
  $("limitStatus").innerHTML=`<b>${label}</b><p>Attainable times span ${human(earliest)} to ${human(latest)} ms. ${detail}</p>`;
  const x=m=>26+(m-125)*9.9;
  const plot=$("rangePlot");
  plot.setAttribute("aria-label",`Target 138 to 142 ms. Model ${human(earliest)} to ${human(latest)} ms. ${label}.`);
  plot.innerHTML=`<defs><pattern id="stripes" patternUnits="userSpaceOnUse" width="6" height="6"><path d="M0 6 6 0" stroke="#fef9eb" stroke-width="2"/></pattern></defs>
   <g fill="#e1edef" font-size="15">${[125,135,145,155,165].map(t=>`<path d="M${x(t)} 44V189" stroke="#426174"/><text x="${x(t)}" y="211" text-anchor="middle">${t}</text>`).join("")}</g>
   <rect x="${x(138)}" y="47" width="${x(142)-x(138)}" height="135" fill="#6ecbba" opacity=".16"/>
   <path d="M${x(142)} 44V186" stroke="#bcece3" stroke-dasharray="4 4"/>
   <text x="26" y="30" fill="#91ebd4" font-size="17">Target · 138 to 142 ms</text>
   <rect x="${x(138)}" width="${x(142)-x(138)}" y="47" height="22" rx="3" fill="#75deca"/>
   <text x="26" y="116" fill="#ffc48e" font-size="17">Model · ${human(earliest)} to ${human(latest)} ms</text>
   <path d="M${x(earliest)} 135H411L425 146 411 157H${x(earliest)}Z" fill="#f3a965"/>
   ${kind==="interval"?`<rect x="${x(Math.max(138,earliest))}" y="135" width="${x(142)-x(Math.max(138,earliest))}" height="22" fill="url(#stripes)"/>`:kind==="singleton"?`<circle cx="${x(142)}" cy="146" r="6" stroke="#153047" stroke-width="2" fill="white"/>`:""}`;
 }
 range.oninput=updateLimit;
 document.querySelectorAll("[data-length]").forEach(b=>b.onclick=()=>{range.value=b.dataset.length;updateLimit()});
 $("backSummary").onclick=reveal;
 $("startAgain").onclick=()=>reset();
 document.querySelectorAll('[name="extra"]').forEach(el=>el.onchange=()=>{
  $("exitResponse").textContent="";$("finish").hidden=true;
 });
 $("checkExit").onclick=()=>{
  const chosen=document.querySelector('[name="extra"]:checked');
  if(!chosen){showProblem("extra","Choose a measurement or rule.");return}
  $("exitResponse").textContent=[
   "Even an exact time leaves both exact fits. Which measurement supplies a different quantity?",
   "Correct. An exact length and an exact time determine speed in this ideal model. A tolerance can still leave a range. QRS duration on a surface ECG does not measure conduction time along a single path.",
   "A different tolerance changes which speeds count. It adds no new information about the actual path."
  ][+chosen.value];
  $("finish").hidden=chosen.value!=="1";
 };
 updateLimit();focusTitle();
}

$("reset").onclick=()=>reset();
reset(false);
window.addEventListener("pageshow",e=>{if(e.persisted)reset(false)});

})();
