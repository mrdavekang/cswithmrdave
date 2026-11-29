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
const strip=m=>'<div class="strip">'+m[4].map((r,i)=>'<figure>'+pixel(r)+'<figcaption>'+t('Frame '+(i+1),'第 '+(i+1)+' 帧')+'</figcaption></figure>').join('')+'</div>';
function pad(i){let m=moves[i]||moves[0];return '<div class="toy" data-move="'+i+'"><div class="board"><button class="pad-a" aria-label="A: play">A</button><div class="display" role="img" aria-label="LED display">'+pixel([0,0,0,0,0])+'</div><button class="pad-b" aria-label="B: clear">B</button></div><p class="state" aria-live="polite">'+t('Ready · A plays. B clears.','就绪：A 播放，B 清屏。')+'</p></div>'}
let playSeq=0;document.addEventListener('click',e=>{const btn=e.target.closest('.pad-a,.pad-b');if(!btn)return;const box=btn.closest('.toy'),seq=++playSeq,move=moves[+box.dataset.move]||moves[0];const show=(f)=>{box.querySelector('.display').innerHTML=pixel(f<0?[0,0,0,0,0]:move[4][f]);box.querySelector('.state').innerHTML=f<0?t('Clear · press A to replay.','已清屏，按 A 重播。'):t('Frame '+(f+1)+' of 3','第 '+(f+1)+' 帧，共 3 帧')};if(btn.classList.contains('pad-b'))show(-1);else{show(0);[1,2].forEach(f=>setTimeout(()=>{if(seq===playSeq&&box.isConnected)show(f)},500*f))}});
function recipe(i){const m=moves[i];return '<h3>'+t(m[0],m[1])+'</h3><p>'+t(m[2],m[3])+'</p>'+strip(m)+pad(i)}
function gallery(i){return '<div class="gallery">'+moves.map((m,j)=>'<button class="sample" data-sample="'+j+'" aria-pressed="'+(j===i)+'">'+pixel(m[4][1])+t(m[0],m[1])+'</button>').join('')+'</div><div id="recipe">'+recipe(i)+'</div>'}
