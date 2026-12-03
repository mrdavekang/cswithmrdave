(() => {
'use strict';
const D=window.BADGE_DATA,G=window.BADGE_GAMES;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const zh=t=>t?'<span class="zh" lang="zh-Hans">'+esc(t)+'</span>':'';
const say=(en,cn)=>esc(en)+zh(cn);
const pre=(s,c='')=>'<pre class="'+c+'"><code>'+esc(s)+'</code></pre>';
const btn=(name,act,cls='',args='')=>'<button type="button" data-action="'+act+'" class="'+cls+'" '+args+'>'+name+'</button>';
const img=(n,alt)=>'<img class="media" src="assets/visuals/'+n+'" alt="'+esc(alt)+'">';
const detail=(head,content)=>'<details class="details"><summary>'+head+'</summary>'+content+'</details>';
const block=(cls,head,en,cn)=>'<div class="'+cls+'"><strong>'+head+'</strong>'+say(en,cn)+'</div>';
const key='badge-maker-lesson-v1:';
const clean=s=>s.trim().replace(/\s+/g,' ');
let noStore=false, p=null, extra='', active='', inFlight=false, session=0, audioCtx;
function load(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const prefs=Object.assign({lang:false,sound:false,theme:'paper',motion:false},load(key+'prefs'));
function configure(){document.body.className=[prefs.lang?'bilingual':'',prefs.theme,prefs.motion?'motion':''].join(' ');
  $('lang').setAttribute('aria-pressed',prefs.lang);$('sound').setAttribute('aria-pressed',prefs.sound);$('sound').textContent=prefs.sound?'Sound on':'Sound off';store(key+'prefs',prefs);}
const groupKey=card=>card.group+card.i;
const stages=[
 ['Starter','热身','start'],['Types of Learning','学习目标','ksu'],['Typing 1','打字一','type1'],
 ['Main Task 1','任务一','a1'],['Typing 2','打字二','type2'],['Main Task 2','任务二','b2'],
 ['Pit Stop','小检查','pit'],['Extension','拓展','extend'],['Plenary','总结','end'],['Games','游戏','games']
];
const firstSteps=['start','s1','s2','s3','ksu','type1'];
const lastSteps=['pit','extend','end','games'];
const route=[...firstSteps,...D.a.map(groupKey),'type2','model',...D.b.map(groupKey),...lastSteps];
const oldRoute=[...firstSteps,'a1','a2','a5','a7','a13','a15','type2','model','b2','b5','b9',...lastSteps];
const cards=Object.fromEntries([...D.a,...D.b,...D.x].map(c=>[groupKey(c),c]));
const scope=id=>id==='start'||id[0]==='s'?0:id==='ksu'?1:id==='type1'?2:id[0]==='a'?3:id==='type2'?4:id==='model'||id[0]==='b'?5:id==='pit'?6:id==='extend'||id[0]==='x'?7:id==='end'?8:9;
const reviewed=s=>s?.status==='good'||s?.status==='supported';
function stepReady(id){
 const s=p.cards[id];
 if(cards[id]||/^s[1-3]$/.test(id)||id==='pit')return reviewed(s);
 if(id==='end')return Boolean(s?.prediction?.trim()&&s?.reflect?.trim()&&s?.run);
 return true;
}
function unlockedThrough(){
 const pending=route.findIndex(id=>!stepReady(id));
 return Math.min(p.furthest,pending===-1?route.length-1:pending);
}
const indexOfStep=id=>Math.max(0,route.indexOf(id));
const get=()=>p?.cards[active]||{};
function record(values){if(!p)return; p.cards[active]={...get(),...values};save()}
function save(){if(!p)return; p.step=route[p.at];p.reached=route[p.furthest];noStore=!store(key+p.id,p);
  $('save').textContent=noStore?(prefs.lang?'Autosave unavailable · 请勿关闭网页':'Autosave unavailable on this browser'):(prefs.lang?'Saved on this device · 已保存在本机':'Saved on this device');}
function start(name,form){
 const id='pupil:'+name.toLocaleLowerCase()+'\x1f'+form.toLocaleLowerCase();
 p=Object.assign({id,name,form,at:0,furthest:0,cards:{}},load(key+id)||{});
 const savedAt=indexOfStep(p.step??oldRoute[p.at]);
 p.name=name;p.form=form;p.furthest=Math.max(savedAt,indexOfStep(p.reached??oldRoute[p.furthest]));
 p.at=Math.min(savedAt,unlockedThrough());extra='';session++;
 $('entry').hidden=true;$('lesson').hidden=false;$('pupil').textContent=p.name+' · '+p.form;render();save();
}
$('start').addEventListener('submit',e=>{e.preventDefault();let name=clean($('student').value),form=clean($('year').value);if(!name||!form){(name?$('year'):$('student')).focus();return}start(name,form)});
$('switch').onclick=()=>{save();p=null;extra='';session++;resetClock();$('lesson').hidden=true;$('entry').hidden=false;$('student').value='';$('student').focus()};
$('lang').onclick=()=>{prefs.lang=!prefs.lang;configure();if(p)save()};
let audioBus, keySample, lastKeySound=-Infinity;
function playSound(play){
 if(!prefs.sound)return;
 try{
   if(!audioCtx){
     const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
     audioCtx=new Audio();audioBus=audioCtx.createGain();audioBus.connect(audioCtx.destination);
   }
   audioBus.gain.value=1;
   const ready=()=>{if(prefs.sound&&audioCtx.state==='running')try{play(audioCtx,audioBus)}catch{}};
   if(audioCtx.state==='running')ready();else audioCtx.resume().then(ready,()=>{});
 }catch{}
}
function beep(celebration=false){
 playSound((ctx,bus)=>{
   const notes=celebration?[523.25,659.25,783.99,1046.50]:[520,740],now=ctx.currentTime;
   notes.forEach((n,i)=>{
     const o=ctx.createOscillator(),g=ctx.createGain(),t=now+i*.083;
     o.type=celebration?'triangle':'sine';o.frequency.value=n;
     g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.035,t+.012);
     g.gain.exponentialRampToValueAtTime(.001,t+(celebration?.24:.14));
     o.connect(g);g.connect(bus);o.start(t);o.stop(t+(celebration?.25:.15));
   });
 });
}
function typingClick(){
 if(!prefs.sound)return;
 const now=performance.now();if(now-lastKeySound<30)return;lastKeySound=now;
 playSound((ctx,bus)=>{
   if(!keySample){
     const n=Math.ceil(ctx.sampleRate*.032);keySample=ctx.createBuffer(1,n,ctx.sampleRate);
     const a=keySample.getChannelData(0);
     for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,5);
   }
   const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
   src.buffer=keySample;filter.type='lowpass';filter.frequency.value=2300;gain.gain.value=.055;
   src.connect(filter);filter.connect(gain);gain.connect(bus);src.start();
 });
}
$('sound').onclick=()=>{prefs.sound=!prefs.sound;configure();if(prefs.sound)beep();else if(audioBus)audioBus.gain.value=0};
function dialog(html){$('dialogbody').innerHTML=html;if(!$('popup').open)$('popup').showModal()}
$('close').onclick=()=>$('popup').close();
$('look').onclick=()=>dialog('<h2>'+say('Make it yours','选择外观')+'</h2><p>'+say('The lesson cards stay white and readable.','学习卡片一直保持白色，方便阅读。')+'</p><div class="switches">'+['paper','ocean','sunrise','grove'].map((s,i)=>btn(['Paper','Ocean','Sunrise','Grove'][i],'theme','','data-val="'+s+'" aria-pressed="'+(prefs.theme===s)+'"')).join('')+'</div><p style="margin-top:14px"><label><input type="checkbox" id="motion" '+(prefs.motion?'checked':'')+'> '+say('Slow gradient movement','渐变背景缓慢移动')+'</label></p>');
document.addEventListener('change',e=>{if(e.target.id==='motion'){prefs.motion=e.target.checked;configure()}});

function top(title,cn,meta){return '<div class="overline">'+esc(meta)+'</div><h1>'+say(title,cn)+'</h1>'}
const goal=(en,cn)=>block('goal',say('What to do now','现在要做什么'),en,cn);
function focusGoal(){
 const n=$('gate');if(!n)return;
 n.hidden=false;n.classList.remove('pulse');void n.offsetWidth;n.classList.add('pulse');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',behavior:'instant'});
}
function feedback(state,en,cn,actions=''){
 return '<div class="feedback '+state+'" role="status"><strong>'+({good:say('That works','正确'),retry:say('Look here next','下一步看这里'),info:say('Next step','下一步'),supported:say('Reviewed with support','已查看提示')})[state]+'</strong>'+say(en,cn)+actions+'</div>';
}
const btnCheck=()=>btn(say('Check my answer','检查答案'),'check','primary');
const showHelp=()=>btn(say('Show a hint','显示提示'),'hint');
function gateMessage(en,cn){return '<div class="notice" id="gate" hidden tabindex="-1"><strong>'+say('Try this before continuing','继续前请先试一试')+'</strong>'+say(en,cn)+'</div>';}
function nextLabel(id){
 if(/^([ab])\d+$/.test(id)){
   const c=cards[id],total=D[c.group].length;
   if(c.i<total)return say('Next challenge','下一道挑战');
   return c.group==='a'?say('Go to Typing Round 2','进入第二轮打字'):say('Go to the Pit Stop','进入学习小检查');
 }
 if(id==='model')return say('Start Main Task 2','开始任务二');
 if(id==='type1')return say('Start Main Task 1','开始任务一');
 if(id==='type2')return say('See the worked example','查看完整示例');
 if(id==='extend')return say('Go to plenary','进入总结');
 if(id==='end')return say('Open game practice','进入游戏练习');
 return say('Continue','继续');
}
function statuses(){
 const max=unlockedThrough(), idx=p.at, si=scope(active),c=cards[active];
 $('road').innerHTML=stages.map(([en,cn,dest],i)=>{
   const there=route.indexOf(dest),allowed=there<=max;
   const complete=scope(route[max])>i;
   return '<button type="button" data-action="jump" data-val="'+there+'" aria-current="'+(i===si)+'" class="'+(complete?'done':'')+'" title="'+esc(en+' / '+cn+(allowed?'':' · do the earlier steps first'))+'" '+(!allowed?'aria-disabled="true"':'')+'>'+esc(en)+(complete?' <span aria-hidden="true">✓</span>':'')+'</button>';
 }).join('');
 const percent=Math.round(max/(route.length-1)*100);$('progress').querySelector('i').style.width=percent+'%';$('progress').setAttribute('aria-valuenow',percent);
 $('where').innerHTML=extra?say('Optional extension','可选拓展'):c&&c.group!=='x'?say(stages[si][0]+' · Challenge '+c.i+' of '+D[c.group].length,'任务'+(c.group==='a'?'一':'二')+' · 第 '+c.i+' / '+D[c.group].length+' 道挑战'):say(stages[si][0]+' · Step '+(idx+1)+' of '+route.length,stages[si][1]+' · 第 '+(idx+1)+' / '+route.length+' 步');
 $('back').disabled=idx===0&&!extra;$('next').hidden=active==='games';
 $('next').innerHTML=extra?say('Return to extension','返回拓展'):nextLabel(active);
}
function move(n,{scroll=true}={}){if(!route[n])return;extra='';p.at=n;p.furthest=Math.max(p.furthest,n);resetClock();render();save();if(scroll)reposition()}
function reposition(){$('panel').focus({preventScroll:true});$('panel').scrollIntoView({block:'start',behavior:'instant'})}
function openExtra(id){if(active!=='extend'||cards[id]?.group!=='x')return;save();extra=id;resetClock();render();reposition()}
function render(){
 if(!p)return;
 active=extra||route[p.at];let html='',c=currentCard();
 if(active==='start')html=opening();
 else if(active==='ksu')html=ksu();
 else if(active==='type1'||active==='type2')html=typing();
 else if(active==='model')html=worked();
 else if(active==='extend')html=extension();
 else if(active==='end')html=plenary();
 else if(active==='games')html=games();
 else if(c)html=challenge(c);
 $('panel').innerHTML=html;if(active.startsWith('type'))updateTyping();statuses();
}
function currentCard(){
 if(/^s[1-3]$/.test(active))return {...D.starter[+active[1]-1],title:'Starter check '+active[1],group:'s',i:+active[1]};
 if(active==='pit')return pit;
 return cards[active];
}
const pit={type:'mcq',i:1,group:'pit',title:'It runs, but is it right?',read:'The sign should read Team: Falcons. It says Team: team instead. Both items in the print instruction have quotes, but only one is meant to be a fixed label.',readZh:'招牌应显示 Team: Falcons，却显示 Team: team。print 中两项都有引号，但只有一项是固定标签。',en:'Which pair of quotes should come off?',promptZh:'应该去掉哪一对引号？',qcode:'team = "Falcons"\nprint("Team:", "team")',choices:['Quotes around "Team:" / Team: 旁的引号','Quotes around "team" / team 旁的引号','Both pairs of quotes / 两对都去掉'],key:1,why:'Keep "Team:" as fixed text. Change "team" to team so Python looks up Falcons.',whyZh:'保留 "Team:" 作为固定文字。把 "team" 改为 team，Python 才会查到 Falcons。'};
function opening(){return top('The badge that says nothing','没有输出的徽章','STARTER · THINK, PAIR, SHARE')+'<div class="layout"><div>'+block('reading',say('WAGBA','学习目标'),'We are getting better at reading Python, spotting what’s missing and using variables and print() to make a badge.','我们正在练习读懂 Python、找出缺少的部分，并用变量和 print() 制作徽章。')+goal('Think quietly for 30 seconds. Talk to the person next to you for 45 seconds. One person points; the other explains.','先独立想 30 秒，再与旁边的同学讨论 45 秒。一人指代码，一人解释。')+'<ol><li>'+say('Think: What is the name and what is the value?','想一想：变量名是什么？值是什么？')+'</li><li>'+say('Pair: Is blank Output proof that the code failed?','同桌讨论：没有输出就说明程序出错了吗？')+'</li><li>'+say('Share: Which line would show the value without displaying the word badge?','分享：哪一行能显示保存的值，而不是单词 badge？')+'</li></ol>'+detail(say('Reveal after the discussion','讨论后看答案'),pre('badge = "Gold"\nprint(badge)')+'<p>'+say('The first line stores Gold. The second displays it.','第一行保存 Gold，第二行显示 Gold。')+'</p>')+'</div>'+img('01-equal-sign.png','badge = “Gold” stores a value. With no print line, Output is empty.')+'</div>'}
function ksu(){return top('Types of Learning','学习类型','KNOW · DO · EXPLAIN')+pre('badge = "Gold"\nprint(badge)')+'<div class="ksu">'+[
 ['Knowledge','知识','I can name the variable, value, equal sign, quotes and brackets.','我能指出变量名、值、等号、引号和圆括号。'],
 ['Skills','技能','I can add a missing part, run code and check the output.','我能补全代码，运行并检查输出。'],
 ['Understanding','理解','I can predict what changes if I edit the value and keep the print line.','我能预测只改保存的值时，输出会怎样变化。']
 ].map(([t,tc,en,cn])=>block('kbox',say(t,tc),en,cn)).join('')+'</div>'+goal('Point to the line that stores a value and the line that displays it. Predict what happens if Gold changes to Silver.','指出保存值和显示值的两行代码。预测把 Gold 改成 Silver 会发生什么。')}
const visuals={1:['01-equal-sign.png','The right side is the value. The left side is the variable name.'],2:['01-equal-sign.png','The equal sign stores a value.'],3:['05-print-and-arguments.png','print displays the items you give it.'],4:['03-speech-marks.png','Quoted text is printed exactly; a variable name is looked up.'],5:['03-speech-marks.png','print("badge") and print(badge) give different outputs.'],6:['03-speech-marks.png','Quotes show what is literal text.'],7:['04-round-brackets.png','The outer brackets hold the items; inner quotes mark text.'],8:['02-variable-name.png','The same variable name appears in both lines.'],13:['05-print-and-arguments.png','A comma separates the label and variable.'],14:['05-print-and-arguments.png','A comma separates arguments and is not printed.']};
const typeNames={predict:['Predict and run','预测并运行'],fill:['Fill the blank','填空'],mcq:['Choose one','选择题'],parsons:['Put the lines in order','代码排序'],code:['Write and run Python','编写并运行 Python']};
function extensionDeck(){
 return '<ol class="bank">'+D.x.map(c=>'<li><span><b>'+String(c.i).padStart(2,'0')+' · '+esc(c.title)+'</b><br><span class="fine">'+esc(typeNames[c.type][0])+(p.cards[groupKey(c)]?.status?' · '+({'good':'Checked','supported':'With support'}[p.cards[groupKey(c)].status]||'In progress'):'')+'</span></span>'+btn(say('Open','打开'),'extra','','data-val="'+groupKey(c)+'" aria-label="Open '+esc(c.title)+'"')+'</li>').join('')+'</ol>';
}
function worked(){return top('One edit changes the room','只改房间号','MAIN TASK 2 · WORKED EXAMPLE')+'<div class="layout"><div>'+goal('Read the editor, then compare the two outputs. Only the room number changed. Your own challenge will show the target output, not the finished code.','先读编辑器，再比较两次输出。只有房间号变了。你的挑战会显示目标输出，不直接给完整代码。')+detail(say('What should I look for?','应该看哪里？'),'<p>'+say('Find room = 12. Imagine changing 12 to 18. Track that value down to print("Room:", room).','找到 room = 12，想象把 12 改成 18，再沿着变量名找到 print("Room:", room)。')+'</p>')+'</div>'+img('08-working-badge.png','Club Chess stays the same; Room 12 becomes Room 18.')+'</div>'}
function extension(){return top('Badge repair shop','徽章维修铺','OPTIONAL EXTENSION · PICK A CHALLENGE')+goal('Choose a challenge you can start. Read its prerequisite, build the program, then compare your Output with the example. Or go to the plenary when the teacher calls time.','挑一个你可以开始的挑战。先读前置技能，再写程序、对照示例。老师提醒时间到时，进入总结。')+extensionDeck()}
function challenge(c){
 const s=get(),g=c.group, group=g==='a'?'Main Task 1':g==='b'?'Main Task 2':g==='x'?'Extension':g==='pit'?'Learning Pit Stop':'Starter';
 const titleCN=g==='pit'?'程序能运行，结果对吗？':g==='s'?'热身检查 '+c.i:typeNames[c.type][1]+' '+c.i;
 let html=top(c.title,titleCN,group+(g==='a'||g==='b'?' · Challenge '+c.i+' of '+D[g].length:g==='x'?' · '+c.i:'')+' · '+typeNames[c.type][0]);
 if(c.requires){let [en,cn]=c.requires.split(' / ');html+=block('notice',say('Before you start','开始前'),en,cn)}
 const reading=c.read?block('reading',say('Read first','先读一读'),c.read,c.readZh):'';
 if(visuals[c.i]&&g==='a'){
   const v=visuals[c.i];
   const picture=detail(say('Look at the labelled example','看带标注的示例'),img(...v));
   html+=c.i<=7?'<div class="layout">'+reading+picture.replace('<details ','<details open ')+'</div>':reading+picture;
 }else html+=reading;
 if(c.type==='mcq'){
   html+=goal('Choose one answer, then check it. Read the explanation before moving on.','选择一个答案并检查；看完解释再继续。');
   if(c.qcode)html+=pre(c.qcode);
   html+='<div class="answer"><h3>'+say(c.en,c.promptZh||c.qzh||c.zh)+'</h3><div class="choicegrid">'+c.choices.map((value,i)=>{
     const [en,cn]=value.split(' / ');return btn('<b>'+String.fromCharCode(65+i)+'</b><span>'+say(en,cn)+'</span>','pick','','data-val="'+i+'" aria-pressed="'+(s.pick===i)+'"')
   }).join('')+'</div><div class="row" style="margin-top:10px">'+btnCheck()+showHelp()+'</div></div>';
 }else if(c.type==='fill'){
   html+=goal(c.prompt,c.promptZh)+'<pre><code>'+esc(c.scaffold).replace('□','<mark aria-label="blank">□</mark>')+'</code></pre>';
   html+='<div class="answer"><label for="fill">'+say('Type only what goes in the box','只输入方框里缺少的部分')+'</label><input id="fill" value="'+esc(s.fill||'')+'" maxlength="72" class="mono" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">';
   if(c.choices.length)html+='<p class="fine" style="margin-top:9px">'+say('Tap a choice to put it in the box, or use the keyboard.','点选一个选项，或用键盘输入。')+'</p><div class="chips">'+c.choices.map((ch,i)=>btn(esc(ch),'chip','','data-val="'+i+'"')).join('')+'</div>';
   html+='<div class="row" style="margin-top:10px">'+btnCheck()+showHelp()+'</div></div>';
 }else if(c.type==='parsons'){
   html+=goal(c.prompt,c.promptZh)+'<p>'+say('Tap a code line to place it. Use Up, Down or Remove to fix the order.','点击代码行加入答案；用上移、下移或移除调整。')+'</p><h3>'+say('Your program','你的程序')+'</h3>';
   const placed=s.lines||[];
   html+=placed.length?placed.map((n,i)=>'<div class="placed"><code>'+String(i+1)+'. '+esc(c.lines[n])+'</code>'+btn('↑','arrange','','data-row="'+i+'" data-val="-1" aria-label="Move line '+(i+1)+' up" '+(i?'':'disabled'))+btn('↓','arrange','','data-row="'+i+'" data-val="1" aria-label="Move line '+(i+1)+' down" '+(i===placed.length-1?'disabled':''))+btn('×','remove','','data-val="'+i+'" aria-label="Remove line '+(i+1)+'"')+'</div>').join(''):'<p class="fine">'+say('No lines placed yet.','还没有放入代码行。')+'</p>';
   html+='<div class="pieces">'+c.lines.map((line,i)=>placed.includes(i)?'':btn(esc(line),'piece','','data-val="'+i+'"')).join('')+'</div><div class="row" style="margin-top:10px">'+btnCheck()+showHelp()+'</div>';
 }else if(c.type==='predict'){
   html+=goal('Predict what the first line will show. Then compare both runs.','预测第一行会显示什么，再比较两次运行。')+pre(c.code)+'<div class="choicegrid">'+['Gold','badge','No output / 无输出'].map((x,i)=>btn(esc(x),'pick','','data-val="'+i+'" aria-pressed="'+(s.pick===i)+'"')).join('')+'</div>';
   html+='<div class="row" style="margin-top:10px">'+btn(say('Run the first line','运行第一行'),'predrun','primary')+'</div>';
   if(s.predRan)html+='<h3>'+say('Output from that run','本次输出')+'</h3><pre class="dark" aria-label="Empty output"></pre>'+block('notice',say('It ran','程序已运行'),'Output stays empty until you ask Python to display something.','没有打印指令，输出就是空的。')+btn(say('Add print(badge) and run','加上 print(badge) 并运行'),'predadd','primary');
   if(s.predDone)html+=pre(c.code+'\nprint(badge)')+pre('Gold','dark');
 }else if(c.type==='code'){
   const test=(c.tests||[])[0];
   const second=(s.phase===1&&(test||c.twoRuns));
   html+=goal(second?(test?test[1]:'Change only the place. Keep the print lines and run again.'):(c.task||'Write a program to match the example.'),second?(test?test[2]:'只改地点。保留打印指令，再运行一次。'):c.taskZh);
   html+='<h3>'+say(second?(c.twoRuns?'Goal for your next run':'Target for this run'):'Example output',second?'下一次运行目标':'示例输出')+'</h3>';
   html+=second&&c.twoRuns?'<p>'+say('Your first line should stay the same. Only the place on the second line should change.','第一行应保持不变，只有第二行的地点改变。')+'</p>':pre(second?test[0]:c.target||(c.creative?'Pass: Pixel Crew\nPlace: Lab':''));
   html+=bench(s.code??c.seed??'',s.out,s.error)+detail(say('Help with the shape of the code','需要代码结构提示？'),'<p>'+say('Use a name on the left of =. Put text in matching quotes. To show a stored value, put its name inside print() without quotes.','等号左边写变量名。文字用配对的引号。要显示保存的值，就把不带引号的变量名放在 print() 的圆括号里。')+'</p>'+pre('pet = "Panda"\nprint("Pet:", pet)'));
 }
 html+='<div id="feedback">'+cardFeedback(c,s)+'</div>';
 if(g==='pit'&&(s.status==='good'||s.status==='supported')){
   html+='<div class="row">'+btn(say('Run the repaired sign','运行修好的招牌'),'pitrun')+'</div>';
   if(s.pitOut!=null)html+=pre(s.pitOut,'dark')+'<p>'+say('Why did we keep the quotes around Team:?','为什么 Team: 的引号要保留？')+'</p>';
 }
 let ge=c.type==='code'?['Type or edit your Python, then press Run. If you get stuck, use the feedback below Output.','输入或修改代码，再点 Run。卡住时看输出区下方的提示。']:c.type==='parsons'?['Place every line and press Check my answer.','放好每行代码，再点检查答案。']:c.type==='fill'?['Put an answer in the blank and press Check my answer.','先填空，再点检查答案。']:c.type==='predict'?['Pick a prediction, run both versions and compare.','先选预测，运行两个版本并比较。']:['Select an answer and press Check my answer.','选择答案，再点检查答案。'];
 html+=gateMessage(...ge);
 return html;
}
function bench(src,out,error){return '<div class="workbench"><div><label for="editor">'+say('Python editor','Python 编辑器')+'</label><textarea id="editor" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-describedby="editorhint">'+esc(src)+'</textarea><span id="editorhint" class="fine">'+say('Type on the left. Run and look right.','左边写代码，运行后看右边。')+'</span><div class="chips">'+['=','"',"'",'(',')',',','_'].map((x,i)=>btn(esc(x),'punct','','data-val="'+i+'" title="Type '+esc(x)+'"')).join('')+'</div><div class="row">'+btn(say('Run Python','运行 Python'),'run','primary','id="run"')+'</div></div><div><h3 class="outputhead">'+say('Output','输出')+'</h3><pre id="output" class="dark" aria-live="polite">'+esc(out??'')+'</pre><p class="fine" id="outnote">'+(error?say('A Python error is shown above.','上面显示了 Python 错误。'):out===''?say('The code ran but displayed nothing.','代码已运行，但没有显示内容。'):say('Your program’s result appears here.','程序结果显示在这里。'))+'</p></div></div>'}
function cardFeedback(c,s){
 if(!s.fb)return '';
 const {tone,en,cn}=s.fb;
 let actions='';
 if(s.checked&&!s.status&&(tone==='retry'||s.revealed)){
   actions='<div class="row">'+btn(say('See how to fix it','查看修复方法'),'reveal')+(s.revealed?btn(say('Continue with support','带着提示继续'),'support','primary'):'')+'</div>';
 }
 if(s.revealed&&c.type==='fill')actions+=pre(c.scaffold.replace('□',c.answer));
 if(s.revealed&&c.type==='mcq')actions+='<p>'+say('Answer: ','答案：')+esc(c.choices[c.key].split(' / ')[0])+zh(c.choices[c.key].split(' / ')[1])+'</p>';
 if(s.revealed&&c.type==='parsons')actions+=pre(c.order.map(i=>c.lines[i]).join('\n'));
 if(s.revealed&&c.type==='code'&&c.group!=='x')actions+=s.phase===1?block('notice',say('Keep the print line','保留打印行'),'Look at the value on the right of =. Change that value to match the new target and run again.','看等号右边的值。改成新目标需要的值，再运行。'):'<p>'+say('One example for the first run:','第一次运行的一种示例：')+'</p>'+pre(c.model);
 if(s.revealed&&c.type==='code'&&c.group==='x')actions+=block('notice',say('Try this plan','试试这个思路'),'Write the starting values first. Add one print at a time and run after each change. Compare line 1 before checking later lines.','先写初始值；每次加一条 print 并运行。先核对第一行，再检查后面的行。');
 return feedback(tone,en,cn,actions);
}
function fb(tone,en,cn,more={}){record({fb:{tone,en,cn},...more});const el=$('feedback'),c=currentCard();if(el&&c)el.innerHTML=cardFeedback(c,get());if(Object.hasOwn(more,'status'))statuses();}
const handy=(c,ok)=>[c.why||(ok?'You matched the output.':'Compare the output with the target.'),c.whyZh||(ok?'输出与目标一致。':'把输出和目标逐行比较。')];
function check(c){
 let s=get(),ok=false,answer;
 if(!c)return;
 if(c.type==='mcq'){
    if(s.pick==null){focusGoal();return}ok=s.pick===c.key;answer=c.choices[s.pick];
 }else if(c.type==='fill'){
    answer=$('fill').value.trim().replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/，/g,',').replace(/＝/g,'=').replace(/）/g,')');
    if(!answer){focusGoal();$('fill').focus();return}ok=answer===c.answer;
 }else if(c.type==='parsons'){
    const selected=s.lines||[];if(selected.length!==c.lines.length){focusGoal();return}
    ok=selected.every((l,i)=>c.lines[l]===c.lines[c.order[i]]);
    answer=selected.map(i=>c.lines[i]).join('\n');
 }else return;
 $('gate').hidden=true;
 const [en,cn]=handy(c,ok);
 fb(ok?'good':'retry',en,cn,{checked:true,answer,attempts:(s.attempts||0)+1,status:ok?'good':'',revealed:false});
 if(c.group==='pit'&&ok){render();$('feedback').scrollIntoView({block:'nearest',behavior:'instant'});}
}
let runtimeBusy=false;
async function python(src){
 if(runtimeBusy)throw Error('Python is already running.');
 if(!window.Sk)throw Error('Python engine could not load. Reopen the lesson folder with all its files.');
 runtimeBusy=true;let out='';
 try{Sk.configure({__future__:Sk.python3,execLimit:1250,output:v=>{out+=v;if(out.length>10000)throw Error('Output is too long.');},read:p=>{const files=Sk.builtinFiles?.files;if(files&&Object.hasOwn(files,p))return files[p];throw Error('Python module not found: '+p);},inputfun:()=>{throw Error('Use a stored value rather than input().');}});
   await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<badge>',false,src,true));return out.replace(/\r\n/g,'\n').replace(/\n$/,'');
 }finally{runtimeBusy=false}
}
function diagnose(err,src){
 const raw=String(err), lineMatch=raw.match(/(?:on|at) line (\d+)/i);
 const idx=lineMatch?Math.min(+lineMatch[1],src.trimEnd().split('\n').length):0;
 const lead=idx?'Look at line '+idx+'. ':'',zlead=idx?'看第 '+idx+' 行。':'';
 if(/NameError/.test(raw))return [lead+'Match the variable name exactly, including capitals. Assign its value before you print it.',zlead+'检查变量名（包括大小写），并且先赋值再打印。'];
 if(/[“”‘’]/.test(src))return [lead+'Replace curly quotes with the straight quote keys below the editor.',zlead+'把弯引号换成编辑器下方的直引号。'];
 if(/SyntaxError|ParseError|TokenError/.test(raw))return [lead+'Check the quote pair first, then the round bracket pair. If there are two items inside print, put a comma between them.',zlead+'先检查引号，再检查圆括号。如果 print 里有两项，在中间加逗号。'];
 if(/TimeLimit|too long/.test(raw))return ['Keep the program to the short assignment and print lines for this badge.','用少量赋值和打印代码完成徽章。'];
 if(/input|Imports/.test(raw))return ['Use a stored value and print(). No input or imports are needed.','用变量赋值和 print()，不需要输入或导入。'];
 return [lead+'Read the error in Output and check the line highlighted by Python.',zlead+'阅读输出区的错误提示，检查对应代码行。'];
}
const norm=s=>String(s??'').trim().split('\n').map(x=>x.trim().replace(/[ \t]+/g,' ')).join('\n');
const canon=s=>s.replace(/"[^"\n]*"|'[^'\n]*'|[\s]+/g,m=>/^\s+$/.test(m)?'':m).replace(/'/g,'"');
const prints=src=>src.split('\n').map(l=>l.trim()).filter(l=>/^print\s*\(/.test(l)).map(canon).join('\n');
async function runChallenge(c){
 if(inFlight)return;
 const editor=$('editor'), src=editor.value;
 if(!src.trim()||src.trim()===(c.seed||'').trim()&&c.seed?.trim().endsWith('= "Gold"')){focusGoal();editor.focus();return}
 const lock=active,who=session, s=get(),r=$('run');inFlight=true;r.disabled=true;
 let actual='',error='', advice=null;try{actual=await python(src)}catch(e){error=String(e);advice=diagnose(e,src)}
 inFlight=false;if(p==null||lock!==active||who!==session)return; r.disabled=false;
 let info={code:src,out:error||actual,error:!!error,checked:true,attempts:(s.attempts||0)+1,revealed:false,status:''};
 $('output').textContent=info.out;
 $('outnote').innerHTML=error?say('Python reported an error. See the hint below.','Python 报错了。请看下方提示。'):actual===''?say('The code ran but displayed nothing.','代码运行了，但没显示内容。'):say('Compare your output with the target above.','把你的输出和上面的目标对照。');
 if(error){fb('retry',...advice,info);return}
 const assignments=[...src.matchAll(/^\s*([A-Za-z_]\w*)\s*=(?!=)/gm)].map(m=>m[1]);
 const printLines=src.split('\n').filter(l=>/^\s*print\s*\(/.test(l));
 const hasLookup=printLines.some(l=>{let args=l.replace(/"[^"\n]*"|'[^'\n]*'/g,'');return assignments.some(n=>new RegExp('\\b'+n+'\\b').test(args))});
 const phase=s.phase||0,test=(c.tests||[])[0],secondRun=phase===1&&(test||c.twoRuns);
 const expected=secondRun&&test?test[0]:c.target;
 const lines=norm(actual).split('\n');
 const outputOK=c.creative?(lines.length===2&&lines.every(l=>/^[^:]+:\s*\S/.test(l))):norm(actual)===norm(expected);
 if(!outputOK){let first=c.creative?0:norm(expected).split('\n').findIndex((x,i)=>x!==lines[i]);let loc=first<0?'Look for an extra line in Output.':'Compare output line '+(first+1)+' with the target.';
  fb('retry',c.creative?'Make two labelled output lines, each with a label and a value.':(!actual?'Nothing is being displayed yet. Use print() to show a value.':loc),c.creative?'请输出两行，每行都有标签和值。':!actual?'还没有显示内容。用 print() 显示值。':first<0?'检查输出是否多了一行。':'把输出第 '+(first+1)+' 行和目标比较。',info);return;}
 if(c.need?.includes('assign')&&(!assignments.length||!hasLookup)){
  fb('retry','The output matches. Now use a variable: store a value first, then look up that same name in a print call.','输出对了。接下来用变量：先保存一个值，再在 print 中查找同一个变量名。',info);return;
 }
 if(secondRun&&c.preserve&&prints(src)!==s.originalPrint){
  fb('retry','The display works, but a print instruction changed. Keep the previous print line(s) and edit only the assignment.','输出可以显示，但打印行变了。保留之前的 print 行，只改赋值行。',info);return;
 }
 if(secondRun&&c.twoRuns&&(lines[0]!==s.firstOut?.split('\n')[0]||lines[1]===s.firstOut?.split('\n')[1])){
  fb('retry','Your second run should keep line 1 the same and change only the place on line 2.','第二次运行应保持第一行不变，只改变第二行的地点。',info);return;
 }
 if(!phase&&(test||c.twoRuns)){
  record({...info,phase:1,firstOut:actual,originalPrint:prints(src),fb:{tone:'info',en:'First run matched. Try the new goal: change the value and run again.',cn:'第一次运行符合目标。看新目标，改值后再运行。'}});render({keep:true});$('editor').focus({preventScroll:true});return;
 }
 $('gate').hidden=true;fb('good',secondRun?'You tested the change and the new output matches.':'Your program matches the target.',secondRun?'改动测试通过，新输出符合目标。':'程序符合目标。',{...info,status:'good'});beep();
}
let typingClock=null;
function resetClock(){typingClock=null;}
function typingSource(){return active==='type1'?D.typing1:D.typing2}
function celebrateTyping(idx){
 $('lights')?.children[idx]?.classList.add('pop');
 $('typeArt').src='assets/character-9.png';
 const hint=$('typeHint');hint.classList.add('typing-well-done');
 hint.innerHTML=say('Nice work! You matched the pattern.','做得好！你输入的内容与示例完全一致。');
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   const burst=document.createElement('div'),colors=['#357e68','#ca7a28','#417ab3','#d65d4a','#b48842'];
   burst.className='typing-confetti';burst.setAttribute('aria-hidden','true');
   for(let i=0;i<24;i++){
     const bit=document.createElement('i'),theta=i*2.39996,dist=62+(i%6)*18;
     bit.style.setProperty('--dx',Math.round(Math.cos(theta)*dist)+'px');
     bit.style.setProperty('--dy',Math.round(Math.sin(theta)*dist*.65)+'px');
     bit.style.setProperty('--dg',(i%2===0?1:-1)*(105+i*17)+'deg');
     bit.style.setProperty('--shade',colors[i%colors.length]);burst.append(bit);
   }
   $('typeArt').closest('aside').append(burst);
   window.setTimeout(()=>burst.remove(),1000);
 }
 beep(true);
}
function typing(){
 const s=get(),r=active==='type1',patterns=typingSource(),idx=s.index??0,num=Object.keys(s.scores||{}).length;
 const title=r?'Badge Desk Sprint':'Sign Maker Sprint';
 const art=num>=10?9:13;
 const score=s.scores?.[idx];
 return top(title,r?'打字热身一：点亮招牌':'打字热身二：赢取徽章贴纸','TYPING ROUND '+(r?1:2)+' · '+(idx+1)+' OF 10')+
 '<div class="layout"><div>'+goal(r?'Copy the pattern. Look for the underlined character. This round is just for typing.':'Copy the program one line at a time. Press Return when the underline reaches the end of a line.',r?'照着输入并注意下划线。本轮只练习打字。':'逐行输入程序。下划线到行末时，按 Return 换行。')+
 '<pre id="copyPattern" class="typingtext" aria-label="'+esc(patterns[idx])+'"></pre><label for="typingBox">'+say('Type here','在这里输入')+'</label><textarea id="typingBox" class="editor" rows="'+(r?1:4)+'" style="min-height:'+(r?55:130)+'px" maxlength="350" autocorrect="off" autocapitalize="off" autocomplete="off" spellcheck="false">'+esc(s.draft??'')+'</textarea>'+
 '<div class="chips" style="margin-top:9px">'+['=','"',"'",'(',')',',','_','⏎'].slice(0,r?7:8).map((x,i)=>btn(esc(x),'typingkey','','data-val="'+i+'" title="'+esc(x==='⏎'?'Return':x)+'"')).join('')+'</div>'+
 '<p class="fine" id="typeHint" role="status"></p><div class="row">'+btn(say('Previous','上一个'),'typeback','','aria-label="Previous typing task" '+(idx===0?'disabled':''))+btn(say('Retry','重试'),'typeretry','','aria-label="Retry typing task"')+btn(say('Next typing task','下一个打字任务'),'typenext','','aria-label="Next typing task" '+(idx===9?'disabled':''))+(!r&&score?btn(say('Run preview','运行预览'),'typepreview','primary'):'')+'</div><div id="previewOut">'+(s.preview!=null?pre(s.preview,'dark'):'')+'</div></div>'+
 '<aside class="prop"><h2>'+say(r?'Desk sign':'Badge stickers',r?'招牌':'徽章贴纸')+'</h2><div id="lights" class="lights '+(r?'':'stickers')+'" aria-label="'+num+' of 10 patterns complete">'+Array.from({length:10},(_,i)=>'<i class="'+(s.scores?.[i]?'lit':'')+'"></i>').join('')+'</div><p id="typeCount">'+say(num===10?(r?'OPEN!':'Badge complete!'):num+' of 10 complete',num===10?(r?'营业中！':'徽章已完成！'): '已完成 '+num+' / 10')+'</p><img id="typeArt" class="mascot" alt="" src="assets/character-'+art+'.png">'+
 '<div class="metrics" aria-live="polite"><div><b id="wpm">'+(score?.wpm??'—')+'</b><span>'+say('WPM','每分钟词数')+'</span></div><div><b id="accuracy">'+(score?.acc!=null?score.acc+'%':'—')+'</b><span>'+say('Accuracy','准确率')+'</span></div></div><p id="typeMeta" class="fine">'+say(r?'Short sample. Play at your own pace.':'Scores are for the whole program. Speed never blocks a task.',r?'短样本；按自己的节奏练习。':'显示整个程序的分数；继续学习没有速度门槛。')+'</p></aside></div>'+
 detail(say('Watch the typing demo','查看打字示范'),'<div>'+img(r?'06-badge-desk-sprint.gif':'07-sign-maker-sprint.gif',r?'A pattern completes and lights the welcome sign.':'A three-line typing demo with a Return cue, example stats and output.')+'</div>');
}
function typingDraft(input,event){
 const s=get(),idx=s.index??0,value=input.value, prev=s.draft||'', target=typingSource()[idx];
 if(!typingClock&&value){
   typingClock={start:performance.now(),keys:0,right:0,unmeasured:!!prev};
 }
 if(typingClock&&value!==prev){
   let start=0;while(start<Math.min(value.length,prev.length)&&value[start]===prev[start])start++;
   let finish=0;while(finish<Math.min(value.length,prev.length)-start&&value[value.length-1-finish]===prev[prev.length-1-finish])finish++;
   const inserted=value.slice(start,value.length-finish);
   if(event?.inputType==='insertFromPaste'||event?.inputType==='insertFromDrop'||inserted.length>1)typingClock.unmeasured=true;
   if(event?.inputType!=='insertFromPaste'&&event?.inputType!=='insertFromDrop'&&(inserted.length===1||event?.inputType?.startsWith('delete')))typingClick();
   [...inserted].forEach((ch,i)=>{typingClock.keys++;if(ch===target[start+i])typingClock.right++;});
 }
 record({draft:value});
 if(value===target&&s.scores?.[idx]==null){
   const t=typingClock, accurate=t&&!t.unmeasured&&t.keys>0;
   const score={wpm:accurate?Math.round((t.right/5)/(Math.max(1,(performance.now()-t.start)/1000)/60)):null,acc:accurate?Math.round(100*t.right/t.keys):null};
   record({scores:{...s.scores,[idx]:score},preview:null});render({keep:true});
   celebrateTyping(idx);
   if(score.wpm===null)$('typeMeta').innerHTML=say('Pattern complete. No timed score for pasted or resumed text.','输入完成。粘贴或恢复的文字不计时。');
 }else updateTyping();
}
function updateTyping(){
 const view=$('copyPattern');if(!view)return;
 const s=get(),target=typingSource()[s.index??0],v=s.draft||'';
 let prefix=0;while(prefix<target.length&&target[prefix]===v[prefix])prefix++;
 const wrong=prefix<v.length, next=target[prefix], rest=target.slice(prefix+1);
 view.innerHTML=esc(target.slice(0,prefix))+(next===undefined?'':'<span class="'+(wrong?'wrongletter':'letter')+'">'+(next==='\n'?'↵':next===' '?'&nbsp;':esc(next))+'</span>')+(next==='\n'?'\n':'')+'<span class="upcoming">'+esc(rest)+'</span>';
 $('typeHint').innerHTML=v===target?say('Pattern complete. Continue when ready.','输入正确。准备好后继续。'):wrong?say('Backspace to the underlined character and try again.','退格到画线处再试。'):next==='\n'?say('Press Return here.','在这里按 Return。'):say('The underline shows the next character.','下划线标出下一个字符。');
}
function typeMove(n){
 const s=get(),idx=s.index??0;
 if(n<0||n>=10)return;
 const drafts={...s.drafts,[idx]:s.draft||''};
 resetClock();record({index:n,draft:drafts[n]||'',drafts,preview:null});render({keep:true});$('typingBox').focus({preventScroll:true});
}
function typeRetry(){
 const s=get(),idx=s.index??0, scores={...s.scores};delete scores[idx];
 resetClock();record({draft:'',preview:null,scores});render({keep:true});$('typingBox').focus({preventScroll:true});
}
const endSeed='club = "Chess"\nroom = 12\nprint("Club:", club)\nprint("Room:", room)';
function plenary(){
 const s=get(), own=p.cards.b9?.status==='good'&&p.cards.b9?.code;
 const start=own||endSeed;
 const startOut=own?(p.cards.b9.out||''):'Club: Chess\nRoom: 12';
 return top('Prove one edit works','用一次改动来证明','PLENARY · PREDICT, CHANGE, RUN')+
 goal('Say what will change and what will stay the same. Edit one stored value, keep both print lines, then Run Python.','先说哪一行会变化，哪一行不变。只改一个保存的值，保留两条 print 指令，再运行。')+
 '<h3>'+say('Before the change','改动之前')+'</h3>'+pre(startOut)+
 '<label for="prediction">'+say('My prediction','我的预测')+'</label><textarea class="reflection" id="prediction" maxlength="350" placeholder="I think … will change. … will stay the same.">'+esc(s.prediction||'')+'</textarea>'+
 '<div style="margin-top:12px">'+bench(s.code??start,s.out,s.error)+'</div>'+
 (s.fb?feedback(s.fb.tone,s.fb.en,s.fb.cn):'')+
 '<label for="reflect">'+say('What happened when you ran it?','运行后发生了什么？')+'</label><textarea class="reflection" id="reflect" maxlength="800" placeholder="I changed ___ to ___. The ___ line changed. The ___ line stayed the same.">'+esc(s.reflect||'')+'</textarea>'+
 '<div class="row" style="margin-top:8px">'+btn(say('Save or print lesson PDF','保存或打印课堂 PDF'),'pdf')+'</div>'+
 '<p class="fine" style="margin-top:7px">'+say('Choose Save as PDF in the print menu. Attach it to the Badge Maker Studio assignment in Teams when your teacher shares it. Nothing is sent from this app.','在打印菜单选择“另存为 PDF”。老师发出作业后，在 Teams 上传文件。此网页不会自动提交。')+'</p>'+
 gateMessage('Write your prediction, run your change, then write what changed and what stayed the same.','先写预测，运行改动，再写出哪一部分变了、哪一部分没变。');
}
async function runEnd(){
 if(inFlight)return;const src=$('editor').value.trim(),s=get();
 if(!src||!s.prediction?.trim()){focusGoal();$('prediction').focus();return;}const who=session,pr=$('run');
 inFlight=true;pr.disabled=true;let out,error='',f;
 try{out=await python(src)}catch(e){error=String(e);f=diagnose(e,src)}
 inFlight=false;if(!p||active!=='end'||who!==session)return;
 const own=p.cards.b9?.status==='good'&&p.cards.b9?.code, start=own||endSeed;
 const expected=own?p.cards.b9.out:'Club: Chess\nRoom: 12';
 const old=norm(expected).split('\n'), fresh=norm(out).split('\n');
 const success=!error&&prints(src)===prints(start)&&fresh.length===2&&old.length===2&&fresh.filter((v,i)=>v!==old[i]).length===1;
 record({code:src,out:error||out,error:!!error,run:true,fb:{tone:success?'good':'retry',en:success?'One output line changed and both print instructions stayed the same.':error?f[0]:'Compare your run with the original. Aim to change one output line without editing print. You can explain a partial attempt, too.',cn:success?'只有一行输出改变，两条打印指令都没有变。':error?f[1]:'与原输出比较。试着只改变一行输出，不改 print。还没修好也可以说明遇到的问题。'}});
 render({keep:true});$('output').scrollIntoView({block:'nearest',behavior:'instant'});
}
function games(){
 const s=get(), i=s.index||0,q=D.quiz[i],correct=Object.values(s.first||{}).filter(Boolean).length;
 const game=(label,en,cn,g)=>'<section class="tile"><h2>'+esc(label)+'</h2><p>'+say(en,cn)+'</p><a class="linkbtn primary" target="_blank" rel="noopener noreferrer" href="'+esc(g.url)+'">'+esc('Open '+label)+'</a><p class="fine">'+esc('Due '+g.due)+'</p></section>';
 let html=top('Keep the badge desk open','继续练习','AFTER THE PLENARY · CHOOSE A GAME')+
 goal('Choose Blooket or Gimkit. The same 15 questions repeat. Aim for 100 correct in total, not 100 in a row.','在两个平台选一个。15 道题会重复出现，目标是累计答对 100 次，不用连续答对。')+
 '<div class="games">'+game('Blooket','Blooket completes the assignment at 100 correct answers.','Blooket 累计答对 100 次后完成作业。',G.blooket)+game('Gimkit','Don’t Look Down has a 100-correct question goal. Reaching the summit can also complete the game; for this lesson, aim for 100 correct.','Don’t Look Down 的答题目标是答对 100 次。到顶也可能完成游戏；本节课仍以答对 100 次为目标。',G.gimkit)+'</div>'+
 '<div class="row">'+btn(say('Save or print lesson PDF','保存或打印课堂 PDF'),'pdf')+'</div><hr><h2>'+say('Quick practice in this app','在此网页练习')+'</h2><p>'+say('Use this if a game is unavailable or you want an explanation. It does not submit to either platform.','游戏不可用或想看解释时，可以在这里练习。答案不会发送到游戏平台。')+'</p>'+
 '<p class="fine">'+esc('Question '+(i+1)+' / 15 · '+correct+' correct on first try')+'</p><h3>'+say(q.en,q.zh)+'</h3>'+(q.qcode?pre(q.qcode):'')+
 '<div class="choicegrid">'+q.choices.map((v,k)=>{const [en,cn]=v.split(' / ');return btn(say(en,cn),'gamepick','','data-val="'+k+'" aria-pressed="'+(s.gamePick===k)+'"')}).join('')+'</div>';
 if(s.gamePick!=null)html+=feedback(s.gamePick===q.key?'good':'retry',q.why,q.whyZh);
 return html+'<div class="row" style="margin-top:8px">'+btn(say('Previous question','上一题'),'gameback','',i===0?'disabled':'')+btn(say(i===14?'Practice again':'Next question',i===14?'再练一次':'下一题'),'gamenext','primary')+'</div>';
}
function printRecord(){
 const objective='We are getting better at reading Python, spotting what’s missing and using variables and print() to make a badge.';
 const ex=p.cards.end||{};
 const row=(head,s)=>'<div class="printblock"><h2>'+esc(head)+'</h2>'+s+'</div>';
 const counts=g=>D[g].reduce((n,c)=>n+Boolean(p.cards[groupKey(c)]?.checked||p.cards[groupKey(c)]?.predDone),0);
 const typeCount=n=>Object.keys(p.cards[n]?.scores||{}).length;
 let html='<h1>Badge Maker Studio</h1><p>'+esc(p.name+' · '+p.form)+'</p><p>'+esc(objective)+'</p><p>'+esc('Typing rounds: '+typeCount('type1')+'/10 and '+typeCount('type2')+'/10. Main Task 1: '+counts('a')+' attempted. Main Task 2: '+counts('b')+' attempted. Extension: '+counts('x')+' attempted.')+'</p>';
 html+=row('Plenary','<b>Prediction</b>'+pre(ex.prediction||'Not recorded')+'<b>Code</b>'+pre(ex.code||'Not recorded')+'<b>Output</b>'+pre(ex.out??'Not recorded')+'<b>Reflection</b>'+pre(ex.reflect||'Not recorded'));
 for(const card of [...D.a,...D.b,...D.x]){const rec=p.cards[groupKey(card)];if(!rec||(!rec.answer&&!rec.code&&!rec.predDone))continue;html+=row(card.title,'<p>'+esc(rec.status==='good'?'Checked':rec.status==='supported'?'Reviewed with support':'In progress')+'</p>'+pre(rec.code||rec.answer||'Compared assignment and print output')+(rec.code&&rec.out!=null?pre(rec.out):''));}
 $('paper').innerHTML=html;
 const old=document.title;document.title='Badge Maker Studio - '+p.name+' - '+p.form;window.print();document.title=old;
}
function confirmProceed(){
 if(extra){extra='';resetClock();render();reposition();return}
 if(active==='games')return;
 if(!stepReady(active)){focusGoal();return}
 move(p.at+1);
}
$('next').onclick=confirmProceed;
$('back').onclick=()=>{if(extra){extra='';resetClock();render();reposition()}else if(p.at>0)move(p.at-1);};
const punctuation=['=','"',"'",'(',')',',','_','\n'];
function insert(el,value){const start=el.selectionStart??el.value.length,end=el.selectionEnd??start;el.setRangeText(value,start,end,'end');el.focus({preventScroll:true});}
document.addEventListener('input',e=>{
 if(!p)return;const el=e.target,id=el.id;
 if(id==='editor')record({code:el.value});
 else if(id==='fill')record({fill:el.value});
 else if(id==='typingBox'&&!e.isComposing)typingDraft(el,e);
 else if(id==='prediction'||id==='reflect')record({[id]:el.value});
});
document.addEventListener('compositionend',e=>{if(e.target.id==='typingBox')typingDraft(e.target,e)});
document.addEventListener('keydown',e=>{
 if(!p)return;
 if(e.target.id==='fill'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();check(currentCard())}
 if(e.target.id==='editor'&&e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();$('run').click();}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;
 const action=b.dataset.action,v=b.dataset.val,i=Number(v);
 if(action==='theme'){prefs.theme=v;configure();for(const n of $('dialogbody').querySelectorAll('[data-action=theme]'))n.setAttribute('aria-pressed',n===b);return}
 if(!p)return;const s=get(),c=currentCard();
 if(action==='jump'){
   if(i>unlockedThrough()){if($('gate')&&!stepReady(active))focusGoal();else $('next').focus();return;}
   move(i);return;
 }
 if(action==='extra'){openExtra(v);return}
 if(action==='pick'){record({pick:i});for(const n of $('panel').querySelectorAll('[data-action=pick]'))n.setAttribute('aria-pressed',n===b);return}
 if(action==='check'){check(c);return}
 if(action==='chip'){const f=$('fill');f.value=c.choices[i];record({fill:f.value});f.focus({preventScroll:true});return}
 if(action==='piece'||action==='arrange'||action==='remove'){
   const l=[...(s.lines||[])];if(action==='piece'){l.push(i)}
   else if(action==='remove')l.splice(i,1);
   else{let j=+b.dataset.row;[l[j],l[j+i]]=[l[j+i],l[j]]}
   record({lines:l});render({keep:true});return;
 }
 if(action==='hint'){const [en,cn]=handy(c,false);fb(s.fb?.tone==='retry'?'retry':'info',en,cn);return}
 if(action==='reveal'){record({revealed:true});$('feedback').innerHTML=cardFeedback(c,get());return}
 if(action==='support'){record({status:'supported',fb:{tone:'supported',en:'Keep this explanation in mind on the next card.',cn:'在下一张卡片试着用这条提示。'}});if(c.group==='pit')render();else {$('feedback').innerHTML=cardFeedback(c,get());statuses();}$('gate').hidden=true;$('next').focus();return}
 if(action==='predrun'){
   if(s.pick==null){focusGoal();return}
   record({predRan:true,answer:['Gold','badge','No output'][s.pick],fb:{tone:s.pick===2?'good':'retry',en:'The first run displayed nothing. It only stored Gold.',cn:'第一次运行没有输出；只保存了 Gold。'}});render({keep:true});return;
 }
 if(action==='predadd'){record({predDone:true,status:'good',fb:{tone:'good',en:'The new line looks up badge and shows Gold.',cn:'新一行查找 badge 并显示 Gold。'}});render({keep:true});return}
 if(action==='pitrun'){
   const who=session;
   try{const answer=await python('team = "Falcons"\nprint("Team:", team)');if(active==='pit'&&who===session){record({pitOut:answer});render();}}
   catch(err){if(active==='pit'&&who===session)fb('retry',String(err),'请重试，或继续下一部分。');}
   return;
 }
 if(action==='punct'){const el=$('editor');insert(el,punctuation[i]);record({code:el.value});return}
 if(action==='run'){active==='end'?await runEnd():await runChallenge(c);return}
 if(action==='typingkey'){const el=$('typingBox');insert(el,punctuation[i]);typingDraft(el,{inputType:'insertText'});return}
 if(action==='typenext'||action==='typeback'){typeMove((s.index??0)+(action==='typenext'?1:-1));return}
 if(action==='typeretry'){typeRetry();return}
 if(action==='typepreview'){const token=active,who=session;
   try{const output=await python(typingSource()[s.index??0]);if(!p||active!==token||session!==who)return;record({preview:output});$('previewOut').innerHTML='<h3>'+say('Output','输出')+'</h3>'+pre(output,'dark')}
   catch(err){if($('previewOut'))$('previewOut').textContent=String(err);}return
 }
 if(action==='pdf'){printRecord();return}
 if(action==='gamepick'){let q=D.quiz[s.index||0],first={...s.first};if(!Object.hasOwn(first,s.index||0))first[s.index||0]=i===q.key;record({gamePick:i,first});render();return}
 if(action==='gameback'||action==='gamenext'){
   const at=(s.index||0)+(action==='gamenext'?1:-1);
   record(at===15?{index:0,gamePick:null,first:{}}:{index:Math.max(at,0),gamePick:null});render();return;
 }
});
configure();$('entry').hidden=false;
})();
