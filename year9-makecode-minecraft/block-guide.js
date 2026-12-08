'use strict';

function buildGroup(en, zh, instructions, visual) {
  return '<div class="block-group"><div><h3>'+t(en,zh)+'</h3>'+steps(instructions)+'</div>'+visual+'</div>';
}

function handGuide() {
  const hand=(id,en,zh,rows,cn,tip,tipZh)=>buildGroup(en,zh,[
    ['Open <b>Basic → show leds</b>. Drag one grid into <b>'+tip+'</b>. Let go when it snaps inside the branch.','打开 <b>Basic → show leds</b>，把一个点阵拖入<b>'+tipZh+'</b>，看到吸附提示后松手。'],
    ['Click the squares shown, reading each row from left to right. '+rows,'从上到下逐行操作，每行从左到右数。'+cn]
  ],pic('hand-'+id,en+' · match the lit squares in this branch.',zh+' · 对照此分支点亮方格。'));
  return '<p>'+t('Open a blank Blocks project. One partner builds the draw and rock. Swap at paper so both of you use the editor. Keep this project open through the radio task.','打开空白积木项目。一人制作抽拳逻辑和石头图案，做到布时交换键盘。保留此项目，稍后继续搭建无线计分。')+'</p>'
    +'<details><summary>'+t('Already built the button A version?','已经用按键 A 做好旧版？')+'</summary><p>'+t('Find <b>on shake</b>, or drag one from Input. If it already holds the score display, park that stack on the workspace. Lift the whole hand-game stack by its first <b>set move</b> block and snap it inside on shake. If you parked the ME and YOU stack, move it into the empty <b>on button A pressed</b> event. Keep just one event for each control.','找到 on shake，或从 Input 拖出一个。如果里面已有计分积木，先把计分积木移到工作区空白处。抓住第一块 set move，把整组出拳积木移到 on shake 里。若原来的 on shake 已有 ME 和 YOU 计分显示，先把计分积木移到空出来的 on button A pressed 里。每种输入只保留一个对应事件。')+'</p></details>'
    +'<a class="btn primary" target="_blank" rel="noopener" href="https://makecode.microbit.org/#project:'+starterFiles.blank+'">'+t('Open a blank hand-game project ↗','打开空白手势游戏项目 ↗')+'</a>'
    +'<details><summary>'+t('Need a head start?','需要起步帮助？')+'</summary><p>'+t('This starter already contains Shake, the random draw, the branches, rock and B. Compare it with steps 1–3. In the last two branches replace each clear screen with your own show leds. Continue at paper.','此起始文件已包含摇动事件、随机数、三个分支、石头图案和 B。对照第 1–3 部分，把后两个分支里的 clear screen 换成 show leds，从布的图案继续。')+'</p><a class="btn" target="_blank" rel="noopener" href="https://makecode.microbit.org/#project:'+starterFiles.rps+'">'+t('Open the partly built game ↗','打开部分完成的游戏 ↗')+'</a>'+pic('game-start','Starter check: rock is ready. Replace the two clear screen blocks with paper and scissors.','对照起始程序：石头已完成。把两个 clear screen 分别换成布和剪刀的点阵。')+'</details>'
    +buildGroup('1 · Shake to draw one number','1 · 摇动抽一个数',[
      ['Click <b>Input</b>. Drag <b>on shake</b> onto empty workspace. Leave the gesture set to <b>shake</b>.','点击 Input，将 on shake 拖到空白处，手势下拉菜单保留 shake。'],
      ['Open <b>Variables → Make a Variable</b>. Type <b>move</b> and confirm. This holds the number for one round.','打开 Variables → Make a Variable，输入 move 并确认。它保存本轮抽到的数。'],
      ['From <b>Variables</b>, snap <b>set move to 0</b> inside <b>on shake</b>. From <b>Math</b>, drag <b>pick random</b> onto its 0. Change the two ends to <b>1</b> and <b>3</b>.','从 Variables 把 set move to 0 放入 on shake。将 Math 里的 pick random 拖到 0 上，把两个端点改为 1 和 3。']
    ],'<div>'+pic('shake-drawer','Open Input. Drag the highlighted on shake block onto empty space.','打开 Input（输入），把框出的 on shake（当摇动时）积木拖到空白处。')+pic('draw','Shaking stores one random number in move. The decision goes underneath.','摇动时将一个随机数存入 move。判断积木接在下方。')+'</div>')
    +buildGroup('2 · Give each number a branch','2 · 为三个数分别设置分支',[
      ['Open <b>Logic → Conditionals</b>. Snap <b>if true then</b> under the red set block, still inside <b>on shake</b>. Use the <b>+</b> on this if block until it has <b>if</b>, <b>else if</b> and <b>else</b>.','在 Logic → Conditionals 中拖出 if true then，接在 on shake 内红色赋值块下方。点击 if 块的 +，直到有 if、else if 和 else 三层。'],
      ['In <b>Logic → Comparison</b>, drag <b>0 = 0</b> over the first true socket. From <b>Variables</b> put the small oval <b>move</b> in the left 0. Type <b>1</b> on the right.','把 Logic → Comparison 的 0 = 0 拖到第一个 true 槽。从 Variables 把椭圆形 move 放在左边，右边填 1。'],
      ['Repeat in the second condition beside <b>else if</b>, this time building <b>move = 2</b>. Leave the final else without a comparison. If the roll is neither 1 nor 2, it must be 3.','在 else if 内重复，改成 move = 2。最后的 else 无需条件：如果不是 1 或 2，就一定是 3。']
    ],pic('branches','Read down the stack: 1 shows rock, 2 shows paper, and the remaining roll shows scissors.','从上往下读：1 显示石头，2 显示布，剩下的结果显示剪刀。'))
    +hand('rock','3 · Draw rock','3 · 画石头','Leave rows 1 and 5 dark. In rows 2 and 4 light columns 2–4. Light all five squares in row 3.','第 1、5 行留空。第 2、4 行点亮第 2–4 列；第 3 行全亮。','if move = 1','if move = 1 分支')
    +hand('paper','4 · Swap partners and draw paper','4 · 交换键盘，画布','In every row light columns 2, 3 and 4. The tall rectangle is your sheet of paper.','每一行都点亮第 2、3、4 列，形成一张竖直的纸。','else if move = 2','else if move = 2 分支')
    +hand('scissors','5 · Draw scissors','5 · 画剪刀','Make an X. Rows 1 and 5 use columns 1 and 5. Rows 2 and 4 use columns 2 and 4. In row 3 light only the centre.','画一个 X。第 1、5 行亮第 1、5 列；第 2、4 行亮第 2、4 列；第 3 行只亮中心。','the final else','最后的 else 分支')
    +buildGroup('6 · Clear and test the display','6 · 清屏并测试',[
      ['From <b>Input</b> drag an <b>on button A pressed</b> onto empty space. Click its A dropdown and choose <b>B</b>.','从 Input 拖一个 on button A pressed 到空白处，将 A 下拉选项改成 B。'],
      ['Open <b>Basic</b> and snap <b>clear screen</b> inside B. Click <b>SHAKE</b> on the simulator several times. With a physical micro:bit, shake the board gently. Each shake shows one hand. Repeats can happen. Click B: the LEDs go dark.','从 Basic 把 clear screen 接在 B 内。在模拟器上多次点击 SHAKE；使用实物时轻轻摇动板子。每次摇动显示一个手势，可能重复。按 B，所有灯应熄灭。'],
      ['To check every design on purpose, park <b>pick random</b> beside the stack. Type <b>1</b>, then <b>2</b>, then <b>3</b> into <b>set move to</b>, clicking SHAKE after each change. Expect rock, paper, scissors in that order. Snap <b>pick random 1 to 3</b> back before playing.', '要逐一检查图案，可把 pick random 暂时移到旁边。在 set move to 中依次输入 1、2、3，每次改完点击 SHAKE。应依次显示石头、布、剪刀。正式游戏前把 pick random 1 to 3 放回原位。'],
      ['If a hand is blank, check its grid. If you keep seeing only the last hand, check that each grid sits inside its own branch.','如果出现空白结果，检查相应点阵。如果总看到最后一个图案，检查三个点阵是否分别放在各自的分支内。']
    ],pic('clear','B clears the picture. Keep the hand-game blocks inside on shake.','B 负责清屏。手势游戏积木保留在 on shake 内。'))
    +pairedCheck('gameBuilt','We built three hands and tested Shake and B.','我们已完成三个手势，并测试摇动和 B。');
}

