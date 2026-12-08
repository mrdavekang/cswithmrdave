'use strict';
const $ = s => document.querySelector(s);
const key = 'y9-pixel-to-portal-v1';
let state = {};
try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
function save() { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} }
let stage = location.hash === '#minecraft' ? 'minecraft' : 'microbit';
let bilingual = !!state.bilingual;
const ready = { rules:false, permission:false, revealed:false };
const t = (en,zh) => en + (bilingual ? '<span class="zh" lang="zh-Hans">'+zh+'</span>' : '');
const shapes = {
  rock: ['00000','01110','11111','01110','00000'],
  paper: ['01110','01110','01110','01110','01110'],
  scissors: ['10001','01010','00100','01010','10001'],
  blank: Array(5).fill('00000')
};
const lights = shape => shapes[shape].join('').split('').map(bit=>'<i class="'+(bit==='1'?'lit':'')+'"></i>').join('');
const model = (shape,en,zh) => '<div class="sample"><div aria-hidden="true" class="mini">'+lights(shape)+'</div><small>'+t(en,zh)+'</small></div>';
function steps(items){return '<ol class="steps">'+items.map(([en,zh])=>'<li>'+t(en,zh)+'</li>').join('')+'</ol>'}
function check(id,en,zh,checked=false){return '<label class="tick"><input type="checkbox" id="'+id+'" '+(checked?'checked':'')+'><span>'+t(en,zh)+'</span></label>'}
function memoryCheck(id,en,zh){return check(id,en,zh,!!state[id])}
const rpsSteps = [
 ['Find <b>on button A pressed</b>. The first block stores <b>pick random 1 to 3</b> in <b>move</b>. Keep this one roll so each press chooses one hand.','找到「当按钮 A 被按下」。第一个块把 1 到 3 的随机数存入 move。每次按键只抽一次。'],
 ['Follow <b>if move = 1</b>. The starter already draws rock. In <b>else if move = 2</b>, drag the placeholder <b>clear screen</b> out of the branch and back into the toolbox to delete it. Keep the separate B event.','查看 if move = 1，里面已有石头图案。在 else if move = 2 内，把占位的 clear screen 拖回工具箱删除。保留独立的 B 按键事件。'],
 ['Open <b>Basic</b>. Snap <b>show leds</b> inside the now-empty second branch. Click the squares to draw paper.','从 Basic 拖出 show leds，接到空的第二分支内。点击方格画出布。'],
 ['In the bottom <b>else</b> branch replace its <b>clear screen</b> with another <b>show leds</b>. Draw scissors. This branch runs when the roll is 3.','在最下面的 else 分支，把 clear screen 换成 show leds，画出剪刀。随机数为 3 时会运行这里。'],
 ['Press <b>A</b> several times in the simulator. Each press should show one hand. Repeats are possible. Press <b>B</b> to clear the display.','在模拟器多按几次 A，每次应显示一种手势，结果可能重复。按 B 清屏。']
];
function demo(){return '<div class="demoGrid"><div><div class="k">WAGOLL</div><h3>'+t('Try one hand','试着出一次拳')+'</h3><p>'+t('A picks rock, paper or scissors. B clears the LEDs. Later, your partner’s board will draw its own hand.','A 随机显示石头、布或剪刀，B 清屏。稍后，同伴的板也会独立出拳。')+'</p></div><div><div class="board"><button data-demo="A" aria-label="A">A</button><div class="leds" aria-hidden="true">'+lights('blank')+'</div><button data-demo="B" aria-label="B">B</button></div><div class="status" id="result" aria-live="polite">'+t('Press A to play','按 A 出拳')+'</div></div></div>'}
function mapExample(){return '<svg class="map" viewBox="0 0 540 164" role="img" aria-label="'+(bilingual?'路线示例：起点、线索牌、岔路、旗帜':'Example route: spawn, clue sign, fork and flag')+'"><rect width="540" height="164" rx="10" fill="#edf3e9"/><path d="M52 92 H283 L360 39 H484 M283 92 L368 132 H484" fill="none" stroke="#bcc5a6" stroke-width="23" stroke-linejoin="round"/><path d="M372 44V26h21v18 M417 44V26h21v18" stroke="#427665" fill="none" stroke-width="6"/><circle cx="54" cy="92" r="11" fill="#1b4956"/><path d="M181 87V47" stroke="#825b40" stroke-width="5"/><rect x="158" y="34" width="46" height="29" rx="3" fill="#ae7a4e"/><path d="M168 48h22m-8-6 8 6-8 6" fill="none" stroke="#fff" stroke-width="3"/><path d="M477 37V13l29 8-29 8" fill="#d87044" stroke="#91502e" stroke-width="2"/><text x="32" y="124" class="svgtext">'+(bilingual?'Spawn 起点':'Spawn')+'</text><text x="132" y="121" class="svgtext">'+(bilingual?'Clue 线索':'Clue before fork')+'</text><text x="266" y="68" class="svgtext">'+(bilingual?'Fork 岔路':'Fork')+'</text></svg>'}
function briefing(){return '<section><div class="k">'+t('30 MIN · MINECRAFT EDUCATION','30 分钟 · 我的世界教育版')+'</div><h2>'+t('Which way? Build a clue for another team','哪条路？为另一组设计线索')+'</h2><p>'+t('Your visitor starts here. Can they reach the flag using just one clue? Build a short path that splits in two. Put a sign or symbol before the split and mark one destination.','访客从起点出发，只看一条线索能找到旗帜吗？修一条有岔路的小路，在岔路前放置标牌或符号，并标出目的地。')+'</p>'+mapExample()+'<p class="mapkey">'+t('Example clue: “At the fork, follow the path with the arches.” Make your own clue readable from the starting side.','示例线索：“在岔路口，沿着有拱门的小路走。”请确保从起点方向能看清你们的线索。')+'</p></section><section><div class="k">'+t('BEFORE YOU JOIN · READ TOGETHER','加入前 · 一起阅读')+'</div><h2>'+t('Find your team and wait for your call','找到队友，等待老师点名')+'</h2>'+steps([
 ['Sit with the partner your teacher assigns. Find out your <b>team label, plot and partner testing team</b>. Use the team label on signs. Keep names and personal details off signs and chat.','与老师指定的同伴坐在一起，确认组别、地块和互测小组。标牌只写组别，标牌和聊天中都不写个人资料。'],
 ['Pick a <b>builder</b> to place blocks and a <b>navigator</b> to check the plan. Swap halfway through building. In a three, the third pupil checks the clue from spawn. Rotate so everyone gets a turn.','一人搭建，一人核对路线；搭建到一半交换。三人组的第三人从起点检查线索，轮换让人人都能参与。'],
 ['Use your school account. Keep the picture code in this classroom. Build only in your plot. Wait for an invitation before visiting a test plot. Leave other teams’ blocks exactly as you found them.','使用学校账号。图片加入码只在本班使用。只在自己的地块搭建；收到邀请后才进入测试地块，保留其他小组的所有方块。'],
 ['If someone damages a build or you see an upsetting message, stop and tell the teacher in person. While waiting to join, sketch the fork and agree on your clue.','如果有人破坏作品，或你看到令人不适的消息，请停下并当面告诉老师。等待加入时，画出岔路并商量线索。']
 ])+'<fieldset><legend>'+t('Your friends are already building. Your team has not been called. What do you do?','其他组已经开始搭建，但老师还没叫到你们。你会怎么做？')+'</legend>'+[['wait','Plan our clue and wait for the teacher.','设计线索，等老师叫到我们。'],['borrow','Ask another team to send us the code.','请其他组把加入码发给我们。']].map(([v,en,zh])=>'<label class="tick"><input type="radio" name="wait" value="'+v+'" '+(ready.answer===v?'checked':'')+'><span>'+t(en,zh)+'</span></label>').join('')+'</fieldset><p id="ruleFeedback" role="status"></p>'+check('rules','We have read the rules and know our team and plot.','我们已读规则，并知道自己的组别和地块。',ready.rules)+check('permission','Our teacher has just given our team permission to join.','老师已明确允许我们这组加入。',ready.permission)+'<button class="primary" id="joinGuide">'+t('Show joining steps','显示加入步骤')+'</button><p id="gateHint" class="small"></p></section><div id="joinArea"></div><section><h2>'+t('Build, invite, improve','搭建、邀请、改进')+'</h2>'+steps([
 ['<b>0–5 min · Brief and join.</b> Read the rules above. Draw a Y-shaped path while you wait. After joining, stay at spawn until directed to your plot.','第 0–5 分钟 · 阅读规则。等待时画 Y 形路线。加入后在出生点等待老师指引。'],
 ['<b>5–15 min · Build the route.</b> Place a starting marker, a fork, a clue before it and one destination. Swap roles at minute 10. Use words or a shape so the clue works without colour.','第 5–15 分钟 · 放置起点标志、岔路、岔路前的线索和一个终点。第 10 分钟交换角色。用文字或形状表达线索。'],
 ['<b>15–22 min · Invite a tester.</b> Put your READY desk tag up. Wait for your partner testing team and walk your own sightline from spawn. After two minutes without a tester, show TESTER NEEDED. Use HELP if the build or connection is stuck.','第 15–22 分钟 · 举起 READY 桌牌，等待互测小组。先从起点检查能否看见线索。等两分钟仍没人来就举 TESTER NEEDED。搭建或连接有困难时举 HELP。'],
 ['<b>22–27 min · Test in silence.</b> Let a visitor try the fork while the builders stay quiet. If nobody is free, your navigator tests. Ask “What made you turn there?” Improve one sign or landmark and try again.','第 22–27 分钟 · 让访客独自选路，搭建者先不提示。若没人来，就由领航员测试。问“是什么让你在这里转弯？”改进一个标牌或地标，再试一次。'],
 ['<b>27–30 min · Keep your evidence.</b> Stand where the visitor can see the clue and the fork. Take a screenshot of the build. Save it with your team label and show it to your teacher before leaving the world. The teacher saves the shared world.','第 27–30 分钟 · 站在线索和岔路都看得见的位置截图。用组别命名并给老师看，再退出世界。老师负责保存共享世界。']
 ])+'</section>'}
