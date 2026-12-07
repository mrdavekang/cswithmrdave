'use strict';
const $=s=>document.querySelector(s);
const makecode='https://makecode.microbit.org/';
const starter='assets/projects/Penalty-Shootout-Starter.hex';
const stageNames=[pair('Starter','热身'),pair('Main Task 1','主任务一'),pair('Main Task 2','主任务二'),pair('Save','保存'),pair('Types of Learning','学习类型'),pair('Learning Pit Stop','学习检查站'),pair('Plenary','总结'),pair('Extension','拓展'),pair('Real micro:bit','实物测试')];
const key='9e-penalty-shootout:lesson:v3';
const last=cards.length-1;
const fresh=()=>({at:0,passed:0,zh:false,seen:false,answers:{},credit:{},finished:false,filename:''});
let state=fresh(),storeOK=true;
try{
 let saved=JSON.parse(localStorage.getItem(key)||'null');
 if(!saved){
   for(const version of [2,1]){
     const old=JSON.parse(localStorage.getItem(key.replace(':v3',':v'+version))||'null');
     if(!old||!Number.isInteger(old.passed))continue;
     saved={...fresh(),seen:!!old.seen,zh:!!old.zh,filename:old.filename||'',finished:!!old.finished};
     const oldStages={focus:2,pit:8,plenary:15,extension:16};
     cards.forEach((c,i)=>{
       let n=c.previousIndex;
       if(version===2){
         if(n===undefined)n=c.number===1?1:oldStages[c.kind];
         else if(n>0)n+=n<=5?2:3;
       }
       if(n===undefined)return;
       if(n<old.passed||old.credit?.[n]||(i===0&&old.seen))saved.credit[i]=true;
       if(i>0&&old.answers?.[n]!==undefined)saved.answers[i]=old.answers[n];
     });
     while(saved.credit[saved.passed])saved.passed++;
     saved.at=Math.min(last,saved.passed);
     break;
   }
 }
 if(saved&&Number.isInteger(saved.passed)&&Number.isInteger(saved.at)){
   state={...fresh(),...saved,passed:Math.max(0,Math.min(cards.length,saved.passed))};
   state.at=Math.max(0,Math.min(last,state.passed,saved.at));state.finished=Boolean(saved.finished&&state.passed>=last);
 }
}catch{}
let picture=0, selectedFile='', replayed=false, message=null,fileTicket=0;
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storeOK=false}$('#storageNote').textContent=storeOK?'':'Progress lasts for this tab only. / 进度仅保留在此标签页。'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function words(p){return esc(p[0])+(state.zh?'<span lang="zh-Hans" class="zh">'+esc(p[1])+'</span>':'')}
const t=(en,zh)=>words([en,zh]);
const stageDeck=s=>cards.map((c,i)=>c.stage===s?i:-1).filter(i=>i>=0);
function imgPath(id){return 'assets/shots/'+String(id).padStart(2,'0')+'.png'}
function navigate(i){if(i<0||i>last||i>state.passed)return;state.at=i;picture=0;selectedFile='';replayed=false;message=null;fileTicket++;persist();render();window.scrollTo(0,0);$('#lesson').focus({preventScroll:true})}
function answer(){return state.answers[state.at]}
function isPassed(){return state.passed>state.at}
function route(){
 $('#route').innerHTML=stageOrder.map((s,order)=>{let n=stageNames[s];let ids=stageDeck(s),now=cards[state.at].stage===s,done=state.passed>ids.at(-1);
 return '<button class="stage '+(done?'done':'')+'" data-stage="'+s+'" '+(ids[0]>state.passed?'disabled':'')+' '+(now?'aria-current="step"':'')+'><span class="num">'+(done?'✓':order+1)+'</span><span>'+words(n)+'</span></button>'}).join('');
}
function openCheck(){
 return '<div class="panel"><div class="videoFrame"><video id="wagoll" class="media" controls playsinline preload="metadata" poster="assets/images/poster.jpg" aria-label="Penalty Shootout game demonstration with English and Mandarin captions" src="assets/clips/1.mp4"></video><button data-play class="watch">'+t('▶ Play the match','▶ 观看比赛')+'</button></div><div class="under"><div class="eyebrow">'+t('WAGOLL · 25 seconds','完成示例 · 25 秒')+'</div><h3>'+t('Watch a goal and a save','看看进球和扑救')+'</h3><details id="story"><summary>'+t('Use the picture walkthrough','查看分解图')+'</summary><div class="stills">'+[['before-goal','1. Ball left, keeper right.','1. 球在左，守门员在右。'],['tick','2. The shot scores.','2. 射门得分。'],['before-save','3. Ball left, keeper left.','3. 球在左，守门员也在左。'],['cross','4. The keeper saves it.','4. 球被扑住。']].map(([n,en,zh])=>'<figure><img src="assets/images/'+n+'.png" alt="'+esc(en)+'"><figcaption>'+t(en,zh)+'</figcaption></figure>').join('')+'</div></details></div></div>'
}
function screenshotArea(c){return '<div class="pichead"><strong id="pictitle"></strong><button class="smallbtn" data-zoom="shot">'+t('Enlarge ↗','放大 ↗')+'</button></div><button class="screen" data-zoom="shot" aria-label="Enlarge annotated screenshot"><img id="shot" alt=""></button><div class="viewerControls">'+c.pics.map((n,i)=>'<button class="smallbtn" data-pic="'+i+'" aria-label="Guide '+n+' '+esc(titles[n-1][0])+'">'+String(n).padStart(2,'0')+'</button>').join('')+'</div>'}
function showShot(){let c=cards[state.at];if(!c.pics)return;let n=c.pics[picture];$('#shot').src=imgPath(n);$('#shot').alt=n+'. '+titles[n-1].join(' / ');$('#pictitle').innerHTML=words(titles[n-1]);document.querySelectorAll('[data-pic]').forEach((el,i)=>el.setAttribute('aria-pressed',i===picture?'true':'false'))}
function guide(c){
 const list=c.range?BUILD_STEPS[c.stage-1].filter(step=>step[0]>=c.range[0]&&step[0]<=c.range[1]):[
 [1,'Give the project a name with your initials. Click the blue Save icon and find the .hex in Downloads.','将姓名首字母加进项目名。点击蓝色保存图标，在下载文件夹找到 .hex。'],
 [2,'In MakeCode, choose Home → Import → Import File and reopen that file.','在 MakeCode 中选择 Home → Import → Import File，重新打开这个文件。'],
 [3,'Try A, B and A+B. Keep this same .hex for your teacher.','试按 A、B、A+B。保留这个 .hex 文件，供老师收取。']];
 let tools=c.previousIndex===1?'<div class="actions"><a class="linkbtn" download href="'+starter+'">'+t('↓ Get starter .hex','↓ 下载起始文件')+'</a><a target="_blank" rel="noopener" class="light" href="'+makecode+'">'+t('Open MakeCode ↗','打开 MakeCode ↗')+'</a></div>':'';
 return '<div class="panel"><div class="worktitle"><h3>'+t('In your MakeCode editor','在你的 MakeCode 编辑器中')+'</h3>'+tools+'</div><ol class="buildList">'+list.map(([num,en,zh])=>'<li><span class="stepNo">'+num+'</span><div>'+t(en,zh)+'</div></li>').join('')+'</ol>'+screenshotArea(c)+
 (c.diagram?'<details class="aux"><summary>'+t('See the full coordinate diagram','查看完整坐标图')+'</summary><button class="screen" data-zoom="diagram"><img class="details-img" src="assets/images/coordinates.png" alt="Pitch axes, keeper coordinates and kick path / 球场坐标、守门员与射门路径"></button></details>':'')+
 (c.clip?'<details class="aux"><summary>'+ (c.clip===2?t('Watch the redraw repair · 17 s','观看重画修复演示 · 17 秒'):t('Watch the kick in slow motion · 14 s','观看慢动作射门 · 14 秒'))+'</summary><video controls playsinline preload="none" src="assets/clips/'+c.clip+'.mp4"></video></details>':'')+'</div>'
}
function panel(c){
 if(c.kind==='recall')return '<aside class="panel check padded"><div id="checkpoint"></div></aside>';
 return '<aside class="panel check padded"><div class="eyebrow">'+t('Checkpoint','过关检查')+'</div><h2>'+t('Before you continue','继续前先确认')+'</h2><p>'+words(c.action)+'</p><div id="checkpoint"></div></aside>'}
