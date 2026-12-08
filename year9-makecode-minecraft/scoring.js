'use strict';

const pairKey = 'pixel-rps-pair-v2';
const pair = {card:0};
try { Object.assign(pair,JSON.parse(sessionStorage.getItem(pairKey)) || {}); } catch {}
function rememberPair(){try{sessionStorage.setItem(pairKey,JSON.stringify(pair));}catch{}}
const titles = [
  ['Find your partner','找到你的同伴'],['Build rock, paper, scissors','制作石头、布、剪刀游戏'],
  ['Choose Player 1 and Player 2','分配玩家 1 和玩家 2'],['Add radio to your game','给自己的游戏添加无线计分'],
  ['Play across two tabs','在两个标签页中对战'],['Show your teacher','向老师演示']
];
const mins = ['0–2','2–10','10–12','12–20','20–27','27–30'];
function pic(file,en,zh){return '<figure><img src="guide/'+file+'.webp" alt="'+en.replaceAll('"','&quot;')+'"><figcaption>'+t(en,zh)+'</figcaption></figure>'}
function pairedCheck(k,en,zh){return '<label class="tick"><input type="checkbox" data-pair-check="'+k+'" '+(pair[k]?'checked':'')+'><span>'+t(en,zh)+'</span></label>'}
function radioCode(){return radioAddon.replace('GROUP_NUMBER',String(pair.group));}
function safeText(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function canAdvance(){return [pair.together,pair.gameBuilt,pair.seat && pair.group,pair.match,pair.checkedRound,pair.approved][pair.card]}
function actionRow(){
 const label=pair.card===4?t('Next · Teacher check','下一步 · 老师检查'):pair.card===5?t('Enter the Minecraft briefing →','进入 Minecraft 说明 →'):t('Next card →','下一张 →');
 return '<div class="card-actions">'+(pair.card?'<button id="back-card">'+t('Back','上一步')+'</button>':'')+'<button id="next-card" class="primary" '+(canAdvance()?'':'disabled')+'>'+label+'</button></div>';
}
function pairingWorkspace(){
 let body='';
 switch(pair.card){
 case 0:
  body='<p>'+t('Find your assigned partner and share one laptop. If you are waiting for a partner, tell your teacher. You will make one hand game, then run a copy on each of two micro:bits. Both partners will play a round for your teacher.','找到指定同伴，两人共用一台电脑。如果还没有同伴，请告诉老师。先共同制作一个手势游戏，再让两块 micro:bit 各运行一份。最后一起向老师演示。')+'</p>'+demo()+pairedCheck('together','My partner is here. We are sharing the keyboard and screen.','同伴已到位。我们共用键盘和屏幕。');break;
 case 1:
  body='<p>'+t('One partner makes paper. Swap the keyboard so the other makes scissors. Keep this MakeCode project open for the radio step.','一人制作布的图案，交换键盘后另一人制作剪刀。保留这个 MakeCode 项目，稍后在同一个游戏中添加无线功能。')+'</p><a class="btn primary" target="_blank" rel="noopener" href="https://makecode.microbit.org/#project:'+starterFiles.rps+'">'+t('Open the hand-game starter ↗','打开手势游戏起始项目 ↗')+'</a>'+pic('game-start','① Replace the clear screen inside the second branch. ② Replace the one in the final branch. Keep the separate B button.','① 替换第二个分支内的清屏块。② 替换最后一个分支内的清屏块。保留独立的 B 按键事件。')+steps(rpsSteps)+'<div>'+model('rock','1 · Rock','1 · 石头')+model('paper','2 · Paper','2 · 布')+model('scissors','3 · Scissors','3 · 剪刀')+'</div>'+pairedCheck('gameBuilt','We drew all three hands, tried button A several times, and checked that B clears the LEDs.','我们已画好三种手势，多次按 A 测试，并确认 B 可清屏。');break;
 case 2:
  body='<p>'+t('Agree who will control each board. Use the group number your teacher gives your pair. Both boards use that same number.','商定谁控制哪块板。选择老师分配的组号，两块板必须用同一个组号。')+'</p><fieldset><legend>'+t('Who is Player 1?','谁是玩家 1？')+'</legend>'+[['paper','The partner who drew paper','制作布的同伴'],['scissors','The partner who drew scissors','制作剪刀的同伴']].map(([v,en,zh])=>'<label class="tick"><input type="radio" name="seat" value="'+v+'" '+(pair.seat===v?'checked':'')+'><span>'+t(en,zh)+'</span></label>').join('')+'</fieldset><p id="who-two">'+roleText()+'</p><label for="radio-pair">'+t('Your pair’s radio group','本组无线组号')+'</label> <select id="radio-pair"><option value="">—</option>'+Array.from({length:12},(_,i)=>'<option '+(i+1===pair.group?'selected':'')+' value="'+(i+1)+'">'+(i+1)+'</option>').join('')+'</select>';break;
 case 3:
  body='<p>'+t('Player 1 adds the score. Player 2 checks how it travels. Both boards run the same code: each can send its own total and receive the other player’s.','玩家 1 负责加分，玩家 2 检查分数怎样传送。两块板运行同一段代码，各自发送自己的总分并接收对方总分。')+'</p>'
    +'<div class="radio-gallery">'+pic('award','① Add one to myScore. ② Send the new total with the name “score”. Only the winner presses A+B.','① 给 myScore 加一。② 把新总分以“score”为名发出。只有赢家同时按 A+B。')+pic('receive','① Store the received value in partnerScore. Receiving the same total twice still gives the same score.','① 将收到的值存入 partnerScore。重复收到相同总分不会重复计分。')+'</div>'
    +'<details><summary>'+t('See how Shake and repeat sending work','查看摇动读分和循环发送的积木')+'</summary><div class="radio-gallery">'+pic('read','Shake shows ME, then YOU. A question mark means this board is waiting for the other player.','摇动依次显示 ME 和 YOU。问号表示正在等待对方的信号。')+pic('keep-sending','Every 1.5 seconds the board sends its current total again.','每隔 1.5 秒重新发送一次当前总分。')+'</div></details>'
    +'<details open><summary>'+t('Read the exact radio code for group '+pair.group,'查看第 '+pair.group+' 组的完整无线代码')+'</summary><pre class="source">'+safeText(radioCode())+'</pre></details>'
    +'<h3>'+t('Use the game you just built','使用刚刚制作的游戏')+'</h3>'+pic('javascript','① In your game, choose JavaScript above the blocks.','① 回到游戏，在积木区上方选择 JavaScript。')
    +'<p>'+t('Click inside your code. Select all and copy (Ctrl+A, Ctrl+C on Windows; ⌘A, ⌘C on Mac). Paste it below. “Add radio” keeps your hand drawings and adds the code shown above to two copies.','点击代码区，全选并复制（Windows 用 Ctrl+A、Ctrl+C；Mac 用 ⌘A、⌘C），粘贴到下方。点击“添加无线计分”会保留你们的手势图案，并在两个副本中加入上方的代码。')+'</p><label for="own-game">'+t('Our hand-game JavaScript','我们的手势游戏 JavaScript')+'</label><textarea id="own-game" spellcheck="false" rows="5" placeholder="input.onButtonPressed(…)">'+safeText(pair.source || '')+'</textarea><button id="prepare-match">'+t('Add radio to both copies','为两个副本添加无线计分')+'</button><p id="prepare-msg" role="status">'+(pair.match?t('Your two player projects are ready.','两个玩家项目均已就绪。'):'')+'</p>';break;
 case 4:{
  const url=r=>'player.html?match='+encodeURIComponent(pair.match)+'&p='+r+'&zh='+(bilingual?'1':'0');
  body='<p>'+t('On this laptop, open both links in the same browser profile. Give each partner their own tab. You can switch tabs or drag one into a second window.','在这台电脑的同一浏览器用户配置中打开下面两个链接，每人负责一个标签页。可以切换标签页，也可把一个拖到第二个窗口。')+'</p><div class="actions">'+[1,2].map(i=>'<a class="btn primary" href="'+url(i)+'" target="pixel_'+pair.match+'_'+i+'">'+t('Open Player '+i+' ↗','打开玩家 '+i+' ↗')+'</a>').join('')+'</div>'
    +'<div class="radio-gallery">'+pic('tab-1','Player 1 controls: ① A draws a hand. ② A+B claims one point. ③ Shake reads both scores.','玩家 1 的控制：① 按 A 出拳。② 同时按 A+B 得一分。③ 点击 Shake 查看双方分数。')+pic('tab-2','Player 2’s own tab. In this example match, the last digit is 2: Player 1’s total.','玩家 2 的独立标签页。在这场示范对局中，最后的数字是 2，代表玩家 1 的总分。')+'</div>'
    +steps([['Wait until both tabs say <b>Receiving</b>. Each player presses <b>A</b> once. Compare your two hands. Rock beats scissors, scissors beat paper, and paper beats rock.','等两个标签页都显示 Receiving。两人各按一次 A，比较手势。石头胜剪刀，剪刀胜布，布胜石头。'],['Only the winner presses <b>A+B</b> once. On a tie, nobody scores; draw again. Wait two seconds, then click <b>Shake</b> in each tab. Read <b>ME</b> and <b>YOU</b>.','只有赢家同时按一次 A+B。平局不计分，再出拳。等两秒，再在两个标签页中点击 Shake，读取 ME 和 YOU。'],['If Player 1 won the first round, Player 1 reads <b>ME 1, YOU 0</b>. Player 2 should read <b>ME 0, YOU 1</b>. B clears the LEDs and keeps the totals.','若玩家 1 赢了第一局，其屏幕显示 ME 1、YOU 0；玩家 2 应显示 ME 0、YOU 1。B 清屏，但保留分数。']])
    +'<details><summary>'+t('Still waiting for radio?','仍在等待无线信号？')+'</summary><p>'+t('Return here and open both player links on the same device in regular Chrome or Edge. In each MakeCode editor, start the simulator if it is stopped. Leave both tabs open. If your school browser blocks the editor, show your teacher before moving on.','返回此页，在同一台设备的普通 Chrome 或 Edge 中打开两个玩家链接。若模拟器已停止，请在各自的编辑器中启动。保持两个标签页打开。如学校浏览器阻止加载编辑器，请先向老师说明。')+'</p></details>'
    +pairedCheck('checkedRound','We played a round and each of us read the other player’s total.','我们已完成一局，并各自读出了对方的总分。');break;}
 case 5:
  body='<p>'+t('Keep both player tabs open and call your teacher over. While you wait, play another round and check the scores again.','保持两个玩家标签页打开，举手请老师过来。等待时可再玩一局并核对分数。')+'</p>'+steps([['<b>Player 1</b> starts a round. Both players draw, compare hands and agree who won.','玩家 1 开始一局，两人出拳、比较并确认胜方。'],['<b>Player 2</b> explains why only the winner presses A+B. Show both screens on Shake so your teacher can see the points travelled.','玩家 2 解释为什么只有胜方按 A+B。两个屏幕都点击 Shake，向老师展示分数已传到对方。'],['Save the scored project: in a player tab, click <b>Download</b> in MakeCode. Keep the <b>.hex</b> file with your pair number.','保存含计分的项目：在任一玩家标签页点击 MakeCode 的 Download，保存带组号的 .hex 文件。']])+pairedCheck('approved','Our teacher watched our game and told us to continue to the Minecraft briefing.','老师已看过我们的游戏，并允许我们进入 Minecraft 说明。');break;
 }
 return '<section id="scores" class="lesson-card"><div class="k">'+t('CARD '+(pair.card+1)+' OF 6 · '+mins[pair.card]+' MIN','第 '+(pair.card+1)+' / 6 张 · 第 '+mins[pair.card]+' 分钟')+'</div><div class="track" aria-hidden="true">'+titles.map((_,i)=>'<i class="'+(i<=pair.card?'done':'')+'"></i>').join('')+'</div><h2>'+t(...titles[pair.card])+'</h2>'+body+actionRow()+'</section>';
}
function roleText(){if(!pair.seat)return '';return pair.seat==='paper'?t('Player 2 is the partner who drew scissors.','玩家 2 是制作剪刀的同伴。'):t('Player 2 is the partner who drew paper.','玩家 2 是制作布的同伴。')}
function changeCard(n){pair.card=n;rememberPair();render();$('#workspace').focus();$('#nav').scrollIntoView({block:'start'})}
function invalidateMatch(){
 if(pair.match){try{localStorage.removeItem('pixel-match-'+pair.match)}catch{}}
 delete pair.match;pair.approved=false;pair.checkedRound=false;
}
function makeCopies(game){
 const code=game.trim();
 if (!/input\.onButtonPressed\s*\(\s*Button\.A\b/.test(code) || !/Button\.B\b/.test(code) || !/else/.test(code) || (code.match(/basic\.show(?:Leds|Icon|String)\s*\(/g)||[]).length<3) throw Error(t('Copy your whole working game, including A, B and a picture for each of the three outcomes.','请复制完整游戏，须含 A、B 按键事件和三种结果各自的图案。'));
 if(/radio\s*\.\s*setGroup/.test(code)) throw Error(t('Use the hand game from card 2. This step adds the radio code for you.','请使用第 2 张卡片的手势游戏。这一步会替你们添加无线代码。'));
 if(code.length>60000)throw Error(t('Copy just the JavaScript from the game editor.','请只复制游戏编辑器中的 JavaScript 代码。'));
 const src=code+'\n\n'+radioCode();
 const boards=[1,2].map(i=>{
   const name='Pair '+pair.group+' - Player '+i;
   const files={'main.ts':src,'main.blocks':'','pxt.json':JSON.stringify({name,files:['main.ts','main.blocks'],dependencies:{core:'*',radio:'*'},preferredEditor:'tsprj'})};
   const data={meta:{cloudId:'pxt/microbit',editor:'tsprj',name},source:JSON.stringify(files)};
   const bytes=LZMA.compress(JSON.stringify(data),1);
   return btoa(Array.from(bytes,b=>String.fromCharCode(b&255)).join(''));
 });
 const id=crypto.randomUUID();
 localStorage.setItem('pixel-match-'+id,JSON.stringify({group:pair.group,boards}));
 invalidateMatch();pair.match=id;pair.source=code;rememberPair();
}
document.addEventListener('input',e=>{if(e.target.id==='own-game'){invalidateMatch();pair.source=e.target.value;rememberPair();$('#prepare-msg').textContent='';$('#next-card').disabled=true;}});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.pairCheck){pair[el.dataset.pairCheck]=el.checked;if(!el.checked)pair.approved=false}
 else if(el.name==='seat'){pair.seat=el.value;$('#who-two').innerHTML=roleText()}
 else if(el.id==='radio-pair'){invalidateMatch();pair.group=Number(el.value)}
 else return;
 rememberPair();$('#next-card').disabled=!canAdvance();
});
const openedPlayers = new Map();
document.addEventListener('click',e=>{
 const link=e.target.closest('a[target^="pixel_"]');
 if(link && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){
   const existing=openedPlayers.get(link.target);
   if(existing&&!existing.closed){e.preventDefault();existing.focus();return}
   const player=window.open(link.href,link.target);
   if(player){e.preventDefault();openedPlayers.set(link.target,player)}
 }
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.id==='back-card')changeCard(pair.card-1);
 if(btn.id==='next-card'&&canAdvance()){if(pair.card===5)showStage('minecraft');else changeCard(pair.card+1)}
 if(btn.id==='prepare-match'){
  try {makeCopies($('#own-game').value);$('#prepare-msg').innerHTML=t('Ready. Your own game and group '+pair.group+' radio code are in both copies.','准备好了。两份副本都包含你们自己的游戏和第 '+pair.group+' 组的无线代码。');$('#next-card').disabled=false}
  catch(err){$('#prepare-msg').innerHTML=err.message.includes('class="zh"')?err.message:safeText(err.message);$('#next-card').disabled=true}
 }
});
