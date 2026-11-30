'use strict';
const main=document.querySelector('#main'),langSelect=document.querySelector('#language'),helpBtn=document.querySelector('#help'),key='space-museum-practical:1';
const fresh=()=>({page:-1,lang:'both',v:{},done:false});
let s=fresh(),persistent=true;
try{const stored=JSON.parse(localStorage.getItem(key)||'null');if(stored&&stored.v&&typeof stored.v==='object'&&!Array.isArray(stored.v)&&Number.isInteger(stored.page))s={...fresh(),...stored};}catch{persistent=false}
let requested=new URLSearchParams(location.search).get('lang');if(['zh','en','both'].includes(requested))s.lang=requested;if(!['zh','en','both'].includes(s.lang))s.lang='both';
let media=0,imgLanguage='',showHelp=false,confirmClear=false,replay=false,fileError=null,storageNotice=false;
const v=s.v;const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const langText=p=>s.lang==='zh'?p[1]:s.lang==='en'?p[0]:p.join(' / ');
function L(pair){return (s.lang==='zh'?'':`<span lang="en">${esc(pair[0])}</span>`)+(s.lang==='en'?'':`<span lang="zh-Hans">${esc(pair[1])}</span>`)}
const t=(e,c)=>L(P(e,c)), now=i=>s.page===i;
function store(){try{localStorage.setItem(key,JSON.stringify(s));}catch{persistent=false}}
const selectedDesign=()=>['timing','sign'].includes(v.design);
// Named keys keep old four-result checklists from being mistaken for new rubric results.
const checks=[
 ['count',P('Count','计数'),P('Restart the simulator. Does it show 0? Press A twice. Do you see 1, then 2?','重新启动模拟器。屏幕显示 0 吗？按两次 A，是不是先显示 1，再显示 2？')],
 ['reset',P('Reset','清零'),P('While it shows 2, press B. Do you see 0? Press A once. Does the new group start at 1?','显示 2 时按 B。屏幕回到 0 了吗？再按一次 A，新的一组是不是从 1 开始？')],
 ['limit',P('When to warn','什么时候提醒'),P('Keep pressing A. At 7, do you see only the number? At 8 and again at 9, does the warning appear?','继续按 A。到 7 人时是不是只显示数字？到 8 人和 9 人时，是不是都有提醒？')],
 ['flash',P('Three flashes','闪三次'),P('Watch the warning at 9. Does the picture flash three times, going dark in between, then show 9 again?','留意 9 人时的提醒。图案是不是闪了三次，每次之间都熄灭，最后又显示 9？')],
 ['design',P('My design','我的设计'),()=>v.design==='timing'?P('Start a new group with B. Count up to 8 again. Does your warning stay lit longer than it stays dark?','按 B 开始新的一组，再数到 8。你设计的提醒是不是亮的时间比灭的时间长？'):P('Start a new group with B. Count up to 8 again. Do you see the LED sign you drew?','按 B 开始新的一组，再数到 8。你画的 LED 提醒图案出现了吗？')]
];
const resultFor=([id])=>v['rubric:'+id];
const promptFor=row=>typeof row[2]==='function'?row[2]():row[2];
function passed(i){if(i<2)return v['q'+i]===cards[i].correct;
 if(i===2)return v.launched===true&&v.workspace===true;
 if(i>=3&&i<=6)return (i!==6||selectedDesign())&&['ok','retried'].includes(v['test'+i]);
 if(i===7)return checks.every(row=>['yes','no'].includes(resultFor(row)))&&(!checks.some(row=>resultFor(row)==='no')||v.rubricRetry===true);
 if(i===8)return typeof v.file==='string'&&/\.hex$/i.test(v.file);return v.handin===true;}