function options(c){
 const a=answer(),passed=isPassed(),disabled=passed?' disabled':'';
 if(c.type==='reflection')return '<textarea id="exitNote" maxlength="500" aria-label="'+(c.kind==='recall'?'Your explanation / 你的解释':'Exit ticket / 离堂记录')+'" '+disabled+'>'+esc(a||'')+'</textarea>';
 if(c.type==='choice'||c.type==='focus')return c.options.map((x,i)=>'<button class="pick" data-choice="'+i+'" aria-pressed="'+(a===i)+'"'+disabled+'>'+words(x)+'</button>').join('');
 if(c.type==='grid'){
  let html='<div class="grid5" role="group" aria-label="x across, y down"><span>y＼x</span>';
  for(let x=0;x<5;x++)html+='<b>'+x+'</b>';
  for(let y=0;y<5;y++){html+='<b>'+y+'</b>';for(let x=0;x<5;x++){let v=x+','+y;html+='<button data-cell="'+v+'" aria-label="x '+x+', y '+y+'" aria-pressed="'+(a===v)+'"'+disabled+'></button>'}}
  return html+'</div>';
 }
 if(c.type==='trace')return c.labels.map((lbl,k)=>'<div class="trace"><strong>'+ (k+1)+' · '+(Array.isArray(lbl)?words(lbl):lbl)+'</strong>'+c.options.map((p,i)=>'<button class="pick" data-slot="'+k+'" data-value="'+i+'" aria-pressed="'+(a?.[k]===i)+'"'+disabled+'>'+words(p)+'</button>').join('')+'</div>').join('');
 return '<input class="file" type="file" id="projectFile" aria-label="Select your saved MakeCode HEX file" accept=".hex"'+disabled+'><p>'+esc(selectedFile||state.filename)+'</p><label class="replaycheck"><input type="checkbox" id="replay" '+(passed||replayed?'checked':'')+disabled+'> '+t('I reopened this file and tested A, B and A+B.','我已重新打开这个文件，并试过 A、B 和 A+B。')+'</label>';
}
const solved=()=>pair('Checkpoint complete. You can continue.','已完成检查，可以继续。');
function checkPanel(){
 let c=cards[state.at],pass=isPassed(),m=pass?(c.kind==='plenary'?pair('Exit ticket saved. Your lesson is complete.','离堂记录已保存。课程已完成。'):solved()):message;
 if(c.type==='watch'){
   $('#checkpoint').innerHTML='<button class="btn next" id="next" '+(pass?'':'disabled')+'>'+t('Start the recall →','开始热身 →')+'</button>';
   return;
 }
 if(c.kind==='board'){
   $('#checkpoint').innerHTML='<fieldset><legend>'+words(c.ask)+'</legend>'+c.options.map((v,i)=>'<button class="pick" data-board="'+i+'" aria-pressed="'+(answer()===i)+'">'+words(v)+'</button>').join('')+'</fieldset><div class="feedback" role="status">'+(pass?words([pair('Board checks complete. Keep your .hex for Teams.','实物测试完成。保留 .hex 以提交到 Teams。'),pair('Keep your .hex. Tell the cover teacher which check failed, then retry after your fix.','保留 .hex，告诉老师哪一步失败，修改后再测试。'),pair('Recorded as simulator only. Return here when you have a board.','已记录为仅模拟器测试。有开发板时请回来测试。')][answer()]):'')+'</div><button id="next" class="btn next" '+(pass?'':'disabled')+'>'+t('Continue to plenary →','进入总结 →')+'</button>';
   return;
 }
 if(c.kind==='recall'){
   const written=c.type==='reflection';
   $('#checkpoint').innerHTML='<fieldset><legend>'+words(c.ask)+'</legend>'+
    (written?'<p>'+t('One or two sentences in English or Mandarin.','用中文或英文写一两句话。')+'</p>':'')+options(c)+'</fieldset>'+
    '<div class="feedback '+(pass?'pass':'')+'" role="status">'+(pass?(written?t('Saved. Compare your reasoning with this example.','已保存。对照示例，看看你的理由是否清楚。'):t('Correct.','答对了。')):m?words(m):'')+'</div>'+
    (written&&pass?'<p>'+words(c.model)+'</p>':'')+
    (written&&!pass?'<button class="light" data-check>'+t('Save my explanation','保存我的解释')+'</button>':'')+
    (!pass?'<details class="hint"><summary>'+t('Give me a hint','给我一个提示')+'</summary><p>'+words(c.hint)+'</p></details>':'')+
    '<button class="btn next" id="next" '+(pass?'':'disabled')+'>'+(written?t('Continue to my learning focus →','选择我的学习目标 →'):t('Next question →','下一题 →'))+'</button>';
   return;
 }
 $('#checkpoint').innerHTML='<fieldset><legend>'+words(c.ask)+'</legend>'+options(c)+'</fieldset>'+
 '<div class="feedback '+(pass?'pass':selectedFile?'info':'')+'" role="status">'+(m?words(m):'')+'</div>'+
 (pass?'':'<div class="checkpoint-actions"><button class="light" data-check>'+(c.kind==='plenary'?t('Save exit ticket','保存离堂记录'):c.kind==='focus'?t('Save my focus','保存我的目标'):t('Check my work','检查我的结果'))+'</button></div><details class="hint"><summary>'+t('I’m stuck','我需要帮助')+'</summary><p>'+words(c.hint)+'</p></details>')+
 '<button class="btn next" id="next" '+(!pass?'disabled':'')+'>'+ (c.kind==='plenary'?t('Open extension →','进入拓展 →'):t('Continue →','继续 →'))+'</button>'+
 (!pass?'<p class="lockmsg">'+t('Check your work above to unlock the next card.','通过本关后即可继续。')+'</p>':'');
}
function render(){
 $('#language').setAttribute('aria-pressed',String(state.zh));$('#language').textContent=state.zh?'✓ English + 中文':'English + 中文';
 route();const c=cards[state.at],ids=stageDeck(c.stage);
 let label=c.kind?stageNames[c.stage]:c.stage===0?pair('Year 9E  /  Micro:bit simulator','九年级 9E  /  micro:bit 模拟器'):c.stage===3?pair('Finish  /  Your project','收尾 / 你的项目'):pair('Main Task '+c.stage+'  /  '+(c.stage===1?'Aim the ball':'Play the match'),'主任务'+(c.stage===1?'一 / 瞄准足球':'二 / 开始比赛'));
 $('#work').innerHTML='<div class="hero"><div class="strip"><div class="eyebrow">'+words(label)+'</div><span class="eyebrow">'+(c.kind==='recall'?t('Question '+c.number+' of 10','第 '+c.number+' 题，共 10 题'):c.stage===1||c.stage===2?t('Card '+(ids.indexOf(state.at)+1)+' of '+ids.length,'第 '+(ids.indexOf(state.at)+1)+' 张，共 '+ids.length+' 张'):'')+'</span></div><h1>'+words(c.title)+'</h1>'+(c.intro?'<p>'+words(c.intro)+'</p>':'')+'</div><div class="cols">'+(c.kind?stageActivity(c):state.at===0?openCheck():guide(c))+(c.kind==='extension'?'':panel(c))+'</div>'+
 '<div class="cardnav">'+(state.at?'<button class="light" data-back>'+t('← Previous card','← 上一张')+'</button>':'')+'</div><footer class="foot"><span>'+t('Guide progress is saved in this browser.','指南进度保存在此浏览器中。')+'</span><button class="reset" data-reset>'+t('Start again','重新开始')+'</button></footer>';
 if(c.pics)showShot();
 if(c.kind!=='extension')checkPanel();
 if(state.at===0){
  const v=$('#wagoll');
  function seen(){if(!state.seen||!isPassed()){state.seen=true;state.credit[0]=true;while(state.credit[state.passed])state.passed++;message=null;persist();route();checkPanel()}}
  v.addEventListener('play',()=>{const b=$('[data-play]');if(b)b.hidden=true});v.addEventListener('ended',seen);$('#story').addEventListener('toggle',()=>{if($('#story')?.open)seen()});
 }
}
function check(){
 const c=cards[state.at];if(isPassed())return;const a=answer();
 if(state.at===0&&!state.seen){message=pair('Watch to the end or open the picture walkthrough, then check your answer.','请看完短片或打开分解图，再检查答案。')}
 else{
 const ready=c.type==='reflection'?typeof a==='string'&&(c.kind==='recall'?(/(?:\S+\s+){2}\S/.test(a.trim())||(a.match(/\p{Script=Han}/gu)||[]).length>=4):a.trim().length>=3):c.type==='file'?selectedFile&&replayed:c.type==='trace'?Array.isArray(a)&&c.answer.every((_,i)=>Number.isInteger(a[i])):a!==undefined;
 const correct=c.type==='focus'?Number.isInteger(a)&&!!c.options[a]:c.type==='reflection'||c.type==='file'?ready:c.type==='trace'?ready&&c.answer.every((v,i)=>a[i]===v):a===c.answer;
 if(correct){state.credit[state.at]=true;while(state.credit[state.passed])state.passed++;if(c.kind==='plenary')state.finished=true;if(c.type==='file')state.filename=selectedFile;message=null;persist();route()}
 else if(c.kind==='recall'&&c.type==='reflection')message=pair('Add a short explanation of the change and what starts the blink.','请简短说明要改什么，以及什么操作会触发眨眼。');
 else message=ready?c.hint:(c.type==='file'?pair('Choose your exported game and confirm the replay before finishing.','请先选择自己导出的游戏文件，并确认已重开试玩。'):pair('Record your result above, then check it.','请先在上方记录结果，再检查。'));
 }
 checkPanel();$('#next:not(:disabled)')?.focus({preventScroll:true});
}
function choose(v){if(isPassed())return;const d=document.activeElement?.dataset;let focus=d?.choice!==undefined?'[data-choice="'+d.choice+'"]':d?.cell?'[data-cell="'+d.cell+'"]':d?.slot!==undefined?'[data-slot="'+d.slot+'"][data-value="'+d.value+'"]':null;state.answers[state.at]=v;message=null;persist();checkPanel();if(focus)$(focus)?.focus({preventScroll:true})}
async function fileChanged(file){
 const ticket=++fileTicket;selectedFile='';replayed=false;message=null;
 if(!file){checkPanel();return}
 try{
  if(!/\.hex$/i.test(file.name)||file.size<256||file.size>16*1024*1024)throw Error();
  const text=await file.text();if(ticket!==fileTicket)return;
  const rows=text.trim().split(/\r?\n/);
  if(!rows.at(-1)?.match(/^:00000001ff$/i)||!rows.some(x=>/^:[0-9a-f]{8}41140e2fb82fa2bb/i.test(x)))throw Error();
  for(const row of rows){if(!/^:(?:[0-9a-f]{2})+$/i.test(row)||row.length!==11+parseInt(row.slice(1,3),16)*2)throw Error();let sum=0;for(let i=1;i<row.length;i+=2)sum+=parseInt(row.slice(i,i+2),16);if(sum%256)throw Error()}
  // Compare canonical file contents so renaming a starter cannot pass the file check.
  const normalized=rows.join('\n').toUpperCase();
  if(normalized.length===1297931){
    let hash=2166136261;
    for(let i=0;i<normalized.length;i++)hash=Math.imul(hash^normalized.charCodeAt(i),16777619)>>>0;
    if(hash===3740529255)throw Error();
  }
  selectedFile=file.name;message=pair('Editable MakeCode file recognised. Tick the replay box once you have tested it.','已识别可编辑的 MakeCode 文件。重开试玩后，请勾选确认框。')
 }catch{if(ticket!==fileTicket)return;message=pair('Choose the .hex you exported from your own MakeCode game. If needed, follow pictures 23 and 24.','请选择从自己游戏导出的 .hex。如有需要，请参考第 23 和 24 张图。')}
 checkPanel()
}
$('#language').onclick=()=>{state.zh=!state.zh;persist();if(state.at===0){const v=$('#wagoll'),time=v.currentTime,playing=!v.paused,story=$('#story').open;render();const nv=$('#wagoll');if(time>0){nv.currentTime=time;if(playing)nv.play().catch(()=>{})}if(story)$('#story').open=true}else render()};
$('#work').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-play')){$('#wagoll').play().catch(()=>{$('#story').open=true});return}
 if(b.hasAttribute('data-board')){state.answers[state.at]=Number(b.dataset.board);state.credit[state.at]=true;while(state.credit[state.passed])state.passed++;persist();route();checkPanel();return}
 if(b.hasAttribute('data-choice')){choose(Number(b.dataset.choice));if(cards[state.at].kind==='recall')check()}
 else if(b.hasAttribute('data-cell'))choose(b.dataset.cell);
 else if(b.hasAttribute('data-slot')){let a=Array.isArray(answer())?answer().slice():[];a[Number(b.dataset.slot)]=Number(b.dataset.value);choose(a)}
 else if(b.hasAttribute('data-check'))check();
 else if(b.id==='next'&&isPassed()){if(state.at===last){state.finished=true;persist();render()}else navigate(state.at+1)}
 else if(b.hasAttribute('data-back'))navigate(state.at-1);
 else if(b.hasAttribute('data-pic')){picture=Number(b.dataset.pic);showShot()}
 else if(b.hasAttribute('data-zoom')){const diagram=b.dataset.zoom==='diagram';const image=b.dataset.zoom==='recall'?$('#recallShot'):$('#shot');$('#zoomImage').src=diagram?'assets/images/coordinates.png':image.src;$('#zoomImage').alt=diagram?'Coordinate diagram / 坐标图':image.alt;$('#zoom').showModal()}
 else if(b.hasAttribute('data-reset')&&confirm('Reset this guide on this device? Your MakeCode files stay saved.\n要重置此设备的指南进度吗？MakeCode 文件会保留。')){let zh=state.zh;state=fresh();state.zh=zh;navigate(0)}
});
$('#work').addEventListener('input',e=>{if(e.target.id==='exitNote'&&!isPassed()){state.answers[state.at]=e.target.value;persist()}});
$('#work').addEventListener('change',e=>{if(e.target.id==='projectFile')fileChanged(e.target.files[0]);else if(e.target.id==='replay')replayed=e.target.checked});
$('#route').addEventListener('click',e=>{const b=e.target.closest('[data-stage]');if(!b||b.disabled)return;const ids=stageDeck(+b.dataset.stage);navigate(Math.min(state.passed,ids.at(-1)))});
$('#closeZoom').onclick=()=>$('#zoom').close();
render();
