'use strict';
const $=s=>document.querySelector(s), page=$('#page'),modal=$('#modal'), KEY='y7-club-studio-v1';
const starter='club = "Chess"\nprint(club)';
const initial=()=>({step:0,zh:false,accent:'ink',bg:'white',gradient:false,answers:['','',''],draft:[starter,''],out:['',''],ran:[false,false],pick:'',exit:'',finished:false});
let s=initial(),stored=true;try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{stored=false}
s.step=Math.min(9,Math.max(0,Number(s.step)||0));let warned=false, busy=false;
const en=(a,b)=>s.zh?a+' / '+b:a;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=(a,b)=>esc(a)+(s.zh?'<span class="zh" lang="zh-Hans">'+esc(b)+'</span>':'');
const B=(id,a,b,cl='')=>'<button id="'+id+'" class="'+cl+'">'+bi(a,b)+'</button>';
const note=(a,b)=>'<div class="note">'+bi(a,b)+'</div>';
const paragraph=(a,b)=>'<p>'+bi(a,b)+'</p>';
function persist(){try{localStorage.setItem(KEY,JSON.stringify(s));stored=true}catch{stored=false}$('#saved').textContent=stored?en('Saved on this device','已保存在此设备'):en('Not saved: download your work','未保存：请下载你的学习记录')}
const visuals=['01-find-your-feedback','02-my-own-words','03-how-the-sign-works','04-edit-run-look','05-quotes-or-variable','06-two-line-sign'];
const descriptions=[['A fictional report points to Strengths first and Area for improvement second.','示例报告标出优点和改进方向。'],['Alex can find cells, needs help picking symbols, and wants to talk through the calculation.','Alex 会找到单元格，需要帮助选择符号，想先说出计算方法。'],['club stores Chess. The output shows Chess.','变量 club 保存 Chess。输出区显示 Chess。'],['Change the word on line one, press Run, and check the output below.','修改第一行的单词，点击运行，然后查看下面的结果。'],['With quotes the output is club; without quotes it is the stored value Music.','加引号时显示 club，不加引号时显示保存的值 Music。'],['The starter sign has one line. The goal sign shows a club and a day on separate lines.','起始招牌只有一行。目标招牌分两行显示社团和日期。']];
const src=i=>'assets/'+visuals[i]+'.png';
const img=(i)=>'<button class="fig" data-img="'+i+'"><span class="crop"><img src="'+src(i)+'" alt="'+esc(en(...descriptions[i]))+'"></span><span class="figcap">'+bi('View the full visual','放大查看')+'</span></button>';
const guide=(i,a='See a worked example',b='查看示例')=>'<details><summary>'+bi(a,b)+'</summary>'+img(i)+'</details>';
const stages=[['Report reflection','报告反思'],['Report reflection','报告反思'],['Report reflection','报告反思'],['Report reflection','报告反思'],['Meet a variable','认识变量'],['Python practice','Python 练习'],['Python practice','Python 练习'],['Learning pit stop','学习小检查'],['Extra challenge','拓展挑战'],['Plenary','课堂小结']];
const heads=[
 ['Find your two comments','找到老师的两条评语','Open your own report in Teams. Read “Strengths” first, then “Area for improvement”.','在 Teams 打开自己的报告。先读优点，再读改进方向。'],
 ['What can you do now?','你现在会做什么？','Think about one thing you can do. Use your own words.','想一想自己会做的一件事，用自己的话来写。'],
 ['Where do you get stuck?','你在哪里遇到困难？','Choose one part you would like to practise. A few words are enough.','选一个你想练习的地方。用几个词回答就可以。'],
 ['What would help you?','什么能帮助你？','Think about how you would like to practise that skill next time.','想一想：下次你想怎样练习这个技能？'],
 ['Meet your club sign','认识你的社团招牌','A variable has a name and stores a value. Look at the two lines below.','变量有名字，可以保存一个值。看看下面这两行代码。'],
 ['Run your first sign','运行你的第一个招牌','Leave the code as it is. Press Run, then look in Output. What word does Python show?','先不要修改代码。点击运行，然后查看输出。Python 显示了哪个词？'],
 ['Make the sign yours','制作自己的招牌','On line 1, change the club name inside the quotes. Leave line 2 alone. Press Run again.','在第一行修改引号里的社团名称。不要改第二行。再次点击运行。'],
 ['Quotes or no quotes?','加不加引号？','The variable club stores Music. Which line will show Music on the sign?','变量 club 保存了 Music。哪一行会在招牌上显示 Music？'],
 ['Give your sign a second line','让招牌显示第二行','Add a variable named meeting_day. Give it a day, then print that variable on a new line.','添加一个名为 meeting_day 的变量，让它保存一个星期几，再另起一行打印它。'],
 ['What stays the same?','哪一行保持不变？','To change the club on this sign, which line would you edit?','要修改招牌上的社团名称，你会更改哪一行？']];
