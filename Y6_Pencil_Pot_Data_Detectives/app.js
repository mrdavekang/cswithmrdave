(()=>{
'use strict';
const root=document.querySelector('main'),bank=window.PENCIL_DATA,key='pencil-pot.lesson.1';
let saved;try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
const init=()=>({name:'',group:'',partner:'',lang:'en',started:false,teacher:false,pos:0,reach:0,qs:{},step:{},picks:{},order:{},draft:{},answers:{},decisions:{},rows:[['Monday','Morning writing','4'],['Monday','Afternoon maths','9'],['Tuesday','Morning writing','6'],['Tuesday','Afternoon maths','8'],['','',''],['','','']],extra:{},reveal:false});
let s=Object.assign(init(),saved||{}),msg='',tone='',help=false,doneView=false;
const schedule=['start','ksu',...Array.from({length:10},(_,i)=>i),'write1',10,11,12,13,14,'write2','pit','extra','exit','finish'];
const id=()=>schedule[s.pos],both=()=>s.lang==='both', esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=x=>{const [a,b]=String(x??'').split('|');return esc(a)+(both()&&b&&a!==b?'<small class="zh" lang="zh-Hans">'+esc(b)+'</small>':'')};
const retry=x=>{const [en,zh]=x.split('|');return en+' Try again.|'+zh+' 再选一次。'};
const plain=x=>String(x).split('|')[0];const button=(text,action,cls='')=>'<button type="button" class="'+cls+'" data-go="'+action+'">'+tx(text)+'</button>';
const cue=(n,label)=>'<div class="reading-cue"><span class="cue-index">'+n+'</span><span>'+tx(label)+'</span></div>';
const feedback=(x='',t='')=>{msg=x;tone=t;const e=document.querySelector('#feedback');if(e){e.className='msg '+t;e.innerHTML=tx(x)}};
const readVal=(k)=>s.answers[k]||'';const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{let e=document.querySelector('#storeError');e.hidden=false;e.textContent='This browser cannot save progress. Keep this tab open. 无法保存，请不要关闭页面。'}};
const chosen=['Morning writing|上午写作课','Afternoon maths|下午数学课','Collect one more day|再观察一天'];
const phase=['New learning: I can find the box with a hint.|正在学：给我一个提示，我就能找到那一格。','Consolidating: I can find the box on my own.|正在巩固：我可以自己找到那一格。','Treading water: This feels easy. I’m ready for a challenge.|需要挑战：这个我已经会了，我想试试难一点的。','Drowning: I’m stuck. Please show me where to start.|需要帮助：我卡住了，请指给我看从哪里开始。'];
const ksu=['Read a row|读一行','Add a row|添加一行','Compare two pencil counts|比较两节课的铅笔支数'];
const terms=[['Day','日期'],['Lesson','课节'],['Blunt pencils returned','交回的钝铅笔数']];
function topnav(stage,title,desc=''){
 const home=document.querySelector('#home');home.hidden=false;home.textContent=both()?'Welcome · 首页':'Welcome';
 return '<div class="topline"><span class="stage">'+tx(stage)+'</span><span>'+tx('Card '+(s.pos+1)+' of '+schedule.length+'|第 '+(s.pos+1)+' 张，共 '+schedule.length+' 张')+'</span></div><div class="progress"><i style="width:'+((s.pos+1)/schedule.length*100)+'%"></i></div><header class="lessonhead"><h1>'+tx(title)+'</h1>'+(desc?'<p class="passage">'+tx(desc)+'</p>':'')+'</header>';
}
const fb=()=>'<div id="feedback" aria-live="polite" class="msg '+tone+'">'+tx(msg)+'</div>';
function nav(next='Next|下一张'){const active=typeof id()!=='number'||canNext()||s.teacher;return '<div class="footnav">'+button(s.pos?'Back|上一张':'Welcome|欢迎页','back')+button(next,'next',active?'primary':'')+'</div>'}
function readingOrder(){
 const size=document.querySelector('#size');
 size.textContent=both()?'Larger text · 大字':'Larger text';
 size.setAttribute('aria-pressed',String(document.documentElement.classList.contains('large-type')));
 const two=root.querySelector('.two'),v=id();
 if(!two||two.dataset.ordered||root.querySelector('.welcome')||typeof v==='number'||root.querySelector('[data-go="return"]'))return;
 two.dataset.ordered='yes';
 const [first,second]=two.children;
 const mark=(box,n,label)=>box?.insertAdjacentHTML('afterbegin',cue(n,label));
 if(v==='start'){two.prepend(second);mark(second,1,'Read the helper’s note|先读小助手的便条');mark(first,2,'Look at the tray|再看回收盘')}
 if(v==='ksu'){mark(first,1,'Read what you’ll learn|读一读今天要学什么');mark(second,2,s.ksu!=null?'See your example|看你所选的示范':'Think about the spare pot|想一想备用笔筒')}
 if(['write1','write2'].includes(v)){const prompt=first.querySelector('.call');const lead=document.createElement('section');lead.className='read-first';lead.innerHTML=cue(1,'Read the question|先读问题');lead.append(prompt);two.before(lead);two.prepend(second);mark(second,2,'Find your evidence|在表中找证据');mark(first,3,'Explain your choice|说明你的想法')}
 if(v==='exit'){mark(first,1,'Read, then give your advice|先读，再提出建议');mark(second,'?','Think about this if you need help|需要提示时想一想')}
 if(v==='pit'){mark(first,1,'Try it in the practice log|先用练习表试一试');mark(second,2,'Choose how you feel|再选你的学习状态')}
 if(v==='extra'){const model=first.querySelector('label'),say=model?.previousElementSibling,wrap=document.createElement('section');if(model&&say?.tagName==='P'){wrap.className='panel after-action';wrap.innerHTML=cue(3,'Explain what you found|说说你的发现');wrap.append(say,model);two.after(wrap)}mark(first,1,'Read the challenge|先读挑战');mark(second,2,'Try it here|在这里试一试')}
}
function act(f){readingOrder();if(s.teacher&&!doneView)teacherBar();document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>f(b.dataset.go,b))}
function resetTransient(){msg='';tone='';help=false;doneView=false}
function move(n){s.pos=Math.max(0,Math.min(n,schedule.length-1));s.reach=Math.max(s.reach,s.pos);resetTransient();save();render();root.focus({preventScroll:true});window.scrollTo(0,0)}
function common(a){if(a==='back'){if(s.pos)move(s.pos-1);else{landing();}return true}
 if(a==='next'){if(s.teacher||canNext())move(s.pos+1);else {feedback(nextHint(),'warn');document.querySelector('#feedback')?.scrollIntoView({block:'nearest'})}return true}return false}