function maxPage(){for(let i=0;i<10;i++)if(!passed(i))return i;return 9}
s.page=Math.max(-1,Math.min(s.page,maxPage()));if(!passed(9)||maxPage()<9)s.done=false;
const btn=(act,val,label,opt='')=>`<button type="button" data-action="${act}" data-val="${esc(val)}" ${opt}>${label}</button>`;
const pick=(act,val,p,sel=false,disabled=false)=>btn(act,val,L(p),`class="pick" aria-pressed="${sel}" ${disabled?'disabled':''}`);
function speak(p){let n=document.querySelector('#announce');n.textContent=langText(p)}
function scrollTop(){main.focus({preventScroll:true});window.scrollTo(0,0)}
function go(n){if(n>maxPage()||n>9||n< -1)return;s.page=n;s.done=false;media=0;imgLanguage='';replay=false;fileError=null;confirmClear=false;store();draw();scrollTop()}
const paired=()=>v.workMode==='pair';
function modes(){return `<div class="choices" role="group" aria-label="${esc(langText(P('How will you work?','你打算怎样完成任务？')))}">${pick('mode','solo',P('On my own','独立完成'),v.workMode==='solo')}${pick('mode','pair',P('With a partner','和同伴一起'),paired())}</div>`}
function partnerNote(i){
 const n={2:P('One person builds the counter. The other predicts what A and B will do, then tests them.','一人拼计数器积木，另一人预测按 A 和 B 会怎样，再动手测试。'),5:P('Swap jobs now. The new builder makes the warning. The tester checks what happens at 8.','现在交换任务。刚才测试的同学来拼提醒积木，另一位观察到 8 人时会发生什么。'),7:P('Take turns: one presses the buttons, the other compares the screen with the five checks.','轮流来：一人按按钮，另一人对照五项检查观察屏幕。'),9:P('Each partner shows one thing they built or tested. Follow the assignment instructions in your own Teams account.','每人演示一项自己拼过或测试过的功能。交作业时，请看自己 Teams 账号里的作业要求。')}[i];
 return paired()&&n?`<p class="tip"><strong>${t('Partner task','同伴任务')}</strong>${L(n)}</p>`:'';
}
function showTeacher(){return `<section class="tip"><h3>${t('Show me your counter','向老师展示计数器')}</h3><p>${t('Got a board? Connect it to the computer with a USB data cable. Copy your saved .hex from Downloads onto the MICROBIT drive. Keep it plugged in until the light on the back stops flashing.','有开发板吗？用 USB 数据线把它连到电脑。把“下载”中的 .hex 文件复制到名为 MICROBIT 的盘里。等背面的灯停止闪烁，不要拔线。')}</p><p>${t('Get to 7 and stop. Raise your hand and say, “Mr David, my counter is ready to show.” When I come over, show me visitor 8, then press B and A. No board? Show me the simulator.','数到 7 就停下。举手说：“David 老师，我准备好展示了。”等我过来，演示第 8 位参观者到来时的提醒，再按 B 和 A。没有开发板就用模拟器展示。')}</p></section>`}
function welcome(){return `<div class="welcome"><section><p class="eyebrow">${t('Year 6  /  micro:bit practical','六年级  /  micro:bit 编程测试')}</p><h1>${t('Space Museum','太空博物馆')}</h1><p class="lead">${t('Build a visitor counter that warns the guide when the eighth visitor arrives.','做一个参观人数计数器，在第 8 位参观者到来时提醒讲解员。')}</p><div class="route">${t('Your build missions: count visitors, reset, set a limit, flash a warning, design your signal. Each mission walks you through the blocks.','你的编程任务：计数、清零、设定人数限制、让提醒闪烁、设计自己的信号。每个任务都会一步一步带你拼积木。')}</div><h2>${t("How will you work?","你打算怎样完成任务？")}</h2>${modes()}<p>${paired()?t("One builds while one tests. You will swap jobs.","一人拼积木，一人测试，中途交换。"):t("Choose a way to work. The challenge is the same either way.","请选择学习方式。两种方式的挑战相同。")}</p><button class="primary" data-action="begin" ${v.workMode?"":"disabled"}>${t('Start the mission','开始任务')}</button><p class="fine">${t('Work in your own project. No printing, screenshots or written reflections.','在自己的项目中完成。不用打印、截图或写感想。')}</p></section><aside class="cover"><div class="coverbar">SPACE MUSEUM <span>LAB / 06</span></div><img src="assets/board.png" alt="micro:bit"><div class="coverbar">${t('Entrance counter','入口计数器')}</div></aside></div>`}
function guide(){const rows=[
 ['New Project / Create','Start a project / confirm its name.','新建项目 / 确认名称并创建项目。'],
 ['Input / on button pressed','Choose what happens when A or B is pressed.','输入 / 当按钮被按下：决定按 A 或 B 时做什么。'],
 ['Variables / set / change','Store a number / replace it / add to it.','变量 / 设为 / 增加：记住一个数、换成新值、或在原数上加。'],
 ['Basic / show number / show leds','Display a number or draw a picture.','基本 / 显示数字 / 显示点阵图案：点小格就能画图。'],
 ['Logic / if … else / ≥','Choose a path / greater than or equal to.','逻辑 / 如果…否则 / 大于或等于：根据条件选一条路。'],
 ['Loops / repeat / pause (ms)','Repeat a group of blocks. Pause waits; 1000 ms is one second.','循环 / 重复 / 暂停（毫秒）：把积木重复运行。1000 毫秒就是 1 秒。'],
 ['Save / Downloads / .hex','Save the project file and find it in Downloads.','保存 / 下载文件夹 / .hex：把项目存成文件，再到“下载”里找。'],
 ['Attach / Turn in / Turned in','Add the file / send it / check it was handed in.','添加附件 / 提交 / 已提交：先选文件，再提交，最后看确认提示。']];
return `<section class="guide"><p class="eyebrow">ENGLISH + 简体中文</p><h1>MakeCode & Teams <span lang="zh-Hans">双语小指南</span></h1><p>Match the English words on your screen to their meaning. <span lang="zh-Hans">在软件里看到英文按钮时，在这里找对应的意思。</span></p><dl>${rows.map(r=>`<div><dt lang="en">${r[0]}</dt><dd><span lang="en">${r[1]}</span><span lang="zh-Hans">${r[2]}</span></dd></div>`).join('')}</dl><button class="primary" data-action="closehelp">${t('Back to my task','回到刚才的任务')}</button></section>`;}
const stepName=n=>t('Part '+(n+1)+' of 10','第 '+(n+1)+' 部分，共 10 部分');
function figure(c){if(!c.fig.length)return '';
 const [file,alt]=FIG[c.fig[media]],lng=imgLanguage||(s.lang==='en'?'en':'zh');
 return `<figure><div class="figurebar"><span>${t('Visual guide','操作示意图')}${c.fig.length>1?' · '+(media+1)+'/'+c.fig.length:''}</span>${s.lang==='both'?btn('imglang',lng==='en'?'zh':'en',lng==='en'?'看中文标注':'View English labels','class="quiet"'):''}</div>
 <img id="shot" src="assets/${lng}/${replay?'02-warning-replay.gif':file+'.png'}" alt="${esc(alt[lng==='en'?0:1])}" lang="${lng==='en'?'en':'zh-Hans'}"><figcaption>${L(alt)}</figcaption>
 <a class="fullpic" href="assets/${lng}/${file}.png" target="_blank" rel="noopener">${t('See full-size labels','查看大图标注')}</a>
 ${c.fig.length>1?`<div class="views">${c.fig.map((id,j)=>pick('media',j,figNames[id],media===j)).join('')}</div>`:''}
 ${now(1)&&c.fig[media]==='demo'?btn('replay','',t('Play / replay the flashes','播放／重看闪烁示范'),'class="quiet"')+ (replay?btn('still','',t('Show still pictures','查看静态图片'),'class="quiet"'):''):''}</figure>`}
