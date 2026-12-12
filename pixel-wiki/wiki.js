'use strict';
// Topic identifiers are shared with catalog.js. The number selects a sprite.
const topics = {
  python:['Python',8,'coding programming py'],
  micro:['micro:bit & robotics',9,'microbit makecode physical computing'],
  bits:['Data representation',10,'binary denary bits encoding'],
  web:['Web development',11,'html css website web design'],
  logic:['Algorithms & logic',13,'computational thinking pseudocode'],
  games:['Game development',4,'games game design'],
  art:['Pixel art & sprites',27,'graphics pixels sprites'],
  apps:['App development',14,'mobile apps'],
  scratch:['Scratch',12,'block coding'],
  minecraft:['Minecraft Education',1,'minecraft'],
  model:['3D design',12,'tinkercad modelling'],
  data:['Spreadsheets & data',16,'tables rows columns'],
  net:['Networks & security',15,'cyber security cybersecurity'],
  systems:['Computer systems',18,'hardware components'],
  sql:['Databases & SQL',17,'database query records'],
  ai:['AI literacy',19,'artificial intelligence'],
  skills:['Digital skills',28,'files folders digital literacy']
};
const tint=['#def5bb','#ffe7a2','#cdeafa','#e2d6ff','#ffd6df','#c1f1e7','#ffe0b5'];
const edge=['#addb81','#f4c972','#a6d1ee','#bea1ea','#f6adbf','#84daca','#f8b775'];
const years=['5','6','7','8','9','10','11'];
const clubs=['Microbit Inventors','Minecraft Education','Coding Jam','Competitive Coding'];
const classroom=[
  ['Classroom designer','Arrange desks and plan a room layout.','classroom-designer.html'],
  ['Classroom timer','Set a countdown and choose a lesson video.','quiet-timer/'],
  ['Life Balance Calendar','Plan your week with time blocks.','life-balance-calendar.html'],
  ['MCC Saturday board','View the competition day timetable and learning expectations.','mcc-saturday-board/'],
  ['Friday Live Lounge','A gathering countdown and a minute of silence.','friday-live-lounge/']
].map(([title,about,url])=>({title,about,url,year:'',topics:['skills'],type:'Tool'}));
const all=[...resources,...classroom];
const $=s=>document.querySelector(s);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const icon=i=>'<i class="item" aria-hidden="true" style="--i:'+i+'"></i>';
const fmt=n=>n+' resource'+(n===1?'':'s');
const yearLabel=r=>r.year?(r.year.length>2?'Years ':'Year ')+r.year:'Classroom';
const stage=r=>r.year==='10'||r.year==='11'?'OxfordAQA 9210':r.year==='5'||r.year==='6'?'KS2':'KS3';
const eligible=(r,y)=>!y||(+y>=+r.year.split('–')[0] && +y<=+r.year.split('–').pop());
const isSchool=r=>!r.club&&r.type!=='Tool';
const isAQA=r=>isSchool(r)&&stage(r).startsWith('Oxford');
const q=$('#q'),dialog=$('#pick');
const fields=['year','topic','collection','type','order'];
const normal=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/micro\s*:?\s*bit/g,'microbit').replace(/\by(?:ear)?\s*(\d+)(?!\d)/g,'year$1').replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim();
const index=new Map(all.map(r=>[r.url,normal([r.title,r.about,r.type,
  ...(r.support||[]),...Object.keys(r.extras||{}),...r.topics.map(t=>topics[t][0]+' '+topics[t][2]),
  r.club?r.club+' ECA CCA clubs enrichment':isAQA(r)?'OxfordAQA 9210 AQA International GCSE IGCSE exam revision KS4':isSchool(r)?stage(r)+' OIC':'classroom tools',
  ...years.filter(y=>eligible(r,y)).map(y=>'year'+y+' '+y),r.url.split('/')[0].startsWith('http')?'':r.url.split('/')[0]
].join(' '))]));
const opts=(field,label,pairs)=>$('#'+field).innerHTML='<option value="">'+label+'</option>'+pairs.map(([id,name])=>'<option value="'+id+'">'+escapeHtml(name)+'</option>').join('');
opts('year','All years',years.map(y=>[y,'Year '+y]));
opts('topic','All topics',Object.entries(topics).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([id,t])=>[id,t[0]]));
opts('collection','All collections',[['school','School lessons'],['aqa','OxfordAQA 9210'],['clubs','All clubs · ECA & CCA'],...clubs.map((c,i)=>['club'+i,c]),['tools','Classroom tools']]);
opts('type','All types',['Lesson','Project','Practice','Guide','Assessment','Tool'].map(t=>[t,t==='Practice'?t:t+'s']));
const storageKey='cs-dave-wiki-saved-v1';
let saved=new Set(),temporary=false,more=false,view={},matches=[],timer,pick;
try{const urls=JSON.parse(localStorage.getItem(storageKey)||'[]');saved=new Set(all.filter(r=>urls.includes(r.url)).map(r=>r.url))}catch{temporary=true}
const marker=$('nav .mark').outerHTML;
function mark(r){
 const set=saved.has(r.url);
 return '<button type="button" class="save" aria-label="'+(set?'Remove bookmark for ':'Save ')+escapeHtml(r.title)+'" title="'+(set?'Remove bookmark':'Save this resource')+'" data-save="'+r.url+'" aria-pressed="'+set+'">'+marker+'</button>';
}
function updateCount(){$('#savedCount').textContent=saved.size||''}
function notice(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2500)}
function toggleSave(button){
 const url=button.dataset.save,r=all.find(x=>x.url===url);
 saved.has(url)?saved.delete(url):saved.add(url);
 try{localStorage.setItem(storageKey,JSON.stringify([...saved]));temporary=false}catch{temporary=true}
 updateCount();
 const wasDialog=dialog.open;
 const focused=document.activeElement===button;
 const savedList=[...document.querySelectorAll('#results .save')],position=savedList.indexOf(button);
 document.querySelectorAll('[data-save]').forEach(btn=>{if(btn.dataset.save===url){
   const active=button===btn&&focused;const parent=btn.parentElement;
   btn.outerHTML=mark(r);if(active)parent.querySelector('.save').focus({preventScroll:true});
 }});
 if(view.saved){renderList();const list=$('#results').querySelectorAll('.save');if(!wasDialog&&focused)(list[Math.min(position,list.length-1)]||$('#results a'))?.focus({preventScroll:true})}
 if(!wasDialog)notice(saved.has(url)?(temporary?'Saved for this session':'Saved on this device'):'Removed from Saved');
}
function fillHome(){
 $('#allLink').textContent='View all '+resources.length;
 $('#years').innerHTML=years.map((yr,i)=>{
 const count=resources.filter(r=>isSchool(r)&&eligible(r,yr)).length;
 return '<a class="year" href="#year='+yr+'&amp;collection=school" style="--tint:'+tint[i]+';--edge:'+edge[i]+'">'+icon(i+1)+'<b class="pixel">Year '+yr+'</b><small class="small">'+fmt(count)+'</small></a>';
 }).join('');
 $('#years').insertAdjacentHTML('beforeend','<a class="year mobile-clubs" href="#clubs" style="--tint:#d9e4ff;--edge:#a2bde9">'+icon(25)+'<b class="pixel">Clubs</b><small class="small">'+fmt(resources.filter(r=>r.club).length)+'</small></a>');
 $('#clubLinks').innerHTML=clubs.map((club,i)=>'<a class="club" href="#collection=club'+i+'"><img loading="lazy" alt="" src="pixel-wiki/dave-'+[12,5,10,9][i]+'.png"><b>'+club+'</b><small class="small">'+fmt(resources.filter(r=>r.club===club).length)+'</small></a>').join('');
 showTopics();
}
function showTopics(){
 $('#topics').innerHTML=Object.entries(topics).slice(0,more?undefined:8).map(([id,[name,i]])=>'<a class="topic" href="#topic='+id+'">'+icon(i)+'<div><b>'+escapeHtml(name)+'</b><small class="small">'+fmt(resources.filter(r=>r.topics.includes(id)).length)+'</small></div></a>').join('');
 $('#more').setAttribute('aria-expanded',String(more));$('#more').textContent=more?'Show fewer':'All '+Object.keys(topics).length+' topics';
}
function readView(){
 const hash=location.hash.slice(1),params=new URLSearchParams(hash);
 const v={home:!hash||hash==='home'||hash==='main',saved:hash==='saved'||params.get('saved')==='1',q:params.get('q')||''};
 if(['clubs','tools','aqa'].includes(hash))params.set('collection',hash);
 for(const key of fields){
  const select=$('#'+key);select.value=params.get(key)||'';v[key]=select.value||'';select.value=v[key];
 }
 if(!Object.hasOwn(topics,v.topic))v.topic='';
 return v;
}
function urlFor(v){
 if(v.home)return '#home';
 const params=new URLSearchParams();
 if(v.saved)params.set('saved','1');
 for(const key of [...fields,'q'])if(v[key])params.set(key,v[key]);
 return '#'+(params.toString()||'all');
}
function navigate(hash,typing=false){
 if(hash!==location.hash)history[typing&&view.q?'replaceState':'pushState'](null,'',hash);
 refresh(typing);
 if(!typing){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
}
function refresh(typing=false){
 view=readView();
 const clubView=view.collection.startsWith('club');
 const cur=view.home?'home':view.saved?'saved':clubView?'clubs':'all';
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#explore').hidden=!view.home;$('#library').hidden=view.home;document.body.classList.toggle('filtered',!view.home);
 if(!typing)q.value=view.q;
 $('#clear').hidden=!q.value;$('#search kbd').hidden=!!q.value;
 const headline=view.home?'Computing Wiki':view.saved?'Saved resources':view.q?'Search results':view.collection==='tools'?'Classroom tools':view.year?'Year '+view.year:view.topic?topics[view.topic][0]:clubView?(clubs[+view.collection.slice(4)]||'Clubs & competitions'):view.collection==='aqa'?'OxfordAQA 9210':'All resources';
 $('#heading').textContent=headline;document.title=headline+' · CS with Mr Dave';
 if(view.home)matches=resources;else renderList();
}
function match(r,v){
 if(v.saved&&!saved.has(r.url))return false;
 if(v.collection==='school'&&!isSchool(r)||v.collection==='aqa'&&!isAQA(r)||v.collection==='clubs'&&!r.club||/^club\d$/.test(v.collection)&&r.club!==clubs[+v.collection.slice(4)])return false;
 if(v.collection==='tools'&&r.type!=='Tool')return false;
 if(r.type==='Tool'&&!v.collection&&!v.saved&&!v.q&&v.type!=='Tool')return false;
 if(!eligible(r,v.year)||v.type&&r.type!==v.type||v.topic&&!r.topics.includes(v.topic))return false;
 return normal(v.q).split(/\s+/).every(word=>index.get(r.url).includes(word));
}
function entry(r){
 const extras=Object.entries(r.extras||{}).map(([label,url])=>'<a href="'+url+'">'+escapeHtml(label)+' ↗</a>').join('');
 const tags=r.topics.map(t=>'<a href="'+urlFor({...view,q:'',topic:t})+'">'+escapeHtml(topics[t][0])+'</a>').join('');
 const support=r.support?' · '+r.support.join(' / '):'';
 return '<article class="entry">'+icon(topics[r.topics[0]][1])+'<div class="content"><div class="rowtitle"><h3><a href="'+r.url+'">'+escapeHtml(r.title)+'</a></h3><span class="kind '+r.type+'">'+r.type+'</span></div><p>'+escapeHtml(r.about)+'</p><div class="meta"><span>'+yearLabel(r)+(isAQA(r)?' · 9210':'')+support+'</span>'+tags+'</div>'+(extras?'<div class="extras">'+extras+'</div>':'')+'</div>'+mark(r)+'<span class="arr" aria-hidden="true">›</span></article>';
}
function renderList(){
 const v=view;matches=all.filter(r=>match(r,v));
 if(v.order==='name')matches.sort((a,b)=>a.title.localeCompare(b.title));
 const bareSaved=v.saved&&!saved.size,bare=!matches.length;
 $('#resultTitle').textContent=fmt(matches.length);
 let note='';
 if(v.saved)note=temporary?'Saved items last for this browser session.':'Bookmarks are stored in this browser on this device.';
 else if((!v.year||v.year==='8')&&(v.type==='Assessment'||/test|assessment/i.test(v.q)))note='For the Year 8 Python assessment or a replacement test, open the personal link from your teacher.';
 else if(v.collection==='aqa')note='OxfordAQA International GCSE Computer Science 9210 · Use the year and topic filters to find Paper 1 programming and Paper 2 theory practice.';
 else if(v.collection==='clubs')note='Explore ECA and CCA projects. Year ranges are suggested starting points for mixed-age groups.';
 else if(v.collection==='school'&&v.year)note='<a class="link" href="'+urlFor({...v,collection:''})+'">Include clubs for Year '+v.year+'</a>';
 $('#notes').innerHTML=note?'<p>'+note+'</p>':'';
 if(bare){
 $('#results').innerHTML='<div class="empty"><img src="pixel-wiki/dave-'+(bareSaved?4:10)+'.png" alt=""><h3 class="pixel">'+(bareSaved?'Your saved list is empty':'No matching resources')+'</h3><p>'+(bareSaved?'Use the bookmark beside a lesson to keep it here.':'Try a shorter search or change the filters.')+'</p><a class="link" href="'+(v.saved&&saved.size?'#saved':'#all')+'">'+(v.saved&&saved.size?'View all saved resources':'Explore all resources')+'</a></div>';
 return;
 }
 const groups=new Map();
 for(const r of matches){
 const key=v.order?'':r.club||(!isSchool(r)?'Classroom tools':yearLabel(r)+(isAQA(r)?' · OxfordAQA 9210':''));
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);
 }
 $('#results').innerHTML=[...groups].map(([name,items])=>{
 const i=items[0].club?7:items[0].year?parseInt(items[0].year)-4:28;
 return '<section>'+(name&&(!v.year||groups.size>1||isAQA(items[0])||items[0].club)?'<h2 class="subhead">'+icon(i)+escapeHtml(name)+'</h2>':'')+'<div class="results-group">'+items.map(entry).join('')+'</div></section>';
 }).join('');
}
function surprise(){
 let pool=matches.filter(r=>r.type!=='Assessment'&&r.type!=='Tool');
 if(!pool.length)pool=resources.filter(r=>r.type!=='Assessment'&&eligible(r,view.year));
 if(pool.length>1)pool=pool.filter(r=>r!==pick);
 pick=pool[Math.floor(Math.random()*pool.length)];
 const r=pick;
 dialog.innerHTML='<button class="close" aria-label="Close">×</button><img alt="" src="pixel-wiki/dave-'+(r.topics.includes('micro')?12:9)+'.png"><div class="kind '+r.type+'">'+yearLabel(r)+' · '+(r.club||topics[r.topics[0]][0])+'</div><h2 id="pickTitle">'+escapeHtml(r.title)+'</h2><p>'+escapeHtml(r.about)+'</p><div class="controls"><button class="link" id="again">Roll again</button><a class="primary" href="'+r.url+'">Open '+r.type.toLowerCase()+' ↗</a>'+mark(r)+'</div>';
 if(!dialog.open)dialog.showModal();else $('#again').focus();
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-save]');if(btn){toggleSave(btn);return}
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&link.hash!=='#main'){e.preventDefault();navigate(link.hash)}
});
$('#more').onclick=()=>{more=!more;showTopics()};
$('#surprise').onclick=surprise;
dialog.onclick=e=>{const b=dialog.getBoundingClientRect();if(e.target.closest('.close')||e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();else if(e.target.id==='again')surprise()};
$('#clear').onclick=()=>{q.value='';q.dispatchEvent(new Event('input'));q.focus()};
$('#search').onsubmit=e=>{e.preventDefault();if(q.value.trim()||view.home)navigate(urlFor({...view,home:false,q:q.value.trim()}))};
q.oninput=()=>{const next={...view,home:false,q:q.value};navigate(urlFor(next),true)};
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();q.focus();q.select()}
 if(e.key==='Escape'&&e.target===q){e.preventDefault();if(q.value)$('#clear').click();else q.blur()}
});
for(const f of fields)$('#'+f).onchange=e=>navigate(urlFor({...view,[f]:e.target.value}));
$('#reset').onclick=()=>navigate(view.saved?'#saved':'#all');
$('#backTop').onclick=$('#toTop').onclick=()=>{window.scrollTo(0,0);$('.brand').focus({preventScroll:true})};
window.addEventListener('scroll',()=>$('#toTop').hidden=scrollY<620,{passive:true});
window.addEventListener('popstate',()=>refresh());
window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
updateCount();fillHome();refresh();