function nextHint(){let v=id();if(typeof v==='number'){
 if(!s.qs[v])return 'Choose an answer to the question first.|请先回答选择题。';
 const kind=bank[v][7][s.step[v]||0]?.[0];
 return kind==='verify'?'Compare your row with the note. Then choose “Check this row” below the log.|先对照便条检查这一行，再点记录表下方的“检查这一行”。':'Try the action in the log. Then choose “Check my action” below it. Need a clue? Choose “Show me where to start”.|先在记录表中试一试，再点下面的“检查我的操作”。需要帮助？点“给我提示”。';
 }
 return ({start:'Choose “Read the full note” to find out what 9 means. Then choose Next.|先点“看完整便条”，看看 9 是什么意思，再点“下一张”。',ksu:'Choose one example: read a row, add a row or compare counts. Then choose Next.|先选一个示范：读一行、添加一行或比较数量，再点“下一张”。',pit:'Choose the sentence that best describes how you feel about finding a box in the table.|选一句最像你现在感受的话：你能在表里找到要填的格子吗？',extra:'Choose a challenge, or continue to the plenary.|选择挑战，或进入总结。'})[v]||'Type a short answer, or tell someone your answer and choose “I explained aloud to someone”. Then choose Next.|写一个简短的回答，或把答案说给别人听，再点“我已向别人口头说明”。然后点“下一张”。'}
function canNext(){const v=id();if(typeof v==='number')return s.qs[v]&&s.step[v]>=bank[v][7].length;
 if(v==='start')return s.reveal;if(v==='ksu')return s.ksu!=null;if(v==='pit')return s.phase!=null;
 if(['exit','write1','write2'].includes(v))return readVal(v).trim().length>0||s.answers[v+'spoken'];return true}
const hints={
 column:'Start at Lesson. Look down the boxes below it. Each one names a lesson.|先看“课节”标题，再往下看。每一格都是一节课的名字。',
 row:'Follow the lit-up row from left to right. Read the day, the lesson and the number of pencils.|从左到右看亮起来的那一行，依次读出日期、课节和铅笔支数。',
 cell:'Find column C, then row 2. C2 holds 4.|先找 C 列，再找第 2 行。C2 的值是 4。',
 compare:'Look at the two lit-up numbers. Both are from Monday. Which lesson had more blunt pencils?|看看亮起来的两个数，都来自星期一。哪节课交回的钝铅笔更多？',
 blank:'Look below Tuesday. The first empty row is where the next lesson goes.|看星期二的下方。新的一节课就填在第一个空行里。',
 next:'Leave Wednesday writing where it is. Use the empty row underneath for Wednesday maths.|保留星期三写作课那一行，把星期三数学课填在它下面的空行里。',
 read:'Press Play. Watch how the helper finds Monday maths before reading the number.|点播放。看看小助手怎样先找到星期一数学课，再读出数量。',
 entry:'Press Play to see one whole row filled in. Watch which two boxes have menus and which box you type in.|点播放，看看怎样填好一整行。注意哪两格要用菜单，哪一格要自己输入。',
 fix:'Press Play. In this example, 70 should be 7. Watch how to fix just the number and leave the other boxes alone.|点播放。示范里把 7 错写成了 70。看看怎样只改错的数字，不动其他格子。'};
function guide(k){if(!k)return '';const video=['read','entry','fix'].includes(k);return '<figure class="guide"><div class="eyebrow">'+tx(video?'Example: watch how it’s done|看视频示范怎么做':'Example: look at the marked boxes|示范：看看图里标出的格子')+'</div>'+(video?'<video controls playsinline preload="metadata" aria-label="'+esc(plain(hints[k]))+'" src="assets/'+k+'.mp4"></video>':zoomImage('assets/'+k+'.png',plain(hints[k])))+'<figcaption>'+tx(hints[k])+'</figcaption>'+(k==='entry'?zoomImage('assets/entry-strip.png','Day, lesson, count and check · 日期、课节、数量、检查'):'')+'</figure>'}
function note(q){return q===10||q===11?'<div class="note">'+tx('Return tray note · Wednesday · Morning writing · 12 blunt pencils|回收盘便条：星期三 · 上午写作课 · 12 支钝铅笔')+'</div>':q===12?'<div class="note">'+tx('Return tray note · Wednesday · Afternoon maths · 5 blunt pencils|回收盘便条：星期三 · 下午数学课 · 5 支钝铅笔')+'</div>':''}
const boardHtml=()=>'<div class="doclabel">'+tx('Pencil pot log|铅笔记录表')+'</div><div id="board"></div>';
function board(rows,marks=[],onPick=null,editable=[],axis=''){PencilSheet.render(document.querySelector('#board'),{lang:s.lang,rows,marks,onPick,editable,axis,onEdit:(addr,val)=>{const [r,c]=loc(addr);s.rows[r][c]=val;save();feedback('');}})}
// Share the selection geometry between the visible highlight and its checker.
function pickedCells(kind,picks,rows){const a=picks[0];if(!a)return [];
 if(kind==='col')return Array.from({length:rows.length+1},(_,i)=>a[0]+(i+1));
 if(kind==='row')return [...'ABC'].map(c=>c+a.slice(1));
 return picks;}
