'use strict';
const ArcadeLesson=(()=>{
  const phases=[
    ['mission','Mission','任务目标'],['doNow','Do Now','热身'],
    ['types','Types of Learning','学习类型'],['main1','Main Task 1','任务一'],
    ['pit','Learning Pit Stop','学习检查站'],['main2','Main Task 2','任务二'],
    ['extensions','Go Further','进阶'],['plenary','Plenary','课堂总结']
  ];
  const labels=Object.fromEntries(phases.map(([id,en,cn])=>[id,[en,cn]]));
  const shell=state.lesson??={phase:'mission',answers:{},passed:{},reflections:{},attempts:{}};
  shell.flags??={};
  const preview=new URLSearchParams(location.search).has('preview');
  let phase=labels[shell.phase]?shell.phase:'mission';
  const introQs=[
    {id:'warm-1',en:'In last lesson’s key, which bit meant ink?',cn:'在上一课中，哪一位数字表示涂色？',opts:['0','1','Both 都可以'],ok:1,hint:'Compare the filled squares with the 1 | 0 | 1 message. Which digit lines up with both filled squares? / 对照 1 | 0 | 1。两格有颜色的方格对应哪一个数字？'},
    {id:'warm-2',en:'The row is 1 0 1. How many squares are there?',cn:'这一行是 1 0 1，共有几格？',opts:['2','3','4'],ok:1,hint:'Count one square for every digit. The white square in the middle still counts. / 每一位数字对应一格。中间的白格也要数。'},
    {id:'warm-3',en:'If one bit gives two choices, what could give us more colours?',cn:'一位只能表示两种颜色。怎样表示更多颜色？',opts:['Read two bits together 两位一起读','Skip some squares 跳过一些格子','Read only the last bit 只读最后一位'],ok:0,hint:'Keeping only one digit still gives you just 0 or 1. What if you kept a second digit beside it? / 只保留一位仍只有 0 和 1。如果再加一位呢？'}
  ];
  const checks={
    types:{id:'types',en:'Which pair gives the receiver a gold pixel?',cn:'哪一组编码表示金色像素？',opts:['01','10','11'],ok:1,hint:'Find Gold in the colour key or reveal it in the animation. Copy its two digits in order. / 在颜色表或动画中找金色。按原顺序读出它的两位编码。'},
    pit:{id:'pit',en:'Which square does not match the sent message?',cn:'哪一格与发送的编码不一致？',opts:['First 第一格','Second 第二格','Third 第三格'],ok:1,hint:'Read each pair above, then compare it with the square at the same position. Use the key for 10 and 11. / 逐组读编码，再核对同一位置的方格。用颜色表区分 10 和 11。'},
    plenary:{id:'plenary',en:'Decode 11 | 00 | 01 from left to right.',cn:'从左往右解码 11 | 00 | 01。',opts:['Red · White · Blue 红、白、蓝','Blue · Red · White 蓝、红、白','Red · Blue · White 红、蓝、白'],ok:0,hint:'Find 11 in the key first. Then find 00 for the middle square. White still needs its own square. / 先查 11，再查中间的 00。白色也要占一格。'},
    'exit-width':{id:'exit-width',en:'The image is four pixels wide. Tap the square where the fifth pair goes.',cn:'图案宽四格。点选第五组编码应该放的位置。',opts:Array.from({length:8},(_,j)=>(Math.floor(j/4)+1)+', '+(j%4+1)),ok:4,grid:true,hint:'Fill four squares across the top row. Once it is full, return to the left edge of the next row. / 第一行从左往右排满四格。排满后回到下一行的最左边。'}
  };
  const sequence={
    mission:[],doNow:introQs.map(q=>q.id),types:['types'],
    main1:core.main1.map(n=>'main1-'+n),pit:['pit'],main2:core.main2.map(n=>'main2-'+n),
    extensions:[],plenary:['plenary','exit-width']
  };
  const required=phases.flatMap(([key])=>sequence[key]);
  const keyPhase=key=>Object.keys(sequence).find(stage=>sequence[stage].includes(key))||key?.split('-')[0];
  const ordinal=key=>phases.findIndex(([stage])=>stage===key);
  const correct=key=>!!(state.done[key]||shell.passed[key]);
  const isFlagged=key=>!!shell.flags[key]&&!correct(key);
  const settled=key=>correct(key)||isFlagged(key);
  const stageBlocker=stage=>required.find(k=>ordinal(keyPhase(k))<ordinal(stage)&&!settled(k));
  const earlierCard=(stage,j)=>sequence[stage]?.find(k=>Number(k.split('-')[1])<j&&!settled(k));
  const earlierQuestion=key=>{
    const list=sequence[keyPhase(key)]||[];
    return list.slice(0,Math.max(0,list.indexOf(key))).find(k=>!settled(k));
  };
  const pendingFlagged=()=>Object.keys(shell.flags).filter(k=>isFlagged(k)&&labels[keyPhase(k)]);
  const line=(en,cn)=>esc(en)+zh(cn);
  function describe(key){
    const stage=keyPhase(key), ix=key?.match(/^(main[12]|extensions)-(\d+)$/);
    if(ix)return [labels[stage][0]+' · Challenge '+(+ix[2]+1),labels[stage][1]+' · 第 '+(+ix[2]+1)+' 题'];
    if(key?.startsWith('warm-'))return ['Do Now · Question '+key.slice(-1),'热身 · 第 '+key.slice(-1)+' 题'];
    if(key==='plenary')return ['Plenary · Decode the row','课堂总结 · 解码这一行'];
    if(key==='exit-width')return ['Plenary · Place the fifth pair','课堂总结 · 放置第五组编码'];
    return labels[stage]||['Current question','当前题目'];
  }
  const flagButton=(key)=>'<button type="button" class="flagButton" data-flag-question="'+key+'" aria-pressed="'+String(isFlagged(key))+'"'+(correct(key)?' hidden':'')+'>'+(isFlagged(key)?'Remove flag / 取消标记':'Flag for later / 标记稍后再做')+'</button>';
  function gateStatus(en,cn,key){
    $('routeStatus').hidden=false;
    $('routeStatus').innerHTML='<p>'+line(en,cn)+'</p>'+(key?'<button type="button" data-go-required="'+esc(key)+'">Go to that question / 前往该题</button>':'');
  }
  function clearGate(){$('routeStatus').hidden=true;$('routeStatus').replaceChildren();}
  function showBlocker(key,scroll=true){
    const [en,cn]=describe(key);
    gateStatus('Check or flag '+en+' before moving on.','请先核对或标记「'+cn+'」，再继续。',key);
    if(scroll)$('routeStatus').scrollIntoView({block:'nearest'});
  }
  const section=(tag,en,cn)=>'<p class="kicker">'+esc(tag)+'</p><h2 tabindex="-1" id="stageTitle">'+esc(en)+'</h2>'+zh(cn);
  function choice(q){
    const picked=shell.answers[q.id]??'';
    return '<form class="stageQuestion" data-stage-id="'+q.id+'" tabindex="-1"><div class="prompt">'+line(q.en,q.cn)+'</div>'+
      (q.grid?'<p class="miniNote">Coordinates show row, then column. / 坐标先写行，再写列。</p>':'')+
      '<p class="lockedNote" data-stage-lock hidden>Check or flag the previous question first. / 请先核对或标记上一题。</p>'+
      '<fieldset class="checkField"><div class="options '+(q.grid?'exitGrid':'')+'" role="group" aria-label="'+esc(q.en)+'">'+q.opts.map((o,j)=>'<label'+(q.grid?' aria-label="Row '+(Math.floor(j/4)+1)+', column '+(j%4+1)+'"':'')+'><input type="radio" name="response" value="'+j+'" '+(picked===String(j)?'checked':'')+'>'+esc(o)+'</label>').join('')+'</div>'+
      '<div class="buttons"><button type="submit">Check / 核对</button>'+flagButton(q.id)+'</div></fieldset>'+
      '<p class="result '+(correct(q.id)?'ok':'')+'" role="status">'+(correct(q.id)?'Correct ✓ / 正确':'')+'</p>'+
      '<p class="flagNote" data-flag-note="'+q.id+'" '+(isFlagged(q.id)?'':'hidden')+'>Flagged for later · not marked correct. / 已标记稍后再做；尚未通过。</p></form>';
  }
  function reflect(id,en,cn,starter){
    return '<label class="stageReflect"><strong>'+esc(en)+'</strong>'+zh(cn)+'<textarea rows="3" maxlength="500" data-reflection="'+id+'" placeholder="'+esc(starter)+'">'+esc(shell.reflections[id]||'')+'</textarea></label>';
  }
  const steps=[
    ['Knowledge','知识','Name bit, pixel and colour key.','能说出位、像素和颜色对照表。'],
    ['Skills','技能','Use pairs to encode and rebuild a row.','能用两位编码记录并还原一行像素。'],
    ['Understanding','理解','Explain why the receiver needs the same key and width.','能解释为什么接收者需要相同的颜色表和宽度。']
  ];
  const ksu=()=>'<div class="ksu">'+steps.map(([en,cn,a,b])=>'<div><h3>'+en+' · '+cn+'</h3><p>'+a+zh(b)+'</p></div>').join('')+'</div>';
  const stageKey=()=>'<p class="kicker">Colour key / 颜色对照表</p><div class="stageKey">'+palette.map((p,n)=>'<span><b class="chip"'+style(n)+'>'+p[0]+'</b>'+p[1]+' '+p[2]+'</span>').join('')+'</div>';
  const navBtn=(p,en,cn,opt='')=>'<button type="button" class="'+opt+'" data-phase="'+p+'">'+en+' / '+cn+'</button>';
  function mission(){
    return section('01 · Mission / 任务目标','Can someone rebuild your arcade icon?','同伴能根据编码还原你的街机图标吗？')+
      '<p class="reading">Last time one bit meant ink or no ink. Today you’ll use two bits per pixel so your design can use four colours. Your goal is an original 8 × 8 icon a classmate can rebuild without seeing it.</p>'+
      zh('上次一位编码只表示涂色或留白。今天每个像素用两位编码，可以表示四种颜色。你的目标是创作一个 8×8 图标，让同伴只看编码就能还原。')+
      figures([{kind:'pixels',rows:lesson.pot,title:'The 4 × 4 model we’ll learn from',zh:'用来学习的 4×4 示例'},{kind:'pixels',rows:lesson.icons.shield,title:'The scale of your 8 × 8 final build',zh:'最终作品为 8×8'}])+ksu()+
      '<p class="stageTerms"><b>Keywords:</b> bit 位 · pair 两位编码 · pixel 像素 · colour key 颜色对照表 · width 宽度</p>'+
      '<div class="buttons stageActions">'+navBtn('doNow','Start the Do Now','开始热身','primary')+'</div>';
  }
  function doNow(){
    return section('02 · Do Now / 热身','From one bit to two','从一位到两位')+
      '<p class="reading">Recall one-bit Pixel Relay. Look at the row, check the three questions, then talk to a partner: what if our icon needed three colours?</p>'+zh('回忆上一课的一位编码。先看示例，再答三题，并与同伴讨论：如果图标需要三种颜色，怎么办？')+
      '<div class="worked"><figure class="figure"><figcaption>One-bit message / 一位编码示例</figcaption><span class="codeLine">1 | 0 | 1</span></figure><figure class="figure"><figcaption>One square for every bit / 每位对应一格</figcaption>'+grid(['101'])+'</figure></div>'+
      introQs.map(choice).join('')+'<div class="buttons stageActions">'+navBtn('types','See the new colour key','看新的颜色表','primary')+'</div>';
  }
  function types(){
    const supported=shell.reflections.support||'';
    return section('03 · Types of Learning / 学习类型','Watch one pair make one pixel','观察两位编码如何变成一个像素')+
      '<p class="reading">Play the model or use Next reveal. Point to the two digits together, then point to the single square they control.</p>'+zh('播放示例，也可逐步显示。先指出一组两位数字，再指出它所控制的一格。')+
      '<iframe class="demoFrame" src="visual-models.html?scene=bits" title="Animated colour pair model / 两位编码动画" loading="lazy"></iframe>'+ksu()+choice(checks.types)+
      '<label class="stageReflect"><strong>What can you do next, based on that check?</strong>'+zh('根据刚才的练习，接下来你需要什么帮助？')+
      '<select data-reflection="support"><option value="">Choose a next step / 选择下一步</option>'+
      [['one','Show me one more pair / 再看一组示例'],['key','Keep the colour key beside me / 把颜色表放在旁边'],['try','I can start on my own / 我能独立开始']].map(([v,t])=>'<option value="'+v+'" '+(supported===v?'selected':'')+'>'+t+'</option>').join('')+
      '</select></label><div class="buttons stageActions">'+navBtn('main1','Start Main Task 1','开始任务一','primary')+'</div>'+ArcadeThinking.panel('pairs');
  }
  function pit(){
    return section('05 · Learning Pit Stop / 学习检查站','Think, pair, share: spot the mismatch','想一想、讨论、分享：找出错格')+
      figures([{kind:'bits',rows:['231'],title:'Sent message',zh:'发送编码'},{kind:'pixels',rows:['221'],title:'Receiver’s row',zh:'接收者还原的一行'}])+stageKey()+
      '<div class="ksu"><div><h3>Think / 想一想</h3><p>Point to one square that does not match the message.</p>'+zh('找出一个与编码不一致的方格。')+'</div><div><h3>Pair / 讨论</h3><p>Take turns: one reads the pair, the other finds its colour.</p>'+zh('轮流：一人读编码，另一人查找对应的颜色。')+'</div><div><h3>Share / 分享</h3><p>Name the position, pair and correct colour.</p>'+zh('说出位置、编码和正确的颜色。')+'</div></div>'+
      choice(checks.pit)+reflect('pit','Explain the fix in your own words.','用自己的话说明怎样修正错误。','The ___ square should be ___ because ___ means ___. / 第___格应是___色，因为___表示___。')+
      '<p class="miniNote">Keywords: second · pair · red · colour key / 第二格 · 两位编码 · 红色 · 颜色对照表</p>'+
      '<div class="buttons stageActions">'+navBtn('main2','Start Main Task 2','开始任务二','primary')+'</div>'+ArcadeThinking.panel('key');
  }
  function plenary(){
    return section('08 · Plenary / 课堂总结','Prove you can send a picture','检验你是否能发送图案')+
      '<p class="reading">'+line('Pass both checks to finish. If you are stuck, flag the question and return to it from Flagged work.','完成两项核对后才能结束。如果卡住了，可以先标记，再从「已标记的题目」返回。')+'</p>'+
      figures([{kind:'bits',rows:['301'],title:'A fresh message',zh:'一段新编码'}])+stageKey()+choice(checks.plenary)+
      figures([{kind:'bits',rows:['31023'],title:'Five pairs · four pixels per row',zh:'五组编码 · 每行四格'}])+choice(checks['exit-width'])+
      reflect('exit','Optional: explain why the receiver needs the width.','选做：解释为什么接收者需要知道宽度。','The width tells the receiver when to ___. / 宽度告诉接收者何时___。')+
      reflect('feedback','Optional: what made the lesson easier to follow?','选做：什么帮助你更容易理解这节课？','The colour key / animation / worked potion / practising with a partner …')+
      '<div class="buttons stageActions"><button type="button" class="primary" id="finishArcade">Finish exit ticket / 完成离场题</button><button type="button" id="laterArcade">Save and return later / 保存并稍后继续</button><button type="button" id="exportArcade">Download my learning record / 下载学习记录</button></div>'+
      '<div class="result '+(shell.passed.finished?'ok':'')+'" id="exitStatus" role="status">'+(shell.passed.finished?'Finished ✓ / 已完成':'')+'</div>'+ArcadeThinking.panel('five');
  }
  function store(){shell.phase=phase;save();}
  const allCorrect=()=>(preview?sequence.plenary:required).every(correct);
  function flagView(){
    const flags=pendingFlagged();
    $('flagCount').textContent=' · '+flags.length;
    $('flagList').innerHTML=flags.length?flags.map(k=>{
      const [en,cn]=describe(k);
      return '<button type="button" data-go-required="'+esc(k)+'">'+line(en,cn)+'</button>';
    }).join(''):'<p>'+line('No flagged questions yet.','目前没有已标记的题目。')+'</p>';
  }
  function stageForms(){
    for(const form of document.querySelectorAll('form[data-stage-id]')){
      const key=form.dataset.stageId;
      const locked=!preview&&!!earlierQuestion(key), field=form.querySelector('fieldset');
      field.disabled=locked;
      form.querySelector('[data-stage-lock]').hidden=!locked;
      form.toggleAttribute('data-question-locked',locked);
    }
  }
  function refreshFlags(){
    document.querySelectorAll('[data-flag-question]').forEach(button=>{
      const k=button.dataset.flagQuestion;
      button.hidden=correct(k);
      button.setAttribute('aria-pressed',String(isFlagged(k)));
      button.textContent=isFlagged(k)?'Remove flag / 取消标记':'Flag for later / 标记稍后再做';
    });
    document.querySelectorAll('[data-flag-note]').forEach(p=>{p.hidden=!isFlagged(p.dataset.flagNote);});
  }
  function nav(){
    if(shell.passed.finished&&!allCorrect()){
      delete shell.passed.finished;
      const exit=$('exitStatus');
      if(exit){exit.textContent='A required check needs trying again. / 有必做题需要重新核对。';exit.classList.remove('ok');}
    }
    $('lessonStages').innerHTML=phases.map(([id,en,cn],j)=>{
      const total=Array.isArray(lesson[id])?lesson[id].length:0;
      const count=total?lesson[id].filter((_,k)=>state.done[id+'-'+k]).length+'/'+total:id==='doNow'&&introQs.every(q=>shell.passed[q.id])?'✓':id==='types'&&shell.passed.types?'✓':id==='pit'&&shell.passed.pit?'✓':id==='plenary'&&shell.passed.finished?'✓':'';
      const locked=!preview&&!!stageBlocker(id);
      return '<button data-phase="'+id+'"'+(id===phase?' aria-current="step"':'')+(locked?' aria-disabled="true"':'')+'><span class="phaseNumber">'+(j+1)+'</span><span>'+en+zh(cn)+'</span><small>'+count+(locked?' <span aria-hidden="true">🔒</span>':'')+'</small></button>';
    }).join('');
    flagView();stageForms();refreshFlags();
  }
  function select(next,scroll=true){
    if(!labels[next])return;
    const stop=!preview&&stageBlocker(next);
    if(stop){showBlocker(stop);return;}
    clearGate();
    phase=next;
    const internal=!!lesson[phase];
    $('extraStage').hidden=internal;$('practiceArea').hidden=!internal;
    if(internal){
      if(phase==='extensions')$('map').open=true;
      const chosen=group===phase?i:(shell.last?.[phase]??0);
      const prior=!preview&&earlierCard(phase,chosen);
      show(phase,prior?Number(prior.split('-')[1]):chosen);
    }else{
      $('extraStage').innerHTML=({mission,doNow,types,pit,plenary})[phase]();
      if(scroll){$('stageTitle').focus({preventScroll:true});$('extraStage').scrollIntoView({block:'start'});}
    }
    nav();store();
  }
  function beforeShow(g,j){
    const stop=!preview&&(stageBlocker(g)||earlierCard(g,j));
    if(stop){showBlocker(stop);return false;}
    clearGate();
    if(group&&lesson[group]){shell.last??={};shell.last[group]=i;}
    if(g&&lesson[g]){phase=g;shell.phase=g;$('extraStage').hidden=true;$('practiceArea').hidden=false;nav();}
    return true;
  }
  function goTo(key){
    const targetPhase=keyPhase(key);
    if(!labels[targetPhase])return false;
    const ix=key.match(/^(main[12]|extensions)-(\d+)$/);
    const stop=!preview&&(stageBlocker(targetPhase)||(ix?earlierCard(targetPhase,+ix[2]):earlierQuestion(key)));
    if(stop&&stop!==key)return goTo(stop);
    if(ix)show(targetPhase,Number(ix[2]));
    else{
      select(targetPhase);
      const form=document.querySelector('form[data-stage-id="'+key+'"]');
      form?.scrollIntoView({block:'center'});form?.focus({preventScroll:true});
    }
    return true;
  }
  function nextCoreTarget(){
    const key=required.find(k=>!settled(k));
    if(!key)return null;
    const ix=key.match(/^(main[12])-(\d+)$/);
    return ix?[ix[1],Number(ix[2])]:[keyPhase(key),-1];
  }
  function mapStatus(g,j){
    const flag=isFlagged(g+'-'+j);
    return {flag,blocked:!preview&&!!(stageBlocker(g)||earlierCard(g,j))};
  }
  function onNav(action,n){
    if(action==='unfinished'){
      const next=required.find(k=>!settled(k));
      if(next)goTo(next);
      return true;
    }
    if(!preview&&(action==='next'||action==='end')&&isCore(group,i)&&!settled(id())){
      showBlocker(id(),false);
      const hint=document.querySelector('#card > details.hint');
      hint?.setAttribute('open','');hint?.scrollIntoView({block:'nearest'});
      return true;
    }
    if(action==='next'&&phase==='main1'&&(i===11||i===24)){select('pit');return true;}
    if(action==='next'&&phase==='main2'&&i===19){select('plenary');return true;}
    if(action==='back'&&i===0){
      const p={main1:'types',main2:'pit',extensions:'main2'}[phase];if(p){select(p);return true;}
    }
    if(action==='end'){select('plenary');return true;}
    return false;
  }
  function record(key,value,ok){
    const rows=shell.attempts[key]??=[];
    const [section,num,extra]=key.split('-');
    const q=!extra&&Array.isArray(lesson[section])?lesson[section][Number(num)]:null;
    const a=q?.answer||[...introQs,...Object.values(checks)].find(q=>q.id===key);
    const converted=(a?.type==='pick'?a.options[Number(value)]:a?.opts?.[Number(value)])??value;
    let actual=String(converted).trim().slice(0,110);
    const encoder=new TextEncoder();
    while(encoder.encode(actual).length>110)actual=actual.slice(0,-1);
    if(actual){
      rows.push({value:actual,ok:!!ok,at:Date.now()});if(rows.length>4)rows.shift();store();
    }
  }
  function snapshot(){
    const cleanReflections=Object.fromEntries(Object.entries(shell.reflections).map(([k,v])=>[k,String(v).slice(0,500)]));
    const flags=pendingFlagged();
    if(flags.length)cleanReflections['needs-review']=flags.map(k=>describe(k)[0].replace('Main Task ','Task ').replace('Challenge ','#')).join('; ').slice(0,500);
    const designs=Object.fromEntries(Object.entries(state.work).filter(([,w])=>w?.pixels?.some(v=>v!==0)).map(([key,w])=>[key,{pixels:w.pixels.join(''),rows:Object.keys(w.checked||{}).map(r=>Number(r)+1),receiverMatch:!!w.received}]));
    return {phase,challenge:lesson[phase]?i+1:0,checked:[...Object.keys(state.done).filter(k=>state.done[k]),...Object.keys(shell.passed).filter(k=>shell.passed[k])],attempts:shell.attempts,reflections:cleanReflections,designs};
  }
  function exportRecord(){
    const payload=snapshot(), summary=['Four-Colour Arcade · Year 8T','Main Task 1 core: '+stats('main1')+'/12','Main Task 2 core: '+stats('main2')+'/11',
      'Go Further: '+lesson.extensions.filter((_,k)=>state.done['extensions-'+k]).length+'/'+lesson.extensions.length,
      'Exit ticket: '+(shell.passed.finished?'Complete':'Not complete'),'','Think–Pair–Share: '+(payload.reflections.pit||''),
      'My exit explanation: '+(payload.reflections.exit||''),'What helped: '+(payload.reflections.feedback||'')];
    const extra=['pairs','key','width','five'].filter(k=>payload.reflections['reason-'+k]?.trim());
    if(extra.length)summary.push('','Extra thinking',...extra.map(k=>window.arcadeThinkingCards[k].title[0]+' '+payload.reflections['reason-'+k]));
    if(pendingFlagged().length)summary.push('','Flagged for later — not checked',...pendingFlagged().map(k=>describe(k)[0]));
    saveAs(new Blob([summary.join('\n')],{type:'text/plain;charset=utf-8'}),'Four-Colour Arcade - Learning Record.txt');
  }
  function bind(){
    document.addEventListener('click',e=>{
      const back=e.target.closest('button[data-go-required]');
      if(back){goTo(back.dataset.goRequired);return;}
      const flag=e.target.closest('button[data-flag-question]');
      if(flag){
        const k=flag.dataset.flagQuestion;
        if(correct(k))return;
        if(isFlagged(k)){delete shell.flags[k];clearGate();}
        else{
          shell.flags[k]=true;
          gateStatus('Flagged for later. You can keep going; this answer is not marked correct.','已标记稍后再做。你可以继续，但本题尚未通过。');
        }
        nav();
        if(!$('practiceArea').hidden){mapView();footView();}
        store();return;
      }
      const target=e.target.closest('button[data-phase]');
      if(target){select(target.dataset.phase);return;}
      if(e.target.closest('#exportArcade'))exportRecord();
      if(e.target.closest('#finishArcade')){
        const result=$('exitStatus');result.classList.remove('ok');
        const missing=(preview?sequence.plenary:required).find(k=>!correct(k));
        if(missing){
          const flags=pendingFlagged().filter(k=>required.includes(k));
          result.textContent=flags.length?'Required questions are still flagged. Revisit them before finishing, or save and return later. / 仍有必做题已标记。完成前请返回作答，或先保存稍后继续。':'Check the remaining required questions before finishing. / 完成前请核对剩余的必做题。';
          if(flags.length)$('flagReview').open=true;
          const [en,cn]=describe(missing);
          gateStatus('To finish, return to '+en+' and check it correctly.','完成前请返回「'+cn+'」并正确核对。',missing);
          if(flags.length)$('flagReview').scrollIntoView({block:'nearest'});
          return;
        }
        shell.passed.finished=true;store();nav();result.classList.add('ok');result.textContent='Exit ticket complete ✓ / 离场题已完成';
      }
      if(e.target.closest('#laterArcade')){
        store();
        const result=$('exitStatus');
        result.classList.toggle('ok',!!shell.passed.finished);
        result.textContent=shell.passed.finished?'Your exit ticket is complete. / 离场题已完成。':saveable?'Progress saved in this browser. Your exit ticket is still unfinished. / 进度已保存。离场题仍未完成。':'Storage is unavailable. Download your learning record before leaving. / 无法保存。离开前请下载学习记录。';
      }
    });
    function change(e){
      const k=e.target.dataset.reflection;
      if(k){shell.reflections[k]=e.target.value;store();}
      const stageKey=e.target.name==='response'&&e.target.form?.dataset.stageId;
      if(stageKey&&!preview&&shell.passed[stageKey]&&shell.answers[stageKey]!==e.target.value){
        delete shell.passed[stageKey];
        const result=e.target.form.querySelector('.result');result.classList.remove('ok');
        result.textContent='Answer edited. Check it again. / 答案已修改，请重新核对。';
        nav();store();
      }
    }
    document.addEventListener('input',change);
    document.addEventListener('change',change);
    $('extraStage').addEventListener('submit',e=>{
      const id=e.target.dataset.stageId;if(!id)return;e.preventDefault();
      const prior=!preview&&earlierQuestion(id);
      if(prior){showBlocker(prior);return;}
      const q=[...introQs,...Object.values(checks)].find(c=>c.id===id);
      const raw=String(new FormData(e.target).get('response')??'');
      const result=e.target.querySelector('.result');
      if(raw===''){result.classList.remove('ok');result.textContent='Choose one answer before checking. / 核对前先选一个答案。';return;}
      const isCorrect=Number(raw)===q.ok;
      shell.answers[id]=raw;
      if(isCorrect){shell.passed[id]=true;delete shell.flags[id];clearGate();}
      else delete shell.passed[id];
      record(id,raw,isCorrect);nav();
      result.classList.toggle('ok',isCorrect);
      result.textContent=isCorrect?'Correct ✓ / 正确':q.hint;
      store();
    });
  }
  function numberedChecked(key,ok){
    if(ok){delete shell.flags[key];clearGate();}
  }
  bind();
  const resumeStop=!preview&&stageBlocker(phase);
  if(resumeStop)phase=keyPhase(resumeStop);
  select(phase,false);
  ArcadeLive.init(snapshot);
  return Object.freeze({beforeShow,onNav,record,nav,snapshot,flagButton,isFlagged,mapStatus,nextCoreTarget,numberedChecked,preview});
})();
window.ArcadeLesson=ArcadeLesson;
