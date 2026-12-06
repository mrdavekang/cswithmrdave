const homeworkURL='https://www.gimkit.com/join/6b14e7e2e07c8d0bf3fea3dd';
const homeworkMode='Gimkit · Don’t Look Down';
function stageActivity(c){
 const section=(name,content)=>'<article class="panel padded activity"><h2>'+words(name)+'</h2>'+content+'</article>';
 if(c.kind==='recall'){
   const notes=[
     pair('Find the two event headers. Think about what starts each stack.','找到两个事件的标题，想想是什么触发了每组积木。'),
     pair('These three LED pictures belong together. Which event should hold them?','这三幅 LED 图案要放在一起。应该放在哪个事件中？'),
     pair('Compare the eyes in these two frames. Look for the square that changed.','比较这两帧的眼睛，找出发生变化的方格。'),
     pair('Start at the A event and follow its stack from top to bottom.','从 A 按钮事件开始，从上到下读这组积木。'),
     pair('Read the instruction inside the B event. Predict what happens to the lit pixels.','读一读 B 事件里的指令，预测亮着的像素会怎样。'),
     pair('Look at the block wrapped around both heart pictures.','看看包住两幅爱心图案的是哪块积木。'),
     pair('These are the two events as written. Check the letter on each one.','这是修改前的两个事件。看看两个事件顶部各写着哪个字母。'),
     pair('The upper grid shows the starting tile. Count the columns from the left, starting at 1 for this question.','上面的方格是方块的起点。本题从左往右数列，第一列记为 1。'),
     pair('One event holds three pictures. The other holds a single instruction.','一个事件里有三幅图，另一个里只有一条指令。'),
     pair('This is the program before your change. Find the blink frames and the empty event.','这是修改前的程序。找到眨眼的三帧图案和空的事件积木。')
   ];
   const ref='assets/recall/'+String(c.number).padStart(2,'0')+'.png';
   const alt=c.example.map(line=>line[state.zh?1:0]).join('. ');
   return section(pair('Last lesson’s animation','上节课的动画'),'<figure class="recall-shot"><button class="screen" data-zoom="recall" aria-label="'+(state.zh?'放大 MakeCode 截图':'Enlarge MakeCode screenshot')+'"><img id="recallShot" src="'+ref+'" alt="'+esc(alt)+'"></button><figcaption>'+words(notes[c.number-1])+'</figcaption></figure><button class="smallbtn" data-zoom="recall">'+t('Enlarge blocks ↗','放大积木 ↗')+'</button><details class="hint"><summary>'+t('Read the blocks as text','查看积木的文字说明')+'</summary><ul class="recall-example">'+c.example.map(line=>'<li>'+words(line)+'</li>').join('')+'</ul></details>');
 }
 if(c.kind==='focus')return section(pair('What you will get better at','今天的学习目标'),'<dl>'+[[pair('Knowledge','知识'),pair('Find a light from its column and row, counting from 0.','从 0 开始数，用列和行找到光点。')],[pair('Skills','技能'),pair('Connect A, B and A+B to the actions you want, then try each one.','将 A、B 和 A+B 接到对应动作，再逐一测试。')],[pair('Understanding','理解'),pair('Use the position of the ball and the keeper to explain the result.','用球与守门员的位置解释射门结果。')]].map(([a,b])=>'<dt>'+words(a)+'</dt><dd>'+words(b)+'</dd>').join('')+'</dl>');
 if(c.kind==='pit')return section(pair('A button that is one press behind','慢一次按键的按钮'),'<p>'+t('Start with the ball on the left (ball = 1). Inside the B event, the teammate has put these blocks in this order.','球从左边出发（ball = 1）。队友在 B 事件里依次放了这两块积木。')+'</p><ol class="snippet"><li><code>call drawPitch</code></li><li><code>set ball to 3</code></li></ol><details><summary>'+t('Replay the redraw demonstration','重看重画球场的演示')+'</summary><video class="media" controls playsinline preload="none" src="assets/clips/2.mp4"></video></details>');
 if(c.kind==='plenary'){
 const selected=state.answers[cards.indexOf(focus)];
 return section(pair('Return to your learning focus','回顾你的学习目标'),'<p><b>'+words(focus.options[selected]||pair('Your simulator test','你的模拟器测试'))+'</b></p><p>'+words([pair('Where did the ball move when you changed x? Which coordinate stayed the same?','改变 x 后，球移到哪里？哪个坐标保持不变？'),pair('Which buttons did you test, in what order, and what happened?','你按什么顺序测试了哪些按钮？结果怎样？'),pair('Both shots went left. Why did only one score?','两次都向左射。为什么只有一次进球？')][selected]||pair('Describe one result you observed.','描述你观察到的一个结果。'))+'</p>');
 }
 return section(pair('Your extension assignment','你的拓展作业'),'<p>'+t('Play the 15 bilingual questions on coordinates, button events, loops, functions and scoring. Questions repeat as you work towards 100 correct answers.','完成 15 道中英双语题，涵盖坐标、按钮事件、循环、函数和进球判断。题目会重复，目标是累计答对 100 题。')+'</p><p>'+t('Answer correctly to earn energy for the climb. Gimkit finishes the assignment at 100 correct answers or when you reach the very top. Due Monday 14 December at noon (Malaysia time).','答对题目可获得攀登能量。答对 100 题或登上最高峰，Gimkit 就会结束作业。截止时间：12 月 14 日星期一中午 12 点（马来西亚时间）。')+'</p><div class="actions"><a class="btn" href="'+homeworkURL+'" target="_blank" rel="noopener">'+t('Play '+homeworkMode+' ↗','打开 '+homeworkMode+' ↗')+'</a></div>');
}
