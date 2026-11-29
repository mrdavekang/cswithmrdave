// Each decimal row is five LEDs (most significant bit at the left).
const moves=[
 ['Sleepy face','困倦的脸','Keep the smile still. Close one eye, then the other.','让笑脸不动。先闭一只眼，再闭另一只。',[[0,10,0,17,14],[0,2,0,17,14],[0,0,0,17,14]]],
 ["Countdown", "倒计时", "Draw the digits 3, 2 and 1, one per frame.", "每帧画一个数字，依次显示 3、2、1。", [[14, 2, 14, 2, 14], [14, 2, 14, 8, 14], [4, 12, 4, 4, 14]]],
 ["Sliding tile", "移动方块", "Move the square one column to the right in each frame.", "每一帧把方块向右移动一列。", [[0, 24, 24, 0, 0], [0, 12, 12, 0, 0], [0, 6, 6, 0, 0]]],
 ['Heartbeat','心跳','Grow a small heart until it fills the display.','让小爱心逐渐变大，直到填满屏幕。',[[0,0,10,4,0],[0,10,14,4,0],[10,31,31,14,4]]],
 ["Checkerboard", "棋盘格", "Alternate the two checkerboard patterns, then return to the first.", "交替显示两种棋盘格，再回到第一幅。", [[21, 10, 21, 10, 21], [10, 21, 10, 21, 10], [21, 10, 21, 10, 21]]],
 ['Rain shower','下雨了','Keep the cloud still. Move two drops down the display.','云不动。让两滴雨向下移动。',[[14,31,10,0,0],[14,31,0,10,0],[14,31,0,0,10]]],
 ['Battery charge','电池充电','Keep the outline. Fill the battery from the bottom up.','保留外框，从下往上填满电池。',[[14,17,17,31,31],[14,17,31,31,31],[14,31,31,31,31]]],
 ['Scanning eye','扫描眼','Keep the eyelids still. Sweep the pupil from left to right.','眼皮不动，让瞳孔从左向右移动。',[[0,14,25,14,0],[0,14,21,14,0],[0,14,19,14,0]]]
];
function pixel(rows){return '<span class="matrix" aria-hidden="true">'+rows.flatMap(n=>[16,8,4,2,1].map(b=>'<i class="'+(n&b?'lit':'')+'"></i>')).join('')+'</span>'}
const animationIdeas = [
  {brief:['Send a tiny goodnight message. Will the face doze off or wink back?','做一个晚安小动画。小脸会睡着，还是眨眼回应？'],
   ending:['Wink back','换一只眼眨眼','Keep the smile. On row 2 light only column 2, so the other eye opens.','保留笑脸，第 2 行只点亮第 2 列，让另一只眼睁开。'], rows:[0,8,0,17,14], question:['Which eye was open at the end, if any?','最后还有哪只眼睛睁着，还是两只都闭上了？']},
  {brief:['Make a starting signal for a race. Decide what the runner sees after 3 and 2.','为比赛做一个起跑信号。决定跑手在 3 和 2 之后会看到什么。'],
   ending:['Launch arrow','发射箭头','Draw an upward arrow: a point at the top, two sloping sides and a stem in column 3.','画一个向上的箭头：顶端是箭尖，两边向下斜，第 3 列是箭杆。'], rows:[4,14,21,4,4], question:['What was the starting signal after 2?','数字 2 之后，起跑信号是什么？']},
  {brief:['Animate a tile sliding across the board. It can roll farther or bounce back.','让方块滑过屏幕。它可以继续前进，也可以弹回去。'],
   ending:['Bounce back left','向左弹回','Put the four-light tile back in columns 1 and 2 of rows 2 and 3.','在第 2、3 行的第 1、2 列重新点亮四格，让方块弹回左边。'], rows:[0,24,24,0,0], question:['From the middle frame, did the tile go left or right on its last move?','从中间那一帧开始，方块最后向左还是向右移动？']},
  {brief:['Make a cheer for a teammate. Let your heart grow or pulse back to its little shape.','为队友做一个加油动画。让爱心变大，或再缩回小爱心。'],
   ending:['Pulse back to small','缩回小爱心','Use the two top lights on row 3 and one centre light on row 4, just like frame 1.','照第 1 帧画：第 3 行点亮左右两点，第 4 行点亮正中一格。'], rows:[0,0,10,4,0], question:['Was the last heart larger or smaller than the middle one?','最后的爱心比中间的大还是小？']},
  {brief:['Make a secret sign appear in a flashing floor pattern. Decide what the final tiles reveal.','让闪动的地砖亮出秘密图案。决定最后的地砖会显示什么。'],
   ending:['Reveal an X','亮出一个 X','Draw both diagonals from corner to corner. They cross in the centre.','把两条对角线从角落连起来，让它们在中心相交。'], rows:[17,10,4,10,17], question:['Did the last picture show a checkerboard or an X?','最后出现的是棋盘格还是 X？']},
  {brief:['Make a tiny weather forecast. Decide what happens when the raindrops reach the ground.','做一个迷你天气预报。决定雨滴落地时会发生什么。'],
   ending:['Make a puddle','汇成水洼','Keep the cloud. On the bottom row, light columns 2, 3 and 4 to join the drops into a puddle.','保留云。底行点亮第 2、3、4 列，把雨滴连成水洼。'], rows:[14,31,0,0,14], question:['Did the drops land apart or join into a puddle?','雨滴落地时是分开的，还是连成了水洼？']},
  {brief:['Design a charging signal for a gadget. Will its battery fill up or lose power?','为小设备设计充电信号。最后电量会充满，还是突然用完？'],
   ending:['Power cut','突然没电','Keep the cap and the bottom border. In rows 2, 3 and 4, light only the two outside edges.','保留顶盖和底边。第 2、3、4 行只亮最外侧的两格。'], rows:[14,17,17,17,31], question:['Was the inside of the battery full or empty at the end?','最后电池里面是满的还是空的？']},
  {brief:['Make a lookout for a robot. Its eye can scan the room or blink shut.','给机器人做一只观察眼。它可以扫视房间，也可以闭上。'],
   ending:['Blink shut','闭上眼睛','Light all five squares across row 3. Leave the other four rows dark.','点满第 3 行的五格，其他四行全部留暗。'], rows:[0,0,31,0,0], question:['Did the robot finish looking right or with its eye closed?','最后机器人向右看，还是闭上了眼睛？']}
];

