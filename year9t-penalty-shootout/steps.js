const BUILD_STEPS = [
 [
  [
   1,
   "Open MakeCode. Choose Home → Import.",
   "打开 MakeCode，在主页点 Import。"
  ],
  [
   2,
   "Choose Import File. Select Penalty-Shootout-Starter.hex from the projects folder.",
   "点 Import File，选择项目文件夹中的 Penalty-Shootout-Starter.hex。"
  ],
  [
   3,
   "Select Go ahead! and switch to Blocks if needed.",
   "点 Go ahead!，如有需要切换至 Blocks。"
  ],
  [
   4,
   "Find the ball and keeper on the simulator. Click the play triangle if the board is grey.",
   "找到球和守门员。若模拟器是灰色，点播放三角形。"
  ],
  [
   5,
   "Find the top-left LED. It is (0, 0).",
   "找到左上角的灯，它的坐标是 (0, 0)。"
  ],
  [
   6,
   "Find (1, 4): move one place right, then four down. Find the block that lights it.",
   "向右一格再向下四格，找到 (1, 4)，再找出点亮它的积木。"
  ],
  [
   7,
   "In on start, change the value beside ball from 1 to 3. Predict the new position.",
   "在 on start 中把 ball 从 1 改成 3，先预测新的位置。"
  ],
  [
   8,
   "Restart the simulator. Check your prediction, then restore 1 and restart.",
   "重启模拟器，核对预测；再改回 1 并重启。"
  ],
  [
   9,
   "Trace drawPitch. Point to the block for the head, the three arm lights, and the ball.",
   "顺着 drawPitch 找到画头、三盏手臂灯和球的积木。"
  ],
  [
   10,
   "Find Advanced → Functions → call drawPitch. Leave the function definition where it is.",
   "找到 Advanced → Functions → call drawPitch。函数定义保留在原处。"
  ],
  [
   11,
   "Drag Input → on button A pressed onto empty workspace.",
   "把 Input 的 on button A pressed 拖到空白区域。"
  ],
  [
   12,
   "From Logic, put if inside the A event.",
   "从 Logic 把 if 放入 A 事件。"
  ],
  [
   13,
   "Drag the aiming value from Variables into the condition socket.",
   "从 Variables 把 aiming 放进条件槽。"
  ],
  [
   14,
   "Inside if, add Variables → set … to. Choose ball and enter 1.",
   "在 if 里面加入赋值积木，选 ball 并输入 1。"
  ],
  [
   15,
   "Snap call drawPitch immediately below set ball to 1, inside the same if.",
   "将 call drawPitch 接在 set ball to 1 下方，仍然在同一个 if 里面。"
  ],
  [
   16,
   "Duplicate the whole A event or build another. Choose B in its dropdown.",
   "复制整个 A 事件或另搭一个，把下拉菜单改为 B。"
  ],
  [
   17,
   "In B, change only the ball number to 3. Keep call drawPitch.",
   "在 B 中把球的列号改成 3，保留 call drawPitch。"
  ],
  [
   18,
   "Click B, A, B on the simulator. You should see one ball move right, left, right. If stuck, watch recording 02.",
   "依次点 B、A、B。应看到一个球向右、向左、再向右。遇到困难可看录像 02。"
  ]
 ],
 [
  [
   1,
   "Keep your working A and B events. Find Basic → forever.",
   "保留已经能用的 A、B 事件。找到 Basic → forever。"
  ],
  [
   2,
   "Drag forever into empty workspace.",
   "将 forever 拖到空白处。"
  ],
  [
   3,
   "Inside forever, add Basic → pause (ms). Enter 1400.",
   "在 forever 中加入 Basic 的 pause (ms)，输入 1400。"
  ],
  [
   4,
   "Below pause, add Logic → if. Use aiming as its condition.",
   "在暂停下面加 if，把 aiming 放进条件槽。"
  ],
  [
   5,
   "Put a second if inside the first. Add else with the plus control if needed.",
   "在第一个 if 内再加一个 if。用加号添加 else 分支。"
  ],
  [
   6,
   "In the inner condition put Logic → comparison (=). Compare keeper with 1.",
   "内层条件使用 Logic 的等号，比较 keeper 和 1。"
  ],
  [
   7,
   "In then, set keeper to 3.",
   "在 then 分支把 keeper 设为 3。"
  ],
  [
   8,
   "In else, set keeper to 1.",
   "在 else 分支把 keeper 设为 1。"
  ],
  [
   9,
   "After both branches, still inside if aiming, add call drawPitch.",
   "在两个分支的下方、外层 if aiming 的里面，加入 call drawPitch。"
  ],
  [
   10,
   "Wait for two keeper moves. It should switch sides while the ball stays still.",
   "等守门员移动两次。它应左右换位，而球不动。"
  ],
  [
   11,
   "Drag in a new Input button event. Choose A+B.",
   "新建一个 Input 按钮事件，选择 A+B。"
  ],
  [
   12,
   "Put if aiming inside the A+B event.",
   "在 A+B 事件里面加入 if aiming。"
  ],
  [
   13,
   "Inside that if, set aiming to false. The keeper holds its position during the kick.",
   "在这个 if 内将 aiming 设为 false。射门期间守门员就会保持原位。"
  ],
  [
   14,
   "Add call kickBall directly below. Trace the supplied function or watch recording 03.",
   "在下一行接上 call kickBall。查看提供的函数或观看录像 03。"
  ],
  [
   15,
   "Follow shotY through 4, 3, 2, 1. Explain why a smaller y brings the ball nearer the top.",
   "追踪 shotY 从 4 到 3、2、1。说说为什么 y 越小，球越靠上。"
  ],
  [
   16,
   "After call kickBall, add a new if/else. Compare ball = keeper.",
   "在 call kickBall 下加新的 if/else，判断 ball 是否等于 keeper。"
  ],
  [
   17,
   "In then, add Basic → show icon and choose the cross. A matching lane means a save.",
   "在 then 中添加 show icon，选叉号。同一列表示球被扑住。"
  ],
  [
   18,
   "In else, show the tick. A different lane means a goal.",
   "在 else 中显示对勾。不同列表示进球。"
  ],
  [
   19,
   "After this whole decision, still inside if aiming, add pause (ms) 650 and call drawPitch.",
   "在整个判断下方、外层 if aiming 内，接上 650 毫秒的暂停和 call drawPitch。"
  ],
  [
   20,
   "Under drawPitch, set aiming back to true so the next kick is possible.",
   "在 drawPitch 下将 aiming 改回 true，准备下一次射门。"
  ],
  [
   21,
   "Test a goal. Aim left with A. When the keeper is on the right, click the simulator’s A+B control. Expect a tick.",
   "测试进球。按 A 向左瞄准。守门员在右边时点模拟器的 A+B，应出现对勾。"
  ],
  [
   22,
   "Test a save. Keep aiming left. Kick when the keeper is on the left. Expect a cross, then the pitch again.",
   "测试扑救。仍向左瞄准，等守门员也在左边时射门。应先显示叉号，再恢复球场。"
  ]
 ]
];
