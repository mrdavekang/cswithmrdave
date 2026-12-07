(() => {
'use strict';
const D=window.BADGE_NEXT, $=id=>document.getElementById(id), {t}=D;
const en=v=>Array.isArray(v)?v[0]:v;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=(v,cn)=>{const [a,b]=Array.isArray(v)?v:[v,cn];return esc(a)+(b?'<span class="zh" lang="zh-Hans">'+esc(b)+'</span>':'');};
const code=v=>'<code>'+esc(v)+'</code>';
const pre=v=>'<pre><code>'+esc(v).replaceAll('□','<mark class="mark" aria-label="blank">□</mark>')+'</code></pre>';
const button=(lab,action,value='',attrs='')=>'<button type="button" data-action="'+action+'" data-value="'+esc(value)+'" '+attrs+'>'+bi(lab)+'</button>';
const action=(lab,key='check')=>button(lab,key,'','class="primary"');
const groupNames={
 s:t('Starter','热身'),k:t('Types of learning','学习类型'),r1:t('Reading 1','阅读一'),a:t('Main Task 1','任务一'),
 pit:t('Learning Pit Stop','学习小检查'),r2:t('Reading 2','阅读二'),b:t('Main Task 2','任务二'),
 x:t('Extension','拓展'),end:t('Plenary','课堂总结'),finish:t('Celebrate','庆祝')
};
const modes={
 predict:t('Predict','预测'),pick:t('Choose one','单选'),fill:t('Fill the blank','填空'),
 parsons:t('Arrange the code','代码排序'),debug:t('Debug','调试'),code:t('Write and run','编写并运行'),
};
const pics={
 '01-store-then-show.png':t('Annotated assignment and print instruction. The stored value is Gold and the output shows Gold.','标注赋值和 print 指令。保存的值与输出都是 Gold。'),
 '02-equals-versus-colon.png':t('Compare an equal sign that assigns a value and a colon shown as part of a label.','比较负责赋值的等号与标签文字中的冒号。'),
 '03-two-items-one-line.png':t('Two labelled arrows trace the quoted label and variable to one output line.','两条箭头标出带引号的标签和变量如何在同一行显示。'),
 '04-fill-with-a-symbol.png':t('Worked layout showing one marked blank, three choices and a target output.','示例展示一个空格、三个选项及目标输出。'),
 '05-parsons-order-and-check.png':t('Code tile example: place and arrange lines, then compare with the target.','代码排序示例：放置代码块，排列后对照目标。'),
 '06-debug-with-choices.png':t('Debugging example: compare actual and target output, choose one edit, then run again.','调试示例：比较实际和目标输出，选一种改法，再运行。'),
 '07-build-a-visitor-pass.png':t('Different worked example: first and second run targets for a visitor pass.','访客证示例：第一次和第二次运行的目标。'),
 '08-choose-a-learning-focus.png':t('Knowledge, Skills and Understanding side by side with sentence starters.','知识、技能、理解三项并列，配有句型。'),
 '09-word-or-stored-value.png':t('With quotes, club prints as text; the unquoted variable displays Chess or Robotics.','有引号时显示单词 club，不带引号的变量名会显示 Chess 或 Robotics。')
};
const path=[];
function push(group,c,id,index,total){path.push({...c,group,id,index,total});}
function series(group,list){list.forEach((c,i)=>push(group,c,group+(i+1),i+1,list.length));}
const lessonStep=(type,title,cn,ask,askZh,extra={})=>({type,title:t(title,cn),ask:t(ask,askZh),...extra});
series('s',D.starter);
push('k',lessonStep('focus','Choose your learning focus','选择你的学习目标','Pick Knowledge, Skills or Understanding. Use a sentence starter to say why.','选择知识、技能或理解，用句型说说原因。',{asset:'08-choose-a-learning-focus.png'}),'focus');
push('r1',lessonStep('read','Store it. Then show it.','先保存，再显示','Follow the arrows. Look at the first line to see what is stored, then the second line to see what appears.','沿箭头看：第一行保存什么？第二行会显示什么？',{asset:'01-store-then-show.png',code:'badge = "Gold"\nprint(badge)',out:'Gold',key:t('Assignment stores a value. print() displays it.','赋值保存值；print() 显示它。')}),'read-store',1,2);
push('r1',lessonStep('read','A colon is not an equal sign','冒号不等于等号','Read the two examples as one program. Point to the sign that stores 12, then find the colon printed with the label.','把两个示例连起来看。指出保存 12 的符号，再找出随标签显示的冒号。',{asset:'02-equals-versus-colon.png',code:'room = 12\nprint("Room:", room)',out:'Room: 12',symbols:true,key:t('Use = to assign. The : inside "Room:" is printed with the label. The comma outside the quotes separates the items.','赋值用 =。 "Room:" 里冒号会随标签显示。引号外的逗号分隔两项。')}),'read-colon',2,2);
series('a',D.a);
push('pit',lessonStep('phase','Where are you now?','你现在能做到哪一步？','Pick the statement that fits your work today. Give one short example from a card you tried.','选择最符合今天学习情况的一项，用做过的题举一个简短例子。'),'phase');
const phaseLabels=[t('Predict','预测'),t('Run','运行'),t('Investigate','探究'),t('Modify','修改'),t('Make','创作')];
D.primm.forEach((p,i)=>{
 const meta={activity:i+1,activityTitle:p.title};
 const add=(n,c)=>push('pit',{...c,...meta,phase:n},'primm-'+(i+1)+'-'+n);
 add(0,{type:'predict',title:p.title,ask:t('Predict the exact output before running the program.','运行程序前，先预测准确的输出。'),code:p.code,choices:p.predict[0],correct:p.predict[1],out:p.out,explain:p.why,noReveal:true});
 add(1,{type:'demo',title:p.title,ask:t('Run the supplied code. Compare what you see with your prediction.','运行给出的代码。比较实际输出与预测。'),code:p.code,out:p.out,explain:p.why});
 add(2,{type:'pick',title:p.title,ask:p.inspect[0],choices:p.inspect[1],correct:p.inspect[2],explain:p.inspect[3],code:p.code,out:p.out});
 add(3,{type:'code',title:p.title,ask:p.ask,seed:p.code,preserve:p.code,out:p.after,model:p.edit,explain:p.why,hint:D.lookup,lookup:true});
 add(4,p.make);
});
push('r2',lessonStep('read','Same letters. Different jobs.','字母相同，作用不同','Compare the word in quotes with the unquoted variable name. Which result changes when Chess becomes Robotics?','比较带引号的单词和不带引号的变量名。把 Chess 改成 Robotics 后，哪一项会变？',{asset:'09-word-or-stored-value.png',code:'club = "Chess"\nprint("club")\nprint(club)',out:'club\nChess',key:t('The quoted word stays fixed. The unquoted name looks up the current value.','引号里的单词保持不变；不带引号的变量名查找当前的值。')}),'read-word',1,2);
push('r2',lessonStep('read','Two items. One output line.','两项内容，显示在同一行','Trace the fixed label and the variable into Output. Check which comma is part of the text and which one is a separator.','沿着箭头看固定标签和变量如何显示。分清文字里的逗号与分隔逗号。',{asset:'03-two-items-one-line.png',code:'club = "Chess"\nprint("Club:", club)',out:'Club: Chess',symbols:true,key:t('print() displays the two items on the same line with a space between them. The separating comma is not printed.','print() 把两项放到同一行，中间有空格；分隔逗号不显示。')}),'read-two',2,2);
series('b',D.b);
push('x',lessonStep('optional','Ready for the code-tile workshop?','准备好代码排序拓展了吗？','These 10 challenges are optional. Work through them in order, or go straight to the plenary.','这 10 道是可选挑战。可以按顺序做，也可以直接进入总结。'),'extension-start');
series('x',D.extension);
push('end',lessonStep('plenary','Can you explain the difference?','你能解释它们的区别吗？','How can you tell which part is fixed text and which part is a variable name? What will change if Chess becomes Robotics, and what does the comma separate?','你如何分辨固定文字和变量名？把 Chess 改成 Robotics 后，什么会变？逗号分隔哪两项？',{code:'club = "Chess"\nprint("Club:", club)',out:'Club: Chess'}),'plenary');
push('finish',lessonStep('finish','You’re ready for the SMP','准备加入 SMP','When your teacher opens the Minecraft Education SMP world, use the join code shown by your teacher.','老师开启 Minecraft Education 的 SMP 世界后，使用老师展示的加入码。'),'finish');
const endIndex=path.findIndex(c=>c.id==='plenary');
const PKEY='badge-maker-visitor-v2:', PREF=PKEY+'prefs';
let p=null, profileKey='', busy=false, frozen=false;
function load(id){try{return JSON.parse(localStorage.getItem(id)||'null')}catch{return null}}
const prefs={lang:false,theme:'paper',moving:false,...load(PREF)};
function write(id,value){try{localStorage.setItem(id,JSON.stringify(value));return true}catch{return false}}
function save(){
 if(!p)return;
 $('saved').innerHTML=bi(write(profileKey,p)?t('Saved on this device','已保存在本机'):t('Saving unavailable — keep this tab open','无法保存，请保持此标签页打开'));
}
function config(){
 document.body.classList.toggle('bilingual',prefs.lang);
 document.body.classList.toggle('moving',prefs.moving);
 document.body.dataset.theme=prefs.theme;
 $('lang').setAttribute('aria-pressed',String(prefs.lang));
 $('moving').checked=prefs.moving;
 for(const b of $('themes').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.themeChoice===prefs.theme));
 write(PREF,prefs);
 if(p)save();
}
const normName=v=>String(v).trim().replace(/\s+/g,' ');
const current=()=>path[p.at];
const state=()=>p.cards[current().id]??{};
function patch(values){p.cards[current().id]={...state(),...values};save();}
const completed=s=>s?.done||s?.support;
const isGate=c=>!['read','optional','finish'].includes(c.type);
const good=()=>completed(state());
function backIndex(){for(let i=p.at-1;i>=0;i--)if(p.visited[path[i].id])return i;return -1;}

$('start').addEventListener('submit',event=>{
 event.preventDefault();
 const name=normName($('student').value),form=normName($('form').value);
 $('start-error').hidden=Boolean(name&&form);
 if(!name||!form){$('start-error').innerHTML=bi(t('Enter your name and class.','请填写姓名和班级。'));return;}
 profileKey=PKEY+'pupil:'+name.toLowerCase()+'\u001f'+form.toLowerCase();
 const saved=load(profileKey);
 const at=Number.isInteger(saved?.at)?Math.min(path.length-1,Math.max(0,saved.at)):0;
 const reached=Number.isInteger(saved?.reached)?Math.min(path.length-1,Math.max(at,saved.reached)):at;
 p={name,form,at,reached,cards:saved?.cards||{},visited:{...saved?.visited,[path[0].id]:true,[path[at].id]:true}};
 $('entry').hidden=true;$('lesson').hidden=false;
 $('pupil').textContent=name+' · '+form;render();save();focusCard();
});
$('switch').onclick=()=>{if(busy)return;save();p=null;$('lesson').hidden=true;$('entry').hidden=false;$('student').value='';$('student').focus()};
$('lang').onclick=()=>{prefs.lang=!prefs.lang;config()};
$('theme').onclick=()=>$('appearance').showModal();
$('moving').onchange=e=>{prefs.moving=e.target.checked;config()};
$('themes').onclick=e=>{const v=e.target.closest('[data-theme-choice]')?.dataset.themeChoice;if(v){prefs.theme=v;config()}};

function focusCard(){const c=$('card');c.focus({preventScroll:true});c.scrollIntoView({block:'start',behavior:'instant'});}
function go(i){
 if(busy||!path[i])return;
 p.at=i;p.reached=Math.max(p.reached,i);p.visited[path[i].id]=true;render();save();focusCard();
}
function hintGate(){
 const c=current();
 if(!$('message')?.textContent) feedback('hint',c.type==='focus'||c.type==='phase'||c.type==='plenary'?t('Give a short response and save it here.','请简短回答，然后在这里保存。'):t('Use the highlighted prompt above to make an attempt.','根据上方的提示作答。'),{},false);
 $('gate').innerHTML=bi(c.type==='code'?t('Run your code and read the feedback first.','请先运行代码并阅读反馈。'):c.type==='demo'?t('Run the supplied program first.','请先运行给出的程序。'):c.type==='debug'&&state().pickedFix?t('Run the repaired program to check the result.','运行修复后的程序以检查结果。'):t('Try this card and check your response first.','请先完成这张卡并检查回答。'));
}
$('back').onclick=()=>{const i=backIndex();if(i>=0)go(i)};
$('next').onclick=()=>{
 if(busy||current().type==='finish')return;
 if(isGate(current())&&!good()){hintGate();return;}
 go(p.at+1);
};
$('stages').onclick=e=>{
 const b=e.target.closest('[data-back-to]');
 if(b&&!busy&&+b.dataset.backTo<p.at&&p.visited[path[+b.dataset.backTo]?.id])go(+b.dataset.backTo);
};
function nav(){
 const c=current(), rank=Object.keys(groupNames), gi=rank.indexOf(c.group);
 $('stages').innerHTML=rank.map((g,i)=>{
   const first=path.findIndex(r=>r.group===g);
   return '<button type="button" class="stage '+(i<gi?'done':'')+'" data-back-to="'+first+'" '+(i===gi?'aria-current="step"':'')+' '+(i>=gi||!p.visited[path[first].id]?'disabled':'')+'>'+bi(groupNames[g])+'</button>';
 }).join('');
 const count=path.slice(0,endIndex+1).filter(r=>r.group!=='x'&&isGate(r)).length;
 const done=path.slice(0,endIndex+1).filter(r=>r.group!=='x'&&isGate(r)&&completed(p.cards[r.id])).length;
 $('progress').max=count;$('progress').value=done;
 $('position').innerHTML=bi(t(done+' / '+count+' core steps done','已完成 '+done+' / '+count+' 个核心步骤'));
 $('back').disabled=backIndex()<0||busy;
 $('next').hidden=c.type==='finish'||c.type==='optional';
 $('next').disabled=busy;
 const follows=path[p.at+1];
 $('next').innerHTML=bi(c.type==='plenary'?t('Finish lesson','完成课程'):follows?.group===c.group?t('Next card','下一张'):t('Continue','继续'));
}
const callout=(title,words,style='')=>'<div class="callout '+style+'"><strong>'+bi(title)+'</strong>'+bi(words)+'</div>';
const row=html=>'<div class="actions">'+html+'</div>';
const visualPane=(label,body,style='')=>'<div class="visual-pane '+style+'"><h3>'+bi(label)+'</h3>'+body+'</div>';
const flow=(a,b)=>'<div class="diagram" aria-label="Code and output visual">'+a+'<span class="flowsign" aria-hidden="true">→</span>'+b+'</div>';
const outcome=(v,cn=t('Example output','示例输出'),style='target')=>visualPane(cn,pre(v),style);
function image(asset,full=false){
 const alt=prefs.lang?pics[asset].join(' / '):pics[asset][0];
 return '<figure class="figure-wrap '+(full?'full-visual':'')+'"><img src="assets/'+asset+'" alt="'+esc(alt)+'" width="1440" height="900"></figure>';
}
function worked(asset){
 return '<details class="image-detail"><summary>'+bi(t('See a similar worked example','看一个类似的示例'))+'</summary>'+image(asset)+'</details>';
}
function visual(c,s){
 const src=visualPane(t(c.type==='debug'?'Code to debug':'Read the code','阅读代码'),pre(c.code??''));
 if(c.type==='predict'){
   const revealed=!c.noReveal&&s.fb;
   return flow(src,revealed&&c.out!==''?outcome(c.out,t('When run','运行结果'),'output'):visualPane(t('When run','运行结果'),'<p class="visual-note">'+bi(revealed?t('Output is blank.','输出为空。'):c.noReveal?t('Run it on the next step.','在下一步运行。'):t('Predict first to reveal the output.','先预测，再看输出。'))+'</p>','output'));
 }
 if(c.type==='debug'){
   return src+flow(outcome(c.actual,t('Actual output','实际输出'),'output'),outcome(c.out,t('Target output','目标输出')));
 }
 if(c.type==='fill')return flow(src,c.out!==undefined?outcome(c.out,t('Target output','目标输出')):visualPane(t('Missing part','缺少的部分'),'<p>'+bi(t('Put only the missing part in the marked box.','只输入方框里缺少的部分。'))+'</p>','target'));
 if(c.type==='pick'&&c.out!==undefined)return flow(src,outcome(c.out,t('Observed output','已观察到的输出'),'output'));
 return c.code?flow(src,visualPane(t('What to inspect','看哪里'),'<p>'+bi(c.ask)+'</p>','target')):'';
}
const optionText=v=>Array.isArray(v)?bi(v):'<code>'+esc(v)+'</code>';
function choices(list,selected){
 return '<div class="options" role="group" aria-label="Answer choices">'+list.map((v,i)=>'<button type="button" class="answer-choice" data-action="choose" data-value="'+i+'" aria-pressed="'+(selected===i)+'"><span class="letter">'+String.fromCharCode(65+i)+'</span><span class="multiline-choice">'+optionText(v)+'</span></button>').join('')+'</div>';
}
function checkbar(label=t('Check my answer','检查答案')){
 return row(action(label)+button(t('Show a hint','显示提示'),'hint'));
}
function challenge(c,s){
 if(['predict','pick','debug'].includes(c.type))return visual(c,s)+choices(c.choices,s.pick)+checkbar(c.type==='predict'&&c.noReveal?t('Check prediction','检查预测'):t('Check my answer','检查答案'));
 if(c.type==='fill')return visual(c,s)+'<div class="question"><label for="answer">'+bi(t('Your missing part','你填的部分'))+'</label><input class="codeinput" id="answer" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(s.answer??'')+'">'+
 (c.choices.length?'<div class="chips" aria-label="Suggested choices">'+c.choices.map(x=>'<button type="button" class="chip" data-action="chip" data-value="'+esc(x)+'" aria-pressed="'+(s.answer===x)+'">'+code(x)+'</button>').join('')+'</div>':'')+checkbar()+'</div>';
 if(c.type==='parsons')return parsons(c,s);
 if(c.type==='code'||c.type==='demo')return editor(c,s);
 return '';
}
function parsons(c,s){
 const placed=s.placed||[], available=c.choices.map((tile,i)=>({tile,i})).filter(({i})=>!placed.includes(i));
 const help=c.choices.length>c.correct.length?t('Use '+c.correct.length+' lines. Leave the extra tile unused.','使用 '+c.correct.length+' 行，留下多余的代码块。'):t('Use all '+c.correct.length+' lines.','使用全部 '+c.correct.length+' 行。');
 return flow(visualPane(t('Your goal','你的目标'),'<p>'+bi(help)+'</p>'),outcome(c.out,t('Target output','目标输出')))+
 '<div class="columns"><section class="arrange"><h3>'+bi(t('Available code tiles','可用代码块'))+'</h3>'+
 (available.length?available.map(({tile,i})=>'<button type="button" class="tile" data-action="place" data-value="'+i+'">'+code(tile)+'</button>').join(''):bi(t('All tiles have been placed.','所有代码块都已放置。')))+
 '</section><section class="arrange"><h3>'+bi(t('Your program','你的程序'))+'</h3>'+
 (placed.length?placed.map((id,i)=>'<div class="placed"><span>'+String(i+1)+'</span>'+code(c.choices[id])+'<div class="tile-tools">'+
 button(t('Up','上移'),'up',i,'aria-label="Move line '+(i+1)+' up" '+(i===0?'disabled':''))+
 button(t('Down','下移'),'down',i,'aria-label="Move line '+(i+1)+' down" '+(i===placed.length-1?'disabled':''))+
 button(t('Remove','移除'),'remove',i,'aria-label="Remove line '+(i+1)+'"')+'</div></div>').join(''):bi(t('Tap a tile to add the first line.','点选代码块，添加第一行。')))+
 '</section></div>'+checkbar(t('Check this order','检查代码顺序'))+
 (s.output!==undefined?outcome(s.output||'—',t('Your last output','上次实际输出'),'output'):'');
}
function editor(c,s){
 const demo=c.type==='demo', second=Boolean(s.first&&c.second), target=second?c.second:c.out;
 const src=s.source??c.seed??c.code??'';
 const lhs=demo?visualPane(t('Supplied program','给出的程序'),pre(src)):'<div><label for="source">'+bi(t('Python editor','Python 编辑器'))+'</label><textarea class="editor" id="source" autocorrect="off" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="1800">'+esc(src)+'</textarea><div class="chips" aria-label="Python punctuation keys">'+
 ['=',':',',','"',"'",'(',')','_'].map(v=>'<button type="button" class="chip" data-action="token" data-value="'+esc(v)+'">'+code(v)+'</button>').join('')+'</div></div>';
 const rhs='<div class="visual-pane output"><h3>'+bi(t('Your output','你的输出'))+'</h3><div class="print-preview">'+(s.output===undefined?bi(t('Run Python to see what appears here.','运行 Python，查看这里的输出。')):s.output===''?bi(t('Nothing was displayed.','没有显示内容。')):pre(s.output))+'</div></div>';
 return (demo?'':outcome(target,c.example?t('One possible target','其中一个目标示例'):second?t('Target for your second run','第二次运行的目标'):t('Target output','目标输出')))+
 (second?callout(t('Change only the stored value','只改保存的值'),t('Keep the print lines unchanged. Run again to compare the outputs.','保持 print 指令不变，再运行并比较输出。'),'goal'):'')+
 '<div class="bench">'+lhs+rhs+'</div>'+row(action(t(demo?'Run supplied code':'Run Python',demo?'运行示例代码':'运行 Python'),'run')+(demo?'':button(t('Show a hint','显示提示'),'hint')));
}
const focusOptions=[
 [t('Knowledge — recognise the parts','知识：识别代码的各部分'),t('I want to spot ___ because I mix it up with ___.','我想认出 ___，因为我容易把它和 ___ 混淆。'),t('quotes · brackets · comma · equal sign','引号 · 圆括号 · 逗号 · 等号')],
 [t('Skills — type, fix and run','技能：输入、修复并运行'),t('I want to practise ___ so I can ___ without help.','我想练习 ___，这样就能独立 ___。'),t('type · run · fix · check Output','输入 · 运行 · 修复 · 检查输出')],
 [t('Understanding — explain what changes','理解：解释哪些内容会改变'),t('I want to explain why ___ shows ___.','我想解释为什么 ___ 会显示 ___。'),t('fixed text · variable name · stored value','固定文字 · 变量名 · 保存的值')]
];
const phaseOptions=[
 [t('I can spot the parts','我能认出代码的各部分'),t('I spotted ___ in the card about ___.','我在 ___ 题中找到了 ___。'),t('quote · bracket · variable name','引号 · 圆括号 · 变量名')],
 [t('I can fix and run with an example','我能参考示例修复并运行'),t('The example helped me fix ___ by ___.','示例帮我用 ___ 修复了 ___。'),t('fix · run · check · output','修复 · 运行 · 检查 · 输出')],
 [t('I can predict and explain on my own','我能独立预测并解释'),t('I predicted ___ because the code ___.','我预测 ___，因为这段代码 ___。'),t('stored value · fixed text · separator','保存的值 · 固定文字 · 分隔符')]
];
function reflection(c,s){
 const isFocus=c.type==='focus', opts=isFocus?focusOptions:phaseOptions, pick=opts[s.pick];
 const left=choices(opts.map(x=>x[0]),s.pick)+
 (pick?callout(t('Try a sentence starter','试用句型'),pick[1])+'<p class="guidebar">'+bi(pick[2])+'</p>':callout(t('Start with a choice','先选择一项'),t('A sentence starter and keywords will appear here.','这里会显示句型和关键词。')))+
 '<label for="reflection">'+bi(isFocus?t('My reason','我的理由'):t('My evidence','我的例子'))+'</label><textarea id="reflection" maxlength="600">'+esc(s.note??'')+'</textarea>'+row(action(t('Save my response','保存我的回答'),'reflect'));
 const selected=p.cards.focus?.pick;
 return '<div class="columns"><div class="question">'+left+'</div><div>'+
 (isFocus?image(c.asset):visualPane(t('My starting focus','我的起始目标'),'<p>'+bi(focusOptions[selected]?.[0]??t('Look back at Types of Learning.','回顾学习类型。'))+'</p>','target'))+'</div></div>';
}
function reading(c){
 const symbols=c.symbols?'<div class="symbol-lesson">'+[
  ['=',t('Stores a value.','保存值。')],[':',t('Inside this label, it is printed.','在这个标签内，它会显示。')],[',',t('Outside the quotes, it separates the items.','在引号外，它分隔两项。')]
 ].map(([s,v])=>'<div>'+code(s)+' '+bi(v)+'</div>').join('')+'</div>':'';
 return image(c.asset,true)+flow(visualPane(t('Read the code','阅读代码'),pre(c.code)),outcome(c.out,t('Output','输出'),'output'))+symbols+callout(t('Remember','记住'),c.key,'goal');
}
function plenary(c,s){
 return flow(visualPane(t('Read the code','阅读代码'),pre(c.code)),outcome(c.out,t('Before the change','改变之前'),'output'))+
 '<div class="symbol-lesson"><div>'+bi(t('I can spot fixed text because …','我能认出固定文字，因为……'))+'</div><div>'+bi(t('I can spot the variable name because …','我能认出变量名，因为……'))+'</div><div>'+bi(t('The comma separates … so … changes.','逗号分隔……，所以……会变。'))+'</div></div>'+
 '<p class="guidebar">'+bi(t('Keywords: quotation marks · fixed text · variable name · stored value · comma · output','关键词：引号 · 固定文字 · 变量名 · 保存的值 · 逗号 · 输出'))+'</p><label for="reflection">'+bi(t('My explanation (short phrases are fine)','我的解释（可以用短语）'))+'</label><textarea id="reflection" maxlength="900">'+esc(s.note??'')+'</textarea>'+row(action(t('Save my explanation','保存我的解释'),'reflect'));
}
function render(reset=true){
 const c=current(),s=state();
 const phase=c.activity?'<ol class="primm-strip" aria-label="PRIMM steps">'+phaseLabels.map((v,i)=>'<li '+(i===c.phase?'aria-current="step"':'')+'>'+bi(v)+'</li>').join('')+'</ol>':'';
 const meta=c.activity?t('Pit Stop · Program '+c.activity+' of 3','小检查 · 第 '+c.activity+' / 3 个程序'):
 c.index?t(en(groupNames[c.group])+' · '+c.index+' of '+c.total,groupNames[c.group][1]+' · '+c.index+' / '+c.total):groupNames[c.group];
 let content='';
 if(c.type==='read')content=reading(c);
 else if(c.type==='focus'||c.type==='phase')content=reflection(c,s);
 else if(c.type==='plenary')content=plenary(c,s);
 else if(c.type==='optional')content='<div class="completion"><div>'+visualPane(t('10 code-tile challenges','10 道代码排序挑战'),'<div class="queued"><span class="tag">'+bi(t('Place','放置'))+'</span><span class="tag">'+bi(t('Order','排序'))+'</span><span class="tag">'+bi(t('Check','检查'))+'</span></div>','target')+row(action(t('Start extension','开始拓展'),'extension')+button(t('Go to plenary','进入总结'),'skip-extension'))+'</div><img src="assets/character-13.png" alt=""></div>';
 else if(c.type==='finish')content='<div class="completion"><div>'+visualPane(t('Minecraft Education','Minecraft 教育版'),'<p>'+bi(t('Look at the board for your teacher’s join code.','看白板上的老师加入码。'))+'</p>','target')+row(action(t('Save or print my lesson PDF','保存或打印学习 PDF'),'pdf'))+'<p class="fine muted">'+bi(t('Choose Save as PDF. If your teacher asks, attach the PDF to the Teams assignment and select Turn in.','选择另存为 PDF。如果老师要求，请把文件上传到 Teams 作业并点击提交。'))+'</p></div><img src="assets/character-9.png" alt=""></div>';
 else content=challenge(c,s)+(c.asset?worked(c.asset):'');
 const mode=modes[c.type];
 $('card').innerHTML='<p class="eyebrow" id="card-meta">'+bi(mode&&!c.activity?t(meta[0]+' · '+mode[0],meta[1]+' · '+mode[1]):meta)+'</p><h1 class="card-title">'+bi(c.title)+'</h1>'+phase+
 callout(t(c.type==='read'?'Look closely':'What to do now',c.type==='read'?'仔细看':'现在要做什么'),c.ask,'goal')+content+
 (c.group==='x'&&c.type!=='optional'?'<div class="fine">'+button(t('Finish extension and go to plenary','结束拓展并进入总结'),'skip-extension')+'</div>':'')+
 '<div id="message" aria-live="polite">'+feedbackMarkup(s.fb,c,s)+'</div>';
 if(reset)$('gate').textContent='';
 nav();
}

function feedbackMarkup(f,c,s){
 if(!f)return '';
 const heads={ok:t('Check passed','检查通过'),hint:t('Look here next','下一步看这里'),error:t('Read the Python feedback','阅读 Python 反馈'),support:t('Reviewed with support','已查看提示')};
 return '<div class="feedback '+f.kind+'" tabindex="-1"><strong>'+bi(heads[f.kind])+'</strong>'+bi(f.words)+
 (c.type==='debug'&&s.pickedFix?'<div class="figure-wrap">'+flow(visualPane(t('Repaired code','修复后的代码'),pre(c.fix)),s.output!==undefined?outcome(s.output,t('New output','新输出'),'output'):visualPane(t('Check it','验证结果'),'<p>'+bi(t('Run to see the result of your edit.','运行看看改动后的结果。'))+'</p>','target'))+
 (!s.done?row(action(t('Run repaired code','运行修复后的代码'),'run-fix')):'')+'</div>':'')+
 (f.reveal?'<div class="fine">'+solution(c,s)+'</div>':'')+
 (!completed(s)&&f.reveal?row(action(t('I’ve reviewed it — continue with support','我已阅读，带着提示继续'),'support')):
 !completed(s)&&(s.tries||0)>=2&&f.kind!=='ok'&&!c.noReveal?row(button(t('See how to fix it','查看修复方法'),'reveal')):'')+'</div>';
}
function updateFeedback(focus){
 $('message').innerHTML=feedbackMarkup(state().fb,current(),state());
 $('gate').textContent='';nav();
 if(focus){const el=$('message').firstElementChild;if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',behavior:'instant'});}}
}
function feedback(kind,words,values={},focus=true,reveal=false){
 patch({...values,fb:{kind,words,reveal}});
 const c=current();
 if(['predict','code','demo'].includes(c.type)){render();if(focus)updateFeedback(true);}
 else updateFeedback(focus);
}
function solution(c,s){
 if(['predict','pick','debug'].includes(c.type))return '<p>'+bi(t('Compare with this choice:','和这个选项比较：'))+'</p><p>'+optionText(c.choices[c.correct])+'</p>';
 if(c.type==='fill')return pre(c.code.replace('□',c.correct));
 if(c.type==='parsons')return pre(c.correct.map(i=>c.choices[i]).join('\n'));
 if(c.type==='code')return pre(s.first&&c.secondModel?c.secondModel:c.model);
 return '';
}
function wrong(c,hint,kind='hint',more={}){
 const s=state();feedback(kind,hint??c.hint??D.standard,{tries:(s.tries||0)+1,...more});
}
function checkResponse(){
 const c=current(),s=state();
 if(!modes[c.type]||c.type==='code'||c.type==='parsons'||busy)return;
 const raw=(s.answer??'').trim(), selected=s.pick;
 if(c.type==='fill'?!raw:selected==null){
   feedback('hint',c.type==='fill'?t('Put something in the marked blank, then check it.','先填写标出的空格，再检查。'):t('Choose one answer, then check it.','先选一个答案，再检查。'));return;
 }
 const plain=v=>v.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").trim();
 const cleaned=plain(raw), target=plain(String(c.correct));
 function canonical(v){return v.replace(/"[^"\n]*"|'[^'\n]*'|\s+/g,x=>/^\s+$/.test(x)?'':x.startsWith("'")?'"'+x.slice(1,-1)+'"':x);}
 const ok=c.type==='fill'?(cleaned===target||(c.literal||c.snippet)&&canonical(cleaned)===canonical(target)):selected===c.correct;
 if(c.noReveal){
   feedback('ok',t('Prediction saved. Run the supplied code next to check it.','预测已保存。下一步运行给出的代码验证。'),{done:true,tries:(s.tries||0)+1});return;
 }
 if(c.type==='debug'&&ok&&c.fix&&!s.done){
   feedback('ok',c.explain,{pickedFix:true,tries:(s.tries||0)+1});return;
 }
 if(ok)feedback('ok',c.explain,{done:true,tries:(s.tries||0)+1});
 else {
   const point=c.wrong?.[c.type==='fill'?cleaned:selected]??c.hint;
   wrong(c,point??(c.type==='predict'?c.explain:D.standard),'hint',c.type==='debug'?{pickedFix:false}:{});
 }
}
let isPython=false;
async function runPython(src){
 if(isPython||!window.Sk)throw Error('Python engine not ready.');
 isPython=true;let out='';
 try{
   Sk.configure({__future__:Sk.python3,execLimit:1400,output:value=>{out+=value;if(out.length>2400)throw Error('Too much output.');},read:file=>{const bundled=Sk.builtinFiles?.files;if(bundled&&Object.hasOwn(bundled,file))return bundled[file];throw Error('Python module not found.');},inputfun:()=>{throw Error('Use a stored value instead of input().');}});
   await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<badge lesson>',false,src,true));
   return out.replace(/\r\n/g,'\n').replace(/\n$/,'');
 }finally{isPython=false;}
}
const norms=v=>v.trimEnd().split('\n').map(l=>l.trimEnd()).join('\n');
function diagnose(ex,src){
 const msg=String(ex); const hit=msg.match(/(?:on|at) line (\d+)/i);
 const label=hit?t('Line '+hit[1]+': ','第 '+hit[1]+' 行：'):t('','');
 let advice;
 if(/^\s*[A-Za-z_]\w*\s*:/m.test(src))advice=t('Use = to store the value. A colon does not assign it.','用等号 = 保存值；冒号不表示赋值。');
 else if(/NameError/.test(msg))advice=t('Check that the variable has a value before print(), and that its spelling matches.','检查 print() 之前是否赋值，变量名拼写是否一致。');
 else if(/[“”‘’]/.test(src))advice=t('Use straight Python quotes. The quote buttons below the editor can help.','用 Python 的直引号，编辑器下方有引号按钮。');
 else if(/SyntaxError|ParseError|TokenError/.test(msg)){
   if(/["']\s*:\s*\w/.test(src))advice=t('The colon belongs inside the quoted label. Outside the quotes, use a comma between the items.','冒号应放在标签的引号内。引号外用逗号分隔两项。');
   else if(/print\s*\([^\n]*["']\s+[A-Za-z_]\w*\s*\)/.test(src))advice=D.sep;
   else advice=t('Check matching quotes, then the round brackets. If there are two items in print(), check for a comma between them.','先检查引号配对，再检查圆括号。若 print() 中有两项，检查中间有没有逗号。');
 }else if(/input|Import|too much|TimeLimit/i.test(msg))advice=t('Keep this a short assignment-and-print program. No input or imports are needed.','用简短的赋值和 print 指令即可，不需要 input 或导入。');
 else advice=t('Read the error in Output, then check the first line it points to.','读输出里的错误，再检查它指出的第一行。');
 return [label[0]+advice[0],label[1]+advice[1]];
}
function withoutStrings(src){return src.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,'""');}
const linesOfPrint=src=>src.split('\n').filter(l=>/^\s*print\s*\(/.test(l)).map(l=>l.trim()).join('\n');
function evidence(src){
 const names=[...src.matchAll(/^\s*([A-Za-z_]\w*)\s*=(?!=)/gm)].map(m=>m[1]);
 const prints=linesOfPrint(src).split('\n').filter(Boolean);
 const used=prints.map(l=>names.filter(n=>new RegExp('\\b'+n+'\\b').test(withoutStrings(l).replace(/^\s*print\s*\(/,''))));
 return {names,prints,used,unique:new Set(used.flat()),two:prints.some((l,i)=>used[i].length&&/print\s*\(\s*""\s*,/.test(withoutStrings(l)))};
}
function outputHint(c,out,src,target){
 if(!out)return t('There is no output to compare yet. Is there a print() line?','还没有可比较的输出。有没有 print() 指令？');
 const got=out.split('\n'), want=target.split('\n');
 if(got.length!==want.length)return t('Compare the number of lines. Two separate print() instructions usually make two lines.','比较行数。两条单独的 print() 指令通常会产生两行。');
 if(/:\s*[,，]/.test(out))return t('You can see an extra comma in the output. Check whether you put it inside the label’s quotes.','输出里多了逗号。检查它是否写在标签的引号内。');
 if(c.separator&&want.some((l,i)=>l.includes(':')&&!got[i].includes(':')))return t('The target includes a colon in the label. Keep that colon inside the quoted text.','目标标签含有冒号。请把冒号留在带引号的文字里。');
 const names=evidence(src).names;
 if(names.some(n=>new RegExp('["\']'+n+'["\']').test(linesOfPrint(src))))return D.lookup;
 const first=want.findIndex((line,i)=>line!==got[i]);
 return t('Compare output line '+(first+1)+' with the target. Check the label first, then the stored value.','对照目标的第 '+(first+1)+' 行。先检查标签，再检查保存的值。');
}
async function execute(kind){
 if(busy)return;
 const c=current(),s=state(),parsons=kind==='parsons',fix=kind==='fix';
 const placed=s.placed||[];
 if(fix&&!s.pickedFix)return;
 const src=parsons?placed.map(i=>c.choices[i]).join('\n'):fix?c.fix:c.type==='demo'?c.code:$('source')?.value??'';
 if(parsons&&placed.length!==c.correct.length){
   feedback('hint',t('Place exactly '+c.correct.length+' lines before checking. Your placed lines will stay here.','请放置正好 '+c.correct.length+' 行再检查。已放置的代码会保留。'));return;
 }
 if(!src.trim()){feedback('hint',t('Type or edit some code before running it.','请先输入或修改代码，再运行。'));return;}
 busy=true;frozen=true;nav();
 for(const b of $('card').querySelectorAll('button'))b.disabled=true;
 const editor=$('source');if(editor)editor.readOnly=true;
 let out,err;
 try{out=await runPython(src)}catch(e){err=e}
 busy=false;frozen=false;
 if(!p||current().id!==c.id)return;
 const second=c.second&&s.first, target=second?c.second:c.out;
 const data=parsons?{orderedSource:src,output:err?String(err):out}:{source:src,output:err?String(err):out};
 if(fix){
   if(err||norms(out)!==norms(c.out)){wrong(c,err?diagnose(err,src):outputHint(c,out,src,c.out),err?'error':'hint',data);render();updateFeedback(true);return;}
   feedback('ok',t('Your edit works. The new output matches the target.','修复成功。新输出与目标一致。'),{...data,done:true});render();updateFeedback(true);return;
 }
 if(err){wrong(c,diagnose(err,src),'error',data);if(parsons){render();updateFeedback(true);}return;}
 if(c.type==='demo'){feedback('ok',c.explain,{...data,done:true,tries:(s.tries||0)+1});return;}
 const accepted=second?[target]:c.accepted||[target];
 if(!accepted.some(v=>norms(out)===norms(v))){
   wrong(c,parsons?t('The code ran. Compare the first output line that differs. Which assignment was most recent before its print()?','代码能运行。找出第一处不一样的输出，检查对应 print() 前最近的赋值。'):outputHint(c,out,src,target),'hint',data);
   if(parsons){render();updateFeedback(true);}return;
 }
 if(parsons){feedback('ok',c.explain,{...data,done:true,tries:(s.tries||0)+1});render();updateFeedback(true);return;}
 const e=evidence(src);
 if(c.lookup&&!e.unique.size){wrong(c,t('The output matches. Now store the value in a variable and use its unquoted name in print().','输出正确。接下来把值存到变量里，在 print() 中使用不带引号的变量名。'),'hint',data);return;}
 if(c.distinct&&e.unique.size<c.distinct){wrong(c,t('The output matches. Use two different stored values, one for each line.','输出正确。请使用两个不同的变量，每行用一个。'),'hint',data);return;}
 if(c.separator&&!e.two){wrong(c,t('The output matches. Practise the two-item form: a quoted label, a comma, then the variable name.','输出正确。请练习两项写法：带引号的标签、逗号、不带引号的变量名。'),'hint',data);return;}
 if(c.number!==undefined&&!new RegExp('^\\s*[A-Za-z_]\\w*\\s*=\\s*'+c.number+'\\s*(?:#.*)?$','m').test(src)){
   wrong(c,t('The output matches. Store '+c.number+' as a number: leave its value unquoted.','输出正确。把 '+c.number+' 作为数字保存，不要给数字加引号。'),'hint',data);return;
 }
 if(c.reuse&&!e.names.some(n=>e.names.filter(x=>x===n).length>=2&&e.used.filter(x=>x.includes(n)).length>=2)){
   wrong(c,t('The output matches. Store both values under the same name at different times.','输出正确。请在不同时间把两个值存到同一个变量名下。'),'hint',data);return;
 }
 if((c.preserve||second)&&linesOfPrint(src)!==linesOfPrint(c.preserve||s.first.source)){
   wrong(c,t('Your result matches, but a print line changed. Restore it and edit the assignment instead.','输出正确，但 print 指令变了。恢复该指令，只改赋值。'),'hint',data);return;
 }
 if(c.second&&!second){feedback('ok',t('First run matched. Now change the stored value and test the second target.','第一次运行正确。现在改保存的值，再检查第二个目标。'),{...data,tries:(s.tries||0)+1,first:{source:src,output:out}});return;}
 feedback('ok',c.explain,{...data,tries:(s.tries||0)+1,done:true});
}
function reflect(){
 const c=current(),s=state(),picking=c.type!=='plenary';
 if(picking&&s.pick==null){feedback('hint',t('Choose a statement before saving your response.','先选择一个陈述，再保存。'));return;}
 if(!s.note?.trim()){feedback('hint',t('Add a short reason or example. You may write in English or Mandarin.','写一个简短理由或例子。可以用英文或中文。'));return;}
 feedback('ok',c.type==='plenary'?t('Explanation saved. Use the keywords to explain it aloud if asked.','解释已保存。如老师提问，可用关键词口头说明。'):t('Reflection saved. Keep this focus in mind on the next card.','反思已保存。做下一张卡时记住这个目标。'),{done:true});
}
function printPDF(){
 if(!p)return;
 const h=(c,s)=>{
   if(!s)return '';
   const answer=s.note??s.source??s.orderedSource??s.answer??(s.pick!=null?en(c.choices?.[s.pick]??(c.type==='focus'?focusOptions:phaseOptions)[s.pick]?.[0]):'');
   if(!answer&&!completed(s))return '';
   return '<section><h2>'+esc(en(groupNames[c.group])+(c.index?' '+c.index:'')+' — '+en(c.title))+'</h2><p>'+esc(s.done?'Checked / saved':s.support?'Reviewed with support':'In progress')+'</p>'+pre(answer||'Completed')+
    (s.output!==undefined?'<p>Output</p>'+pre(s.output||'No output'):'')+'</section>';
 };
 $('printout').innerHTML='<h1>Badge Maker Studio</h1><p>'+esc(p.name)+' · '+esc(p.form)+'</p><p>Python signs, punctuation and variables</p>'+
 path.map(c=>h(c,p.cards[c.id])).join('');
 $('printout').hidden=false;
 const old=document.title;document.title='Badge Maker Studio - '+p.name+' - '+p.form;window.print();document.title=old;
}
$('pdf').onclick=printPDF;
document.addEventListener('input',e=>{
 if(!p||frozen)return;
 if(e.target.id==='answer')patch({answer:e.target.value});
 if(e.target.id==='source')patch({source:e.target.value});
 if(e.target.id==='reflection')patch({note:e.target.value});
});
document.addEventListener('keydown',e=>{
 if(!p||e.isComposing||e.key!=='Enter')return;
 if(e.target.id==='answer'){e.preventDefault();checkResponse()}
 if(e.target.id==='source'&&(e.ctrlKey||e.metaKey)){e.preventDefault();execute('run')}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||!p||busy)return;
 const {action:a,value:v}=b.dataset, c=current(),s=state(),i=+v;
 if(a==='choose'){
   patch({pick:i});
   if(c.type==='phase'||c.type==='focus'){render(false);$('reflection').focus({preventScroll:true});}
   else for(const x of $('card').querySelectorAll('[data-action=choose]'))x.setAttribute('aria-pressed',String(x===b));
 }else if(a==='check'){c.type==='parsons'?execute('parsons'):checkResponse();}
 else if(a==='chip'){
   $('answer').value=v;patch({answer:v});$('answer').focus({preventScroll:true});
   for(const x of $('card').querySelectorAll('[data-action=chip]'))x.setAttribute('aria-pressed',String(x===b));
 }else if(a==='hint'){
   const hint=c.hint??(c.type==='predict'?t('Look for print(). Decide whether each item is text or an unquoted name.','找出 print()；判断每项是文字还是不带引号的变量名。'):c.type==='parsons'?t('Find the first target line. Put the needed assignment before its print call.','先找目标第一行。把需要的赋值写在对应的 print 之前。'):D.standard);
   feedback('hint',hint);
 }else if(a==='reveal'){feedback('hint',t('Compare this example with your own attempt. What would you change?','把这个示例与你的作答比较。你会改哪一处？'),{},true,true);}
 else if(a==='support'){feedback('support',t('Keep one thing from the feedback in mind. You can move to the next card now.','记住反馈中的一点。现在可以进入下一张卡。'),{support:true});}
 else if(a==='place'||a==='up'||a==='down'||a==='remove'){
   const placed=[...(s.placed||[])];
   if(a==='place'&&!placed.includes(i))placed.push(i);
   else if(a==='remove')placed.splice(i,1);
   else if(a==='up'&&i>0)[placed[i-1],placed[i]]=[placed[i],placed[i-1]];
   else if(a==='down'&&i<placed.length-1)[placed[i],placed[i+1]]=[placed[i+1],placed[i]];
   patch({placed});render(false);
   const focus=a==='place'?$('card').querySelector('[data-action=place]'):$('card').querySelector('[data-action='+a+'][data-value="'+Math.max(0,i+(a==='up'?-1:a==='down'?1:0))+'"]:not(:disabled)');
   (focus||$('card').querySelector('[data-action=check]'))?.focus({preventScroll:true});
 }else if(a==='token'){
   const ed=$('source');ed.setRangeText(v,ed.selectionStart,ed.selectionEnd,'end');patch({source:ed.value});ed.focus({preventScroll:true});
 }else if(a==='run')execute('run');
 else if(a==='run-fix')execute('fix');
 else if(a==='reflect')reflect();
 else if(a==='extension'&&c.id==='extension-start')go(p.at+1);
 else if(a==='skip-extension'&&c.group==='x')go(endIndex);
 else if(a==='pdf')printPDF();
});
config();
})();
