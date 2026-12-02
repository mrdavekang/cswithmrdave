'use strict';
(()=>{
  const $=n=>document.getElementById(n), login=$('teacherLogin'), panel=$('teacherPanel');
  const phases={mission:'Mission',doNow:'Do Now',types:'Types of Learning',main1:'Main Task 1',pit:'Learning Pit Stop',main2:'Main Task 2',extensions:'Go Further',plenary:'Plenary'};
  const colours=['#ffffff','#2874c1','#ffcb49','#be354b'];
  const nameSort=new Intl.Collator('en',{sensitivity:'base',numeric:true});
  const dates=new Intl.DateTimeFormat('en-MY',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kuala_Lumpur'});
  let auth=null, deadline=0, gen=0, inFlight=false, model={rooms:[],room:null,pupils:[]}, picked=null, timer=null, synced=null;
  const node=(type,t)=>{const e=document.createElement(type);if(t!==undefined)e.textContent=t;return e;};
  const note=t=>$('teacherStatus').textContent=t;
  const when=t=>{const d=new Date(t);return Number.isFinite(+d)?dates.format(d):'—';};
  const checked=p=>new Set(Array.isArray(p?.packet?.checked)?p.packet.checked.filter(s=>typeof s==='string'):[]);
  const counts=p=>{
    const set=checked(p);
    return [Array.from({length:12},(_,i)=>i).filter(i=>set.has('main1-'+i)).length,
      [...Array.from({length:10},(_,i)=>i),19].filter(i=>set.has('main2-'+i)).length,
      countGroup(set,'extensions'),set.has('finished')];
  };
  function countGroup(set,group){
    return Array.from({length:arcadeLessonTotals[group]},(_,i)=>i).filter(i=>set.has(group+'-'+i)).length;
  }
  const recent=t=>Date.now()-new Date(t).getTime()<75000;
  function token(data){auth=data;deadline=Date.now()+1000*(data.expires_in||3600);}
  function lock(text){
    gen++;clearInterval(timer);timer=null;auth=null;model={rooms:[],room:null,pupils:[]};picked=null;synced=null;inFlight=false;
    login.hidden=false;panel.hidden=true;$('logout').hidden=true;
    $('roster').replaceChildren();$('detail').replaceChildren();$('pupilTitle').textContent='Pupil detail';$('teacherPassword').value='';note(text);
  }
  function labelRow(p){
    const set=checked(p), phase=phases[p.packet?.phase]||'Mission', n=Number(p.packet?.challenge)||0;
    return {stage:phase+(n?' · '+n:''),progress:'Decode '+countGroup(set,'main1')+'/'+arcadeLessonTotals.main1+' · Create '+countGroup(set,'main2')+'/'+arcadeLessonTotals.main2+' · Go Further '+countGroup(set,'extensions')+'/'+arcadeLessonTotals.extensions};
  }
  function roster(){
    const area=$('roster'),previous=area.contains(document.activeElement)?document.activeElement.dataset.pupil:null;
    const search=$('pupilSearch').value.trim().toLocaleLowerCase();
    const all=model.pupils.slice().sort((a,b)=>nameSort.compare(a.display_name,b.display_name)||nameSort.compare(a.joined_at,b.joined_at)||nameSort.compare(a.id,b.id));
    if(!all.some(p=>p.id===picked))picked=all[0]?.id??null;
    const labels=new Map();all.forEach(p=>labels.set(p.display_name,(labels.get(p.display_name)||0)+1));
    const index=new Map();const displayName=p=>p.display_name+(labels.get(p.display_name)>1?' · entry '+((index.set(p.display_name,(index.get(p.display_name)||0)+1)),index.get(p.display_name)):'');
    const naming=new Map(all.map(p=>[p.id,displayName(p)]));
    const visible=all.filter(p=>p.display_name.toLocaleLowerCase().includes(search));
    area.replaceChildren();
    if(!visible.length){area.append(node('p',all.length?'No matches.':'No pupils have connected to this run.'));}
    for(const p of visible){
      const b=node('button');b.type='button';b.dataset.pupil=p.id;b.setAttribute('aria-pressed',String(p.id===picked));
      const n=node('strong',naming.get(p.id));n.className='line';
      const r=labelRow(p);
      b.append(n,node('small',r.stage),node('small',r.progress));area.append(b);
    }
    detail(all.find(p=>p.id===picked),naming.get(picked));
    if(previous)Array.from(area.children).find(b=>b.dataset.pupil===previous)?.focus({preventScroll:true});
  }
  function addBlock(parent,title){
    const d=node('section');d.className='detailBlock';d.append(node('h3',title));parent.append(d);return d;
  }
  function detail(p,name){
    $('pupilTitle').textContent=p?name:'Pupil detail';
    const d=$('detail');
    const expanded=new Set(Array.from(d.querySelectorAll('details[open]')).map(x=>x.dataset.key));
    d.replaceChildren();
    if(!p){d.append(node('p','Select a pupil when someone joins.'));return;}
    const pack=p.packet??{}, r=labelRow(p),set=checked(p);
    const badge=node('span',recent(p.last_seen)?'Recently connected':'No recent update');badge.className='badge'+(recent(p.last_seen)?' ok':'');
    d.append(node('p',r.stage+' · '+when(p.last_seen)+' MYT'),node('p',r.progress),badge);
    d.append(node('p',set.has('finished')?'Exit ticket complete.':'Exit ticket not yet completed.'));
    const reflect=addBlock(d,'Understanding and support');
    if(typeof pack.reflections?.['needs-review']==='string'&&pack.reflections['needs-review'].trim()){
      const flagged=node('p',pack.reflections['needs-review'].slice(0,500));flagged.className='reflection';
      reflect.append(node('strong','Flagged questions · not checked'),flagged);
    }
    for(const [key,title] of [['support','Starting support'],['pit','Think–Pair–Share'],['exit','Exit explanation'],['feedback','Pupil feedback']]){
      let v=pack.reflections?.[key];
      if(key==='support')v={one:'Show me another pair',key:'Keep the colour key beside me',try:'Ready to start on my own'}[v];
      const p=node('p',typeof v==='string'&&v.trim()?v.slice(0,500):'No response yet.');p.className='reflection';
      reflect.append(node('strong',title),p);
    }
    const reasonTitles=[['reason-pairs','Why two bits represent four colours'],['reason-key','Why a new key changes an image'],['reason-width','Why the receiver needs width'],['reason-five','How to support a fifth colour']];
    const extra=reasonTitles.filter(([key])=>typeof pack.reflections?.[key]==='string'&&pack.reflections[key].trim());
    if(extra.length){
      const thinking=addBlock(d,'Extra thinking · pupil explanations');
      for(const [key,title] of extra){
        const answer=node('p',pack.reflections[key].slice(0,500));answer.className='reflection';
        thinking.append(node('strong',title),answer);
      }
    }
    const designs=addBlock(d,'Design evidence');
    const gallery=node('div');gallery.className='gallery';designs.append(gallery);
    for(const [key,a] of Object.entries(pack.designs||{})){
      const n={ 'main2-19':8,'extensions-0':8,'extensions-1':16,'extensions-2':32 }[key],px=a?.pixels;
      if(!n||typeof px!=='string'||px.length!==n*n||!/^[0-3]+$/.test(px))continue;
      const f=node('figure'),c=node('canvas');c.width=c.height=n;c.setAttribute('role','img');
      const label=arcadeTitles[key]||n+' × '+n+' design';c.setAttribute('aria-label',label);
      const g=c.getContext('2d');for(let i=0;i<px.length;i++){g.fillStyle=colours[+px[i]];g.fillRect(i%n,Math.floor(i/n),1,1);}
      const rows=Array.isArray(a.rows)?a.rows.filter(x=>Number.isInteger(x)&&x>=1&&x<=n):[];
      f.append(node('figcaption',label),c,node('small','Rows checked: '+(rows.length?rows.join(', '):'none')+(a.receiverMatch?' · Receiver matched':'')));
      gallery.append(f);
    }
    if(!gallery.children.length)gallery.append(node('p','No design saved yet.'));
    const answers=addBlock(d,'Question attempts');
    answers.classList.add('attempts');
    answers.append(node('p','Up to four recent checks per question. “Correct” reflects the pupil’s lesson checker, not an assessment grade.'));
    const rows=Object.entries(pack.attempts||{}).filter(([,v])=>Array.isArray(v)&&v.length);
    if(!rows.length)answers.append(node('p','No answers checked yet.'));
    for(const [key,tries] of rows.sort((a,b)=>nameSort.compare(a[0],b[0]))){
      if(!Object.hasOwn(arcadeTitles,key))continue;
      const x=node('details');x.dataset.key=key;x.open=expanded.has(key);
      const last=tries.at(-1);
      x.append(node('summary',arcadeTitles[key]+' · '+tries.length+(tries.length===1?' check':' checks')+(last?.ok===true?' · last correct':' · last needs review')));
      const list=node('ul');tries.slice(-4).forEach(t=>{if(typeof t?.value==='string')list.append(node('li',(t.ok===true?'Correct':'Try again')+': '+t.value.slice(0,110)));});
      x.append(list);answers.append(x);
    }
  }
  function draw(){
    const r=model.rooms.find(q=>q.id===model.room), alive=model.rooms.find(q=>q.active);
    $('roomTitle').textContent=alive?'Classroom open':'No live classroom';
    $('roomHelp').textContent=alive?'Pupils can join from the lesson link. No code needed.':'Pupils can practise locally until you open a classroom.';
    $('openRoom').disabled=!!alive;
    $('closeRoom').hidden=!r?.active;
    $('exportRoom').disabled=!r||!model.pupils.length;
    const select=$('roomSelect');select.replaceChildren();
    if(!model.rooms.length){select.append(node('option','No runs yet'));select.disabled=true;}
    else{
      select.disabled=false;
      for(const room of model.rooms){
        const option=node('option',when(room.opened_at)+(room.active?' · Live':' · Ended'));
        option.value=room.id;option.selected=room.id===model.room;select.append(option);
      }
    }
    const c=model.pupils.map(counts);
    $('summary').replaceChildren(...[
      model.pupils.length+' joined',
      c.filter(a=>a[0]===12).length+' finished Decode core',
      c.filter(a=>a[1]===11).length+' finished Create core',
      c.filter(a=>a[3]).length+' exit tickets complete'
    ].map(t=>node('p',t)));
    $('lastRefresh').textContent='Last checked '+when(synced)+' MYT · updates every 6 seconds';
    roster();
  }
  async function request(action='list',room=model.room){
    if(!auth||inFlight)return false;
    const genStart=gen;inFlight=true;
    try{
      if(Date.now()>deadline-60000){const a=await arcadeApi.post('/auth/v1/token?grant_type=refresh_token',{refresh_token:auth.refresh_token});if(gen!==genStart)return false;token(a);}
      const data=await arcadeApi.post('/rest/v1/rpc/fca8t_teacher',{p_action:action,p_room:room},auth.access_token);
      if(gen!==genStart)return false;
      if(!Array.isArray(data?.rooms)||!Array.isArray(data?.pupils))throw new Error('Invalid dashboard result');
      const update=JSON.stringify(data)!==JSON.stringify(model)||!synced;
      model=data;synced=new Date();
      login.hidden=true;panel.hidden=false;$('logout').hidden=false;
      note('Teacher access verified · Year 8T only.');
      if(update)draw();else $('lastRefresh').textContent='Last checked '+when(synced)+' MYT · updates every 6 seconds';
      return true;
    }catch(e){
      if(gen!==genStart)return false;
      if(e.status===401||e.status===403){lock('Sign in with the approved teacher account.');return false;}
      if(e.status===404){lock('The Four-Colour Arcade classroom setup is not reachable yet.');return false;}
      note(synced?'Connection interrupted · showing the last saved update.':'Could not connect yet. Try again.');
      return false;
    }finally{if(gen===genStart)inFlight=false;}
  }
  login.addEventListener('submit',async e=>{
    e.preventDefault();const b=login.querySelector('button');b.disabled=true;const signGen=gen;
    note('Checking teacher sign-in…');
    try{
      const a=await arcadeApi.post('/auth/v1/token?grant_type=password',{email:$('teacherEmail').value.trim(),password:$('teacherPassword').value});
      if(signGen!==gen)return;
      $('teacherPassword').value='';token(a);
      if(await request('list',null))timer=setInterval(()=>{if(!document.hidden)request();},6000);
      else if(auth)lock('Could not load the classroom dashboard. Try again.');
    }catch{if(signGen===gen)lock('Could not sign in. Check your connection and teacher credentials.');}
    finally{b.disabled=false;}
  });
  $('logout').onclick=()=>{const value=auth?.access_token;lock('Signed out.');if(value)arcadeApi.post('/auth/v1/logout?scope=local',{},value).catch(()=>{});};
  $('openRoom').onclick=async()=>{const b=$('openRoom');b.disabled=true;const ok=await request('open',null);if(!ok)b.disabled=!!model.rooms.find(r=>r.active);};
  $('closeRoom').onclick=async()=>{if(confirm('End this Four-Colour Arcade run? Existing responses will be kept; pupils can continue locally.'))await request('close');};
  $('refreshRoom').onclick=()=>request();
  $('roomSelect').onchange=async e=>{const ok=await request('list',e.target.value);if(!ok)draw();};
  $('pupilSearch').oninput=roster;
  $('roster').onclick=e=>{const b=e.target.closest('[data-pupil]');if(b){picked=b.dataset.pupil;roster();}};
  $('exportRoom').onclick=()=>{
    if(!model.room||!model.pupils.length)return;
    const file=new Blob([JSON.stringify({lesson:'Four-Colour Arcade',class:'8T',room:model.rooms.find(r=>r.id===model.room),pupils:model.pupils},null,2)],{type:'application/json'});
    const a=node('a'),u=URL.createObjectURL(file);a.href=u;a.download='Four-Colour-Arcade-8T-class-record.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1200);
  };
  window.addEventListener('online',()=>request());
})();
