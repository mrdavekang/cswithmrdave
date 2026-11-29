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
function samplePicker(task, i) {
  const heading = task === 'start' ? ['Choose one animation', '选择一个动画'] : ['Which animation did you build?', '你做的是哪个动画？'];
  const hint = task === 'start'
    ? ['Pick one picture below. If you are unsure, try Countdown. Follow only the guide for your choice.', '从下面选一个。如果拿不定主意，可以试试倒计时。只需跟着所选动画的指南做。']
    : ['Your choice from Main Task 1 is selected. If your project shows a different picture, select its name here. Keep your MakeCode project open.', '已选中主任务一的动画。如果你的项目是另一幅图，在这里选它的名称。保持自己的 MakeCode 项目打开。'];
  return panel(...heading, p(...hint) + '<div class="gallery guide-gallery">' + moves.map((m, j) =>
    '<button type="button" class="sample" data-guide-sample="'+j+'" aria-pressed="'+(i===j)+'">'+pixel(m[4][0])+'<span>'+t(m[0],m[1])+'</span></button>').join('')+'</div>');
}
function blockWord(en) {return '<strong class="block-word">'+en+'</strong>';}
function sampleFile(i) {return 'Projects/guided/'+moves[i][0].toLowerCase().replaceAll(' ','-')+'-starter.mkcd';}
function shot(file, en, zh, alt) {
  const src='Visuals/guided/'+file+'.png';
  const full=['button-stacks','start-stack'].includes(file)?'<a class="enlarge-shot" href="'+src+'" target="_blank" rel="noopener">'+t('Open full-size screenshot ↗','打开大图 ↗')+'</a>':'';
  return '<figure class="guide-shot"><img loading="lazy" src="'+src+'" alt="'+alt+'"><figcaption>'+t(en,zh)+full+'</figcaption></figure>';
}
function targetFrame(i, f) {
  const [en,zh,desc,cn] = drawings[i][f], rows=moves[i][4][f];
  const coordinates=rows.map((r,j)=>{
    const cols=[16,8,4,2,1].flatMap((mask,c)=>r&mask?[c+1]:[]).join(', ');
    return '<li>'+t('Row '+(j+1)+' · '+(cols||'all off'),'第 '+(j+1)+' 行 · '+(cols||'全灭'))+'</li>';
  }).join('');
  return '<div class="frame-target"><div class="grid-with-axis" aria-hidden="true"><div class="col-axis"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><div class="row-axis"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>'+pixel(rows)+'</div><div><b>'+t('Frame '+(f+1)+' · '+en,'第 '+(f+1)+' 帧 · '+zh)+'</b>'+p(desc,cn)+
    '<details id="coords-'+i+'-'+f+'"><summary>'+t('Which squares light up in each row?','每一行要点亮哪些格子？')+'</summary><ol class="coords">'+coordinates+'</ol></details></div></div>';
}
function film(i) {
  return '<div class="guide-film">'+moves[i][4].map((r,j)=>'<figure>'+pixel(r)+'<figcaption><b>'+t('Frame '+(j+1),'第 '+(j+1)+' 帧')+'</b>'+t(drawings[i][j][0], drawings[i][j][1])+'</figcaption></figure>').join('')+'</div>';
}
function restartPreview(i) {
  return '<div class="toy start-preview" data-move="'+i+'"><div class="display" role="img" aria-label="Example LED display">'+pixel(moves[i][4][0])+'</div><button type="button" class="soft restart-demo">'+t('↻ Replay startup example','↻ 重播启动示范')+'</button><p class="state" aria-live="polite">'+t('Ready on frame 1.','已准备好，当前显示第 1 帧。')+'</p></div>';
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
  const wayIn = phase('open-start',1,'Open your project','打开自己的项目',[
    guideStep(1,'Get the first frame','获取第一个画面',p('Download the starter for '+m[0]+'. It contains the first picture. You will draw the next two. If this project is already open in MakeCode, go straight to step 3.', '下载“'+m[1]+'”的起始项目。里面有第一幅图，接下来两幅由你来画。如果已在 MakeCode 打开这个项目，直接看第 3 步。')+'<a class="btn" download href="'+sampleFile(i)+'">'+t('Download '+m[0]+' starter','下载“'+m[1]+'”起始项目')+'</a>'),
    guideStep(2,'Open the downloaded file in MakeCode','在 MakeCode 中导入下载的文件',p('Open MakeCode in a second tab. On its home page choose <b>Import → Import File</b>. Select the <b>'+sampleFile(i).split('/').pop()+'</b> file from Downloads, then choose <b>Go ahead!</b> Keep this guide open.', '在另一个标签页打开 MakeCode。在首页依次选 <b>Import → Import File</b>。从“下载”文件夹选中刚才的 .mkcd 文件，点 <b>Go ahead!</b>。保留这个指南标签页。')+'<a class="btn" href="https://makecode.microbit.org/" target="_blank" rel="noopener">'+t('Open MakeCode ↗','打开 MakeCode ↗')+'</a>'+shot('import-file','① Choose Import File.','① 选 Import File。','Import File in the MakeCode import dialog.')+help('guide-home-import','Where is Import on the home page?','首页的 Import 在哪里？',img(4,'MakeCode home page. Import is at the right of My Projects.'))),
    guideStep(3,'Find the block that starts your animation','找到启动动画的积木',p('Choose <b>Blocks</b> at the top of the editor. Find '+b('on start')+' in the workspace. A blue '+b('show leds')+' block is already snapped inside it. This is where you build.','在编辑器顶部选 <b>Blocks</b>。在工作区找到 '+b('on start')+'，里面已有一块蓝色的 '+b('show leds')+'。就在这里搭建。')+shot('on-start','① on start   ② the first editable grid. The screenshot uses Countdown.','① 启动积木　② 可编辑的第一帧。截图用倒计时示范。','MakeCode on start with a show leds grid inside.'))
  ]);
  const build=phase('draw-frames',4,'Build three frames inside on start','在 on start 里搭出三帧',[
    guideStep(4,'Read the first grid','读懂第一幅灯阵',p('Find row 1 at the top and column 1 on the left. Compare the starter grid with the picture below. If a square differs, click it once to switch it on or off.','最上面是第 1 行，最左边是第 1 列。把起始灯阵与下图对照。如果某一格不同，点一下就能切换亮灭。')+targetFrame(i,0)),
    guideStep(5,'Find a second show leds block','找到第二块 show leds',p('In the toolbox, open the blue '+b('Basic')+' category. Find '+b('show leds')+' with a 5 × 5 grid. Grab its blue edge and drag it towards your first picture.', '打开工具箱里蓝色的 '+b('Basic')+'，找到带 5 × 5 方格的 '+b('show leds')+'。抓住它的蓝边，拖向第一幅图。')+shot('basic-leds','① Basic   ② show leds.','① Basic　② show leds。','Basic toolbox with the show leds block highlighted.')),
    guideStep(6,'Snap the new grid below the first one','把新灯阵接在第一帧下方',p('Keep holding the block. Move its top notch to the bottom of the first blue block, still inside '+b('on start')+'. Release when the insertion line appears. You should have two joined grids.', '继续按住积木。把上方的卡口对准第一块蓝色积木的底部，保持在 '+b('on start')+' 内。看到连接提示线时松手。现在应有两个相连的灯阵。')+shot('snap-frames','① The two blue blocks meet at this notch.','① 两块蓝色积木在这个卡口接合。','Close-up of the join between two real show leds blocks.')),
    guideStep(7,'Draw frame 2 in the lower grid','在下面的灯阵画第 2 帧',p('In the second blue block, click the squares that glow in this picture. Click any extra light again to erase it. Leave frame 1 as it was.','在第二块蓝色积木里，照下图点亮方格。多点的格子再点一次即可熄灭。保留原来的第 1 帧。')+targetFrame(i,1)),
    guideStep(8,'Attach one more show leds','再接一块 show leds',p('Open '+b('Basic')+' again. Drag a fresh '+b('show leds')+' to the bottom of frame 2. Release at the notch. Count the three grids from top to bottom with your finger.', '再次打开 '+b('Basic')+'。把新的 '+b('show leds')+' 拖到第 2 帧底部，在卡口处松手。用手指从上往下数一数，应有三个灯阵。')),
    guideStep(9,'Draw frame 3 in the bottom grid','在最下面的灯阵画第 3 帧',p('Set the bottom grid to match this picture. This is the image the board will hold when the animation finishes.', '照着下图画好最下面的灯阵。动画播放完后，屏幕会停在这幅图。')+targetFrame(i,2))
  ]);
  const test=phase('test-start',10,'Run it once from the start','从头播放一次',[
    guideStep(10,'Trace the three blocks in order','从上往下核对三帧',p('Follow the blue stack with your finger. Match each grid to the pictures below, in order. A loose block beside the stack will never be reached.', '用手指沿蓝色积木从上往下移动，按顺序对照下面三幅图。落在旁边、没有接上的积木不会运行。')+film(i)+help('compare-start-stack','See a complete on start stack in MakeCode','查看 MakeCode 中完整的启动积木串',shot('start-stack','Countdown example. Your three grids should connect in the same way.','倒计时示例。你的三个灯阵也要这样接在一起。','Three connected show leds blocks in the on start event.'))),
    guideStep(11,'Restart the simulated micro:bit','重新启动模拟器',p('Look below the board on the left of MakeCode. Click the circular arrow ↻, '+b('Restart the simulator')+'. Watch immediately. All three pictures should appear without you pressing A or B.','在 MakeCode 左侧的电路板下方，点圆形箭头 ↻（'+b('Restart the simulator')+'），马上观察。不用按 A 或 B，三幅图就应依次出现。')+shot('restart','① Restart the simulator.','① 重新启动模拟器。','The circular restart arrow beneath the MakeCode simulator.')),
    guideStep(12,'Check where it stops','检查动画停在哪里',p('Wait two seconds. The display should still show '+drawings[i][2][0].toLowerCase()+'. Restart once more and look specifically for the middle picture. Keep this project open for Main Task 2.', '等两秒，屏幕应该仍显示“'+drawings[i][2][1]+'”。再重新启动一次，这次专门观察中间那幅图。保留这个项目，主任务二还会用到。'))
  ]);
  return wayIn+build+test;
}