const refs=[['I can…','我会……'],['I get stuck when…','当……时，我会遇到困难。'],['It would help me to…','我希望能……']];
function skin(){document.body.dataset.accent=s.accent;document.body.dataset.bg=s.bg;document.body.classList.toggle('gradient',!!s.gradient)}
function reflection(i){return reflectionPanel(i)}
function editor(i){
 if(i===1&&!s.draft[1])s.draft[1]=s.draft[0]||starter;
 return '<div class="editor"><label for="code">'+bi('Code · Edit here','代码 · 在这里修改')+'</label><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="'+(i?5:3)+'" maxlength="2500">'+esc(s.draft[i])+'</textarea><div class="actions">'+B('run','▶  Run','运行','primary')+(s.step===6?B('selectword','Select the club name','选中社团名称'):'')+'</div><div class="output"><strong>'+bi('Output · Look here','输出 · 在这里查看')+'</strong><pre id="out" aria-live="polite">'+esc(s.ran[i]?s.out[i]:en('Press Run to see your sign.','点击运行，查看你的招牌。'))+'</pre></div><div id="codehelp" class="msg" role="status"></div></div>'}
function options(exit){const vals=exit?['club = "Chess"','print(club)']:['print("club")','print(club)'];const pick=exit?s.exit:s.pick;
 return '<div class="example">'+(exit?'1   club = "Chess"\n2   print(club)':'club = "Music"')+'</div><div class="choices">'+vals.map((v,i)=>'<button class="'+(pick===String(i)?'chosen':'')+'" aria-pressed="'+(pick===String(i))+'" data-answer="'+i+'">'+(exit?(i+1)+' · ':'')+'<code>'+esc(v)+'</code></button>').join('')+'</div>'+(pick!==''?note(...(exit?(pick==='0'?['Yes. Change the stored name on line 1. Line 2 still shows whatever club stores.','对。改第一行保存的名字。第二行仍会显示 club 保存的值。']:['Line 2 shows the value. Look at line 1: which word is stored there? Try again.','第二行显示变量的值。看看第一行：那里保存了哪个词？再试一次。']):(pick==='1'?['Yes. Without quotes, Python looks up club and shows Music.','对。不加引号，Python 会查找 club 并显示 Music。']:['With quotes, Python shows the letters c-l-u-b. Which line asks for the stored value? Try again.','加引号会显示单词 club。哪一行会查找变量保存的值？再试一次。'])))+(exit?'':guide(4,'Compare the two outputs','比较两种输出')):'')}