const figNames={demo:P('Watch visitor 8','看第 8 人到来时的提醒'),new:P('Create project','创建项目'),work:P('Find workspace','找到积木区'),variable:P('Find Variables','找到变量'),set:P('Read a sample','读示例'),rule:P('Read a decision','看条件判断'),loop:P('Read a repeat','看循环'),limit:P('Test 7, 8, 9','测试 7、8、9'),retest:P('Test B, then A','先试 B，再试 A')};
const practical=i=>`<h3>${L(cards[i].try)}</h3><div class="choices">${pick('test','ok',i===6?P('I tried it and saw my design.','我试过了，也看到了自己的设计。'):P('I tried it and it worked.','我试过了，结果正确。'),v['test'+i]==='ok')}${pick('test','fix',P('I tried it. Not yet.','我试过了，还没有成功。'),['fix','retried'].includes(v['test'+i]))}</div>${['fix','retried'].includes(v['test'+i])?`<div class="tip retry">${L(cards[i].fix)}${pick('test','retried',P('I checked my blocks and tried again.','我检查了积木，又试了一次。'),v['test'+i]==='retried')}</div>`:''}`;
const testRows=()=>checks.map((row,j)=>`<section class="testrow" aria-labelledby="check-${row[0]}"><h3 id="check-${row[0]}">${L(P((j+1)+'. '+row[1][0],(j+1)+'．'+row[1][1]))}</h3><p>${L(promptFor(row))}</p><div class="choices" role="group" aria-labelledby="check-${row[0]}">${pick('boundary',row[0]+':yes',P('Matched','符合'),resultFor(row)==='yes')}${pick('boundary',row[0]+':no',P('Different','不同'),resultFor(row)==='no')}</div></section>`).join('');
function gate(i,c){
 if(i<2)return `<h3>${L(c.q)}</h3><div class="choices">${c.opts.map((p,j)=>pick('quiz',j,p,v['q'+i]===j)).join('')}</div>${v['q'+i]===undefined?'':`<p class="tip ${passed(i)?'ready':'retry'}">${passed(i)?t('Yes. You’re ready for the next step.','对了！可以进入下一步。'):L(c.hint)}</p>`}`;
 if(i===2)return `<a class="primary" id="makecode" href="https://makecode.microbit.org/" target="_blank" rel="noopener noreferrer">${t('Open MakeCode in a new tab','在新标签页打开 MakeCode')}</a><div class="choices">${pick('workspace',1,P('I created my project and can see the blocks area.','我已创建项目，看到了积木区。'),!!v.workspace,!v.launched)}</div><p class="fine">${v.launched?t('Can’t see the editor? Open the link again. On a school device, ask your teacher if it is blocked.','看不到编辑器？再点一次上面的链接。如果学校设备阻止打开，请告诉老师。'):t('Open the link first. Then come back here after creating your project.','先点上面的链接，创建项目后再回到这里。')}</p>`;
 if(i<=5)return practical(i);
 if(i===6)return `<h3>${t('Which design will you build?','你要做哪种设计？')}</h3><div class="choices">${pick('design','timing',P('Change the flash timing','改变闪烁节奏'),v.design==='timing')}${pick('design','sign',P('Draw my own LED sign','画自己的提醒标志'),v.design==='sign')}</div>${selectedDesign()?`<p class="tip">${v.design==='timing'?t('In your loop, make the pause after the picture longer than the pause after clear screen. Choose your own times.','在循环里，让显示图案后的暂停时间比清屏后的暂停时间长。各停多久由你决定。'):t('In Basic, replace show icon with show leds inside your loop. Click squares to draw a sign that means “wait”.','在 Basic（基本）里找 show leds（显示点阵图案），替换循环里的 show icon（显示图标）。点格子画一个表示“请等一等”的标志。')}</p>${practical(i)}`:''}`;
 if(i===7)return testRows()+(checks.some(row=>resultFor(row)==='no')?`<div class="tip retry">${t('Choose one check marked Different. Look at those blocks and try it once more. You can still hand in your project if it does not work yet.','选一项结果“不同”的检查。看看对应的积木，再试一次。即使还没成功，也可以交作品。')}${pick('reviewed',1,P('I tried one check again.','我重新测试了一项。'),v.rubricRetry)}</div>`:'');
 if(i===8)return `<label for="file" class="filelabel">${t('Choose your .hex file for a local check','选择你的 .hex 文件，在本机检查')}</label><input id="file" type="file" accept=".hex" aria-describedby="filemsg"><p id="filemsg" class="tip ${fileError?'retry':v.file?'ready':''}">${fileError?L(fileError):v.file?t('Checked on this device: '+v.file,'已在本机检查：'+v.file):t('Only the filename and progress are remembered here. The file stays on your device.','这里只记住文件名和进度。文件留在你的设备上。')}</p>`;
 return `<div class="tip"><small>${t('File to attach','要交的文件')}</small><strong>${esc(v.file||'')}</strong></div><a class="secondary" href="https://teams.microsoft.com/" target="_blank" rel="noopener noreferrer">${t('Open Teams if it is not already open','如果还没打开 Teams，点这里')}</a><h3>${t('What does your assignment say?','你的作业页面显示什么？')}</h3><div class="choices">${pick('handin','yes',P('I see Turned in in Teams.','我在 Teams 里看到了“已提交”。'),v.handin===true)}${pick('handin','no',P('I cannot see it yet.','我还没看到“已提交”。'),v.handin===false)}</div>${v.handin===false?`<p class="tip retry">${t('Check that your .hex file is attached, then select Turn in in Teams. Ask your teacher if the assignment is missing.','看看 .hex 文件有没有添加，再在 Teams 里点“提交”。如果找不到这份作业，请问老师。')}</p>`:''}`;}
