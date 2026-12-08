'use strict';

const pairKey = 'pixel-rps-pair-v2';
const pair = {card:0};
try { Object.assign(pair,JSON.parse(sessionStorage.getItem(pairKey)) || {}); } catch {}
if(pair.match && pair.controls!=='shake-draw' && !pair.approved){
  delete pair.match;pair.checkedRound=false;pair.card=Math.min(pair.card,3);rememberPair();
}
function rememberPair(){try{sessionStorage.setItem(pairKey,JSON.stringify(pair));}catch{}}
const titles = [
  ['Find your partner','找到你的同伴'],['Build rock, paper, scissors','制作石头、布、剪刀游戏'],
  ['Choose Player 1 and Player 2','分配玩家 1 和玩家 2'],['Add radio to your game','给自己的游戏添加无线计分'],
  ['Play across two tabs','在两个标签页中对战'],['Show your teacher','向老师演示']
];
const mins = ['0–2','2–10','10–12','12–20','20–27','27–30'];
function pic(file,en,zh){return '<figure><img src="guide/'+file+'.webp?shake=2" alt="'+en.replaceAll('"','&quot;')+'"><figcaption>'+t(en,zh)+'</figcaption></figure>'}
function pairedCheck(k,en,zh){return '<label class="tick"><input type="checkbox" data-pair-check="'+k+'" '+(pair[k]?'checked':'')+'><span>'+t(en,zh)+'</span></label>'}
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
 case 1: body=handGuide();break;
 case 2:
  body='<p>'+t('Agree who will control each board. Use the group number your teacher gives your pair. Both boards use that same number.','商定谁控制哪块板。选择老师分配的组号，两块板必须用同一个组号。')+'</p><fieldset><legend>'+t('Who is Player 1?','谁是玩家 1？')+'</legend>'+[['paper','The partner who drew paper','制作布的同伴'],['scissors','The partner who drew scissors','制作剪刀的同伴']].map(([v,en,zh])=>'<label class="tick"><input type="radio" name="seat" value="'+v+'" '+(pair.seat===v?'checked':'')+'><span>'+t(en,zh)+'</span></label>').join('')+'</fieldset><p id="who-two">'+roleText()+'</p><label for="radio-pair">'+t('Your pair’s radio group','本组无线组号')+'</label> <select id="radio-pair"><option value="">—</option>'+Array.from({length:12},(_,i)=>'<option '+(i+1===pair.group?'selected':'')+' value="'+(i+1)+'">'+(i+1)+'</option>').join('')+'</select>';break;
 case 3:
  body=radioGuide()+'<div class="transfer"><h3>'+t('7 · Save your blocks and load the two boards','7 · 保存积木项目并加载到两块板')+'</h3>'+steps([
   ['In MakeCode, name your project and click the <b>Save</b> disk beside the name or use <b>Download</b>. Save the <b>.hex</b> on this laptop. If asked to connect a board, choose the file download option.','在 MakeCode 中为项目命名，点击名称旁边的保存图标或 Download，将 .hex 文件保存在本机。如果提示连接设备，选择下载文件。'],
   ['Choose that file below. The lesson copies your blocks into Player 1 and Player 2. Both players keep your drawings and the radio channel you set.','在下方选择刚下载的文件。网页将你们的积木复制到玩家 1 和玩家 2，保留自画手势及无线组号。']
  ])+'<label for="own-hex">'+t('Our finished MakeCode .hex','我们完成的 MakeCode .hex 文件')+'</label><input type="file" id="own-hex" accept=".hex">'+
   '<p id="prepare-msg" role="status">'+(pair.match?t('Both player tabs are ready.','两个玩家标签页已就绪。'):'')+'</p>'+
   '<details><summary>'+t('File download unavailable? Transfer the same project as text','不能下载文件？以文本形式传输同一项目')+'</summary>'+pic('javascript','Switch to JavaScript to copy your completed program.','切换到 JavaScript，复制已经完成的程序。')+'<p>'+t('Copy all the code from your completed game and paste it here. Both copies use exactly what you built in Blocks.','复制已完成游戏的全部代码，粘贴在这里。两份副本都使用你们在 Blocks 中制作的程序。')+'</p><label for="own-game">'+t('Completed game and radio code','完整游戏及无线代码')+'</label><textarea id="own-game" rows="5" spellcheck="false">'+safeText(pair.source||'')+'</textarea><button id="prepare-match">'+t('Use our completed code','使用我们完成的代码')+'</button></details></div>';break;
 case 4:{
  const url=r=>'player.html?match='+encodeURIComponent(pair.match)+'&p='+r+'&zh='+(bilingual?'1':'0');
  body='<p>'+t('On this laptop, open both links in the same browser profile. Give each partner their own tab. You can switch tabs or drag one into a second window.','在这台电脑的同一浏览器用户配置中打开下面两个链接，每人负责一个标签页。可以切换标签页，也可把一个拖到第二个窗口。')+'</p><div class="actions">'+[1,2].map(i=>'<a class="btn primary" href="'+url(i)+'" target="pixel_'+pair.match+'_'+i+'">'+t('Open Player '+i+' ↗','打开玩家 '+i+' ↗')+'</a>').join('')+'</div>'
    +'<div class="radio-gallery">'+pic('tab-1','Player 1 clicked SHAKE. The LEDs show rock this time. Your next shake could show a different hand.','玩家 1 点击 SHAKE（摇动），这次点阵显示石头。下次摇动时可能会出不同的手势。')+pic('tab-2','Player 2 pressed A. Wait for ME and YOU to scroll. The final 2 is Player 1’s score.','玩家 2 按了 A。等 ME（我方）和 YOU（对方）滚动显示完毕。最后的 2 是玩家 1 的得分。')+'</div>'
    +steps([['Wait until both tabs say <b>Receiving</b>. Each player clicks <b>SHAKE</b> once. Compare your two hands. Rock beats scissors, scissors beat paper, and paper beats rock.','等两个标签页都显示 Receiving。两人各点击一次 SHAKE，比较手势。石头胜剪刀，剪刀胜布，布胜石头。'],['Only the winner presses <b>A+B</b> once. On a tie, nobody scores; draw again. Wait two seconds, then press <b>A</b> in each tab. Read <b>ME</b> and <b>YOU</b>.','只有赢家同时按一次 A+B。平局不计分，再出拳。等两秒，再在两个标签页中按 A，读取 ME 和 YOU。'],['If Player 1 won the first round, Player 1 reads <b>ME 1, YOU 0</b>. Player 2 should read <b>ME 0, YOU 1</b>. B clears the LEDs and keeps the totals.','若玩家 1 赢了第一局，其屏幕显示 ME 1、YOU 0；玩家 2 应显示 ME 0、YOU 1。B 清屏，但保留分数。']])
    +'<details><summary>'+t('Still waiting for radio?','仍在等待无线信号？')+'</summary><p>'+t('Return here and open both player links on the same device in regular Chrome or Edge. In each MakeCode editor, start the simulator if it is stopped. Leave both tabs open. If your school browser blocks the editor, show your teacher before moving on.','返回此页，在同一台设备的普通 Chrome 或 Edge 中打开两个玩家链接。若模拟器已停止，请在各自的编辑器中启动。保持两个标签页打开。如学校浏览器阻止加载编辑器，请先向老师说明。')+'</p></details>'
    +pairedCheck('checkedRound','We played a round and each of us read the other player’s total.','我们已完成一局，并各自读出了对方的总分。');break;}
 case 5:
  body='<p>'+t('Keep both player tabs open and call your teacher over. While you wait, play another round and check the scores again.','保持两个玩家标签页打开，举手请老师过来。等待时可再玩一局并核对分数。')+'</p>'+steps([['<b>Player 1</b> starts a round. Both players draw, compare hands and agree who won.','玩家 1 开始一局，两人出拳、比较并确认胜方。'],['<b>Player 2</b> explains why only the winner presses A+B. Press A on both boards and show the screens so your teacher can see the points travelled.','玩家 2 解释为什么只有胜方按 A+B。在两块板上都按 A，向老师展示分数已传到对方。'],['Save the scored project: in a player tab, click <b>Download</b> in MakeCode. Keep the <b>.hex</b> file with your pair number.','保存含计分的项目：在任一玩家标签页点击 MakeCode 的 Download，保存带组号的 .hex 文件。']])+pairedCheck('approved','Our teacher watched our game and told us to continue to the Minecraft briefing.','老师已看过我们的游戏，并允许我们进入 Minecraft 说明。');break;
 }
 return '<section id="scores" class="lesson-card"><div class="k">'+t('CARD '+(pair.card+1)+' OF 6 · '+mins[pair.card]+' MIN','第 '+(pair.card+1)+' / 6 张 · 第 '+mins[pair.card]+' 分钟')+'</div><div class="track" aria-hidden="true">'+titles.map((_,i)=>'<i class="'+(i<=pair.card?'done':'')+'"></i>').join('')+'</div><h2>'+t(...titles[pair.card])+'</h2>'+body+actionRow()+'</section>';
}
function roleText(){if(!pair.seat)return '';return pair.seat==='paper'?t('Player 2 is the partner who drew scissors.','玩家 2 是制作剪刀的同伴。'):t('Player 2 is the partner who drew paper.','玩家 2 是制作布的同伴。')}
function changeCard(n){pair.card=n;rememberPair();render();$('#workspace').focus();$('#nav').scrollIntoView({block:'start'})}
function invalidateMatch(){
 if(pair.match){try{localStorage.removeItem('pixel-match-'+pair.match)}catch{}}
 delete pair.match;pair.approved=false;pair.checkedRound=false;
}
function makeCopies(game, projectFiles) {
 const code=game.trim();
 // Identify the two event stacks independently so the old button layout gets useful feedback.
 const events=code.split(/(?=\b(?:input\.on(?:Gesture|ButtonPressed)|radio\.onReceivedValue|basic\.forever)\s*\()/);
 const scoreOnShake=events.some(s=>/^input\.onGesture\s*\(\s*Gesture\.Shake\b/.test(s)&&/basic\.showString\s*\(\s*["']ME["']/i.test(s));
 if(scoreOnShake)throw Error(errorText('Move the hand-drawing stack into Input → on shake. Move the ME and YOU score display into on button A pressed, then save your game again.','把出拳积木移到 Input → on shake 内，把 ME 和 YOU 计分显示移到 on button A pressed 内，再保存游戏。'));
 if (!/input\.onGesture\s*\(\s*Gesture\.Shake\b/.test(code) || !/Button\.B\b/.test(code) || !/else/.test(code) || (code.match(/basic\.show(?:Leds|Icon|String)\s*\(/g)||[]).length<3) throw Error(errorText('Check the hand game: it needs Shake, B and a picture in each of the three branches.','请检查手势游戏：需有摇动和 B 事件，以及三个分支各自的图案。'));
 const groups=Array.from(code.matchAll(/radio\.setGroup\s*\(\s*(\d+)\s*\)/g),m=>Number(m[1]));
 if(!groups.length||groups.some(g=>g!==pair.group))throw Error(errorText('Open Radio → radio set group. Snap it inside on start, enter '+pair.group+' and save the project again.','打开 Radio → radio set group，把它放入 on start，填入 '+pair.group+' 并再次保存。'));
 if(!/Button\.AB\b/.test(code)||!code.includes('radio.sendValue('))throw Error(errorText('Check step 3: A+B should add one point and send the score value.','检查第 3 步：A+B 应加一分并发送总分。'));
 if(!code.includes('radio.onReceivedValue('))throw Error(errorText('Check step 4: add on radio received name value and store the incoming total.','检查第 4 步：添加 on radio received name value，并保存收到的总分。'));
 if(!code.includes('basic.forever(')||!/input\.onButtonPressed\s*\(\s*Button\.A\b/.test(code))throw Error(errorText('Finish the forever and on button A pressed stacks in steps 5 and 6. Save again.','完成第 5、6 步的 forever 和 on button A pressed 积木，再次保存。'));
 if(code.length>60000)throw Error(errorText('Choose the project for this hand game.','请选择本次手势游戏的项目。'));
 const editor=projectFiles?'blocksprj':'tsprj';
 const boards=[1,2].map(i=>{
   const name='Pair '+pair.group+' - Player '+i;
   const files=projectFiles?{...projectFiles}:{'main.ts':code,'main.blocks':''};
   const config=projectFiles?JSON.parse(files['pxt.json']):{files:['main.ts','main.blocks'],dependencies:{core:'*',radio:'*'}};
   files['pxt.json']=JSON.stringify({...config,name,preferredEditor:editor});
   const data={meta:{cloudId:'pxt/microbit',editor,name},source:JSON.stringify(files)};
   const bytes=LZMA.compress(JSON.stringify(data),1);
   return btoa(Array.from(bytes,b=>String.fromCharCode(b&255)).join(''));
 });
 const id=crypto.randomUUID();
 localStorage.setItem('pixel-match-'+id,JSON.stringify({group:pair.group,boards}));
 invalidateMatch();pair.match=id;pair.controls='shake-draw';pair.source=code;rememberPair();
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='own-hex')return;
 const file=e.target.files[0];invalidateMatch();rememberPair();$('#next-card').disabled=true;
 if(!file)return;
 try{
  if(file.size>8*1024*1024)throw Error(errorText('Choose the MakeCode HEX for this game.','请选择本游戏的 MakeCode HEX。'));
  const files=readBlocksHex(await file.text());
  makeCopies(files['main.ts'],files);
  $('#prepare-msg').innerHTML=t('Your blocks are ready on both boards, using radio group '+pair.group+'.','两块板上的积木已就绪，无线组号为 '+pair.group+'。');
  $('#next-card').disabled=false;
 }catch(err){$('#prepare-msg').textContent=err.message;}
});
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
  catch(err){$('#prepare-msg').textContent=err.message;$('#next-card').disabled=true}
 }
});
