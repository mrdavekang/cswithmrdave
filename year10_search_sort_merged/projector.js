(()=>{
 'use strict';
 const U=SearchUI,C=SearchCore,L=SEARCH_LESSON,$=id=>document.getElementById(id),esc=U.esc;
 $('school-panel').innerHTML=`
  <section class="computing-box computing-topic"><h2>Topic</h2><p>${esc(L.title)}</p></section>
  <section class="computing-box computing-wagba"><h2>WAGBA (KSU)</h2><p>${esc(L.wagba)}</p></section>
  <section class="computing-box computing-keywords"><h2>Keywords</h2>
   <p>${esc(L.keywords)}</p>
   <p class="computing-ksu"><strong>Knowledge:</strong> Index, value, target, midpoint and sorted data.</p>
   <p class="computing-ksu"><strong>Skills:</strong> Trace checks and update boundary indexes.</p>
   <p class="computing-ksu"><strong>Understanding:</strong> Explain the next step, boundaries and stopping rules.</p>
  </section>`;
 $('computing-challenge').innerHTML='<h2>Challenge Task</h2><p>'+esc(L.challenge)+'</p>';
 let responseViewKey='';
 let d=null,last='',awardRound=null,seenAwards=new Map(),focus,lastTeacherFocus,busy=false,timerKey='',timerMaximum=1,activeVideoRun=null,priming=false,playPending=false;
 const hashParams=new URLSearchParams(location.hash.slice(1)),demo=hashParams.has('demo');let creds=null;
 const titles={settle:'Welcome',overview:'Lesson Overview',starter:'Do Now',types:'Types of Learning','linear-review':'Main Task 1','binary-review':'Main Task 2',model:'Worked Example',search:'Archived Task',bubble:'Archived Task',extension:'Extension',pit:'Learning Pitstop',plenary:'Plenary'};
 function fit(){document.documentElement.style.setProperty('--computing-scale',Math.min(innerWidth/1280,innerHeight/720));}
 window.addEventListener('resize',fit);fit();
 if(!demo){const p=new URLSearchParams(location.hash.slice(1));if(p.has('key')){creds={room:p.get('room'),key:p.get('key')};sessionStorage.setItem('search-sort-projector',JSON.stringify(creds));history.replaceState(null,'',location.pathname+'#display');}else{try{creds=JSON.parse(sessionStorage.getItem('search-sort-projector'));}catch{}}}

 function question(q){return '<h2 class="computing-question-title">'+esc(q.title)+'</h2>'+U.list(q.items||C.ITEMS,{current:q.indexes?.mid??-1})+U.indexLegend(q)+'<p class="computing-question-text">'+esc(q.prompt)+'</p>';}
 function paint(){
  const s=d.state;trackAwards();const key=s.revision+':'+s.phase+':'+s.reveal+':'+(s.focus_student||'')+':'+JSON.stringify(d.responses);if(key===last)return;last=key;
  if(lastTeacherFocus!==s.focus_student){focus=undefined;lastTeacherFocus=s.focus_student;}
  const isOverview=s.stage_id==='overview'&&s.phase==='work',normal=s.phase==='work'||s.phase==='closed',q=C.QUESTIONS[s.question],image=SearchProjectorImages.current(s),title=image?'Main Task '+(image.number<=3?1:2):normal?(titles[s.stage_id]||'Lesson'):'Class Discussion';
  document.body.dataset.stage=s.stage_id;$('computing-slide').dataset.stage=s.stage_id;$('computing-slide').dataset.phase=s.phase;$('computing-title').textContent=title;$('computing-title').classList.toggle('long',title.length>14);$('computing-timer').dataset.phase=s.phase;$('clear-focus').hidden=s.phase!=='review';
  const nextTimer=s.stage_id+':'+s.phase+':'+(s.round_id||'');if(nextTimer!==timerKey){timerKey=nextTimer;timerMaximum=Math.max(1,U.deadline(s));}timerMaximum=Math.max(timerMaximum,U.deadline(s));
  let body='';$('projector-main').classList.toggle('showing-image',!!image);
  if(image)body=SearchProjectorImages.render(s);
  else if(normal){body=(s.attention?'<p class="computing-attention">Look at the board for your teacher’s explanation.</p>':'')+'<h2>'+esc(s.title)+'</h2><p class="computing-instructions">'+esc(s.instructions)+'</p>';if(['starter','model','linear-review','binary-review','extension'].includes(s.stage_id))body+=U.list(C.ITEMS);body+='<p id="projector-attention" class="computing-stage-note"></p>';}
  else if(q){body=question(q);if(s.phase==='question')body+='<p class="computing-question-help">Open the discussion notice on your lesson page. Think through the next step, enter your response and select <strong>Submit</strong>.</p><p class="computing-private-reminder">Your responses stay private until the response window closes.</p><p id="projector-attention" class="computing-stage-note"></p>';
   else{const all=[...(d.responses||[])].sort((a,b)=>(a.number||0)-(b.number||0)||a.id.localeCompare(b.id)),selected=all.find(r=>r.id===(focus===undefined?s.focus_student:focus)),rows=selected?[selected]:all;
    body+='<div class="computing-review-layout"><section class="computing-response-grid '+(selected?'single':'')+'" aria-label="Submitted class responses">'+rows.map(r=>'<article class="computing-response" tabindex="0" role="button" data-focus="'+esc(r.id)+'" aria-label="Enlarge anonymous response '+(r.number||all.indexOf(r)+1)+'"><strong>Response '+(r.number||all.indexOf(r)+1)+'</strong>'+(r.point?'<span class="projector-point">★ +1 house point</span>':'')+'<p>'+esc(q.options?.find(o=>o.id===r.answer)?.text||r.answer)+'</p></article>').join('')+(rows.length?'':'<p class="computing-empty">No submitted answers yet. Discuss the correct answer together.</p>')+'</section><aside class="computing-model">'+(s.reveal?U.answer(q,true):'<h3>Correct answer not shown yet</h3><p>Your teacher will reveal it when ready.</p>')+'</aside></div>';
   }
  }
  const viewKey=[s.teaching_visual,s.teaching_answer,s.stage_id,s.phase,s.round_id,focus===undefined?s.focus_student:focus].join(':'),keepView=responseViewKey===viewKey,mainScroll=$('projector-main').scrollTop,gridScroll=$('projector-main').querySelector('.computing-response-grid')?.scrollTop||0,cardScroll=new Map([...$('projector-main').querySelectorAll('[data-focus]')].map(e=>[e.dataset.focus,e.scrollTop]));responseViewKey=viewKey;
  $('projector-main').hidden=false;$('projector-main').innerHTML=body;$('projector-main').scrollTop=keepView?mainScroll:0;if(keepView){const grid=$('projector-main').querySelector('.computing-response-grid');if(grid)grid.scrollTop=gridScroll;document.querySelectorAll('[data-focus]').forEach(e=>e.scrollTop=cardScroll.get(e.dataset.focus)||0);}
  document.querySelectorAll('[data-focus]').forEach(el=>{const fn=()=>{focus=focus===el.dataset.focus?null:el.dataset.focus;last='';paint();};el.onclick=fn;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};});tick();
 }
 function trackAwards(){const round=d.state.round_id,rows=d.awards||d.responses||[];if(round!==awardRound){awardRound=round;seenAwards=new Map(rows.map(r=>[r.id,Number(r.point||0)]));return;}const added=rows.filter(r=>Number(r.point)>0&&!seenAwards.get(r.id));rows.forEach(r=>seenAwards.set(r.id,Number(r.point||0)));if(added.length)U.celebrate(added.map(r=>'Response '+(r.number||rows.indexOf(r)+1)).join(' and ')+' — well done!',{container:$('computing-slide')});}
 function tick(){if(!d?.state)return;const s=d.state,remaining=U.deadline(s);$('projector-clock').textContent=s.phase==='review'?'Discuss':U.clock(remaining);$('projector-timer-label').textContent=SearchProjectorImages.current(s)?'Image discussion · paused':s.phase==='review'?'Responses closed':s.paused?'Timer paused':s.phase==='question'?'Response time remaining':'Time remaining';$('computing-timer-progress').style.width=(s.phase==='review'?0:Math.min(100,100*remaining/timerMaximum))+'%';const a=$('projector-attention');if(a)a.textContent=!s.paused&&remaining>0&&remaining<=20000?(s.phase==='question'?'Finish your response and select Submit.':s.auto_question?'Discussion starts shortly. Finish your current sentence.':'Finish your current step and look at the board.'):'';}
 async function refresh(){if(busy)return;busy=true;try{if(demo){const value=localStorage.getItem('search-sort-projector-demo');if(value)d=JSON.parse(value);}else if(creds){const r=await fetch(SEARCH_CONFIG.url+'/rest/v1/rpc/y10_search_sort_projector',{method:'POST',headers:{apikey:SEARCH_CONFIG.key,'Content-Type':'application/json'},body:JSON.stringify({p_room:creds.room,p_key:creds.key})});d=await r.json();if(!r.ok)throw Error(d.message||'Projector connection failed');}if(d?.state){if(!demo)U.sync(d.server_now);paint();$('projector-status').textContent=demo?'Sample data · rehearsal':'Connected';$('projector-status').dataset.problem='false';}}catch(e){$('projector-status').textContent='Connection paused · '+e.message;$('projector-status').dataset.problem='true';}finally{busy=false;}}
 $('projector-fullscreen').onclick=()=>document.documentElement.requestFullscreen?.();$('clear-focus').onclick=()=>{focus=null;last='';paint();};setInterval(refresh,1600);setInterval(tick,250);refresh();
})();