function nextLabel(i){return i===9?t('Finish my guide','完成本指南'):L(P('Next: '+cards[i+1].title[0],'下一步：'+cards[i+1].title[1]))}
// Pick the next actionable control. This is guidance, not a way to answer for a pupil.
function checkpoint(i){
 const make=(kind,selector,en,zh)=>({kind,selector,msg:P(en,zh)});
 const action=(k,val)=>'[data-action="'+k+'"]'+(val===undefined?'':'[data-val="'+val+'"]');
 if(passed(i))return make('ready',action('next'),i===9?'You confirmed “Turned in”. Select Finish my guide.':'This check is complete. Select Next to continue.',i===9?'你已确认看到“已提交”。请选择“完成本指南”。':'这一步已完成。请选择“下一步”。');
 if(i<2){const tried=v['q'+i]!==undefined;return make(tried?'retry':'action',action('quiz'),
 tried?(i===0?'Look for the button marked “A visitor arrives”. Then choose a button again.':'Look at the last picture, after the flashes. Choose what stays on the screen.'):(i===0?'Look at the button labels. Choose A or B in the question.':'Watch the example or read the three pictures. Then choose what happens last.'),
 tried?(i===0?'找到标着“来了一位参观者”的按钮，再选一次答案。':'看闪完以后的最后一幅图，再选屏幕上留下了什么。'):(i===0?'看图中按钮的标注，然后在题目中选 A 或 B。':'看示范或读三幅图，然后选择最后发生了什么。'))}
 if(i===2)return v.launched?make('action',action('workspace'),'In the new tab, select New Project, name it and select Create. Come back and select “I created my project…” when you see the blocks area.','在新标签页选 New Project（新建项目），取名后选 Create（创建）。看到积木区后，回来点“我已创建项目”。'):make('action','#makecode','Select Open MakeCode in a new tab first. Keep this guide open.','先点“在新标签页打开 MakeCode”。不要关闭本指南。');
 if(i===6&&!selectedDesign())return make('action',action('design'),'Choose Change the flash timing or Draw my own LED sign. Then build it in your MakeCode tab.','先点“改变闪烁节奏”或“画自己的提醒标志”，再去 MakeCode 标签页改积木。');
 if(i<=6){if(v['test'+i]==='fix')return make('retry',action('test','retried'),'Use the hint beside your answer. Test once more in MakeCode, then select “I checked my blocks and tried again”. You can continue even if it still needs work.','按答案旁的提示，在 MakeCode 再试一次，然后点“我检查了积木，又试了一次”。即使还没成功，也可以继续。');
 const what=[P('press A twice','按两次 A'),P('press B, then A','先按 B，再按 A'),P('add visitor 8','把人数加到 8'),P('try your design at 8','在 8 人时试试你的设计')][i-3];
 return make('action',action('test'), 'In MakeCode, '+what[0]+'. Return here and choose the result you actually saw.','到 MakeCode '+what[1]+'。回来后，选你实际看到的结果。')}
 if(i===7){let j=checks.findIndex(row=>!['yes','no'].includes(resultFor(row)));if(j>=0){const [id,name]=checks[j];
 return make('action',action('boundary',id+':yes'),'Try check '+(j+1)+' ('+name[0]+') in your simulator. Choose Matched or Different.','在模拟器中做第 '+(j+1)+' 项检查（'+name[1]+'），然后选“符合”或“不同”。')}
 return make('retry',action('reviewed'),'Retry one check marked Different in MakeCode. Then select “I tried one check again”.','到 MakeCode 重试一项标记为“不同”的测试，再点“我重新测试了一项”。')}
 if(i===8)return make(fileError?'retry':'action','#file',fileError?'Choose a different file: use Save beside the MakeCode project name, then select the new .hex from Downloads.':'Save your project in MakeCode. Use the file chooser here to select the .hex from Downloads.','在 MakeCode 点项目名旁的“保存”，然后在这里点文件选择框，从“下载”中选择刚保存的 .hex 文件。');
 return make(v.handin===false?'retry':'action',v.handin===false?'.gate a.secondary':action('handin'),'In Teams, attach your .hex and select Turn in. Come back and select “I see Turned in” only when Teams says so.','在 Teams 添加 .hex 文件，再点“提交”。只有看到“已提交”后，才回来点“我在 Teams 里看到了已提交”。');
}
function feedback(i){
 const f=checkpoint(i),label={ready:P('✓ Ready','✓ 可以继续'),retry:P('! Try this next','! 再试一步'),action:P('Your next action','现在这样做')}[f.kind];
 return `<div class="feedback ${f.kind}" id="step-feedback"><strong>${L(label)}</strong><p>${L(f.msg)}</p>${f.kind==='ready'?'':btn('locate','',t('Show me where','带我找到按钮'),'class="locate"')}</div>`;
}
function buildList(i){return i===3?COUNT:i===4?RESET:i===5?[...LIMIT,...FLASH]:v.design==='sign'?SIGN:v.design==='timing'?TIMING:[]}
function buildPos(i,rows){return Math.max(0,Math.min(Number.isInteger(v['build'+i])?v['build'+i]:0,rows.length-1))}
function buildLesson(i){
 const rows=buildList(i),j=buildPos(i,rows),row=rows[j],last=row&&j===rows.length-1,flash=i===5&&j>=LIMIT.length;
 const title=i===3?P('Count visitors','记录人数'):i===4?P('Reset for a new group','为新的一组清零'):i===5?(flash?P('Make the warning flash','让提醒闪三次'):P('Choose when to warn','设定提醒条件')):P('Design your warning','设计自己的提醒');
 const start=flash?LIMIT.length:0,total=i===5?(flash?FLASH:LIMIT).length:rows.length;
 const progress=row?P('Build step '+(j-start+1)+' of '+total,'操作 '+(j-start+1)+' / '+total):P('Choose one design','选一种设计');
 const designChoices=i===6?`<div class="choices">${pick('design','sign',P('Draw my own LED sign','画自己的提醒标志'),v.design==='sign')}${pick('design','timing',P('Change the flash timing','改变闪烁节奏'),v.design==='timing')}</div>`:'';
 const nextText=last?nextLabel(i):i===5&&j===LIMIT.length-1?t('Next: make it flash','下一步：让图案闪烁'):t('Next build step','下一项操作');
 let visual='';
 if(row){
  if(row.pic.startsWith('@')){visual=figure({fig:[row.pic.slice(1)]});}
  else visual=`<figure class="stack"><div class="figurebar">${t('Match this part of your blocks','对照你正在拼的这部分积木')}</div><img src="assets/build/${row.pic}.png" alt="${esc(langText(row.heading))}"><figcaption>${L(row.check)}</figcaption></figure>`;
 }
 return `<div class="progress"><b>${stepName(i)}</b><progress value="${i+1}" max="10"></progress></div><section class="lesson workshop"><div class="eyebrow">${L(title)} · ${L(progress)}</div><h1 tabindex="-1" id="build-title">${row?L(row.heading):L(title)}</h1>${i===6&&!row?`<p class="lead">${t('Help the museum guide notice visitor 8. Choose a picture or a rhythm. Both count equally.','帮讲解员注意到第 8 位参观者。你可以设计图案或节奏，两种选择同样好。')}</p>${figure({fig:['design']})}`:''}${designChoices}${row?`<div class="layout"><div><h2>${t('Do this in MakeCode','在 MakeCode 中操作')}</h2><p class="lead">${L(row.action)}</p>${row.pic.startsWith('@')?`<div class="tip">${L(row.check)}</div>`:''}${j===0?partnerNote(i):''}</div>${visual}</div>`:''}${last?`<section class="gate">${practical(i)}</section>`:''}</section><footer>${btn(row&&j>0?'buildback':'back','',t('Back','上一步'),'class="quiet"')}${row?`<div>${last?feedback(i):''}${btn(last?'next':'buildnext','',nextText,`class="primary" ${last&&!passed(i)?'disabled':''}` )}</div>`:''}</footer><details><summary>${paired()?t('Working with a partner · change','同伴合作 · 更改'):t('Working on my own · change','独立完成 · 更改')}</summary>${modes()}</details>`;
}
function lesson(){let i=s.page,c=cards[i];if(i>=3&&i<=6)return buildLesson(i);return `<div class="progress"><b>${stepName(i)}</b><progress value="${i+1}" max="10" aria-label="Step / 步骤"></progress></div><section class="lesson"><div class="eyebrow">${L(c.place)}</div><h1>${L(c.title)}</h1><p class="lead">${L(c.intro)}</p><div class="layout"><div class="actions">${c.steps.length?`<ol>${c.steps.map(p=>'<li>'+L(p)+'</li>').join('')}</ol>`:''}${partnerNote(i)}<div class="gate">${gate(i,c)}</div>${i===8?showTeacher():''}</div>${figure(c)}</div></section><details><summary>${paired()?t("Working with a partner · change","同伴合作 · 更改"):t("Working on my own · change","独立完成 · 更改")}</summary>${modes()}</details><footer>${btn('back','',t('Back','上一步'),'class="quiet"')}<div>${feedback(i)}${btn('next','',nextLabel(i),`aria-describedby="step-feedback" class="primary" ${passed(i)?'':'disabled'}`)}</div></footer>`;}
function draw(){document.documentElement.lang=s.lang==='zh'?'zh-Hans':'en';document.body.dataset.lang=s.lang;langSelect.value=s.lang;helpBtn.innerHTML=showHelp?t('Return to task','回到任务'):t('Language guide','双语小指南');
 main.innerHTML=(showHelp?guide():s.done?`<section class="guide"><p class="eyebrow">${t('Mission complete','任务完成')}</p><h1>${t('Your guide is complete','你已完成本指南')}</h1><p>${t('You confirmed that Teams shows Turned in. Your teacher will assess the project you submitted there.','你确认在 Teams 中看到了“已提交”。老师会评估你在那里提交的项目。')}</p>${btn('revisit','',t('Review my steps','回顾我的步骤'),'class="secondary"')}</section>`:s.page<0?welcome():lesson())+(showHelp?'':`<div class="local"><span>${persistent?t('Progress stays in this browser.','进度保存在这个浏览器里。'):t('Progress cannot be saved here. Keep this tab open.','这里无法保存进度。请不要关闭此标签页。')}</span>${s.page>=0||s.done?btn('new','',t('New pupil / start over','新同学／重新开始'),'class="quiet"'):''}</div>${confirmClear?`<div class="tip">${t('Clear this guide’s progress for the next pupil? Your MakeCode project and Teams work will not change.','清除本指南的进度，让下一位同学使用吗？不会改变 MakeCode 项目或 Teams 作业。')}${btn('cancel','',t('Keep my progress','保留进度'))}${btn('clear','',t('Clear guide progress','清除指南进度'))}</div>`:''}`);}