function buildButtons(i) {
  const m=moves[i], frames=drawings[i], b=blockWord;
  const buttonA=phase('wire-a',1,'Put your animation on A','把动画接到 A 按钮上',[
    guideStep(1,'Find your three-frame project','找回自己的三帧项目',p('Return to the MakeCode tab you used in Main Task 1. In Blocks, find your three '+b('show leds')+' blocks inside '+b('on start')+'. Check the first picture is '+frames[0][0].toLowerCase()+'. If you changed the artwork, keep your version.', '回到主任务一用的 MakeCode 标签页。在 Blocks 里找到 '+b('on start')+' 内的三块 '+b('show leds')+'。检查第一幅是不是“'+frames[0][1]+'”。如果你修改过图案，就保留自己的版本。')+
      help('catch-up-buttons','I can’t find my project or I missed Main Task 1','找不到项目，或者错过了主任务一', p('In MakeCode choose Home and look under My Projects for the name of your animation. If you have not made the three frames yet, use the starter and drawing guide in Main Task 1, then return here.', '在 MakeCode 点 Home，在 My Projects 中找自己动画的名称。如果还没制作三帧，先用主任务一的起始项目和图解完成，再回到这里。')+go('make','Open Main Task 1','打开主任务一'))),
    guideStep(2,'Find the button event','找到按钮事件积木',p('Open the purple '+b('Input')+' category in the toolbox. Find '+b('on button A pressed')+'. The letter A is a dropdown.', '在工具箱打开紫色的 '+b('Input')+'，找到 '+b('on button A pressed')+'。字母 A 是一个下拉菜单。')+shot('input-event','① Input   ② the button event.','① Input　② 按钮事件积木。','Input toolbox and the on button A pressed event.')),
    guideStep(3,'Place the A event in an empty space','把 A 事件放在工作区空白处',p('Drag that purple block to the right of your blue stack. Release it on the empty workspace. Leave its letter set to A. Its open space will hold your pictures.', '把紫色积木拖到蓝色积木右边，在工作区空白处松手。字母保持 A。紫色积木的凹槽用来放你的三幅图。')),
    guideStep(4,'Lift all three pictures together','把三幅图一起移出来',p('Grab the blue edge of the <b>first show leds</b>, beside its label. Drag it slightly sideways out of '+b('on start')+'. The two grids underneath should follow it. If you moved just the last grid, use Undo and grab the top blue block.', '抓住<b>第一块 show leds</b> 文字旁的蓝边，从 '+b('on start')+' 里往侧面拖。下面两块应一起跟着移动。如果只移走了最后一块，点 Undo，改抓最上面的蓝色积木。')+shot('move-stack','① Hold the first blue block here.   ② Move the stack into this opening.','① 抓住第一块蓝色积木的这里。　② 把整串积木移进这个凹槽。','The first blue show leds label and the open slot in the A button event.')),
    guideStep(5,'Snap the stack inside A','把整串积木接进 A 事件',p('While holding the blue stack, move its top notch <b>inside</b> '+b('on button A pressed')+'. Release at the insertion line. Count three grids under A. The old '+b('on start')+' should now be empty.', '继续按住蓝色积木，把顶部卡口移进 '+b('on button A pressed')+' 的<b>凹槽内</b>。出现连接线后松手。A 下面应有三个灯阵，原来的 '+b('on start')+' 应为空。')+
      help('older-project','My older project uses forever','我的旧项目用了 forever',p('Move the connected pictures from forever into A in the same way. Check that no display blocks remain in forever or on start, so the buttons control every picture.', '同样把相连的图片从 forever 移入 A。检查 forever 和 on start 中都没有显示积木，这样画面才会完全由按钮控制。'))),
    guideStep(6,'Test A on its own','先单独测试 A',p('Click ↻ below the simulator. Let it finish restarting. If you see a green ▶ under the board, press it to run. The lights should be off. Press the board’s <b>left A button</b> once. Watch for '+frames[1][0].toLowerCase()+' between the first and last pictures.', '点模拟器下方的 ↻，等它启动好。如果板子下方显示绿色 ▶，点它运行。灯应全灭。按一下板子<b>左边的 A</b>，在第一幅和最后一幅之间，留意是否出现“'+frames[1][1]+'”。')+shot('sim-buttons','① Press A to play.   ② This is B, which you will program next.','① 按 A 播放。　② 这是接下来要编程的 B。','The A and B controls on either side of the simulator LED display.'))
  ]);
  const buttonB=phase('wire-b',7,'Make B clear the lights','让 B 清空灯阵',[
    guideStep(7,'Add a second button event','再加一个按钮事件',p('Open '+b('Input')+' again. Drag a second '+b('on button A pressed')+' to an empty space beside the first event. You will now see two event headers.', '再次打开 '+b('Input')+'。把第二块 '+b('on button A pressed')+' 放在原事件旁边的空白处。现在应该能看到两个事件标题。')),
    guideStep(8,'Change the new event to B','把新事件改为 B',p('On the <b>empty</b> event, open the dropdown beside A and choose <b>B</b>. Read both headers aloud: the one containing your pictures says A, and the empty one says B.', '在<b>空的</b>事件上点 A 旁的下拉箭头，选 <b>B</b>。读一遍两个标题：装着三幅图的那块叫 A，空的那块叫 B。')+shot('choose-b','① The letter menu is here.   ② A tick beside B confirms your choice.','① 字母菜单在这里。　② B 前出现勾号，就选对了。','MakeCode button event dropdown with the B option highlighted.')),
    guideStep(9,'Find clear screen','找到 clear screen',p('Click the toolbox search box. Type '+b('clear screen')+'. Find the blue block with those exact words in the results.', '点工具箱的搜索框，输入 '+b('clear screen')+'。在结果里找写着这两个词的蓝色积木。')+shot('clear-search','① Search for clear screen   ② drag this block.','① 搜索 clear screen　② 拖出这块积木。','The search box and the clear screen block in MakeCode.')),
    guideStep(10,'Snap clear screen inside B','把 clear screen 接到 B 里面',p('Drag '+b('clear screen')+' into the open space under '+b('on button B pressed')+'. Release when it snaps in. Compare your two stacks to the example: three pictures in A, one clear command in B.', '把 '+b('clear screen')+' 拖进 '+b('on button B pressed')+' 里面的凹槽，接好后松手。对照示例：A 里有三幅图，B 里有一条清屏指令。')+shot('button-stacks','① A plays three frames   ② B clears. Your pictures can be different.','① A 播放三帧　② B 清屏。你的三幅图可以不同。','Two actual MakeCode stacks with three show leds blocks inside A and clear screen inside B.'))
  ]);
  const tests=phase('test-buttons',11,'Test your two controls in MakeCode','在 MakeCode 测试两个按钮',[
    guideStep(11,'Press A and wait for the last picture','按 A，等到最后一幅',p('Restart the simulator. When it is ready and the board is blank, press <b>A</b> once and watch the order below. Wait until '+frames[2][0].toLowerCase()+' stays on the screen.', '重新启动模拟器。等它准备好，屏幕全灭后再按一下 <b>A</b>，按下图的顺序观察。等到屏幕停在“'+frames[2][1]+'”。')+film(i)),
    guideStep(12,'Press B and inspect the display','按 B，检查灯阵',p('Press the board’s <b>right B button</b>. Look at all five rows. Every light should go out and stay off while you wait.', '按板子<b>右边的 B</b>。看一看全部五行。所有灯都应熄灭，等待时保持熄灭。')),
    guideStep(13,'Press A again without restarting','直接再按 A，不重新启动',p('Press <b>A</b> again. Look for '+frames[0][0].toLowerCase()+' first, then the other two pictures. Hand the controls to a partner and let them try A → B → A.', '直接再按 <b>A</b>。先找“'+frames[0][1]+'”，再看后两幅。把按钮交给搭档，请对方试试 A → B → A。'))
  ]);
  return buttonA+buttonB+tests;
}