function radioGuide() {
  const group=Number(pair.group);
  return '<p>'+t('Return to your hand game and stay in <b>Blocks</b>. Player 1 builds the channel and send event. Player 2 builds the receiver and score display. Both boards will run this same project.','回到刚才的手势游戏，留在 Blocks。玩家 1 搭建频道与发送事件，玩家 2 搭建接收和显示。两块板运行同一份程序。')+'</p>'
    +buildGroup('1 · Tune both boards to group '+group,'1 · 两块板都设置为第 '+group+' 组',[
      ['Find the blue <b>on start</b> block. If it is missing, drag <b>on start</b> from the <b>Basic</b> drawer (use Search for “on start” if needed).','找到蓝色 on start。如果没有，从 Basic 拖出 on start，也可以搜索 on start。'],
      ['Click the pink <b>Radio</b> drawer. Find <b>radio set group</b>. Drag it from the drawer and snap it <b>inside on start</b>.','点击粉色 Radio 工具箱，找到 radio set group，把它拖进 on start 内并接好。'],
      ['Click the white number in <b>radio set group</b>. Enter <b>'+group+'</b>, your teacher’s number for this pair. Both Player 1 and Player 2 must use <b>'+group+'</b>. Other pairs use different groups.','点击 radio set group 中的白色数字，输入本组的 <b>'+group+'</b>。玩家 1 和玩家 2 都用 <b>'+group+'</b>，其他组用不同的号码。'],
      ['Point to the setting together before you continue. Choosing the group on the lesson page tells you which number to enter in MakeCode.','两人一起指出积木里的组号再继续。课堂网页上选的号码就是要填入 MakeCode 积木的数。']
    ],pic('radio-drawer','Open Radio and find the set group block.','打开 Radio，找到 set group 积木。'))
    +buildGroup('2 · Give each score a place to live','2 · 创建两个计分变量',[
      ['Open <b>Variables → Make a Variable</b> twice. Name the variables <b>myScore</b> and <b>partnerScore</b>.','打开 Variables → Make a Variable 两次，分别命名为 myScore 和 partnerScore。'],
      ['Under the group block in <b>on start</b>, add <b>set myScore to 0</b>. Add another set block, choose <b>partnerScore</b> in its dropdown and enter <b>-1</b>.','在 on start 的组号块下放入 set myScore to 0。再放一个 set，用下拉菜单选 partnerScore，并输入 -1。'],
      ['Zero means a real score. Minus one means the other board has yet to send a score.','0 是有效分数。-1 表示尚未收到另一块板的分数。']
    ],pic('group-start','Example group 7. Use your own group number. myScore starts at zero.','截图示例是第 7 组，请输入自己的组号。myScore 从 0 开始。'))
    +buildGroup('3 · Award one point and send the total','3 · 加一分，发送总分',[
      ['From <b>Input</b> drag a new <b>on button A pressed</b> onto empty space. Open its dropdown and choose <b>A+B</b>. Keep the existing shake and B events.','从 Input 新拖一个 on button A pressed 到空白处，选择 A+B。保留原有的摇动和 B 事件。'],
      ['Inside A+B snap <b>Variables → change myScore by 1</b>. Choose myScore using the dropdown.','在 A+B 内接入 Variables → change myScore by 1。用下拉菜单选择 myScore。'],
      ['Under it snap <b>Radio → radio send value “name” = 0</b>. Change the text to <b>score</b>. Drag the oval <b>myScore</b> from Variables onto the 0.','在下方接入 Radio → radio send value “name” = 0。把文字改成 score，再将 Variables 中的椭圆 myScore 拖到 0 上。']
    ],pic('award','① Increase the winner’s own score. ② Broadcast the new total under the name score.','① 胜方自己的分数加一。② 以 score 为名广播新总分。'))
    +buildGroup('4 · Receive the other player’s total','4 · 接收对方的总分',[
      ['Swap the keyboard. From <b>Radio</b> drag <b>on radio received name value</b> onto empty space. Choose the event with both name and value.','交换键盘。从 Radio 拖出带有 name 和 value 两个参数的 on radio received 事件，放在空白处。'],
      ['Put <b>Logic → if true then</b> inside it. Replace true with an equality comparison <b>=</b>. Drag a copy of <b>name</b> from the event header into the left socket. In the right socket put an empty text block from <b>Advanced → Text</b>, then type <b>score</b>.','在里面放入 Logic → if true then，把 true 换成等于比较。把事件顶部的 name 拖到左槽。在右槽放入 Advanced → Text 的空文本块，输入 score。'],
      ['Inside that if, snap <b>Variables → set partnerScore to 0</b>. Drag <b>value</b> from the event header over the 0. A received total of 2 now sets the partner’s score to 2.','在 if 内放入 set partnerScore to 0，把事件顶部的 value 拖到 0 上。收到总分 2 时，同伴分数就设为 2。']
    ],pic('receive','The name identifies a score message. Its value is the number to store.','name 用来识别计分消息，value 是要保存的数字。'))
    +buildGroup('5 · Keep the two games in sync','5 · 持续同步两块板',[
      ['Find the separate <b>Basic → forever</b> loop. Inside it put another <b>radio send value</b>. Set its name to <b>score</b> and its number to the variable <b>myScore</b>.','找到独立的 Basic → forever。在循环内再放入 radio send value，名称填 score，数值放变量 myScore。'],
      ['Below send, add <b>Basic → pause (ms)</b>. Set it to <b>1500</b> (1.5 seconds). A partner who joins late will receive the current total.','在发送块下接入 Basic → pause (ms)，设为 1500（1.5 秒）。后加入的同伴也会收到当前总分。']
    ],pic('keep-sending','Inside forever, send first and pause second.','在 forever 内先发送，再暂停。'))
    +buildGroup('6 · Press A to read both scores','6 · 按 A 查看双方分数',[
      ['From <b>Input</b> drag <b>on button A pressed</b> into empty space. Leave its dropdown on <b>A</b>. Inside, stack <b>Basic → show string</b> with <b>ME</b>, then <b>show number</b> with the oval <b>myScore</b>.','从 Input 拖出 on button A pressed，下拉菜单保留 A。先在里面放 Basic → show string 并输入 ME，再放 show number，把椭圆 myScore 接入数字槽。'],
      ['Add another <b>show string</b> underneath and type <b>YOU</b>. Below it add <b>Logic → if / else</b>. In its test put <b>partnerScore &lt; 0</b> using a comparison and the partnerScore variable.','在下方再放 show string，输入 YOU。接上 Logic → if / else，在判断槽中拼出 partnerScore &lt; 0。'],
      ['Inside if, use <b>show string “?”</b>. Inside else, use <b>show number partnerScore</b>. Pressing A will now show either a waiting signal or your partner’s total.','在 if 内放 show string “?”；在 else 内放 show number partnerScore。按 A 后就能看到等待提示或对方的分数。']
    ],pic('read','Follow the stack from top to bottom. ME is this player; YOU is the other player.','从上往下读这组积木。ME 表示自己，YOU 表示对方。'));
}
