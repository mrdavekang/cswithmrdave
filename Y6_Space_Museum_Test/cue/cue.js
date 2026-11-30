'use strict';
const $=id=>document.getElementById(id),film=$('film'),intro=$('launch'),cinema=$('cinema');
const stages=[
 [0,'Do Now','do-now','Find your seat',['Leave your device closed for now.','Face the screen. Watch what happens when visitor 8 arrives.'],'One minute to settle. Then watch together.'],
 [60,'Test overview','video','Watch the model',[],''],
 [512.37,'Do Now · Device setup','do-now','Open your test guide',['Sign in to Teams. Open your Computer Science class and choose Classwork.','Open Space Museum Practical Test, then the pupil guide.','Choose English, 中文 or both. Work alone or choose a partner.'],'Three minutes. Keep the guide open beside MakeCode.'],
 [692.37,'Types of Learning','learn','',[],'Know what visitors stores. Build a counter. Explain why it warns at 8. Which part will need practice?'],
 [750,'Main Task 1','main-task','Make the counter work',['Guide Parts 3–5: open MakeCode and name your project Space Museum Counter.','Start at 0. Press A twice: do you see 1, then 2?','Press B to reset. Press A again: the first visitor should be 1.'],'14 minutes. If you share a device, swap roles before building the warning.'],
 [1590,'Main Task 2','main-task','Build and design the warning',['Guide Parts 6–7: check the new count after each press of A.','At 8 or more, flash three times with dark gaps. Show the count again.','Make it yours: draw a warning sign or keep the light on longer than the dark gap.'],'16 minutes. Test at 7, 8 and 9. Does the warning start at the right time?'],
 [2550,'Learning Pitstop','pit','',[],'Point to your phase. Need help? Show the first result that differed. Ready for more? Test 9 after 8.'],
 [2610,'Practical demonstration','main-task','Show Mr David your counter',['In Part 8, check Count, Reset, When to warn, Three flashes and My design.','Save your .hex. Try it on a micro:bit using a USB data cable, or demonstrate in the simulator.','Stop at 7. Raise your hand. Show visitor 8, your design, then B and A.'],'12 minutes. Keep your program open while you wait to be marked.'],
 [3330,'Plenary','plenary','Hand in your own file',['Go to the Space Museum assignment in Teams.','Attach your final .hex file. After Mr David has marked your demo, choose Turn in.','Check that Teams says Turned in. If it does not, tell your teacher.'],'Do not upload a screenshot. The .hex is your working program.'],
 [3520,'Exit reflections','exit','Tell your partner or teacher',['“My warning starts when …”','“I know my reset works because …”'],'No extra writing. Return the board and cable when your teacher asks.']
];const END=3600,byTime=s=>stages.reduce((a,x,i)=>s+0.000001>=x[0]?i:a,0),lim=i=>stages[i+1]?.[0]??END;
const def='We are getting better at using code to make a device respond.',art={learn:'template-02',pit:'template-04',exit:'template-06'};
const wall=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date()).split(':').map(Number);return (p[0]-13)*3600+p[1]*60+p[2]};
let active=false,clockMode=true,held=false,base=0,at=Date.now(),shown=-999,ctx,videoStage=-1,skipPending=false;
const now=()=>clockMode?wall():base+(held?0:(Date.now()-at)/1000),move=x=>{clockMode=false;base=x;at=Date.now();held=false};
function soundReady(){try{ctx ||= new (window.AudioContext||window.webkitAudioContext)();return ctx.resume()}catch{return Promise.reject()}}
async function bell(){if(!cinema.hidden)return;try{await soundReady();if(ctx.state!=='running')throw Error();let v=+$('volume').value/100;[523.25,659.25].forEach((f,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime+i*.23;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(Math.max(.0002,.28*v),s+.035);g.gain.exponentialRampToValueAtTime(.0001,s+.85);o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+.88)});$('audioStatus').textContent='Chime played. If silent, check the browser tab and the projector’s selected speaker.'}catch{$('audioStatus').textContent='Sound is blocked. Click Test chime again and check the speaker output.'}document.body.classList.add('flash');setTimeout(()=>document.body.classList.remove('flash'),900)}
function fullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})}
const fmt=n=>{n=Math.max(0,Math.ceil(n-0.000001));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')};
function draw(i,c){let [,name,type,h,steps,note]=stages[i],sl=$('slide');sl.className=type;sl.style.backgroundImage='url(media/'+(art[type]||type)+'.png)';let furniture='<div class="topic"><b>Topic</b>Space Museum visitor counter</div><div class="wag"><b>WAGBA (KSU)</b>'+def+'</div><div class="key"><b>Keywords</b>variable<br>input<br>condition<br>repeat<br>output<br>reset</div><div class="challenge"><b>Challenge Task</b>Prove the warning still works for visitor 9.</div>';
 sl.innerHTML=type==='learn'||type==='pit'?'<div class="artW">'+def+'</div>':(type==='exit'?'':furniture+'<h1 class="stageTitle">'+name+'</h1>')+'<h2 class="action">'+h+'</h2><ol class="steps">'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>';if(type==='exit')sl.insertAdjacentHTML('beforeend','<style>.exit .topic b,.exit .wag b,.exit .key b,.exit .challenge b{visibility:hidden}</style>'+furniture);
 $('stage').textContent=name;$('prompt').textContent=note;$('group').textContent=c?'6E · 2–3 p.m.':'6T · 1–2 p.m.';$('jump').value=String(c*10+i)}
function play(){film.play().then(()=>{$('blocked').hidden=true}).catch(()=>{$('blocked').hidden=false})}
function stopFilm(){videoStage=-1;cinema.hidden=true;film.pause();$('blocked').hidden=true}
function showFilm(c,offset=0){videoStage=c;cinema.hidden=false;film.currentTime=Math.max(0,Math.min(451,offset));play()}
let setupFloor=-1;
function advanceFromFilm(){let c=videoStage;if(c<0)return;stopFilm();let target=c*3600+512.37;if(!clockMode||Math.abs(wall()-target)>1.6)move(target);else setupFloor=target;shown=-999;tick();bell()}
film.onended=advanceFromFilm;film.onerror=()=>{$('blocked').hidden=false;$('blocked').textContent='Video unavailable · retry playback';};
function tick(){if(!active)return;let t=now();if(clockMode&&setupFloor>=0){if(t>=setupFloor)setupFloor=-1;else t=setupFloor}let c=t>=3600?1:0;if(videoStage>=0){if(clockMode&&t>=3600*(videoStage+1)){stopFilm();shown=-999}else{return}}
 $('mode').textContent=held?'Paused':clockMode?'School clock · MYT':'Manual clock';$('pause').textContent=held?'Resume':'Pause';
 if(t<0||t>=7200){let id=t<0?-1:20;if(shown!==id){if(id===20&&shown>=0)bell();draw(0,0);$('stage').textContent=t<0?'Waiting for Year 6T':'Both classes finished';$('group').textContent='Year 6';$('prompt').textContent=t<0?'The first class starts at 1:00 p.m.':'Both test sessions have ended.';$('slide').innerHTML='<h1 class="stageTitle">'+(t<0?'Ready at 1:00 p.m.':'Session complete')+'</h1>';shown=id}$('timer').textContent=t<0?fmt(-t):'00:00';return}
 let rel=t-c*3600,i=byTime(rel),id=c*10+i;if(shown!==id){let prev=shown;shown=id;if(i===1){showFilm(c,rel-60);return}draw(i,c);if(prev!==-999&&prev!==1&&prev!==11)bell()}$('timer').textContent=fmt(lim(i)-rel)}
function start(dest){fullscreen();soundReady().catch(()=>{});intro.hidden=true;active=true;setupFloor=-1;if(dest==null){clockMode=true;held=false}else move(dest);shown=-999;tick();if(videoStage<0){film.volume=0;let primed=film.play();primed.then(()=>{if(videoStage<0){film.pause();film.currentTime=0}film.volume=1}).catch(()=>{film.volume=1})}}
function jumpTo(n){stopFilm();move(n);shown=-999;tick()}
for(let c=0;c<2;c++)stages.forEach((r,i)=>$('jump').add(new Option((c?'6E':'6T')+' · '+r[1],c*10+i)));
$('arm').onclick=()=>start(null);$('tNow').onclick=()=>start(0);$('eNow').onclick=()=>start(3600);$('begin').onclick=()=>{intro.hidden=false};$('test').onclick=$('sound').onclick=bell;
$('screen').onclick=$('vFull').onclick=fullscreen;$('live').onclick=()=>{stopFilm();start(null)};
$('pause').onclick=()=>{let t=now();if(held){at=Date.now();held=false}else{base=t;clockMode=false;held=true}tick()};
function step(d){let id=Math.max(0,Math.min(20,(shown<0?-1:shown)+d));jumpTo(id===20?7200:Math.floor(id/10)*3600+stages[id%10][0])}
$('next').onclick=()=>step(1);$('back').onclick=()=>step(-1);$('jump').onchange=e=>{let n=+e.target.value;jumpTo(Math.floor(n/10)*3600+stages[n%10][0])};
$('replay').onclick=()=>{fullscreen();jumpTo((now()>=3600?3600:0)+60)};$('vReplay').onclick=()=>{film.currentTime=0;play()};$('vPlay').onclick=()=>film.paused?play():film.pause();$('blocked').onclick=()=>{fullscreen();play()};$('vSkip').onclick=advanceFromFilm;
document.addEventListener('keydown',e=>{if(!cinema.hidden&&e.key==='Tab')cinema.classList.add('controls')});setInterval(tick,160);draw(0,0);