function reflectionOptions(task,i) {
  const last=drawings[i][2];
  if(task==='start')return [
    ['once','I saw all three frames. It stopped on the last one.','三帧都看到了，动画停在最后一幅。','Show a partner the change from frame 2 to '+last[0].toLowerCase()+'. Keep your project open for the button task.','给搭档看看第 2 帧怎样变成“'+last[1]+'”。保留项目，接下来要编写按钮。',null],
    ['missing','I saw only one picture or a frame was missing.','我只看到一幅图，或者少了一帧。','Count the three blue blocks inside on start. Check each grid, then click ↻ and watch from the start.','数一数 on start 里是否有三块蓝色积木，逐一核对灯阵，然后点 ↻ 从头看。',10],
    ['loops','The pictures kept repeating.','图案一直循环播放。','Look for any pictures inside forever. Move that stack inside on start and restart.','检查 forever 里是否有图案。把那串积木移到 on start 内，再重新启动。',3],
    ['need-start','I need help getting the starter open.','我需要帮助打开起始项目。','Download the starter for this picture, then use Import File on the MakeCode home page.','先下载所选动画的起始项目，再回到 MakeCode 首页点 Import File。',1]
  ];
  return [
    ['works','A played, B cleared and A played again.','A 播放、B 清屏，A 又能重播。','Show a partner why your board waits for A. Point to the block that switches all 25 lights off.','向搭档说明为什么板子会等待 A，再指出哪块积木让 25 盏灯全灭。',null],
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
  const chosen=s.buildReflections?.[task]?.[i];
  const question=task==='start'?['What happened when you restarted your board?','重新启动后，你的板子发生了什么？']:['What happened when you tried A → B → A?','依次按 A → B → A 时，发生了什么？'];
  return '<section class="panel guide-reflection" id="guide-reflection"><h2>'+t('My reflection','我的反思')+'</h2><fieldset><legend>'+t(...question)+'</legend><div class="reflection-options">'+reflectionOptions(task,i).map(a=>
    '<label><input type="radio" name="build-reflection" value="'+a[0]+'" '+(chosen===a[0]?'checked':'')+'><span>'+t(a[1],a[2])+'</span></label>').join('')+'</div></fieldset><div class="reflection-feedback" role="status">'+feedbackFor(task,i,chosen)+'</div></section>';
}
function guideWorkspace(task) {
  const i=currentSample(), m=moves[i], start=task==='start';
  const programs=start?buildStart(i):buildButtons(i);
  const jumps=start?[[1,'Open starter','打开起始项目'],[4,'Draw frames','画三帧'],[10,'Run and check','运行并检查']]:[[1,'Program A','设置 A'],[7,'Program B','设置 B'],[11,'Test A → B → A','测试 A → B → A']];
  return '<div class="build-guide" data-build-task="'+task+'">'+samplePicker(task,i)+'<article class="panel guide-recipe" id="guide-recipe" tabindex="-1"><header class="route-header"><div><h2>'+t(m[0],m[1])+'</h2>'+
    p(start?'Your first frame is ready. Add two pictures so the board plays this move once when it starts.':'Use the same three pictures. Make the board wait until the player presses A, and clear it with B.',
      start?'第一帧已经准备好。再加两幅图，让板子启动时播放这个动作一次。':'接着用同样的三幅图。让板子等玩家按 A 才播放，按 B 就清屏。')+
    '<div class="guide-shortcuts">'+jumps.map(a=>jump(...a)).join('')+'</div></div><aside class="guide-goal"><h3>'+t('Try the finished example','先试试成品示范')+'</h3>'+(start?restartPreview(i):pad(i))+'</aside></header>'+programs+'</article>'+buildReflection(task,i)+'</div>';
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-guide-sample], [data-build-jump]');
  if(!button)return;
  if(button.hasAttribute('data-guide-sample')) {
    s.move=Number(button.dataset.guideSample);
    save();
    render();
    const recipe=document.getElementById('guide-recipe');
    recipe.focus({preventScroll:true});recipe.scrollIntoView({block:'start'});
  } else {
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
  s.buildReflections[task][i]=radio.value;
  save();
  guide.querySelector('.reflection-feedback').innerHTML=feedbackFor(task,i,radio.value);
});