function countText(value){const t=String(value??'').normalize('NFKC').trim();return /^\d+$/.test(t)?String(Number(t)):t}
function loc(a){return [Number(a.slice(1))-2,'ABC'.indexOf(a[0])]}
function teacherBar(){if(!s.teacher||root.querySelector("#jump"))return;const d=document.createElement('div');d.className='footnav noprint';d.innerHTML='<label>'+tx('Teacher preview · jump to a card|教师预览 · 跳转')+' <select id="jump">'+schedule.map((v,i)=>'<option value="'+i+'" '+(s.pos===i?'selected':'')+'>'+(i+1)+'. '+esc(typeof v==='number'?plain(bank[v][0]):({start:'Do Now',ksu:'Types of Learning',write1:'Understanding 1',write2:'Understanding 2',pit:'Learning Pitstop',extra:'Extension',exit:'Plenary',finish:'Finish'})[v])+'</option>').join('')+'</select></label>';root.append(d);d.querySelector('select').onchange=e=>move(+e.target.value)}
function render(){document.querySelector('#lang').textContent=both()?'English only':'English + 中文';if(!s.started||doneView){landing();return}let v=id();if(typeof v==='number')lesson(v);else if(v==='start')starter();else if(v==='ksu')learning();else if(['write1','write2','exit'].includes(v))writing(v);else if(v==='pit')pit();else if(v==='extra')extension();else finish();teacherBar()}
document.querySelector('#lang').onclick=()=>{s.lang=both()?'en':'both';save();render()};
document.querySelector('#home').onclick=()=>{resetTransient();landing();window.scrollTo(0,0)};
try{document.documentElement.classList.toggle('large-type',localStorage.getItem('pencil-pot.large-type')==='on')}catch{}
document.querySelector('#size').onclick=e=>{const large=document.documentElement.classList.toggle('large-type');e.currentTarget.setAttribute('aria-pressed',String(large));try{localStorage.setItem('pencil-pot.large-type',large?'on':'off')}catch{}};
function landing(){doneView=true;document.querySelector('#home').hidden=true;document.querySelector('#lang').textContent=both()?'English only':'English + 中文';
 root.innerHTML='<div class="welcome"><section class="stack"><div class="eyebrow">'+tx('School supplies investigation · Year 6|六年级 · 学习用品调查')+'</div><h1>'+tx('The pencil pot|铅笔筒调查')+'</h1><p class="call">'+tx('Your class has one spare pot of sharp pencils. Should it go to writing or maths? Let’s see what the numbers tell us.|班里有一筒备用的削好铅笔。该给写作课还是数学课用？我们来看看数字怎么说。')+'</p><figure>'+zoomImage('assets/pencils.jpg','Nine pencils in three groups of three on a return tray. 回收盘里有三组铅笔，每组三支。','photo')+'</figure></section><form class="panel" id="entry"><span class="stage">'+tx('Start here|从这里开始')+'</span><h2>'+tx('Start your pencil log|开始你的铅笔调查')+'</h2><p>'+tx('You’ll read the pencil log, add two lessons and decide where the pot should go. Type your name and class below. You won’t need to open another app.|你会先读铅笔记录表，再加上两节课的数据，最后决定笔筒放在哪里。请在下面填名字和班级。所有任务都在这里完成，不需要打开别的软件。')+'</p><label>Language / 语言<select id="language"><option value="en">English</option><option value="both">English + 简体中文</option></select></label><div class="gridfields"><label>'+tx('First name|名字')+'<input id="name" maxlength="50" required value="'+esc(s.name)+'"></label><label>'+tx('Class|班级')+'<input id="group" maxlength="35" value="'+esc(s.group)+'"></label></div><label>'+tx('Working with a partner?|和同伴一起吗？')+'<select id="mode"><option value="solo">'+(both()?'On my own · 独立完成':'On my own')+'</option><option value="pair">'+(both()?'With a partner · 两人合作':'With a partner')+'</option></select></label><label id="partnerwrap" hidden>'+tx('Partner’s first name|同伴的名字')+'<input id="partner" maxlength="50" value="'+esc(s.partner)+'"></label><p class="muted inlinehelp">'+tx('Your work saves as you go. To carry on later, use this same browser on this device.|边做边保存。下次继续时，请在同一台设备上用同一个浏览器打开。')+'</p><button class="primary">'+tx(s.started?'Resume my lesson|继续学习':'Start my lesson|开始学习')+'</button>'+(s.started?' '+button('Start again with an empty log|重新开始，用一张空表','fresh'):'')+'<details class="inlinehelp"><summary>'+tx('Teacher preview|教师预览')+'</summary><p>'+tx('In a fresh log, enter teacher as the first name to preview any card.|在一份新的记录中，名字填 teacher 即可预览任意一张卡。')+'</p></details></form></div>';
 const $=id=>document.getElementById(id);$('language').value=s.lang;$('mode').value=s.partner?'pair':'solo';$('partnerwrap').hidden=$('mode').value==='solo';
 // Keep the saved log attached to its original pupil; use Fresh log for a new pupil.
 if(s.started){$('name').readOnly=true;$('name').title='Start a fresh log to change the pupil · 更换学生请新建记录';}
 const fields=()=>{s.name=$('name').value.trim();s.group=$('group').value.trim();s.partner=$('mode').value==='pair'?$('partner').value.trim():''};
 $('language').onchange=()=>{fields();s.lang=$('language').value;save();landing()};$('mode').onchange=()=>{$('partnerwrap').hidden=$('mode').value==='solo';$('partner').required=$('mode').value==='pair'};
 $('entry').onsubmit=e=>{e.preventDefault();fields();if(!s.name||($('mode').value==='pair'&&!s.partner)){(s.name?$('partner'):$('name')).focus();return} s.teacher=s.name.toLowerCase()==='teacher';s.started=true;doneView=false;save();move(s.pos)};
 act(a=>{if(a==='fresh'&&confirm(both()?'Start again and clear the saved pencil log on this browser? 清除此浏览器中的记录并重新开始吗？':'Clear this browser’s saved pencil log and start again?')){let l=s.lang;s=init();s.lang=l;save();landing()}})}