function summary(){return '<h2>'+bi('Your reflection is ready','你的反思已完成')+'</h2><div class="answers">'+s.answers.map((v,i)=>'<p><b>'+bi(heads[i+1][0],heads[i+1][1])+'</b><br>'+esc(v||en('Not answered','未填写'))+'</p>').join('')+'</div>'+paragraph('Your work stays in this browser. Download a copy if you want to keep it or share it with your teacher.','学习记录保存在此浏览器中。如果想保留或分享给老师，可以下载副本。')+B('download','Download my work','下载我的学习记录')+' '+B('reset','Start a fresh copy','重新开始')}
function render(focus=false){skin();const i=s.step,h=heads[i];$('#counter').textContent=en('Step '+(i+1)+' of 10','第 '+(i+1)+' 步，共 10 步');$('#stage').textContent=en(...stages[i]);$('#bar').style.width=(i+1)*10+'%';$('#language').textContent=s.zh?'English only':'English + 中文';$('#language').setAttribute('aria-pressed',s.zh);$('#look').textContent=en('Appearance','外观');
 let inner=i===0?note('In Teams, open Y7T Computer Science, then your private channel with your name. Open your individual Term 1 report. Scroll past the grades and topic colours to the two comments near the bottom. No report? Use one piece of your own classwork.','在 Teams 打开 Y7T Computer Science，再进入以你名字命名的私人频道。打开自己的第一学期报告。往下滑过成绩和主题颜色，找到页面下方的两条评语。如果没有报告，就参考自己的一项课堂作业。')+img(0)+note('This is Alex’s example, not your result. If you do not have a report, think of a recent piece of classwork instead.','这是 Alex 的示例，不是你的成绩。如果没有报告，想想你最近完成的一项课堂作业。'):i<=3?reflection(i-1):i===4?img(2)+note('Read it aloud: “Store Chess under the name club. Then show what club stores.”','读一读：“把 Chess 存入名为 club 的变量，然后显示 club 保存的值。”'):i===5?editor(0):i===6?editor(0)+guide(3,'Show me where to edit','告诉我在哪里修改')+B('demo','Watch the edit and run demo','观看修改和运行示范'):i===7?options(false):i===8?editor(1)+guide(5,'See the goal sign','查看目标招牌')+paragraph('You can go straight to the plenary if you are still practising the first sign.','如果你还在练习第一个招牌，可以直接进入课堂小结。'):options(true)+(s.finished?summary():'');
 page.innerHTML='<div class="eyebrow">'+bi(...stages[i])+'</div><h1 tabindex="-1">'+bi(h[0],h[1])+'</h1><p class="lead">'+bi(h[2],h[3])+'</p>'+inner+'<div class="msg" id="forwardmsg" role="status"></div>';
 $('#back').disabled=i===0;$('#back').textContent=en('Back','上一步');$('#next').hidden=i===9&&s.finished;$('#next').textContent=i===0?en('Start my reflection','开始反思'):i===9?en('Finish lesson','结束本课'):i===8?en('Go to plenary','进入课堂小结'):en('Next','下一步');persist();if(i>=1&&i<=3)refreshReflection(i-1);if(focus){page.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)}}
function openBox(content){$('#modalBody').innerHTML=content;$('#close').textContent=en('Close','关闭');modal.showModal()}
function settings(){const sel=(id,items,val)=>'<select id="'+id+'">'+items.map(([k,a,b])=>'<option value="'+k+'" '+(val===k?'selected':'')+'>'+en(a,b)+'</option>').join('')+'</select>';
 openBox('<div class="settings"><h2>'+bi('Make it yours','选择你的外观')+'</h2><label for="accent">'+bi('Buttons and highlights','按钮和重点颜色')+'</label>'+sel('accent',[['ink','Black ink','黑色'],['ocean','Ocean blue','海蓝'],['berry','Berry pink','莓红'],['forest','Forest green','森林绿']],s.accent)+'<label for="bg">'+bi('Page background','页面背景')+'</label>'+sel('bg',[['white','Pure white','纯白'],['sky','Sky','天空蓝'],['peach','Peach','蜜桃色'],['mint','Mint','薄荷绿']],s.bg)+'<label><input type="checkbox" id="motion" '+(s.gradient?'checked':'')+'> '+bi('Moving gradient background','动态渐变背景')+'</label>'+paragraph('Reduced motion on your device keeps the gradient still.','如果设备启用了减弱动态效果，渐变背景将保持静止。')+'</div>')}
function nextStep(){const i=s.step;let missing=i===5&&!s.ran[0]?en('Try Run first. You can also continue.','先试试运行，也可以继续。'):i===7&&s.pick===''||i===9&&s.exit===''?en('Choose a line to test your idea, or continue.','选择一行来验证想法，也可以继续。'):'';
 if(missing&&!warned){warned=true;$('#forwardmsg').textContent=missing;$('#next').textContent=en('Continue anyway','直接继续');return}
 warned=false;if(i<9)s.step++;else s.finished=true;render(true);if(s.finished&&s.step===9)$('#download')?.scrollIntoView({block:'nearest'})}
