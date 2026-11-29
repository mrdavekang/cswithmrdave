const stages=[
['watch','Do Now','看一看','Catch the blink','抓住眨眼的一刻',6,'Watch the eyes. Point to what moves.','观察眼睛，指出哪里动了。'],
['notice','Learning goal','学习目标','Two pictures. One blink.','两幅图，一次眨眼。',6,'Find the two lights that change. What stays the same?','找出改变的两盏灯。什么保持不变？'],
['make','Main Task 1','主任务一','Make your move','做出你的动画',15,'Open the starter. Turn off the two eyes in Frame 2. Then remix it.','打开起始项目，熄灭第 2 帧的两只眼睛，再改成自己的动作。'],
['pit','Learning Pit Stop','学习检查站','The silent playtest','无声试玩',5,'Show your move without speaking. Let your partner guess.','不说话，展示动画，让搭档猜。'],
['swap','Main Task 2','主任务二','Send a secret row','传递神秘的一行',16,'Use Frame 2 of your own animation. Can a partner repair the missing row?','用自己动画的第 2 帧。搭档能复原缺少的一行吗？'],
['extra','Extension','拓展','Direct a different move','导演一个新动作',7,'Make a sleepy blink or make a ball bounce back. Still decoding? Finish your card first.','让眨眼变得困倦，或让球弹回来。还在解码？先完成卡片。'],
['end','Plenary','总结','Predict one pixel','预测一个像素',5,'If the second digit changes from 1 to 0, which light goes out?','如果第 2 位从 1 变成 0，哪盏灯会熄灭？']];
const pics=['01-Two-frames','02-Read-one-row','03-Choose-a-move','04-Home-import','05-Choose-file','06-Find-frame-two','07-Two-eye-clicks','08-Worked-mystery'];
const img=(n,alt)=>'<img class="media" src="Visuals/'+pics[n-1]+'.png" alt="'+alt+'">';
const clip=(n,aut=false)=>'<video class="media" muted playsinline controls '+(aut?'autoplay loop':'')+' preload="metadata" aria-label="'+(n===1?'Finished blinking face':'Two clicks in the lower grid')+'" src="Recordings/'+(n===1?'01-Watch-the-blink':'02-Make-the-blink')+'.mp4"></video>';
const t=(en,cn)=>en+'<span class="zh" lang="zh-Hans">'+cn+'</span>';
const cohort=['9E','9T'].includes(new URLSearchParams(location.search).get('class'))?new URLSearchParams(location.search).get('class'):'Year 9';
