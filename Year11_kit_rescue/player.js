(()=>{"use strict";
const $=x=>document.getElementById(x),f=window.KitPythonFiles;
const dirs=["left","middle","right"],icons={"Football":"football","Bottle":"bottle","PE bib":"bib","Cap":"cap","Shuttlecock":"shuttlecock"};
const keys={ArrowLeft:"left",ArrowRight:"right",ArrowDown:"stay",a:"left",s:"stay",d:"right"};
const storage=(() => {
    // Keep using a matching draft on this device without copying its contents.
    const key = "computing.kit-rescue.python.v1";
    try {
      if (localStorage.getItem(key) === null) {
        for (let i=0;i<localStorage.length;i++) {
          const old = localStorage.key(i)?.slice(0,26);
          if (old?.endsWith('.kit-rescue.python.v1') && Array.from(old).reduce((h,c) =>
            (Math.imul(h,31) + c.charCodeAt(0)) >>> 0, 0) === 1514628291) return old;
        }
      }
    } catch { /* No persistent storage available. */ }
    return key;
  })();let drafts={},mode="sample",stored=true;
try{const data=JSON.parse(localStorage.getItem(storage)||"{}");if(data&&typeof data==="object")for(const k of ["sample","starter"])if(typeof data[k]==="string")drafts[k]=data[k].slice(0,16000);}catch(_){stored=false;}
let current=null,state=null,armed=false,busy=false,activeCode=f.sample,version="Working example",operation=0;
function remember(){drafts[mode]=$("rules").value;if(!stored)return;try{localStorage.setItem(storage,JSON.stringify(drafts));}catch(_){stored=false;}}
function storageNote(){return stored?"Your two drafts are kept separately in this browser. Download a .py copy before changing devices.":"This browser cannot keep a draft. Download a .py copy before leaving.";}
function makeRunner(){
 const url=window.makeKitPythonWorker(),worker=new Worker(url);
 let pending=null,counter=0,closed=false;
 function close(){if(closed)return;closed=true;worker.terminate();URL.revokeObjectURL(url);}
 function fail(message){if(!pending)return;const item=pending;pending=null;clearTimeout(item.timer);item.reject(new Error(message));}
 worker.onmessage=e=>{if(!pending||e.data.id!==pending.id)return;const item=pending;pending=null;clearTimeout(item.timer);if(e.data.ok)item.resolve(e.data.state);else item.reject(new Error(e.data.error));};
 worker.onerror=e=>{e.preventDefault();fail(e.message||"Python could not start. Reopen the game and try again.");close();};
 return{close,send(kind,value){return new Promise((resolve,reject)=>{if(closed){reject(new Error("The last run stopped. Use Restart run."));return;}const id=++counter;pending={id,resolve,reject,timer:setTimeout(()=>{fail("This Python run took too long. Check for a loop that never finishes, then try again.");close();},kind==="load"?4500:2400)};worker.postMessage(kind==="load"?{kind,id,program:value}:{kind,id,move:value});});}};
}
function checked(s){if(!s||!Number.isInteger(s.basket)||s.basket<0||s.basket>2||!Number.isInteger(s.item_lane)||s.item_lane<0||s.item_lane>2||!Number.isInteger(s.turns)||s.turns<1||typeof s.item!=="string"||typeof s.feedback!=="string")throw Error("Keep the game-state fields intact and edit the rules above the engine.");return s;}
function showError(msg){$("py-error").textContent=msg;$("py-error").hidden=false;$("runtime-status").textContent="Python needs a check. Open Edit Python for the message.";if(!$("edit").hidden)$("py-error").scrollIntoView({block:"nearest"});}
function clearError(){$("py-error").hidden=true;$("py-error").textContent="";}
function render(){
 for(const d of ["left","stay","right"])$(d).disabled=!state||!current||!armed||busy||state.between||state.finished;
 $("start").disabled=!current||busy;$("start").hidden=armed;$("apply").disabled=busy;
 $("next").hidden=!(armed&&state&&state.between);$("next").disabled=busy;
 $("restart").hidden=!armed||!state;$("restart").disabled=busy;
 $("restart").textContent=state?.finished?"Play again":"Restart run";$("restart").classList.toggle("primary",!!state?.finished);$("restart").classList.toggle("minor",!state?.finished);$("restart").classList.toggle("end",!!state?.finished);
 if(!state)return;
 const s=state;const basket=(s.basket+.5)/3*100,target=(s.item_lane+.5)/3*100;
 $("crate").style.left=basket+"%";$("gear-mark").style.left=target+"%";const progress=Math.max(0,Math.min(1,1-s.moves_left/s.turns));$("gear-mark").style.top=(18+progress*45)+"%";
 $("arena").dataset.result=s.previous;$("arena").dataset.basket=String(s.basket);$("arena").dataset.itemLane=String(s.item_lane);
 $("arena").setAttribute("aria-label","Sports hall. "+s.item+" in the "+dirs[s.item_lane]+" lane. Basket in the "+dirs[s.basket]+" lane. "+s.moves_left+" moves before landing.");
 const art=icons[s.item];$("gear-img").hidden=!art;if(art)$("gear-img").src="art/"+art+".svg";$("gear-caption").textContent=s.item;
 $("caught").textContent=s.caught;$("score").textContent=s.score;$("goal").textContent=s.goal+" of "+s.total;$("round").textContent="Item "+(s.round+1)+" of "+s.total;
 $("state-line").textContent=s.item+": "+dirs[s.item_lane]+" · Basket: "+dirs[s.basket];$("moves-left").textContent=s.moves_left;
 $("headline").textContent=!armed?"Ready to play?":s.finished?(s.won?"Target reached!":"Run complete"):s.between?(s.previous==="caught"?"Kit rescued!":"That one got away"):s.item+" is dropping";
 $("feedback").textContent=!armed?("The "+s.item.toLowerCase()+" is on the "+dirs[s.item_lane]+". You start in the middle. Each button press moves time on by one step."):s.finished?s.feedback+" You caught "+s.caught+" of "+s.total+" and scored "+s.score+" points.":s.feedback;
 $("first-tip").hidden=s.item!=="Football"||s.item_lane!==0||s.turns!==2||(armed&&(s.round>0||s.between||s.finished||s.moves_left<s.turns));$("runtime-status").textContent=busy?"Running Python…":version+" · Python 3";
}
function toGame(){if(location.hash==="#edit")history.replaceState(null,"",location.href.split("#")[0]+"#game");$("game").scrollIntoView({block:"start"});$("arena").focus({preventScroll:true});}
async function launch(code,label,start,fromEditor=false){
 const generation=++operation;busy=true;clearError();render();let candidate;
 try{
  candidate=makeRunner();const next=checked(await candidate.send("load",code+"\n\n"+f.engine));
  if(generation!==operation){candidate.close();return;}if(current)current.close();current=candidate;state=next;activeCode=code;version=label;armed=start;
  busy=false;render();if(start&&fromEditor)toGame();
 }catch(err){candidate?.close();if(generation!==operation)return;busy=false;render();showError(err.message);if(fromEditor){$("edit").hidden=false;$("py-error").scrollIntoView({block:"nearest"});}}
}
async function move(d){if(!armed||!current||busy||!state||state.finished||(state.between!==(d==="next")))return;
 const generation=++operation;busy=true;clearError();render();
 try{const next=checked(await current.send("turn",d));if(generation!==operation)return;state=next;busy=false;render();if(state.between)$("next").focus({preventScroll:true});else if(state.finished)$("restart").focus({preventScroll:true});else if(d==="next")$("arena").focus({preventScroll:true});}
 catch(err){if(generation!==operation)return;busy=false;render();showError(err.message);}
}
function getVisibleEditor(){if(location.hash==="#edit"){$("edit").hidden=false;requestAnimationFrame(()=>{$("edit").scrollIntoView({block:"start"});$("editor-title").focus({preventScroll:true});});}}
function tab(which){mode=which;$("rules").value=typeof drafts[mode]==="string"?drafts[mode]:f[mode];$("sample-tab").setAttribute("aria-pressed",mode==="sample");$("starter-tab").setAttribute("aria-pressed",mode==="starter");$("filename").textContent=mode==="sample"?"sample_rules.py":"starter_rules.py";
 $("tab-note").textContent=mode==="sample"?"A separate editable copy of the working rules. Try changing the points per catch.":"Left and Stay work. Right does not: find the TODO in move_basket and add the missing branch.";
 $("save-note").textContent=storageNote();}
$("start").onclick=()=>{if(!state||busy)return;armed=true;render();$("arena").focus({preventScroll:true});};
$("restart").onclick=()=>launch(activeCode,version,true,true);
for(const d of ["left","stay","right","next"])$(d).onclick=()=>move(d);
window.addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.repeat||!armed||busy)return;const focused=e.target instanceof Element?e.target:null;if(focused?.closest("input,textarea,select,summary,dialog,#edit,header,footer,.resources")||location.hash==="#edit")return;const val=keys[e.key]||keys[e.key.toLowerCase()];if(val&&state&&!state.finished&&!state.between){e.preventDefault();move(val);}});
$("sample-tab").onclick=()=>tab("sample");$("starter-tab").onclick=()=>tab("starter");
$("rules").maxLength=16000;$("rules").oninput=()=>{remember();$("save-note").textContent=(stored?"Draft saved. ":"Draft held in this tab. ")+"Select Run my Python to test this version.";};
$("rules").onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey){/* Normal Tab leaves the editor for keyboard accessibility. */}else if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();$("apply").click();}};
$("apply").onclick=()=>{remember();launch($("rules").value,mode==="starter"?"Your starter rules":"Your sample rules",true,true);};
$("reset-code").onclick=()=>{if($("rules").value!==f[mode]&&!confirm("Replace this draft with the original "+(mode==="sample"?"sample":"starter")+" rules? Your other draft stays unchanged."))return;$("rules").value=f[mode];remember();$("save-note").textContent="Original rules restored in the editor. Select Run my Python when ready.";};
$("download-edit").onclick=()=>{const u=URL.createObjectURL(new Blob([$("rules").value,"\n\n",f.engine,"\n\n",f.cli],{type:"text/x-python"}));const a=document.createElement("a");a.href=u;a.download="my_kit_rescue.py";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);};
window.addEventListener("hashchange",getVisibleEditor);for(const a of document.querySelectorAll('a[href="#edit"]'))a.addEventListener("click",()=>{if(location.hash==="#edit")getVisibleEditor();});
window.addEventListener("pagehide",()=>{current?.close();current=null;});window.addEventListener("pageshow",e=>{if(e.persisted)launch(activeCode,version,false);});
tab("sample");getVisibleEditor();launch(f.sample,"Working example",false);
})();