function animationFrames(i, alternate) {
  const frames=moves[i][4];
  return alternate ? [frames[0],frames[1],animationIdeas[i].rows] : frames;
}

function pad(i, alternate=false) {
  return '<div class="toy" data-move="'+i+'" data-alt="'+alternate+'"><div class="board"><button type="button" class="pad-a" aria-label="A: play / 播放">A</button><div class="display" role="img" aria-label="Example LED display">'+pixel([0,0,0,0,0])+'</div><button type="button" class="pad-b" aria-label="B: hide / 隐藏">B</button></div><p class="state" aria-live="polite">'+t('Press A to watch. Wait for the ending, then press B.','按 A 看动画。等结尾出现，再按 B。')+'</p></div>';
}
const pendingFrames = new WeakMap();
document.addEventListener('click', event => {
  const control=event.target.closest('.pad-a, .pad-b, .restart-demo');
  if(!control)return;
  const preview=control.closest('.toy'), i=Number(preview.dataset.move);
  const frames=animationFrames(i,preview.dataset.alt==='true');
  const display=preview.querySelector('.display'), status=preview.querySelector('.state');
  if(control.classList.contains('pad-b')) {
    display.innerHTML=pixel([0,0,0,0,0]);
    const running=pendingFrames.has(preview);
    if(running)status.innerHTML=t('The sequence is still playing. Wait for the last frame, then try B again.','动画仍在播放。等最后一帧出现，再按一次 B。');
    else if(preview.dataset.phase==='ended'||preview.dataset.phase==='hidden'){
      preview.dataset.phase='hidden';
      status.innerHTML=t(...animationIdeas[i].question)+' '+t('Press A to check your guess.','按 A 重播，核对你的猜测。');
    } else status.innerHTML=t('The board is clear. Press A to play a round.','屏幕已清空，按 A 开始一轮。');
    return;
  }
  if(pendingFrames.has(preview)&&control.classList.contains('pad-a'))return;
  for(const timer of pendingFrames.get(preview)||[])clearTimeout(timer);
  preview.dataset.phase='playing';
  function show(frame) {
    if(!preview.isConnected)return;
    display.innerHTML=pixel(frames[frame]);
    if(frame===2){
      pendingFrames.delete(preview);preview.dataset.phase='ended';
      status.innerHTML=control.classList.contains('pad-a')?t('Frame 3 of 3. Press B to hide the ending.','第 3 帧，共 3 帧。按 B 隐藏结尾。'):t('Frame 3 of 3. The ending stays lit.','第 3 帧，共 3 帧。结尾停在屏幕上。');
    }else status.innerHTML=t('Frame '+(frame+1)+' of 3','第 '+(frame+1)+' 帧，共 3 帧');
  }
  show(0);
  pendingFrames.set(preview,[1,2].map(frame=>setTimeout(()=>show(frame),400*frame)));
});
