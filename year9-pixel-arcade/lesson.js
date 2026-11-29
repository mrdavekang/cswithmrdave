const stages=[
['watch','Do Now','看一看','Catch the blink','抓住眨眼的一刻',4,'Watch the eyes. Point to what moves.','观察眼睛，指出哪里动了。'],
['notice','Learning goal','学习目标','Two pictures. One blink.','两幅图，一次眨眼。',4,'Find the two lights that change. What stays the same?','找出改变的两盏灯。什么保持不变？'],
['make','Main Task 1','主任务一','Make your move','做出你的动画',20,'Make a blink, choose a motion and build a three-frame loop.','先做眨眼，再选择动作，制作三帧循环动画。'],
['pit','Learning Pit Stop','学习检查站','The silent playtest','无声试玩',3,'Show your move without speaking. Let your partner guess.','不说话，展示动画，让搭档猜。'],
['swap','Main Task 2','主任务二','Give the player control','让玩家控制动画',13,'Keep your animation. Program A to play it once and B to clear the display.','保留自己的动画。让 A 播放一次，B 清屏。'],
['board','Physical micro:bit','真机测试','Try your real micro:bit','连接并测试实体板',9,'Transfer your own project, then let a partner press A, B and A again.','传输自己的项目，请搭档依次按 A、B、A。'],
['extra','Extension','拓展','Direct a different move','导演一个新动作',4,'Adjust the timing or add a surprise ending. Ask a partner to spot the difference.','调整节奏，或加一个意外结局。让搭档找出变化。'],
['end','Plenary','总结','Predict one pixel','预测一个像素',3,'If the second digit changes from 1 to 0, which light goes out?','如果第 2 位从 1 变成 0，哪盏灯会熄灭？']];
const pics=['01-Two-frames','02-Read-one-row','03-Choose-a-move','04-Home-import','05-Choose-file','06-Find-frame-two','07-Two-eye-clicks','08-Worked-mystery'];
const img=(n,alt)=>'<img class="media" src="Visuals/'+pics[n-1]+'.png" alt="'+alt+'">';
const clip=(n,aut=false)=>'<video class="media" muted playsinline controls '+(aut?'autoplay loop':'')+' preload="metadata" aria-label="'+(n===1?'Finished blinking face':'Two clicks in the lower grid')+'" src="Recordings/'+(n===1?'01-Watch-the-blink':'02-Make-the-blink')+'.mp4"></video>';
const t=(en,cn)=>en+'<span class="zh" lang="zh-Hans">'+cn+'</span>';
const cohort=['9E','9T'].includes(new URLSearchParams(location.search).get('class'))?new URLSearchParams(location.search).get('class'):'Year 9';