// Restrict this local Python studio to the two language features taught today.
const atom=String.raw`(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[A-Za-z_][A-Za-z_0-9]*|[+-]?\d+(?:\.\d+)?)`;
const assignment=new RegExp('^[A-Za-z_][A-Za-z_0-9]*\\s*=\\s*'+atom+'\\s*$');
const printLine=new RegExp('^print\\s*\\(\\s*(?:'+atom+'(?:\\s*,\\s*'+atom+')*)?\\s*\\)\\s*$');
async function execute(){if(busy)return;const i=s.step===8?1:0, raw=s.draft[i],msg=$('#codehelp'),out=$('#out');if(!out)return;const lines=raw.split('\n');const fail=(a,b)=>{msg.textContent=en(a,b);};
 if(!raw.trim())return fail('Write a line of code first.','先写一行代码。');
 for(let j=0;j<lines.length;j++){let l=lines[j].trim();if(!l||l.startsWith('#'))continue;
 if(!(assignment.test(l)||printLine.test(l)))return fail('Check line '+(j+1)+': use name = "text" or print(name). Check both quotes and brackets.','检查第 '+(j+1)+' 行：使用 name = "text" 或 print(name)，检查引号和括号是否成对。')}
 busy=true;$('#run').disabled=true;try{let result='';Sk.configure({__future__:Sk.python3,output:v=>{result+=v}});await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<studio>',false,raw,true));s.out[i]=result.replace(/\n$/,'');s.ran[i]=true;out.textContent=s.out[i]||en('(No output)','（没有输出）');msg.textContent=!result?en('You stored a value. Add print with the variable name to show it.','你已保存一个值。用 print 和变量名来显示它。'):s.step===6&&raw.trim()===starter?en('It runs. Now change Chess to your own club and run again.','运行成功。现在把 Chess 换成自己的社团名称，再次运行。'):en('Run complete. Compare the output with your prediction.','运行完成。比较输出和你的预测。');persist()}catch(e){let j=e.traceback?.[0]?.lineno||1;fail('Check line '+j+'. Use the same variable name on both lines. Put quotes around text, not around the variable name.','检查第 '+j+' 行。两处变量名应相同。文字要加引号，变量名不要加引号。')}finally{busy=false;if($('#run'))$('#run').disabled=false}}
$('#next').onclick=nextStep;$('#back').onclick=()=>{warned=false;if(s.step)s.step--;render(true)};
$('#language').onclick=()=>{s.zh=!s.zh;render()};$('#look').onclick=settings;$('#close').onclick=()=>modal.close();
modal.addEventListener('close',()=>{$('#modalBody').replaceChildren()});
modal.addEventListener('change',e=>{if(e.target.id==='motion')s.gradient=e.target.checked;else if(['accent','bg'].includes(e.target.id))s[e.target.id]=e.target.value;skin();persist()});
page.addEventListener('input',e=>{if(e.target.id==='words'){s.answers[s.step-1]=e.target.value;refreshReflection(s.step-1);$('#selfcheck').textContent='';}if(e.target.id==='code'){s.draft[s.step===8?1:0]=e.target.value;$('#codehelp').textContent=en('Changed code. Press Run to update the output.','代码已修改。点击运行以更新输出。')}persist()});
page.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.img!==undefined){const i=Number(b.dataset.img);openBox('<img class="fullimg" src="'+src(i)+'" alt="'+esc(en(...descriptions[i]))+'">');return}
 if(b.dataset.answer!==undefined){if(s.step===7)s.pick=b.dataset.answer;else s.exit=b.dataset.answer;render();return}
 if(b.id==='checkSentence'){const i=s.step-1;$('#selfcheck').innerHTML=bi(...(s.answers[i].trim()?reflectionCards[i].check:reflectionCards[i].cue));return} if(b.id==='run')execute();
 if(b.id==='selectword'){const area=$('#code'),m=area.value.match(/^[^\n=]+=\s*(["'])([^"'\n]*)\1/);area.focus();if(m){const p=m[0].indexOf(m[1])+1;area.setSelectionRange(p,p+m[2].length)}}
 if(b.id==='demo')openBox('<img class="fullimg" src="assets/04-edit-run-look-demo.gif" alt="'+esc(en(...descriptions[3]))+'">');
 if(b.id==='download'){const text=['Club Sign Studio / 社团招牌',...s.answers.map((v,i)=>heads[i+1][0]+' / '+heads[i+1][1]+'\n'+(v||'—')),'My sign / 我的招牌\n'+s.draft[0],...(s.draft[1]?['Extra challenge / 拓展挑战\n'+s.draft[1]]:[])].join('\n\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='my-club-sign-reflection.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
 if(b.id==='reset'&&confirm(en('Clear the saved work on this device and start again? Download first if you want to keep it.','清除此设备上保存的记录并重新开始？如需保留，请先下载。'))){s=initial();render(true)}});
render();