function update(el){const pos=window.scrollY;draw();let replacement=[...document.querySelectorAll('[data-action]')].find(n=>n.dataset.action===el?.dataset.action&&n.dataset.val===el?.dataset.val);replacement?.focus({preventScroll:true});window.scrollTo(0,pos)}
function pointToAction(){
 const f=checkpoint(s.page),target=main.querySelector(f.selector);if(!target)return;
 const group=target.closest('.choices'),area=(['quiz','test','boundary','design','handin'].includes(target.dataset.action)&&group)||target;
 area.scrollIntoView({block:'center',behavior:'instant'});target.focus({preventScroll:true});area.classList.add('point-here');speak(f.msg);
 setTimeout(()=>area.classList.remove('point-here'),3500);
}
langSelect.onchange=()=>{s.lang=langSelect.value;imgLanguage='';if(requested){try{const url=new URL(location.href);url.searchParams.set('lang',s.lang);history.replaceState(null,'',url)}catch{}}store();draw()};
helpBtn.onclick=()=>{showHelp=!showHelp;draw();scrollTop()};
main.addEventListener('click',e=>{const a=e.target.closest('#makecode');if(a){v.launched=true;store();setTimeout(()=>{if(now(2)&&!showHelp)draw()},0);return}
 const el=e.target.closest('button[data-action]');if(!el||el.disabled)return;const {action:k,val}=el.dataset,i=s.page;
 if((k==='buildnext'||k==='buildback')&&i>=3&&i<=6){const rows=buildList(i);if(!rows.length)return;v['build'+i]=Math.max(0,Math.min(rows.length-1,buildPos(i,rows)+(k==='buildnext'?1:-1)));store();draw();document.querySelector('#build-title').focus({preventScroll:true});document.querySelector('.progress').scrollIntoView({block:'start'});return}
 if(k==='locate'){pointToAction();return}
 if(k==='mode'&&['solo','pair'].includes(val)){v.workMode=val;store();update(el);return}
 if(k==='begin'){if(!v.workMode)return;go(0);return}if(k==='next'){if(!passed(i))return;if(i<9){go(i+1);return}s.done=true;store();draw();scrollTop();return}
 if(k==='back'){go(i-1);return}if(k==='closehelp'){helpBtn.click();helpBtn.focus();return}if(k==='revisit'){go(9);return}
 if(k==='new'||k==='cancel'){confirmClear=k==='new';update(el);return}if(k==='clear'){for(let prop of Object.keys(v))delete v[prop];go(-1);return}
 if(k==='media'){media=Number(val);replay=false}if(k==='imglang')imgLanguage=val;if(k==='replay'){replay=true}if(k==='still')replay=false;
 if(k==='quiz'&&i<2){v['q'+i]=Number(val);speak(passed(i)?P('Correct.','正确。'):cards[i].hint)}
 if(k==='workspace'&&v.launched)v.workspace=true;
 if(k==='test'&&i>=3&&i<=6&&['ok','fix','retried'].includes(val))v['test'+i]=val;
 if(k==='design'&&v.design!==val){v.design=val;v.build6=0;delete v.test6;for(const [id] of checks)delete v['rubric:'+id];delete v.rubricRetry;delete v.file;delete v.handin;}
 if(k==='boundary'&&i===7){const [id,r]=val.split(':');if(checks.some(row=>row[0]===id)&&['yes','no'].includes(r)){if(v['rubric:'+id]!==r)v.rubricRetry=false;v['rubric:'+id]=r}}
 if(k==='reviewed')v.rubricRetry=true;if(k==='handin')v.handin=val==='yes';store();update(el);
 if(['quiz','workspace','test','design','boundary','reviewed','handin'].includes(k))speak(checkpoint(i).msg);
});
main.addEventListener('change',async e=>{if(e.target.id!=='file')return;const f=e.target.files[0];if(!f)return;delete v.file;delete v.handin;s.done=false;e.target.disabled=true;main.querySelector('[data-action="next"]').disabled=true;
 fileError=null;const fileNote=document.querySelector('#filemsg');fileNote.className='tip';fileNote.innerHTML=t('Checking the file on this device…','正在本机检查文件……');
 const status=document.querySelector('#step-feedback');status.className='feedback action';status.innerHTML=fileNote.innerHTML;
 try{const sample=(await f.slice(0,256).text()).trimStart();if(!/\.hex$/i.test(f.name)||!/^:[0-9a-f]{10,}\s/i.test(sample+'\n'))throw Error();v.file=f.name;fileError=null;speak(P('File checked.','已检查文件。'))}
 catch{fileError=P('That does not look like a MakeCode .hex file. Use Save in MakeCode and choose the downloaded file, not a picture or PDF.','这不像 MakeCode 的 .hex 文件。请在 MakeCode 点“保存”，选择刚下载的文件，而不是图片或 PDF。');speak(fileError)}store();draw();document.querySelector('#file')?.focus({preventScroll:true})});
draw();
