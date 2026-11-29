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
function pad(i) {
  return '<div class="toy" data-move="'+i+'"><div class="board"><button type="button" class="pad-a" aria-label="A: play / 播放">A</button><div class="display" role="img" aria-label="Example LED display">'+pixel([0,0,0,0,0])+'</div><button type="button" class="pad-b" aria-label="B: clear / 清屏">B</button></div><p class="state" aria-live="polite">'+t('Ready · A plays. B clears.','就绪：A 播放，B 清屏。')+'</p></div>';
}
const pendingFrames = new WeakMap();
document.addEventListener('click', event => {
  const control=event.target.closest('.pad-a, .pad-b, .restart-demo');
  if(!control)return;
  const preview=control.closest('.toy'), move=moves[Number(preview.dataset.move)];
  for(const timer of pendingFrames.get(preview)||[]) clearTimeout(timer);
  const display=preview.querySelector('.display'), status=preview.querySelector('.state');
  if(control.classList.contains('pad-b')) {
    display.innerHTML=pixel([0,0,0,0,0]);
    status.innerHTML=t('Clear · press A to replay.','已清屏，按 A 重播。');
    pendingFrames.delete(preview);
    return;
  }
  function show(frame) {
    if(!preview.isConnected)return;
    display.innerHTML=pixel(move[4][frame]);
    status.innerHTML=frame===2?t('Frame 3 of 3 · stopped on the last picture.','第 3 帧，共 3 帧。停在最后一幅。'):t('Frame '+(frame+1)+' of 3','第 '+(frame+1)+' 帧，共 3 帧');
  }
  show(0);
  pendingFrames.set(preview,[1,2].map(frame=>setTimeout(()=>show(frame),400*frame)));
});
