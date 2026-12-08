'use strict';

function currentPair() {
  const n = Number(state.radioPair);
  return Number.isInteger(n) && n >= 1 && n <= 12 ? n : 0;
}

function matchRules() {
  return route === 'rps'
    ? t('Each player presses A once. Rock beats scissors, scissors beat paper, and paper beats rock. The winner gets one point. A tie earns no points.',
        '两位玩家各按一次 A。石头胜剪刀，剪刀胜布，布胜石头。胜方得一分，平局双方都不得分。')
    : t('Take turns showing your logo. The other player predicts the second frame before you press A. A correct prediction earns the guesser one point.',
        '轮流展示标志。按 A 前，让同伴预测第二帧的图案。猜对的人得一分。');
}

function scoreSection() {
  const mode = state.scoreMode;
  return '<section id="scores"><h2>'+t('How will you keep score?', '你们想怎样计分？')+'</h2><p>'+matchRules()+'</p><div class="pills">'
    + [['paper','Paper tally','纸上计分'],['radio','Two micro:bits · radio','两块 micro:bit · 无线计分']].map(([value,en,zh]) =>
      '<button data-scoring="'+value+'" aria-controls="scoring-detail" aria-pressed="'+(value===mode)+'" class="'+(value===mode?'active':'')+'">'+t(en,zh)+'</button>').join('')
    + '</div><div id="scoring-detail">'+(mode==='radio'?radioInstructions():mode==='paper'
      ? '<p>'+t('Draw two columns, one per player. After each round, add one tally to the winner’s column. Count your tallies after three rounds. Keep using the project you built above.',
        '画两栏，每位玩家一栏。每轮在胜方栏里画一笔。三轮后数一数。继续使用上方制作的项目。')+'</p>'
      : '<p class="small">'+t('Choose a method with your partner. With one device, use the paper tally and take turns pressing A.',
        '和同伴选择计分方式。只有一台设备时，用纸记分，并轮流按 A。')+'</p>')+'</div></section>';
}

function radioInstructions() {
  return '<p>'+t('Each board keeps its own total and sends it to its partner. After a round, only the winner presses A and B together once. Shake either board to read both totals.',
    '每块板都会保存自己的分数，并发送给同伴。每轮只由胜方同时按一次 A 和 B。摇动任意一块板，即可查看双方分数。')+'</p>'
    + '<label for="radio-pair"><b>'+t('Choose the pair number your teacher gave you','选择老师分配给你们的组号')+'</b></label> '
    + '<select id="radio-pair"><option value="">'+(bilingual?'Choose a pair / 选择组号':'Choose a pair')+'</option>'
    + Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'" '+(currentPair()===i+1?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select>'
    + '<p class="small">'+t('Both partners choose the same number. Every other pair uses a different number.','两人选择同一个组号，其他组使用不同号码。')+'</p>'
    + '<div id="pair-project">'+pairProject()+'</div>';
}

function pairProject() {
  const group = currentPair();
  if (!group) return '';
  const kind = route==='rps' ? t('Open radio hand game','打开无线手势游戏') : t('Open radio logo','打开无线标志动画');
  return '<div class="actions"><a class="btn primary" id="radio-editor" href="https://makecode.microbit.org/#project:'+radioProjects[route][group-1]+'" target="_blank" rel="noopener">'+kind+' ↗</a></div>'
    + '<p>'+t('This opens a working example in a new MakeCode project. To keep your own artwork, use “Add radio to my own project” below.',
      '这会新建一个可运行的 MakeCode 示例项目。想保留自己的图案，请使用下方的“为自己的项目添加无线计分”。')+'</p>'
    + steps([
      ['<b>Load both boards.</b> Download this project to both physical micro:bits. The radio group is already set to <b>'+group+'</b>. Start a match with both scores at zero.',
       '<b>将程序下载到两块板。</b> 两块 micro:bit 的无线组号都是 <b>'+group+'</b>。双方从零分开始。'],
      ['<b>Play one round.</b> Use A for your challenge. Agree who won. Only that player presses <b>A+B</b> together once. On a tie, both players skip this step. B by itself clears the picture and keeps the scores.',
       '<b>玩一轮。</b> 用 A 开始挑战，商定胜方。只有胜方同时按一次 <b>A+B</b>。平局时都不用按。单独按 B 清屏，分数会保留。'],
      ['<b>Read the score.</b> Wait two seconds, then shake each board. Read <b>ME</b> (my points), then <b>YOU</b> (my partner’s points). After Player 1 scores first, their board reads ME 1, YOU 0. Player 2 reads ME 0, YOU 1.',
       '<b>读分数。</b> 等两秒，摇动两块板。<b>ME</b> 是自己的分数，<b>YOU</b> 是同伴的分数。若玩家 1 先得分，其板显示 ME 1、YOU 0；玩家 2 的板显示 ME 0、YOU 1。']
    ])
    + '<details><summary>'+t('Add radio to my own project','为自己的项目添加无线计分')+'</summary><p>'+t('Save a copy of your work. Open your own project, select <b>JavaScript</b>, and paste the code below on a new line at the very end. Add it once. Select <b>Blocks</b> to see the new events, then download to your board. Your partner adds the same code to theirs. If your editor cannot find radio, use the working radio project above and copy your LED patterns into its A event.',
      '先保存作品副本。打开自己的项目并选择 JavaScript，在最后另起一行，粘贴下方代码一次。选择 Blocks 查看新增事件，再下载到自己的板。同伴也在自己的项目里添加相同代码。如果编辑器找不到 radio，请使用上面的无线项目，将原来的 LED 图案画到 A 事件中。')+'</p><textarea id="radio-source" readonly aria-label="MakeCode radio code" rows="7" spellcheck="false">'+radioAddon.replace('GROUP_NUMBER',String(group)).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</textarea><button id="copy-radio">'+t('Copy radio code','复制无线代码')+'</button><span id="copy-result" role="status"></span></details>'
    + '<details><summary>'+t('Try it in the simulator or check a missing score','使用模拟器或检查收不到的分数')+'</summary><p>'+t('In the radio project, run the simulator. When two simulated boards appear in the same editor, click A+B on one and Shake on the other. Separate browser tabs cannot pair this way.',
      '在无线项目中启动模拟器。在同一编辑器出现两块模拟板后，点击一块的 A+B，再点击另一块的 Shake。两个独立浏览器标签页不能这样配对。')+'</p><p>'+t('YOU ? means the board has yet to hear its partner. Check both programs are running on the same group and bring the boards close together. Wait two seconds and shake again. To start a fresh match, reset both boards together.',
      'YOU ? 表示还没收到同伴的分数。确认两块板都在运行，组号相同，并把它们靠近。等两秒后再摇动。要重新开局，双方一起重启。')+'</p></details>';
}

document.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.scoring) {
    state.scoreMode = button.dataset.scoring;
    save();
    $('#scores').outerHTML = scoreSection();
    document.querySelector('[data-scoring="'+state.scoreMode+'"]').focus();
  }
  if (button.id==='copy-radio') {
    const source = $('#radio-source');
    try {
      await navigator.clipboard.writeText(source.value);
      $('#copy-result').innerHTML = t(' Copied.',' 已复制。');
    } catch {
      source.focus(); source.select();
      $('#copy-result').innerHTML = t(' Code selected. Use Copy on your device.',' 已选中代码，请使用设备的复制功能。');
    }
  }
});

document.addEventListener('change', event => {
  if (event.target.id!=='radio-pair') return;
  state.radioPair = Number(event.target.value);
  save();
  $('#pair-project').innerHTML = pairProject();
});