function starter(){root.innerHTML=topnav('Do Now|课前热身','What does this 9 mean?|这个 9 是什么意思？','We are getting better at using numbers in a table to make a choice and explain why.|我们正在学习用表里的数字做选择，并说出理由。')+'<div class="two"><figure class="panel">'+zoomImage('assets/pencils.jpg','Nine pencils on a return tray. 回收盘上的九支铅笔。','photo')+'</figure><section class="panel"><div class="eyebrow">'+tx('Return tray note|回收盘便条')+'</div><h2>'+tx(s.reveal?'Monday · Afternoon maths · 9 blunt pencils returned|星期一 · 下午数学课 · 交回 9 支钝铅笔':'9|9')+'</h2><p>'+tx(s.reveal?'So 9 pencils came back after maths. What would you need to know about writing before you chose where to put the pot? Think about it, then choose Next.|原来数学课后交回了 9 支铅笔。要决定把笔筒放在哪节课，你还想知道写作课的什么情况？想一想，再点“下一张”。':'The helper finds a note with just “9” on it. Look at the tray. What might 9 mean? Make a guess, then choose “Read the full note”.|小助手发现一张只写着“9”的便条。看看回收盘。9 可能指什么？先猜一猜，再点“看完整便条”。')+'</p>'+(!s.reveal?button('Read the full note|看完整便条','reveal','primary'):'')+fb()+'</section></div>'+nav();act(a=>{if(common(a))return;s.reveal=true;save();render()})}
function learning(){const goal=['Knowledge: I can use the headings to tell what each column is for.|知识：我能看标题，说出每一列记的是什么。','Skill: I can put the day, lesson and pencil count in the same row.|技能：我能把日期、课节和铅笔支数填在同一行。','Understanding: I can use two numbers to explain where I’d put the spare pot.|理解：我能用两个数说明为什么把备用笔筒放在那节课。'];root.innerHTML=topnav('Types of Learning · WAGBA|学习类型 · 学习目标','What would you like to see first?|你想先看哪个示范？')+'<div class="two"><section class="panel">'+goal.map(x=>'<p>'+tx(x)+'</p>').join('')+'<h2>'+tx('Which example would help you? Choose one.|哪个示范对你有帮助？选一个看看。')+'</h2><div class="quizopts">'+ksu.map((x,i)=>button(x,'k'+i,s.ksu===i?'sel':'')).join('')+'</div>'+fb()+'</section>'+(s.ksu!=null?(s.ksu===1?'<div class="panel"><h2>'+tx('Example · Monday writing|示范：星期一写作课')+'</h2><p>'+tx('Look at the three boxes that light up. Monday goes under Day, Morning writing under Lesson, and 4 under the pencil heading. Together they tell us what happened in one lesson.|看亮起来的三格：“星期一”在日期下面，“上午写作课”在课节下面，4 在铅笔数量下面。把这三格连起来，就知道一节课的情况了。')+'</p>'+boardHtml()+'</div>':guide(s.ksu===0?'row':'compare')):'<div class="panel"><h2>'+tx('One spare pot|一个备用笔筒')+'</h2><p>'+tx('The table shows how many blunt pencils came back after each lesson. You’ll use it to help the class choose where to put the sharp ones.|表里记着每节课后交回的钝铅笔支数。你会用它来帮全班决定把削好的铅笔放在哪里。')+'</p></div>')+'</div>'+nav();if(s.ksu===1)board(s.rows.slice(0,1),['A2','B2','C2']);act(a=>{if(common(a))return;s.ksu=+a.slice(1);save();render()})}
function setOrder(q){if(!s.order[q]){const a=[0,1,2];for(let i=2;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}s.order[q]=a;save()}return s.order[q]}
function lesson(q){
 const [title,read,question,opts,right,tip,g,tasks]=bank[q],isQ=!s.qs[q],st=s.step[q]||0,task=tasks[st],working=!isQ&&!!task,token=q+':'+st;
 const rows=q<8?s.rows.slice(0,4):q<10?[...s.rows.slice(0,4),['','','']]:s.rows.slice(0,q<12?5:6),selection=s.picks[token]||[],showG=g&&(isQ||working&&q===11);
 const stage=q<10?'Main Task 1 · Read the log|主要任务一 · 读记录':'Main Task 2 · Add Wednesday’s lessons|主要任务二 · 填星期三的记录';
 const head=topnav(stage,title), sheetPanel='<section class="panel sheetzone">'+boardHtml()+'</section>';
 const pickButtons='<div class="quizopts">'+setOrder(q).map((n,i)=>'<button data-go="opt'+n+'"><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+tx(opts[n])+'</span></button>').join('')+'</div>';
 if(isQ){
  root.innerHTML=head+'<section class="read-first">'+cue(1,'Read this first|先读这句话')+'<p class="lead">'+tx(read)+'</p></section><div class="read-grid"><section class="panel example-side">'+cue(2,g?'Look at the example|看示范':'Look at the log|看记录表')+(note(q)||'')+(g?guide(g):boardHtml())+'</section><section class="panel answer-side">'+cue(3,'Choose one answer|选一个答案')+'<h2>'+tx(question)+'</h2>'+pickButtons+fb()+'</section></div>'+nav();
 }else if(working){
  const decision=task[0]==='decision';
  root.innerHTML=head+'<div class="workpage"><section class="read-first work-instruction">'+cue(1,'Your turn: action '+(st+1)+' of '+tasks.length+'|轮到你了 · 第 '+(st+1)+' 步，共 '+tasks.length+' 步')+'<h2 class="lead">'+tx(task[2])+'</h2>'+note(q)+'</section><section class="panel worktable sheetzone">'+cue(2,decision?'Choose a button, then check below the table|选一个按钮，再到表格下方检查':'Use the table, then check your work below it|在表里操作，再到表格下方检查')+(decision?'<div class="choicebar">'+chosen.slice(0,q===9?2:3).map((x,i)=>button(x,'choose'+i,s.decisions[task[1]]===i?'sel':'')).join('')+'</div>':'')+((q===14&&s.decisions.first!=null)?'<p>'+tx('Your first choice:|你最初的选择：')+' '+tx(chosen[s.decisions.first])+'</p>':'')+boardHtml()+'<div class="check-line">'+button(task[0]==='verify'?'Check this row|检查这一行':'Check my action|检查我的操作','check','primary')+button('Show me where to start|给我提示','help')+'</div>'+fb()+'</section>'+(showG?guide(g):'')+(help&&q>=10&&q<=12?guide('fix'):'')+'</div>'+nav();
 }else{
  root.innerHTML=head+'<div class="workpage"><section class="read-first">'+cue('✓','Activity complete|活动已完成')+'<p class="lead">'+tx('You’ve finished this card. Choose Next to carry on.|这张卡做完了。点“下一张”继续。')+'</p>'+fb()+'</section>'+nav()+sheetPanel+'</div>';
 }
 const draw=()=>{if(!document.querySelector('#board'))return;
 let marks=working?pickedCells(task[0],selection,rows):selection.slice(),editable=working&&['edit','verify','pair'].includes(task[0])?[q===12?7:6]:[];
 if(!working&&!isQ)marks=s.finalMarks?.[q]||[];
 board(rows,marks,working&&!editable.length&&task[0]!=='decision'?(a,via)=>{
 const multi=task[0]==='pin'||(task[0]==='cells'&&task[1].includes(' '));const cur=s.picks[token]||[];s.picks[token]=multi?(cur.includes(a)?cur.filter(x=>x!==a):[...cur,a]):[a];save();feedback('');lesson(q);
 root.querySelector(via==='axis'?'[data-axis-pick="'+a+'"]':'[data-addr="'+a+'"] button')?.focus({preventScroll:true});
 }:null,editable,working?task[0]:'')};
 draw();
 if(working&&(task[0]==='pin'||task[0]==='cells'&&task[1].includes(' '))){
  root.querySelector('.check-line').insertAdjacentHTML('beforebegin','<p class="pick-summary" role="status">'+tx('Selected cells: '+(selection.join(', ')||'none')+'|已选单元格：'+(selection.join('、')||'无'))+' '+(selection.length?button('Clear selection|清除选择','clear-picks'):'')+'</p>');
 }
 if(working&&['edit','pair','verify'].includes(task[0])){
  const target=task[0]==='edit'?task[1]:(task[0]==='pair'?'A':'C')+task[1];
  const box=root.querySelector('[data-addr="'+target+'"]');box?.classList.add('focus-cell');
  if(help){const wrap=root.querySelector('#feedback');wrap?.insertAdjacentHTML('afterend',button('Guide me through one cell|带我填一格','assist'))}
 }
 act(a=>{
 if(common(a))return;
 if(a.startsWith('opt')){if(+a.slice(3)!==right){feedback(retry(tip),'warn');return}s.qs[q]=true;s.step[q]??=0;save();msg='';tone='';lesson(q);focusNewInstruction();return}
 if(!working)return;const [kind,target]=task;
 if(a==='clear-picks'){s.picks[token]=[];save();feedback('');lesson(q);return}
 if(a.startsWith('choose')){s.decisions[target]=+a.slice(6);save();feedback('');lesson(q);return}
 if(a==='help'){help=true;msg=hint(kind,target,q);tone='';lesson(q);return}
 if(a==='assist'&&['edit','pair','verify'].includes(kind)){
  const n=q===12?7:6,exp=['Wednesday',n===7?'Afternoon maths':'Morning writing',n===7?'5':'12'];
  let i=kind==='edit'?loc(target)[1]:exp.findIndex((v,i)=>(kind!=='pair'||i<2)&&s.rows[n-2][i]!==v);
  if(i<0){feedback(kind==='verify'?'These boxes match the note. Choose “Check this row”.|这几格都和便条一样。点“检查这一行”。':'These boxes match the note. Choose “Check my action”.|这几格都和便条一样。点“检查我的操作”。','ok');return}
  s.rows[n-2][i]=exp[i];save();msg='We filled '+('ABC'[i])+n+' together. Compare it with the note, then check your action.|已一起填好 '+('ABC'[i])+n+'。对照便条，再检查你的操作。';tone='ok';help=false;lesson(q);return
 }
 if(a==='check'){const exp=r=>r===6?['Wednesday','Morning writing','12']:['Wednesday','Afternoon maths','5'];let ok=false,error='';
 if(kind==='cells'){const need=target.split(' ');ok=need.length===selection.length&&need.every(x=>selection.includes(x));
  if(!ok&&need.length>1){let extra=selection.filter(x=>!need.includes(x));if(extra.length)error='Tap '+extra.join(', ')+' again to undo that pick. Keep only the two counts you need.|再点 '+extra.join('、')+' 取消选择。只保留需要的两个数量。';else if(selection.length===1)error='You have one matching count. Keep it selected and tap the other count, then check.|已选对一个数量。保留它，再选另一个，然后检查。'}}
 if(kind==='field')ok=selection[0]===target+'1';
 if(kind==='col'||kind==='row'){
  const marks=pickedCells(kind,selection,rows);ok=marks.includes(kind==='col'?target+'1':'A'+target);
  if(!ok&&kind==='col'&&selection.length){let actual=pickedCells('col',selection,rows)[0][0];error='You selected '+terms['ABC'.indexOf(actual)][0]+'. Select any cell in the '+terms['ABC'.indexOf(target)][0]+' column, then check.|你选了“'+terms['ABC'.indexOf(actual)][1]+'”。请选“'+terms['ABC'.indexOf(target)][1]+'”列中的任一格，再检查。'}
 }
 if(kind==='decision')ok=s.decisions[target]!=null;
 if(kind==='pin'){const invalid=selection.filter(a=>!/^C[2-7]$/.test(a)||!rows[+a.slice(1)-2]?.[2]);ok=selection.length>=(+target)&&!invalid.length;
  if(invalid.length)error='Tap '+invalid.join(', ')+' again to remove it. Use filled number cells as evidence.|再点 '+invalid.join('、')+' 取消选择。请选择填有数量的格子作为证据。'}
 if(kind==='edit'){let [r,c]=loc(target);ok=(c===2?countText(s.rows[r][c]):s.rows[r][c])===exp(r+2)[c];if(ok&&c===2)s.rows[r][c]=exp(r+2)[c]}
 if(kind==='pair'||kind==='verify'){let n=+target,rr=s.rows[n-2],expected=exp(n),bad=expected.findIndex((v,i)=>(kind!=='pair'||i<2)&&(i===2?countText(rr[i]):rr[i])!==v);ok=bad===-1;if(ok&&kind==='verify')rr[2]=expected[2];if(!ok)error='Check '+('ABC'[bad])+n+' against the note. Keep the cells that match.|请对照便条检查 '+('ABC'[bad])+n+'，其他正确的格子不用改。'}
 if(!ok){feedback(error||hint(kind,target,q),'warn');return}
 s.finalMarks??={};s.finalMarks[q]=pickedCells(kind,selection,rows);s.step[q]=st+1;save();help=false;msg='Step complete.|这一步做完了。';tone='ok';lesson(q);focusNewInstruction()}
 });}
function focusNewInstruction(){const el=root.querySelector('.read-first .lead');if(!el)return;el.tabIndex=-1;el.focus({preventScroll:true});const r=el.getBoundingClientRect();if(r.bottom<0||r.top<0||r.top>=innerHeight)el.closest('.read-first').scrollIntoView({block:'start'})}
function hint(kind,target,q){if(kind==='field')return 'Look at the words in row 1. Tap the heading above the pencil numbers, not a number underneath.|看第 1 行的文字。点铅笔支数上方的标题，不要点下面的数。';
 if(kind==='col')return 'Select the letter '+target+', the heading, or any box beneath it. Then choose Check my action.|选列字母 '+target+'、标题或下面任一格，再点“检查我的操作”。';
 if(kind==='row')return 'Find '+target+' on the left. Read the day and lesson beside it. Tap that row number or a box on the same row.|在左边找到行号 '+target+'，看看旁边的日期和课节。点这个行号或这一行里的任一格。';
 if(kind==='edit'){const field={A:['day','日期'],B:['lesson','课节']};return target[0]==='C'?'Tap '+target+' and type just the number of pencils on the note. Then choose “Check my action”.|点 '+target+'，只输入便条上的铅笔支数，再点“检查我的操作”。':'Open the menu in '+target+'. Choose the '+field[target[0]][0]+' from the note, then choose “Check my action”.|点开 '+target+' 的菜单，选择便条上的'+field[target[0]][1]+'，再点“检查我的操作”。'}
 if(kind==='pair')return 'Use the first two menus in row 7. Choose the day, then the lesson from the note. You don’t need the number yet.|用第 7 行的前两个菜单，先选便条上的日期，再选课节。现在还不用填数量。';
 if(kind==='verify')return 'Read across row '+target+' and compare each box with the note. Fix only what is different, then choose “Check this row”.|沿着第 '+target+' 行看，逐格对照便条。只改不同的地方，再点“检查这一行”。';
 if(kind==='pin')return 'Select '+(target==='1'?'at least one':'two')+' filled count cells in column C.|请在 C 列选'+(target==='1'?'至少一个':'两个')+'已填的数量格。';
 if(kind==='decision')return target==='first'?'Choose Morning writing or Afternoon maths above the table. Either choice is yours to explain.|在表格上方选“上午写作课”或“下午数学课”。两种都能选，接下来要说明理由。':'Choose one of the three buttons above the table. You can keep your choice, change lessons or wait for another day’s numbers.|点表格上方的三个按钮之一。可以保留原来的选择、换一节课，或再等一天的数据。';
 return target.includes(' ')?'Start with '+target.split(' ')[0]+'. Keep it lit up while you tap the other number the task asks for.|先点 '+target.split(' ')[0]+'，让它亮着，再点题目要你找的另一个数。':'Look for column '+target[0]+' at the top and row '+target.slice(1)+' on the left. Tap the box where they meet.|在上方找 '+target[0]+' 列，在左边找第 '+target.slice(1)+' 行，点它们相交的那一格。'}
const plenaryGames=[
 ['Blooket','https://play.blooket.com/play?hwId=6b0e4ee9dc40f2979073a12b'],
 ['Gimkit','https://www.gimkit.com/join/6b0e88b4bb29790bc04f1103']
];
function gameLinks(){
 const links=plenaryGames.map(([label,url])=>'<a class="game-launch" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+tx('Play on '+label+'|在 '+label+' 上练习')+'</a>').join('');
 return '<section class="panel noprint game-links" aria-label="Pencil Pot games"><h2>'+tx('Choose one Pencil Pot game|选一个铅笔筒游戏')+'</h2><p>'+tx('Play Blooket or Gimkit. Stay in one game and aim for 100 correct answers in total. The 15 questions repeat. Your answers do not have to be right in a row.|任选 Blooket 或 Gimkit，在同一个游戏里累计答对 100 次。15 道题会重复出现，不用连续答对。')+'</p><div class="row">'+links+'</div><p>'+tx('Your game opens in a new tab. In Gimkit, choose Start Assignment. You can also finish by reaching the top of the mountain.|游戏会在新标签页打开。在 Gimkit 中，点 Start Assignment（开始作业）。爬到山顶也可以完成作业。')+'</p></section>';
}
function writing(v){
 const a=v==='write1',exit=v==='exit';const title=exit?'What would you write on a glue-stick note?|胶棒便条上该记些什么？':a?'Where should the spare pot go?|备用笔筒放在哪里？':'Would you still choose the same lesson?|你还会选同一节课吗？';
 const prompt=exit?'Six glue sticks ran out. The helper writes down “6 glue sticks”. What else should they write so the next helper knows when to bring more? Say why that detail would help.|有 6 支胶棒用完了。小助手记下“6 支胶棒”。还应该记什么，才能让下一位小助手知道什么时候要补胶棒？说说这条信息为什么有用。':a?'Tell the helper which lesson should get the spare pot. Choose Monday or Tuesday and use both pencil counts from that day to say why.|告诉小助手该把备用笔筒放在哪节课。选星期一或星期二，用那天两节课的支数说明理由。':'Look at the two Wednesday numbers. Would you keep your first choice, change it or wait for another day? Tell the helper why.|看看星期三的两个数。你想保留原来的选择、换一节课，还是再观察一天？告诉小助手为什么。';
 const stem=exit?'I’d write down ___ as well. That would help the next helper ___.|我还会记下___。这样下一位小助手就能___。':a?'I’d choose ___. On ___, writing had ___ blunt pencils and maths had ___.|我会选___课。星期___，写作课交回了___支钝铅笔，数学课交回了___支。':'On Wednesday, ___ had more blunt pencils. I’d ___ because ___.|星期三，___课交回的钝铅笔更多。我想___，因为___。';
 const words=exit?['day|日期','lesson|课节','used up|用完','compare|比较','refill|补充']:a?['writing|写作','maths|数学','more|更多','fewer|更少','because|因为']:['Wednesday|星期三','12','5','changed|改变','still|仍然','not every day|不是每天'];
 root.innerHTML=topnav(exit?'Plenary · Exit reflection|总结 · 离堂反思':a?'Main Task 1 · Understanding|主要任务一 · 理解':'Main Task 2 · Understanding|主要任务二 · 理解',title)+'<div class="two"><section class="panel"><p class="call">'+tx(prompt)+'</p><p class="note"><strong>'+tx('Need a start? Try this:|不知道怎么开头？试试这样说：')+'</strong><br>'+tx(stem)+'</p><div><strong>'+tx('Words you can use:|可以用的词：')+'</strong> '+words.map(w=>'<span class="tag">'+tx(w)+'</span>').join('')+'</div><label>'+tx('Type your answer in English or Chinese, or say it to someone and choose the button below.|可以用英文或中文写答案，也可以先说给别人听，再点下方的按钮。')+'<textarea id="response" maxlength="500">'+esc(readVal(v))+'</textarea></label>'+button('I explained aloud to someone|我已向别人口头说明','spoken',s.answers[v+'spoken']?'sel':'')+fb()+'</section><div class="panel">'+(exit?'<h2>'+tx('Think back to the pencil tray|想想之前的铅笔回收盘')+'</h2><p>'+tx('Think back to the note that just said “9”. Which extra detail helped you understand that number? Could it help here too?|想想那张只写着“9”的便条。后来多了什么信息，你才明白 9 的意思？这种信息在这里也有用吗？')+'</p>':boardHtml())+'</div></div>'+nav();
 if(exit)root.querySelector('.footnav').insertAdjacentHTML('beforebegin',gameLinks());
 if(!exit)board(s.rows.slice(0,a?4:6),s.finalMarks?.[a?9:14]||[]);document.querySelector('#response').oninput=e=>{s.answers[v]=e.target.value;save()};
 act(a=>{if(common(a))return;if(a==='spoken'){s.answers[v+'spoken']=true;save();feedback('You’ve told someone your answer. We’ve saved a tick, not a recording. Choose Next.|你已经把答案讲给别人听了。这里只保存一个勾，不录音。点“下一张”继续。','ok')}})}
function pit(){root.innerHTML=topnav('Learning Pitstop|学习加油站','Where would Thursday’s number go?|星期四的数量该填在哪里？')+'<div class="two"><section class="panel"><div class="note">'+tx('Practice note: 7 blunt pencils came back after Thursday maths.|练习便条：星期四数学课后交回了 7 支钝铅笔。')+'</div><h2>'+tx('Find Thursday maths in the practice table. Tap the box where 7 belongs. You don’t need to type it.|在练习表里找到星期四数学课。点一下应该填 7 的格子，不用输入。')+'</h2>'+boardHtml()+'</section><section class="panel"><h2>'+tx('How did you get on? Choose the sentence that fits you.|刚才找格子时，你感觉怎样？选一句最像你情况的话。')+'</h2><div class="quizopts">'+phase.map((x,i)=>button(x,'p'+i,s.phase===i?'sel':'')).join('')+'</div>'+(s.phase!=null?'<div class="note">'+tx(['Ask someone to find Thursday with you. Then you point to the box for the number.|请别人和你一起找到星期四，再自己指出填数量的那一格。','Try it once without a hint: point to the day, then the lesson, then the box for the number.|试试不看提示，依次指出日期、课节和填数量的格子。','Try “Is it a tie?” on the next card. See whether writing or maths had more pencils altogether.|下一张可以试试“总数一样吗？”，看看两节课中哪一节总共交回的铅笔更多。','Ask your teacher to point to the new row; together, follow it across to C.|请老师指出新行，一起沿着它找到 C 列。'][s.phase])+'</div>':'')+fb()+'</section></div>'+nav('See the challenges|看看拓展挑战');
 board([...s.rows,['Thursday','Afternoon maths','']],s.practice?['C8']:[],addr=>{if(addr==='C8'){s.practice=true;save();msg='Yes. C8 is on the Thursday row, under the pencil heading. This was practice, so your pencil log stays the same.|对了。C8 在星期四那一行、铅笔数量的标题下面。这是练习，不会改动你的记录表。';tone='ok';pit()}else feedback('Find Thursday in row 8. Move along that row to the empty box in column C and tap it.|在第 8 行找到星期四。沿着这行找到 C 列的空格，点一下。','warn')});
 act(a=>{if(common(a))return;s.phase=+a.slice(1);save();pit()})}
function extension(){const e=s.extra,idx=e.tab||0,labels=['1 · Is it a tie?|挑战一：总数一样吗？','2 · Fix a copying mistake|挑战二：修正抄写错误','3 · Make up Thursday’s counts|挑战三：给星期四编两个数'];
 const title=['Which lesson had more pencils altogether?|哪节课总共交回的钝铅笔更多？','Catch the wrong number|找出错误的数量','Can writing take the lead?|能让写作课的总数领先吗？'][idx];
 const guides=['Tap the writing count for Monday, Tuesday and Wednesday. Choose “Add selected numbers”. Now do the same for maths. Look at both totals: did either lesson have more?|点星期一、星期二和星期三写作课各自的数量，再点“把所选数字相加”。数学课也这样做一次。比较两个总数：有没有哪节课更多？','Someone copied the Wednesday writing note and typed 21 instead of 12. In this practice table, tap C6 and replace the wrong number. Then choose “Check my challenge”.|有人抄星期三写作课的便条时，把 12 写成了 21。在练习表中点 C6，改掉错的数，再点“检查挑战”。','Writing and maths each have 22 pencils so far. Make up two counts for Thursday, one for each lesson. Can you make writing win? Type a whole number from 0 to 999 in each box, then choose “Check my challenge”.|到目前为止，两节课各有 22 支。给星期四的两节课各编一个数，让写作课的总数更多。在两格里各填一个 0 到 999 的整数，再点“检查挑战”。'][idx];
 const stems=['Writing had ___ altogether. Maths had ___. That means ___.|写作课总共___支，数学课总共___支。这说明___。','I changed ___ to ___ because the note says ___.|我把___改为___，因为便条上写着___。','I gave writing ___ and maths ___. Now writing has ___ more.|我给写作课填___，给数学课填___。现在写作课总共多___支。'];
 root.innerHTML=topnav('Extension · Your choice|拓展 · 自选','Pick a pencil-log challenge|选一个铅笔记录挑战','Choose a challenge below. You can try another when you finish, or choose “Go to plenary” for the last question. Your challenges won’t change your pencil log.|从下面选一个挑战。做完可以再选一个，也可以点“进入总结”去做最后一题。拓展挑战不会改动你的铅笔记录表。')+'<div class="choicebar">'+labels.map((l,i)=>button((e['did'+i]?'✓ ':'')+l,'tab'+i,idx===i?'sel':'')).join('')+'</div><div class="two" style="margin-top:1rem"><section class="panel"><h2>'+tx(title)+'</h2><p>'+tx(guides)+'</p>'+(idx===0?'<p class="note">'+tx('Writing total: '+(e.totalW??'—')+' · Maths total: '+(e.totalM??'—')+'|写作总数：'+(e.totalW??'—')+' · 数学总数：'+(e.totalM??'—'))+'</p>':idx===1?'<p class="note">'+tx('Source note · Wednesday / Morning writing / 12|原始便条：星期三 / 上午写作课 / 12')+'</p>':'')+fb()+'<p>'+tx('What did you find? Tell someone, or finish the sentence below.|你发现了什么？可以说给别人听，也可以补全下面这句话。')+'</p><label>'+tx(stems[idx])+'<textarea id="explanation" maxlength="350">'+esc(e['ex'+idx]||'')+'</textarea></label></section><section class="panel">'+(idx<2?boardHtml():'<div class="gridfields">'+['Thursday writing count|星期四写作课支数','Thursday maths count|星期四数学课支数'].map((x,i)=>'<label>'+tx(x)+'<input id="num'+i+'" type="number" min="0" max="999" value="'+esc(e['n'+i]??'')+'"></label>').join('')+'</div>')+button(idx===0?'Add selected numbers|把所选数字相加':'Check my challenge|检查挑战','challenge','primary')+'</section></div>'+nav('Go to plenary|进入总结');
 if(idx===0){board(s.rows,e.sel||[],addr=>{if(!/^C[2-7]$/.test(addr)){feedback('Choose filled count cells in column C.|选 C 列已填的数量。','warn');return}const a=e.sel||[];e.sel=a.includes(addr)?a.filter(x=>x!==addr):[...a,addr];save();feedback('');extension()})}
 if(idx===1){const copy=s.rows.map(r=>r.slice());copy[4][2]=e.fix??'21';PencilSheet.render(document.querySelector('#board'),{lang:s.lang,rows:copy,editable:[6],onEdit:(addr,val)=>{if(addr==='C6'){e.fix=val;save()}}});['A6','B6'].forEach(a=>document.querySelector('[data-addr="'+a+'"] select').disabled=true);document.querySelector('#explanation').parentElement.insertAdjacentHTML('afterend',guide('fix'))}
 if(idx===2)[0,1].forEach(i=>document.querySelector('#num'+i).oninput=ev=>{e['n'+i]=ev.target.value;save()});
 document.querySelector('#explanation').oninput=ev=>{e['ex'+idx]=ev.target.value;save()};
 act(a=>{if(common(a))return;if(a.startsWith('tab')){e.tab=+a.slice(3);msg='';save();extension();return}if(a!=='challenge')return;
 let good=false,out='';if(idx===0){const a=(e.sel||[]).slice().sort(),x=a.join(' '),field=x==='C2 C4 C6'?'totalW':x==='C3 C5 C7'?'totalM':'';if(field){const nums=a.map(v=>+s.rows[+v.slice(1)-2][2]);e[field]=nums.reduce((p,c)=>p+c,0);out=nums.join(' + ')+' = '+e[field]+'.';e.sel=[];good=true;if(e.totalM!=null&&e.totalW!=null){e.did0=true;out+=' Both lessons have '+e.totalW+' pencils altogether. What do you notice when you compare just one day?|两节课总数都是 '+e.totalW+' 支。如果只比一天，你发现什么？'}else{const other=field==='totalW'?['maths','数学课']:['writing','写作课'];out+=' Now tap all three '+other[0]+' counts and add them too.|现在点'+other[1]+'的三个数量，也把它们加起来。'}}else out='Choose one lesson first: writing or maths. Tap its number on each of the three days. If you picked a number from the other lesson, tap it again to take it out.|先选定写作课或数学课，再点这节课三天各自的数。如果不小心选了另一节课的数，再点它一次就能取消。'}
 else if(idx===1){good=countText(e.fix)==='12';if(good)e.fix='12';out=good?'Corrected. The original table is unchanged.|已修正。原表没有改变。':'Read the note and replace only the count in C6.|对照便条，只改 C6 的数量。';e.did1=good}
 else{const [w,m]=[e.n0,e.n1].map(countText);const valid=[w,m].every(v=>/^\d{1,3}$/.test(v??''));good=valid&&+w>+m;out=valid?'Writing: '+(22+(+w))+' · Maths: '+(22+(+m))+(good?'. Writing has more!':'. Try a bigger Thursday number for writing.')+'|写作课总数：'+(22+(+w))+'；数学课总数：'+(22+(+m))+(good?'。写作课更多！':'。试着把星期四写作课的数量调大。'):'Enter two whole numbers from 0 to 999.|请输入 0 到 999 的两个整数。';e.did2=good}
 msg=out;tone=good?'ok':'warn';save();extension()})}
function finish(){root.innerHTML=topnav('Investigation complete|调查完成','Your pencil pot report|你的铅笔筒调查报告',s.name+(s.partner?' & '+s.partner:'')+(s.group?' · '+s.group:''))+'<div class="two"><section class="panel">'+boardHtml()+'</section><section class="panel"><h2>'+tx('Where you’d put the spare pot|你想把备用笔筒放在哪里')+'</h2><p>'+tx(chosen[s.decisions.last]||'Not recorded|尚未记录')+'</p>'+['write1','write2','exit'].map((k,i)=>'<div><strong>'+tx(['Your first choice|你最初的选择','What Wednesday changed for you|看完星期三的数，你怎么想','Your advice about glue sticks|你给胶棒小助手的建议'][i])+'</strong><p>'+ (readVal(k)?esc(readVal(k)):tx(s.answers[k+'spoken']?'Explained aloud|已口头说明':'Not recorded|尚未记录'))+'</p></div>').join('')+'</section></div><section class="panel noprint" style="margin-top:1rem"><h2>'+tx('You’ve finished. What now?|你完成了。接下来呢？')+'</h2><p>'+tx('Your answers are saved in this browser. Want a copy? Choose “Print or save report as PDF”, then pick the PDF option in the print window. For another go at the 15 questions, choose “Start mixed practice”.|答案已经保存在这个浏览器里。想要一份副本？点“打印或另存为 PDF”，再在打印窗口选 PDF。想再做一遍这 15 题？点“开始混合练习”。')+'</p>'+gameLinks()+'<div class="row">'+button('Start mixed practice|开始混合练习','review')+button('Print or save report as PDF|打印或另存为 PDF','print')+'</div></section><div class="footnav">'+button('Back to reflection|回到反思','back')+button('Welcome page|欢迎页','home')+'</div>';board(s.rows,s.finalMarks?.[14]||[]);act(a=>{if(common(a))return;if(a==='print')window.print();if(a==='home')landing();if(a==='review'){if(!s.review||s.review.at>=15){const seq=Array.from({length:15},(_,i)=>i);for(let i=14;i;i--){let j=Math.floor(Math.random()*(i+1));[seq[i],seq[j]]=[seq[j],seq[i]]}s.review={seq,at:0}}practiceQuiz()}})}
function practiceQuiz(){const r=s.review;if(r.at>=15){root.innerHTML=topnav('Mixed practice|混合练习','15 questions complete|已完成 15 题')+button('Return to my report|返回报告','return','primary');act(()=>finish());return}const q=r.seq[r.at],b=bank[q];root.innerHTML=topnav('Mixed practice|混合练习','Question '+(r.at+1)+' of 15|第 '+(r.at+1)+' 题，共 15 题')+'<div class="two"><section class="panel"><p>'+tx(b[1])+'</p>'+note(q)+'<h2>'+tx(b[2])+'</h2><div class="quizopts">'+setOrder(q).map(i=>button(b[3][i],'o'+i)).join('')+'</div>'+fb()+'</section><section class="panel">'+boardHtml()+'</section></div><div class="footnav">'+button('Return to report|返回报告','return')+'</div>';board(q<8?s.rows.slice(0,4):q<=10?[...s.rows.slice(0,4),['','','']]:q===11?[...s.rows.slice(0,4),['Wednesday','Morning writing','']]:q===12?[...s.rows.slice(0,5),['','','']]:s.rows.slice(0,6));act(a=>{if(a==='return'){finish();return}if(+a.slice(1)!==b[4]){feedback(retry(b[5]),'warn');return}r.at++;save();msg='';tone='';practiceQuiz()})}
// The image and its visible label act as a single, keyboard-accessible control.
function zoomImage(url,alt,cls='') {return '<button type="button" class="view-image" aria-haspopup="dialog"><img class="'+esc(cls)+'" src="'+esc(url)+'" alt="'+esc(alt)+'"><span>'+tx('Enlarge image|放大图片')+'</span></button>'}
root.addEventListener('click',e=>{
 const trigger=e.target.closest('.view-image');if(!trigger)return;
 const original=trigger.querySelector('img');
 const dialog=document.createElement('dialog');dialog.className='picture-viewer';dialog.setAttribute('aria-labelledby','viewer-title');
 dialog.innerHTML='<div class="viewer-head"><strong id="viewer-title">'+tx('Image viewer|图片查看器')+'</strong><button type="button" class="primary" autofocus data-close>'+tx('Close|关闭')+'</button></div><div class="viewer-tools"><button type="button" data-fit>'+tx('Fit to screen|适合屏幕')+'</button><button type="button" data-bigger>'+tx('Zoom in +|继续放大 +')+'</button><output aria-live="polite"></output></div><div class="viewer-pane" tabindex="0"></div>';
 const pane=dialog.querySelector('.viewer-pane'),pic=new Image(),more=dialog.querySelector('[data-bigger]'),out=dialog.querySelector('output');
 let scale=1;pic.alt=original.alt;pane.append(pic);document.body.append(dialog);
 function size(){if(!pic.naturalWidth||!pane.clientWidth)return;
  const fit=Math.min(pane.clientWidth/pic.naturalWidth,pane.clientHeight/pic.naturalHeight);
  pic.style.width=Math.max(1,Math.floor(pic.naturalWidth*fit*scale))+'px';
  out.textContent=Math.round(100*scale)+'%';more.disabled=scale>=4;
 }
 const ro=new ResizeObserver(size);
 dialog.addEventListener('close',()=>{ro.disconnect();dialog.remove();document.documentElement.classList.remove('picture-open');trigger.focus({preventScroll:true})},{once:true});
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 dialog.querySelector('[data-fit]').onclick=()=>{scale=1;size();pane.scrollTo(0,0)};
 more.onclick=()=>{scale=Math.min(4,scale+.5);size()};
 dialog.onclick=ev=>{if(ev.target===dialog)dialog.close()};
 pic.onload=size;pic.src=original.currentSrc||original.src;dialog.showModal();document.documentElement.classList.add('picture-open');ro.observe(pane);size();
});
render();
})();
