'use strict';
(()=>{
const el=id=>document.getElementById(id), login=el('login'), room=el('classroom'), date=el('day');
const clock=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'});
date.value=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kuala_Lumpur'}).format(new Date());
let auth=null,expiry=0,gen=0,loading=false,rows=[],picked='',ticker,latest=0;
function tag(type,value){const e=document.createElement(type);e.textContent=value;return e}
function clearView(){rows=[];picked='';latest=0;el('roster').replaceChildren();el('detail').replaceChildren();el('selected').textContent='Pupil detail';el('summary').textContent='';el('updated').textContent=''}
function lock(message){gen++;loading=false;clearInterval(ticker);auth=null;clearView();room.hidden=true;login.hidden=false;el('signout').hidden=true;el('password').value='';el('status').textContent=message}
function session(a){auth=a;expiry=Date.now()+1000*(a.expires_in||3600)}
function render(){
 const previous=el('roster').contains(document.activeElement)?document.activeElement.dataset.id:null;
 const list=el('roster');list.replaceChildren();
 el('summary').textContent=rows.length+' joined · '+rows.filter(p=>p.completed>=25).length+' completed all 25 core challenges · '+rows.filter(p=>p.finished).length+' finished the exit ticket';
 if(!rows.length){el('selected').textContent='Pupil detail';el('detail').textContent='Select a pupil after someone joins.';list.textContent='No pupils have connected on this date.';return}
 if(!rows.some(p=>p.id===picked))picked=rows[0].id;
 const totals=new Map();for(const p of rows)totals.set(p.first_name,(totals.get(p.first_name)||0)+1);
 const idx=new Map();for(const p of rows){idx.set(p.first_name,(idx.get(p.first_name)||0)+1);
 const name=p.first_name+(totals.get(p.first_name)>1?' · device '+idx.get(p.first_name):'');
 const b=tag('button',name+' — '+(p.completed+(p.studio_count||0))+'/60');b.dataset.id=p.id;b.setAttribute('aria-pressed',String(p.id===picked));b.onclick=()=>{picked=p.id;render()};list.append(b);
 if(p.id===picked){el('selected').textContent=name;const d=el('detail');d.replaceChildren();
 d.append(tag('p',(p.studio_at?'Main Task 2 · studio challenge '+(10+p.studio_at)+' of 40':p.stage+(p.task_no?' · challenge '+p.task_no:''))+' | Last update '+clock(p.last_seen)+' MYT'),
 tag('p','Decode '+Math.min(15,p.completed)+'/15 · Create '+(Math.max(0,Math.min(10,p.completed-15))+(p.studio_count||0))+'/40 · Extension '+Math.max(0,p.completed-25)+'/5'));
 for(const [title,val] of [['1 · Decode — A friend draws 10101 as three touching squares. What did they miss?',p.decode],['2 · Remix — How could a friend find your edit without seeing the pictures?',p.remix],['3 · Transfer — Could one bit turn on two empty pixels? What changes when you flip one bit, and why?',p.transfer]]){d.append(tag('h3',title),tag('p',val||'No written response yet. The pupil may have shared aloud.'))}
 d.append(tag('small',p.finished?'Exit ticket marked finished.':'Written ideas are live drafts until the pupil finishes.'));}}
 if(previous)Array.from(list.children).find(b=>b.dataset.id===previous)?.focus({preventScroll:true});
}
async function refresh(){
 if(!auth||loading||!date.value)return;loading=true;const g=gen,day=date.value;
 const ctrl=new AbortController(),limit=setTimeout(()=>ctrl.abort(),12000);
 try{if(Date.now()>expiry-60000){const a=await relayAPI.call('/auth/v1/token?grant_type=refresh_token',{refresh_token:auth.refresh_token},null,ctrl.signal);if(g!==gen)return;session(a)}
 const data=await relayAPI.call('/rest/v1/rpc/pixel_relay_8t_dashboard',{lesson_day:day},auth.access_token,ctrl.signal);
 if(g!==gen||date.value!==day)return;const changed=!latest||JSON.stringify(rows)!==JSON.stringify(data);rows=data;latest=Date.now();room.hidden=false;el('status').textContent='Private view · updates every five seconds while open.';el('updated').textContent='Updated '+clock(latest)+' MYT';if(changed)render();
 }catch(e){if(g!==gen)return;if([400,401,403].includes(e.status)){lock('Access unavailable. Sign in with the approved teacher account.');return}el('status').textContent=latest?'Offline or unavailable · showing the last update. Retrying.':'Cannot connect yet. Retrying in five seconds.'}
 finally{clearTimeout(limit);if(g===gen){loading=false;if(date.value!==day)refresh()}}}
login.onsubmit=async e=>{e.preventDefault();const b=login.querySelector('button');b.disabled=true;el('status').textContent='Checking teacher access…';const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),12000);
 try{const a=await relayAPI.call('/auth/v1/token?grant_type=password',{email:el('email').value.trim(),password:el('password').value},null,ctrl.signal);session(a);el('password').value='';login.hidden=true;el('signout').hidden=false;ticker=setInterval(()=>{if(!document.hidden)refresh()},5000);await refresh()}
 catch{lock('Could not sign in. Check your connection and teacher credentials.')}finally{b.disabled=false;clearTimeout(timeout)}};
el('signout').onclick=()=>{const token=auth?.access_token;lock('Signed out.');if(token)relayAPI.call('/auth/v1/logout?scope=local',{},token).catch(()=>{})};
el('refresh').onclick=refresh;date.onchange=()=>{gen++;loading=false;clearView();refresh()};window.addEventListener('online',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
