// The names and drawing cues follow the three real LED grids in workshop.js.
const drawings = [
  [
    ['Both eyes open', '双眼睁开', 'Two lights on row 2 are the eyes. The smile takes up the bottom two rows.', '第 2 行的两盏灯是眼睛。笑脸的嘴占最下面两行。'],
    ['One eye open', '一只眼睛睁开', 'Keep the smile. On row 2, light only column 4. The eye on the left has closed.', '保留笑脸。第 2 行只点亮第 4 列。左眼已经闭上。'],
    ['Both eyes closed', '双眼闭上', 'Leave row 2 dark. Copy the same smile into the bottom two rows.', '第 2 行全部熄灭。在最下面两行画出同样的笑脸。']
  ], [
    ['Number 3', '数字 3', 'Find three short bars. The two single lights on the right join them into a 3.', '找到三条短横线。右侧的两盏灯把横线连成数字 3。'],
    ['Number 2', '数字 2', 'Draw the three bars again. On row 2 light column 4. On row 4 light column 2.', '再画三条横线。第 2 行点亮第 4 列，第 4 行点亮第 2 列。'],
    ['Number 1', '数字 1', 'Use column 3 for the stem. Add the light just left of it on row 2 and a three-light base on row 5.', '用第 3 列画竖线。第 2 行在竖线左侧加一盏灯，第 5 行画三格宽的底座。']
  ], [
    ['Tile on the left', '方块在左边', 'The four lights form a square on rows 2 and 3, in columns 1 and 2.', '四盏灯组成方块，位于第 2、3 行和第 1、2 列。'],
    ['Tile in the middle', '方块在中间', 'Keep rows 2 and 3. In both rows light columns 2 and 3. Leave the old left edge dark.', '仍画在第 2、3 行。两行都点亮第 2、3 列，原来的左边缘保持暗。'],
    ['Tile one step farther right', '方块再向右一格', 'Use the same two rows. This time light columns 3 and 4 in each row.', '还是这两行。这次每行点亮第 3、4 列。']
  ], [
    ['Small heart', '小爱心', 'Two lights on row 3 and one below them make a tiny heart.', '第 3 行两盏灯，下面一盏灯，组成小爱心。'],
    ['Medium heart', '中爱心', 'Put two lights on row 2, three in the middle of row 3 and one in the middle of row 4.', '第 2 行点两盏灯，第 3 行中间点三盏，第 4 行正中点一盏。'],
    ['Large heart', '大爱心', 'Draw the two tips on row 1. Fill rows 2 and 3, then narrow the heart to one light at the bottom.', '第 1 行画出爱心的两个顶部。点满第 2、3 行，然后逐行收窄，底部只亮一盏灯。']
  ], [
    ['Top-left light on', '左上角亮', 'Start with the top-left light on. Alternate lit and dark squares in every row.', '从左上角亮灯开始。每一行都让亮格和暗格交替。'],
    ['Top-left light off', '左上角灭', 'Reverse every square. Row 1 now lights columns 2 and 4. Start row 2 with a lit square.', '把每个格子的亮灭反过来。现在第 1 行点亮第 2、4 列，第 2 行从亮格开始。'],
    ['First pattern returns', '回到第一种图案', 'Copy Frame 1. The top-left light comes back. The middle frame must still be different.', '照着第 1 帧画。左上角再次亮起，中间那一帧仍要不同。']
  ], [
    ['Drops below the cloud', '雨滴在云下', 'The cloud fills the top two rows. Two drops sit just underneath on row 3.', '云在最上面两行，两滴雨紧贴云的下方，位于第 3 行。'],
    ['Drops on row 4', '雨滴在第 4 行', 'Keep the cloud. Leave row 3 dark. Put the drops on row 4, columns 2 and 4.', '保留云，第 3 行留空。把雨滴移到第 4 行的第 2、4 列。'],
    ['Drops on the bottom row', '雨滴到了底行', 'Keep the cloud in place. Leave rows 3 and 4 dark. Put both drops on row 5.', '保持云的位置。第 3、4 行留空，把两滴雨画在第 5 行。']
  ], [
    ['Low charge', '电量低', 'The bottom two rows are full. In rows 2 and 3, only the outside edges are lit.', '最下面两行全亮。第 2、3 行只有最外侧的格子亮。'],
    ['Charge reaches row 3', '电量升到第 3 行', 'Copy the outline. Fill every square on row 3 as well as rows 4 and 5.', '保留轮廓。除了第 4、5 行，也要点满第 3 行。'],
    ['Full battery', '电量充满', 'Fill row 2 as well. Keep just the middle three lights on the top row for the battery cap.', '把第 2 行也填满。最上面一行仍然只亮中间三格，作为电池顶盖。']
  ], [
    ['Pupil looks left', '瞳孔看左边', 'The pupil is the extra light on the middle row, in column 2. The outside lights are the eye outline.', '瞳孔是中间一行第 2 列的那盏灯。外侧的灯是眼睛的轮廓。'],
    ['Pupil looks ahead', '瞳孔看中间', 'Keep the outline. On the middle row light columns 1, 3 and 5 so the pupil sits in the centre.', '保留轮廓。中间一行点亮第 1、3、5 列，瞳孔就在正中。'],
    ['Pupil looks right', '瞳孔看右边', 'Keep the eyelids. On the middle row light columns 1, 4 and 5. Only the pupil has moved.', '保留眼睑。中间一行点亮第 1、4、5 列。只有瞳孔移动了。']
  ]
];