function updateGate(){if(stage!=='minecraft')return;if(!pair.approved)return;const correct=ready.answer==='wait';
  $('#ruleFeedback').innerHTML=ready.answer?(correct?t('Yes. Plan while you wait for your team to be called.','对。等待老师叫到本组时先设计路线。'):t('Keep the code with the teacher. Choose what your team can do while waiting.','加入码由老师提供。想一想，等待时可以做什么？')):'';
  const open=correct&&ready.rules&&ready.permission;
  $('#joinGuide').disabled=!open;
  $('#gateHint').innerHTML=!correct?t('Choose the safe action above.','先选择上面安全的做法。'):!ready.rules?t('Confirm your team and plot after reading the rules.','读完规则后确认组别和地块。'):!ready.permission?t('Wait here until the teacher calls your team.','请等老师叫到本组。'):t('You can now open the joining steps.','现在可以打开加入步骤。');
  if(!open)ready.revealed=false;
  $('#joinArea').innerHTML=ready.revealed?'<section class="band" tabindex="-1" id="joinSteps"><h2>'+t('Join the teacher’s world','加入老师的世界')+'</h2>'+steps([
    ['Open <b>Minecraft Education</b> and sign in using your school account.','打开 Minecraft Education，用学校账号登录。'],
    ['On the home screen select <b>Play → Join World</b>.','在首页选择 Play → Join World（加入世界）。'],
    ['Look at the four pictures the teacher shows you. Select the same pictures from left to right, in order. Confirm if prompted.','看老师显示的四个图标。从左到右依次选择相同图标，如有提示则点击确认。'],
    ['Wait until you appear at spawn. If it fails, check the pictures once with your partner, then show the HELP tag. Stay with your plan while the teacher checks the host.','进入后在出生点集合。如果失败，和队友核对一次图片，然后举 HELP 桌牌，等待老师检查。']
  ])+'<a class="btn" href="https://edusupport.minecraft.net/hc/en-us/articles/360047555531-How-To-Set-Up-A-Multiplayer-Game" target="_blank" rel="noopener">'+t('Minecraft Education joining guide ↗','官方加入指南 ↗')+'</a></section>':'';
}
function render(){$('#goal').innerHTML=t('We are getting better at making two micro:bits play a game and share a score.','我们正在学习让两块 micro:bit 一起玩游戏，并交换分数。');$('#lang').textContent=bilingual?'English only':'中文辅助';$('#lang').setAttribute('aria-pressed',String(bilingual));$('#nav').innerHTML=[['microbit','1 · micro:bit challenge','1 · micro:bit 挑战'],['minecraft','2 · Minecraft world','2 · Minecraft 世界']].map(([id,en,zh])=>'<button data-go="'+id+'" '+(id===stage?'class="active" aria-current="page"':'')+'>'+t(en,zh)+'</button>').join('');$('#workspace').innerHTML=stage==='microbit'?pairingWorkspace():pair.approved?briefing():blockedBriefing();updateGate()}
function blockedBriefing(){return '<section><div class="k">'+t('TEACHER CHECK','老师检查')+'</div><h2>'+t('Show your paired game first','请先演示你们的双人游戏')+'</h2><p>'+t('Play one round for your teacher and show both scores. After your teacher gives permission on card 6, the Minecraft briefing opens here.','向老师演示一局并展示双方的分数。在第 6 张卡片确认已得到老师允许后，此处将开放 Minecraft 说明。')+'</p><button class="primary" data-go="microbit">'+t('Return to our current card','返回当前卡片')+'</button></section>'}
function showStage(id){stage=id;history.replaceState(null,'','#'+id);render();$('#workspace').focus();$('#nav').scrollIntoView({block:'start'})}
function showLED(shape,en,zh){$('.leds').innerHTML=lights(shape);$('#result').innerHTML=t(en,zh)}
document.addEventListener('click', e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='lang'){bilingual=!bilingual;state.bilingual=bilingual;save();render()}
 if(b.dataset.go)showStage(b.dataset.go);
 if(b.dataset.demo==='B')showLED('blank','B · display cleared','B · 已清屏');
 if(b.dataset.demo==='A'){const [shape,en,zh]=[['rock','Rock','石头'],['paper','Paper','布'],['scissors','Scissors','剪刀']][Math.floor(Math.random()*3)];showLED(shape,'A · '+en,'A · '+zh)}
 if(b.id==='joinGuide'&&!b.disabled){ready.revealed=true;updateGate();$('#joinSteps').focus()}
});
document.addEventListener('change',e=>{const el=e.target;if(el.name==='wait')ready.answer=el.value;else if(el.id==='rules'||el.id==='permission')ready[el.id]=el.checked;updateGate()});
window.addEventListener('hashchange',()=>{stage=location.hash==='#minecraft'?'minecraft':'microbit';render()});render();
