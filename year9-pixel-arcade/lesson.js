const stages=[
['watch','Do Now','看一看','Catch the blink','抓住眨眼的一刻',4,'Watch the eyes. Point to what moves.','观察眼睛，指出哪里动了。'],
['notice','Types of Learning','学习类型','WAGBA','学习目标',4,'We are getting better at making a three-frame animation that a player can start and clear with buttons.','我们正在学习制作三帧动画，让玩家用按钮播放动画或清空屏幕。'],
['make','Main Task 1','主任务一','Make a pixel film with a secret ending','制作有秘密结尾的像素短片',20,'Pick a picture and choose how its story ends. Build three frames in on start so your film plays when the micro:bit starts.','选一个图案，决定故事的结尾。在 on start 里搭出三帧，让 micro:bit 启动时自动放映。'],
['pit','Learning Pit Stop','学习检查站','The silent playtest','无声试玩',3,'Watch your film once. Which light gives away the movement? Invite a partner to guess, or follow that light yourself.','看一遍动画。哪盏灯能让人猜出动作？请搭档猜一猜，或自己追踪这盏灯。'],
['swap','Main Task 2','主任务二','Turn your film into a memory game','把短片变成记忆游戏',13,'Program A to play your film and B to hide the ending. Can a player remember the last picture?','编写 A 按钮播放短片，B 按钮隐藏结尾。玩家能记住最后一幅图吗？'],
['board','Physical micro:bit','真机测试','Try your real micro:bit','连接并测试实体板',9,'Transfer your own project, then let a partner press A, B and A again.','传输自己的项目，请搭档依次按 A、B、A。'],
['extra','Extension','拓展','Direct a different move','导演一个新动作',4,'Adjust the timing or add a surprise ending. Ask a partner to spot the difference.','调整节奏，或加一个意外结局。让搭档找出变化。'],
['end','Plenary','总结','Predict one pixel','预测一个像素',3,'If the second digit changes from 1 to 0, which light goes out?','如果第 2 位从 1 变成 0，哪盏灯会熄灭？']];
const pics=['01-Two-frames','02-Read-one-row','03-Choose-a-move','04-Home-import','05-Choose-file','06-Find-frame-two','07-Two-eye-clicks','08-Worked-mystery'];
const img=(n,alt)=>'<img class="media" src="Visuals/'+pics[n-1]+'.png" alt="'+alt+'">';
const clip=(n,aut=false)=>'<video class="media" muted playsinline controls '+(aut?'autoplay loop':'')+' preload="metadata" aria-label="'+(n===1?'Finished blinking face':'Two clicks in the lower grid')+'" src="Recordings/'+(n===1?'01-Watch-the-blink':'02-Make-the-blink')+'.mp4"></video>';
const t=(en,cn)=>en+'<span class="zh" lang="zh-Hans">'+cn+'</span>';
const cohort=['9E','9T'].includes(new URLSearchParams(location.search).get('class'))?new URLSearchParams(location.search).get('class'):'Year 9';

const learningFocus={
 K:['Knowledge','知识','I want to read a row of pixels: which lights are on or off?','我想读懂一行像素：哪些灯亮，哪些灯灭？','Point to one row of your frame. Read it to a partner using 1 for on and 0 for off.','指出一帧中的一行，用 1（亮）和 0（灭）读给搭档听。'],
 S:['Skills','技能','I want to make my three frames look like one movement.','我想把三帧连起来，做出一个动作。','Play your animation. Point out one pixel you moved and show how that changed the movement.','播放动画，指出你移动的一个像素，展示动作有了什么变化。'],
 U:['Understanding','理解','I want to explain why my animation waits for button A.','我想解释为什么动画要等按下 A 才播放。','Show what happens before and after pressing A. Why does moving the frames from on start into the A event change when they play?','展示按 A 前后的区别。把三帧从 on start 移到 A 事件里，为什么会改变播放的时机？']
};