function currentSample() {
  return Number.isInteger(s.move) && moves[s.move] ? s.move : 1;
}
function alternateEnding(i) {return s.endings?.[i] === true;}
function drawing(i,f) {return f===2 && alternateEnding(i) ? animationIdeas[i].ending : drawings[i][f];}
function sampleSlug(i) {return moves[i][0].toLowerCase().replaceAll(' ','-');}
function sampleFile(i) {return 'Projects/guided/'+sampleSlug(i)+'-starter.mkcd';}
function projectLink(i, kind, en, zh, primary=false) {
  const file=makeCodeProjects[sampleSlug(i)][kind];
  return '<a class="'+(primary?'btn':'text-link')+'" data-project="'+kind+'" href="https://makecode.microbit.org/#project:'+file+'" target="_blank" rel="noopener">'+t(en+' ↗',zh+' ↗')+'</a>';
}
function projectEntry(task,i) {
  const m=moves[i],opened=s.openedProjects?.[i],home='<a class="text-link" href="https://makecode.microbit.org/#home" target="_blank" rel="noopener">'+t('Find my project in MakeCode ↗','在 MakeCode 找回我的项目 ↗')+'</a>';
  const starter=projectLink(i,'starter','Open '+m[0]+' in MakeCode','在 MakeCode 打开“'+m[1]+'”',true);
  if(task==='start'&&!opened)return starter+'<div class="existing-project">'+t('Already started? ','已经开始了？ ')+home+'</div>';
  const note=p('Switch back to your MakeCode tab. If it is closed, open My Projects and choose the project with “'+m[0]+'” in its name.', '切回原来的 MakeCode 标签页。如果已关闭，打开 My Projects，选名称中带有“'+m[0]+'”的项目。');
  return note+home+(task==='start'?help('fresh-'+i,'I need a fresh one-frame starter','我需要一份新的单帧起始项目',starter):'');
}
function samplePicker(task, i) {
  const choices='<div class="gallery guide-gallery">'+moves.map((m,j)=>
    '<button type="button" class="sample" data-guide-sample="'+j+'" aria-pressed="'+(i===j)+'">'+pixel(m[4][0])+'<span>'+t(m[0],m[1])+'</span></button>').join('')+'</div>';
  if(task==='buttons')return help('change-button-sample','My project has a different animation','我的项目用了不同的动画',choices);
  return '<div class="sample-list"><h3>'+t('Choose one animation','选择一个动画')+'</h3>'+p('Want a quick start? Sliding tile uses just four lights in each picture.','想轻松开始？移动方块的每幅图只需点亮四格。')+choices+'</div>';
}
function blockWord(en) {return '<strong class="block-word">'+en+'</strong>';}
function endingPicker(i) {
  const chosen=alternateEnding(i);
  return '<fieldset class="ending-picker"><legend>'+t('Which ending will you draw?','你想画哪个结尾？')+'</legend><div>'+[false,true].map((alt)=>{
    const label=alt?animationIdeas[i].ending:drawings[i][2];
    return '<button type="button" data-ending="'+(alt?'alternate':'standard')+'" aria-pressed="'+(chosen===alt)+'">'+pixel(animationFrames(i,alt)[2])+'<span>'+t(label[0],label[1])+'</span></button>';
  }).join('')+'</div></fieldset>';
}
function shot(file, en, zh, alt) {
  const src='Visuals/guided/'+file+'.png';
  const full=['button-stacks','start-stack'].includes(file)?'<a class="enlarge-shot" href="'+src+'" target="_blank" rel="noopener">'+t('Open full-size screenshot ↗','打开大图 ↗')+'</a>':'';
  return '<figure class="guide-shot"><img loading="lazy" src="'+src+'" alt="'+alt+'"><figcaption>'+t(en,zh)+full+'</figcaption></figure>';
}
function dragDemo(name, en, zh) {
  return help('watch-'+name,en,zh,'<video class="drag-demo" controls muted playsinline preload="none" poster="Visuals/guided/'+name+'-preview.jpg" aria-label="'+en+' / '+zh+'" src="Recordings/'+name+'.mp4"></video>');
}
function targetFrame(i, f) {
  const [en,zh,desc,cn] = drawing(i,f), rows=animationFrames(i,alternateEnding(i))[f];
  const coordinates=rows.map((r,j)=>{
    const cols=[16,8,4,2,1].flatMap((mask,c)=>r&mask?[c+1]:[]).join(', ');
    return '<li>'+t('Row '+(j+1)+' · '+(cols||'all off'),'第 '+(j+1)+' 行 · '+(cols||'全灭'))+'</li>';
  }).join('');
  return '<div class="frame-target"><div class="grid-with-axis" aria-hidden="true"><div class="col-axis"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><div class="row-axis"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>'+pixel(rows)+'</div><div><b>'+t('Frame '+(f+1)+' · '+en,'第 '+(f+1)+' 帧 · '+zh)+'</b>'+p(desc,cn)+
    '<details id="coords-'+i+'-'+f+'"><summary>'+t('Which squares light up in each row?','每一行要点亮哪些格子？')+'</summary><ol class="coords">'+coordinates+'</ol></details></div></div>';
}
function film(i) {
  return '<div class="guide-film">'+animationFrames(i,alternateEnding(i)).map((r,j)=>'<figure>'+pixel(r)+'<figcaption><b>'+t('Frame '+(j+1),'第 '+(j+1)+' 帧')+'</b>'+t(drawing(i,j)[0],drawing(i,j)[1])+'</figcaption></figure>').join('')+'</div>';
}
function restartPreview(i) {
  return '<div class="toy start-preview" data-move="'+i+'" data-alt="'+alternateEnding(i)+'"><div class="display" role="img" aria-label="Example LED display">'+pixel(moves[i][4][0])+'</div><button type="button" class="soft restart-demo">'+t('↻ Replay startup example','↻ 重播启动示范')+'</button><p class="state" aria-live="polite">'+t('Ready on frame 1.','已准备好，当前显示第 1 帧。')+'</p></div>';
}
function guideStep(n, en, zh, body) {
  return '<li id="build-step-'+n+'" tabindex="-1" class="build-step"><span class="step-number" aria-hidden="true">'+n+'</span><div><h4>'+t(en,zh)+'</h4>'+body+'</div></li>';
}
function phase(id, start, en, zh, steps) {
  return '<section class="build-phase" id="'+id+'"><h3>'+t(en,zh)+'</h3><ol start="'+start+'">'+steps.join('')+'</ol></section>';
}
function jump(n,en,zh){return '<button type="button" class="guide-jump" data-build-jump="'+n+'">'+t(en,zh)+'</button>';}
function buildStart(i) {
  const m=moves[i], b=blockWord;
  const setup=phase('open-start',1,'Open the editor · 3 min','打开编辑器 · 3 分钟',[
    guideStep(1,'Check your project name','确认项目名称',p('In your new MakeCode tab, look for <b>'+m[0]+' - My animation</b>. Keep this guide in its own tab.','在新打开的 MakeCode 标签页，确认项目名称是 <b>'+m[0]+' - My animation</b>。保留指南标签页。')+
      help('guide-import-'+i,'The editor opened blank, or the link did not open','编辑器是空的，或链接打不开', '<a download href="'+sampleFile(i)+'">'+t('Download the '+m[0]+' starter','下载“'+m[1]+'”的起始文件')+'</a>'+p('On the <a href="https://makecode.microbit.org/#home" target="_blank" rel="noopener">MakeCode home page</a>, choose Import → Import File. Pick <b>'+sampleSlug(i)+'-starter.mkcd</b> from Downloads, then Go ahead!','在 <a href="https://makecode.microbit.org/#home" target="_blank" rel="noopener">MakeCode 首页</a> 依次选 Import → Import File。在“下载”中找到刚才的 .mkcd 文件，点 Go ahead!。')+img(4,'Import on the right of My Projects.')+shot('import-file','Choose Import File.','选 Import File。','MakeCode Import File option.'))),
    guideStep(2,'Find the board and the blocks','找到模拟器和积木',p('Select <b>Blocks</b> at the top. The board on the left plays your work. Edit the blue grid on the right, inside '+b('on start')+'.','点顶部的 <b>Blocks</b>。左侧的板子播放作品。在右侧 '+b('on start')+' 里面的蓝色方格中编辑图案。')+shot('on-start','① Starts the program   ② the grid you edit. Countdown is shown here.','① 程序起点　② 可编辑的灯阵。这里用倒计时示范。','The on start event and its first blue grid.')),
    guideStep(3,'Make room for your blocks','给积木腾出空间',p('Drag the <b>on start title</b> towards the right side of the dotted workspace. Its first grid comes with it. The toolbox can now open beside it.','抓住 <b>on start 的标题</b>，向点阵工作区右侧拖动。第一帧会跟着移动，这样就能在旁边打开工具箱。')+
      help('workspace-small','I cannot see the bottom of my stack','我看不到积木串的底部',p('Use <b>−</b> at the bottom right to zoom out. Drag the dotted background to move around. Use <b>+</b> again when you want larger squares.','点右下角的 <b>−</b> 缩小。拖动点阵背景来移动视图。画方格时可点 <b>+</b> 再放大。')+shot('workspace-room','① Move the title.   ② Use − or + to change block size.','① 拖动标题。　② 点 − 或 + 调整大小。','MakeCode workspace with the on start title and zoom controls marked.')))
  ]);
  const build=phase('draw-frames',4,'Draw the movement · 10 min','画出动作 · 10 分钟',[
    guideStep(4,'Read the first frame','观察第一帧',p('Your starter already has this picture. Count rows down and columns across. A bright square is on.','起始项目已画好这幅图。从上往下数行，从左往右数列。亮格表示灯亮。')+targetFrame(i,0)),
    guideStep(5,'Add a second grid in one drag','一次拖动接好第二个灯阵',p('Open <b>Basic</b>. Hold the blue edge of '+b('show leds')+', slide it <b>below the first grid inside on start</b>, and release at the notch.','打开 <b>Basic</b>，抓住 '+b('show leds')+' 的蓝边，拖到 <b>on start 内第一帧的下方</b>，对准卡口后松手。')+shot('basic-leds','① Open Basic.   ② Take show leds.','① 打开 Basic。　② 拖出 show leds。','Basic toolbox and show leds block.')+dragDemo('join-a-frame','Watch the yellow ring join the second frame · 5 seconds','跟着黄圈看第二帧怎样接上去 · 5 秒')),
    guideStep(6,'Check the join','检查两块积木是否接好',p('Two blue grids should touch. If the new one is loose, drag its blue edge back to the notch until the connection lights up.','两块蓝色灯阵应相连。如果新积木落在旁边，抓住蓝边重新拖到卡口，等连接处亮起再松手。')+shot('snap-frames','① This join holds the frames together.','① 两帧在这个卡口相连。','Connection between two show leds blocks.')),
    guideStep(7,'Draw the middle picture','画中间那一帧',p('In the second grid, tap the lights shown below. Tap a square again to undo that light.','在第二个灯阵中，照下图点亮方格。点错了，再点一下即可。')+targetFrame(i,1)),
    guideStep(8,'Attach the last grid','接上最后一个灯阵',p('Drag one more <b>Basic → show leds</b> under frame 2. Count three joined grids.','再从 <b>Basic</b> 拖出一块 <b>show leds</b> 接在第 2 帧下方。数一数，应有三个相连的灯阵。')),
    guideStep(9,'Choose and draw your ending','选择并画出结尾',p('Pick the ending you want your audience to see. Copy the lit squares into the <b>third grid in MakeCode</b>.','选一个你想让观众看到的结尾，再把亮格画进 <b>MakeCode 的第三个灯阵</b>。')+
      endingPicker(i)+'<div data-final-target>'+targetFrame(i,2)+'</div>')
  ]);
  const test=phase('test-start',10,'Screen your animation · 4 min','放映你的动画 · 4 分钟',[
    guideStep(10,'Read your film from left to right','从左到右读你的动画',p('Match these pictures to your three blocks from top to bottom.','按从上到下的顺序，把你的三块积木与下图逐一对照。')+
      '<div data-film>'+film(i)+'</div>'+help('compare-start-stack','See the finished block shape','看完整的积木形状',shot('start-stack','Countdown has the same three-block shape.','倒计时示范也是这样接好三块积木。','Three grids inside on start.'))),
    guideStep(11,'Play it from the beginning','从头播放',p('Click the round arrow <b>↻</b> below the MakeCode board. Watch immediately. The three pictures should play once by themselves.','点 MakeCode 板子下方的圆箭头 <b>↻</b>，马上观察。三幅图应自动播放一次。')+shot('restart','① Restart the simulator.','① 重新启动模拟器。','The restart arrow beneath the board.')),
    guideStep(12,'Look for your ending','找出自己设计的结尾',p('Wait two seconds. Your last picture should stay lit. Point out what changed in the film. Keep this MakeCode tab open for the buttons.','等两秒。最后一幅图应该仍然亮着。指出动画中发生了什么变化。保留这个 MakeCode 标签页，稍后给它加按钮。'))
  ]);
  return setup+build+test;
}
function checkpointHelp(i) {
  const kind=alternateEnding(i)?'alternate':'standard',packed=makeCodeProjects[sampleSlug(i)][kind];
  return help('catch-up-buttons','My project is missing or my frames are unfinished','我的项目找不到，或三帧还没完成',
    p('First look in My Projects in the browser you used. If you still need three pictures, open this practice copy. It already has the frames for your chosen ending. You will program both buttons yourself.','先在原来使用的浏览器的 My Projects 里找自己的作品。如果仍需要三幅图，打开这份练习副本。里面有你所选结尾的三帧，两个按钮由你来编程。')+
    projectLink(i,kind,'Open '+moves[i][0]+' with three frames','打开已有三帧的“'+moves[i][1]+'”',true)+
    '<div><a download="'+sampleSlug(i)+'-three-frames.mkcd" href="data:application/octet-stream;base64,'+packed+'">'+t('Download this copy for Import File','下载此副本，用 Import File 导入')+'</a></div>');
}
function buildButtons(i) {
  const m=moves[i], b=blockWord;
  const buttonA=phase('wire-a',1,'Program A · 5 min','设置 A · 5 分钟',[
    guideStep(1,'Find the same three pictures','找回刚才的三幅图',p('In your MakeCode tab, select <b>Blocks</b>. Look for three blue grids joined inside <b>on start</b>. Keep your own ending.','切回自己的 MakeCode 标签页，选 <b>Blocks</b>。找到 <b>on start</b> 里相连的三个蓝色灯阵，保留自己的结尾。')+checkpointHelp(i)),
    guideStep(2,'Find the button event','找到按钮事件',p('Open the purple '+b('Input')+' category. Look for '+b('on button A pressed')+'.','打开紫色的 '+b('Input')+'，找到 '+b('on button A pressed')+'。')+shot('input-event','① Input   ② the button event.','① Input　② 按钮事件。','Input category and the A event.')),
    guideStep(3,'Give A an empty space','为 A 留出空位',p('Drag the purple event onto the dotted background beside your pictures. Leave the letter set to <b>A</b>.','把紫色事件放到三帧旁边的点阵空白处。字母保持为 <b>A</b>。')),
    guideStep(4,'Move all three frames into A in one drag','一次拖动把三帧移入 A',p('Hold the <b>blue edge of the first show leds</b>. Slide the whole stack into the purple A opening. Release only when the notch lights up.','抓住<b>第一块 show leds 的蓝边</b>，把整串积木拖入紫色 A 事件的凹槽，等卡口亮起再松手。')+shot('move-stack','① Grab here.   ② Drop the whole stack here.','① 从这里抓起。　② 把整串积木放进这里。','The first blue block and the open A slot.')+dragDemo('move-film-to-a','Watch the yellow ring move all three frames · 5 seconds','跟着黄圈看三帧怎样一起移入 A · 5 秒')),
    guideStep(5,'Count the pictures inside A','数一数 A 里的图片',p('A should contain three grids. <b>on start</b> should be empty. If just one grid moved, click <b>Undo</b> and repeat step 4.','A 里应有三个灯阵，<b>on start</b> 应为空。如果只移动了一帧，点 <b>Undo</b> 后重做第 4 步。')+
      help('older-project','My older project uses forever','我的旧项目用了 forever',p('Move the pictures from forever into A in exactly the same way. Leave no display blocks in forever.','用同样的方法把图片从 forever 移入 A。forever 里不应留有显示积木。'))),
    guideStep(6,'Try A on the simulator','在模拟器试按 A',p('Click ↻. Wait for the small stop square (■) below the board. The lights should be off. Press the <b>left A button</b> to watch. If you see ▶, click it to run.','点 ↻。等板子下方出现停止小方块（■），这时灯应当全灭。按<b>左边的 A</b> 观看。如果显示 ▶，先点它运行。')+shot('sim-buttons','① A plays.   ② You will program B next.','① A 播放。　② 接下来设置 B。','Left A and right B on the real MakeCode simulator.'))
  ]);
  const buttonB=phase('wire-b',7,'Program B · 4 min','设置 B · 4 分钟',[
    guideStep(7,'Add a second event','添加第二个按钮事件',p('From <b>Input</b>, drag another <b>on button A pressed</b> to an empty space. Leave the event with your pictures alone.','再从 <b>Input</b> 拖一块 <b>on button A pressed</b> 到空白处。保留原来装着图片的事件。')),
    guideStep(8,'Change the empty event to B','把空事件改为 B',p('Click the letter on the <b>empty</b> event. Choose <b>B</b>. If the duplicate A looked faded, it should now be active.','点<b>空事件</b>上的字母，选 <b>B</b>。刚才重复的 A 可能显示灰色，改为 B 后就能使用。')+shot('choose-b','① Open the letter menu.   ② Choose B.','① 打开字母菜单。　② 选 B。','The button dropdown with B marked.')),
    guideStep(9,'Find the block that hides the picture','找到隐藏图片的积木',p('In the toolbox search box, type <b>clear screen</b>. Find the blue block with those words.','在工具箱搜索框里输入 <b>clear screen</b>，找到写着这两个词的蓝色积木。')+shot('clear-search','① Search here.   ② Take this block.','① 在这里搜索。　② 拖出这块积木。','Toolbox search and clear screen.')),
    guideStep(10,'Put clear screen inside B','把 clear screen 放进 B',p('Drag it inside <b>on button B pressed</b> and release at the notch. A now holds the film. B hides it.','把积木拖进 <b>on button B pressed</b>，在卡口处松手。现在 A 播放，B 隐藏。')+shot('button-stacks','① Three pictures in A   ② clear screen in B.','① A 里有三幅图　② B 里有 clear screen。','The two finished event stacks.'))
  ]);
  const round=phase('test-buttons',11,'Play one memory round · 2 min','玩一轮记忆挑战 · 2 分钟',[
    guideStep(11,'Watch','看一看',p('Play on <b>your MakeCode board</b>, on your own or with a partner. Press A once. Look closely at the final picture.','自己或与搭档在<b>自己的 MakeCode 板子</b>上玩。按一下 A，仔细观察最后一幅图。')),
    guideStep(12,'Hide the ending and guess','藏起结尾，凭记忆猜',p('Wait until frame 3 stays still. Press B to hide it. Answer this aloud or in your head.','等第 3 帧停住，按 B 把它藏起来。说出答案，或在心里想。')+'<p class="memory-question">'+t(...animationIdeas[i].question)+'</p>'+help('b-too-soon','The lights came back after B','按 B 以后灯又亮了',p('You may have pressed B during the film. A still has another picture to show. Wait for the ending and press B once more.','你可能在播放过程中按了 B，A 里还有图片要显示。等到结尾再按一次 B。'))),
    guideStep(13,'Replay to reveal the answer','重播揭晓答案',p('Press A again. Were you right? Your game works when a player can watch, hide the ending and replay without restarting.','再按 A。你猜对了吗？玩家能依次观看、隐藏结尾、重播，全程无需重新启动，游戏就完成了。'))
  ]);
  return buttonA+buttonB+round;
}
function reflectionOptions(task,i) {
  const last=drawing(i,2);
  if(task==='start')return [
    ['once','I saw all three frames. It stopped on the last one.','三帧都看到了，动画停在最后一幅。','Show the change from frame 2 to '+last[0].toLowerCase()+'. Keep your project open for the button task.','指出第 2 帧怎样变成“'+last[1]+'”。保留项目，接下来要编写按钮。',null],
    ['missing','I saw only one picture or a frame was missing.','我只看到一幅图，或者少了一帧。','Count the three blue blocks inside on start. Check each grid, then click ↻ and watch from the start.','数一数 on start 里是否有三块蓝色积木，逐一核对灯阵，然后点 ↻ 从头看。',10],
    ['loops','The pictures kept repeating.','图案一直循环播放。','Look for any pictures inside forever. Move that stack inside on start and restart.','检查 forever 里是否有图案。把那串积木移到 on start 内，再重新启动。',3],
    ['need-start','I need help getting the starter open.','我需要帮助打开起始项目。','Use the starter link at the top. If it opens blank, step 1 has the file and import picture.','先点本页上方的起始链接。如果编辑器是空的，第 1 步里有起始文件和导入图解。',1]
  ];
  return [
    ['works','A played, B cleared and A played again.','A 播放、B 清屏，A 又能重播。','Point to the event that waits for A. Which block switches off all 25 lights?','指出等待 A 按钮的事件。哪一块积木能让 25 盏灯全部熄灭？',null],
    ['early','It started before I pressed A.','还没按 A，动画就开始了。','Look inside on start and forever for a picture left behind. All three pictures should sit inside the A event.','检查 on start 和 forever 是否还有显示积木。三幅图都应在 A 事件里。',5],
    ['no-play','A did nothing or missed a picture.','按 A 没反应，或者少了一幅图。','Read the event above your three pictures. It must say A. Make sure the first grid is snapped inside it, then test A again.','检查三幅图上方的事件标题，应是 A。把第一帧接在事件里面，再测一次 A。',5],
    ['no-clear','B left lights on.','按 B 后还有灯亮着。','Wait for the last picture. Check the empty event was changed to B and that clear screen is snapped inside it.','先等最后一帧。检查第二个事件是否改为 B，并确认 clear screen 接在它里面。',8]
  ];
}
function feedbackFor(task,i,answer) {
  const option=reflectionOptions(task,i).find(a=>a[0]===answer);
  return option?p(option[3],option[4])+(option[5]?jump(option[5],'Back to step '+option[5],'回到第 '+option[5]+' 步'):''):'';
}
function buildReflection(task,i) {
  const chosen=savedReflection(task,i);
  const question=task==='start'?['What happened when you restarted your board?','重新启动后，你的板子发生了什么？']:['What happened when you tried A → B → A?','依次按 A → B → A 时，发生了什么？'];
  return '<section class="panel guide-reflection" id="guide-reflection"><h2>'+t('My reflection','我的反思')+'</h2><fieldset><legend>'+t(...question)+'</legend><div class="reflection-options">'+reflectionOptions(task,i).map(a=>
    '<label><input type="radio" name="build-reflection" value="'+a[0]+'" '+(chosen===a[0]?'checked':'')+'><span>'+t(a[1],a[2])+'</span></label>').join('')+'</div></fieldset><div class="reflection-feedback" role="status">'+feedbackFor(task,i,chosen)+'</div></section>';
}
function guideWorkspace(task) {
  const i=currentSample(), m=moves[i], start=task==='start';
  const jumps=start?[[1,'Open','打开'],[4,'Draw','画三帧'],[10,'Play','放映']]:[[1,'Build A','设置 A'],[7,'Build B','设置 B'],[11,'Play a round','玩一轮']];
  return '<div class="build-guide" data-build-task="'+task+'"><article class="panel guide-recipe" id="guide-recipe" tabindex="-1">'+
    '<header class="route-header"><div><h2>'+t(m[0],m[1])+'</h2>'+
    (start?p(...animationIdeas[i].brief):p('Keep your three frames. Give a player two controls: A shows your film, B hides the ending.','保留同一组三帧，给玩家编写两个按钮：A 播放，B 隐藏结尾。'))+
    '<div id="project-entry">'+projectEntry(task,i)+'</div></div><aside class="guide-goal"><h3>'+t('Try the example here','在这里试试示范')+'</h3>'+
    (start?restartPreview(i):pad(i,alternateEnding(i)))+'</aside></header>'+samplePicker(task,i)+
    '<div class="pace-plan"><b>'+t(start?'20 minutes':'13 minutes',start?'20 分钟':'13 分钟')+'</b><span>'+
    (start?t('Open 3 · Draw 10 · Play 4 · Spare 3 min','打开 3 · 画图 10 · 放映 4 · 预留 3 分钟'):t('Build A 5 · Build B 4 · Play 2 · Spare 2 min','设置 A 5 · 设置 B 4 · 玩一轮 2 · 预留 2 分钟'))+'</span></div>'+
    '<div class="guide-shortcuts">'+jumps.map(a=>jump(...a)).join('')+'</div>'+(start?buildStart(i):buildButtons(i))+
    '</article>'+buildReflection(task,i)+'</div>';
}
function reflectionKey(i){return alternateEnding(i)?'alternate':'standard';}
function savedReflection(task,i) {
  const value=s.buildReflections?.[task]?.[i];
  if(typeof value==='string')return alternateEnding(i)?undefined:value;
  return value?.[reflectionKey(i)];
}
document.addEventListener('click',event=>{
  const link=event.target.closest('[data-project]');
  if(link){
    const i=currentSample(),task=link.closest('[data-build-task]').dataset.buildTask;
    s.openedProjects??={};s.openedProjects[i]=true;save();
    // Let the browser open the link before replacing the launcher in this tab.
    if(task==='start')setTimeout(()=>{
      if(cur==='make'&&currentSample()===i)document.querySelector('#project-entry').innerHTML=projectEntry(task,i);
    },0);
    return;
  }
  const button=event.target.closest('[data-guide-sample], [data-build-jump], [data-ending]');
  if(!button)return;
  if(button.hasAttribute('data-ending')){
    const i=currentSample(), alt=button.dataset.ending==='alternate';
    if(alt===alternateEnding(i))return;
    s.endings??={};s.endings[i]=alt;save();
    const top=button.getBoundingClientRect().top;
    render();
    const control=document.querySelector('[data-ending="'+button.dataset.ending+'"]');
    control.focus({preventScroll:true});
    window.scrollBy(0,control.getBoundingClientRect().top-top);
    return;
  }
  if(button.hasAttribute('data-guide-sample')){
    s.move=Number(button.dataset.guideSample);save();render();
    const recipe=document.getElementById('guide-recipe');
    recipe.focus({preventScroll:true});recipe.scrollIntoView({block:'start'});
  }else{
    const step=document.getElementById('build-step-'+button.dataset.buildJump);
    if(step){step.focus({preventScroll:true});step.scrollIntoView({block:'start'});}
  }
});
document.addEventListener('change',event=>{
  const radio=event.target.closest('input[name="build-reflection"]');
  if(!radio)return;
  const guide=radio.closest('[data-build-task]'), task=guide.dataset.buildTask, i=currentSample();
  s.buildReflections??={};
  s.buildReflections[task]??={};
  const old=s.buildReflections[task][i];
  s.buildReflections[task][i]={...(typeof old==='string'?{standard:old}:old),[reflectionKey(i)]:radio.value};
  save();
  guide.querySelector('.reflection-feedback').innerHTML=feedbackFor(task,i,radio.value);
});
