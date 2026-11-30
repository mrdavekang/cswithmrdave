// Local profiles keep one pupil's work separate from another pupil's on the same device.
let profileKey='',legacyCopy=null;
const profilePrefix='y7-club-studio:pupil:',tabKey='y7-club-studio:active';
function normName(v){return v.normalize('NFKC').trim().replace(/\s+/g,' ')}
function bootProfiles(){
 try{const raw=localStorage.getItem(KEY),old=localStorage.getItem('y7-club-studio-v1');
 if(raw){const v=JSON.parse(raw);if(v.answers?.some(Boolean)||v.exit||Object.values(v.work||{}).some(w=>w.touched||w.value||w.seq?.length||w.pick!=null||w.code))legacyCopy=v}
 else if(old){const v=JSON.parse(old);if(v.answers?.some(Boolean)||v.ran?.some(Boolean)){legacyCopy={answers:v.answers,work:{build1:{code:v.draft?.[0]||''},build2:{code:v.draft?.[1]||''}}}}}
 if(localStorage.getItem(KEY+':claimed'))legacyCopy=null;
 const k=sessionStorage.getItem(tabKey);if(k?.startsWith(profilePrefix)){const v=JSON.parse(localStorage.getItem(k));if(v?.pupilName&&v?.pupilClass){profileKey=k;s={...defaults(),...v}}}
 }catch{}
 $('#identify').onsubmit=e=>{e.preventDefault();const name=normName($('#pupil').value),group=normName($('#formGroup').value);if(!name||!group){$('#entrymsg').textContent='Enter your name and class. / 请输入姓名和班级。';(!name?$('#pupil'):$('#formGroup')).focus();return}
 const k=profilePrefix+JSON.stringify([group.toLowerCase(),name.toLowerCase()]);let prior=null;try{prior=JSON.parse(localStorage.getItem(k))}catch{}
 const claim=!prior&&legacyCopy&&$('#claim').checked;
 s={...defaults(),...(prior||(claim?legacyCopy:{})),pupilName:name,pupilClass:group};profileKey=k;
 try{sessionStorage.setItem(tabKey,k)}catch{}persist();if(claim&&stored){try{localStorage.setItem(KEY+':claimed','1')}catch{}legacyCopy=null}
 showIdentity();render(true)};
 $('#switchPupil').onclick=()=>{persist();try{sessionStorage.removeItem(tabKey)}catch{}profileKey='';s=defaults();$('#identify').reset();$('#entrymsg').textContent='';$('#printRecord').replaceChildren();page.replaceChildren();showIdentity();$('#pupil').focus()};
 showIdentity();if(profileKey)render()}
function showIdentity(){const active=!!profileKey;$('#entry').hidden=active;$('#lesson').hidden=!active;document.querySelector('.tools').hidden=!active;$('#claimRow').hidden=!legacyCopy;$('.skip').href=active?'#lesson':'#entry';$('#who').textContent=active?s.pupilName+' · '+s.pupilClass:''}
function hasAttempt(w){return !!w&&(w.touched||w.pick!=null||w.checked||!!w.value?.trim()||!!w.seq?.length||!!w.code?.trim())}
function printLesson(){if(!profileKey)return;persist();prepareRecord();document.title=fileStem();window.print()}
function fileStem(){return ['Club Sign Studio',s.pupilClass,s.pupilName].join(' - ').replace(/[\\/:*?"<>|]/g,'-')}
window.addEventListener('beforeprint',()=>{if(profileKey){prepareRecord();document.title=fileStem()}});window.addEventListener('afterprint',()=>document.title='Club Sign Studio · Year 7 Computing');
function prepareRecord(){
 const txt=(a,b)=>esc(en(a,b)), term=v=>v.includes('|')?txt(...split(v)):esc(v), field=(label,v)=>'<p><strong>'+term(label)+'</strong><br>'+esc(v?.trim()||en('Not recorded','暂无记录'))+'</p>',code=v=>'<pre>'+esc(v)+'</pre>';
 const qs=id=>{const w=s.work[id]||{},opts=staticQs[id][0];return w.pick!=null?term(opts[w.pick]):txt('Not answered','未作答')};
 const head=(a,b)=>'<h2>'+txt(a,b)+'</h2>', visited=id=>s.visited?.[id]?txt('Opened','已打开'):txt('No visit recorded','无浏览记录');
 const names=['What I can do|我会什么','What I want to improve|我想改进什么','How I will practise|我会怎样练习'];
 let html='<div class="paper-head"><strong>YEAR 7 · COMPUTING</strong><h1>Club Sign Studio</h1><p>'+txt('Learning record','学习记录')+' · '+esc(new Date().toLocaleDateString('en-GB'))+'</p><b>'+esc(s.pupilName)+' · '+esc(s.pupilClass)+'</b></div>'+head('My report reflection','我的报告反思')+names.map((n,i)=>field(n,s.answers[i])).join('')+head('Lesson checkpoints','课堂回顾')+'<p><b>Do Now</b> · '+qs('start')+'</p><p><b>'+txt('Types of Learning','学习目标')+'</b> · '+visited('ksu')+'</p><p><b>'+txt('Alex’s sample report','Alex 的报告示例')+'</b> · '+qs('mock')+'</p>';
 const pit=s.work.pit||{};html+='<h3>'+txt('Learning Pit Stop','学习小检查')+'</h3>'+(pit.touched||pit.output!=null?evidence(pit):visited('pit'))+head('My plenary','我的课堂小结')+field('What changed, and why?|什么改变了？为什么？',s.exit);
 const attempted=cards.filter(c=>s.done[c.id]||hasAttempt(s.work[c.id])),passed=cards.filter(c=>s.done[c.id]);
 html+=head('My activity record','我的活动记录')+'<p>'+txt(passed.length+' demonstrated · '+(attempted.length-passed.length)+' in progress · '+(cards.length-attempted.length)+' not attempted',passed.length+' 项已达标 · '+(attempted.length-passed.length)+' 项练习中 · '+(cards.length-attempted.length)+' 项未尝试')+'</p>';
 function evidence(w){let h='';if(w.code!=null&&w.code!=='')h+='<b>'+txt('Editor draft','编辑器草稿')+'</b>'+code(w.code);if(w.output!=null&&w.output!=='')h+='<b>'+txt('Last recorded output','最近一次运行的输出')+'</b>'+code(w.output);if(w.message)h+='<p>'+term(w.message)+'</p>';return h}
 for(const [kind,name] of Object.entries(banks)){const items=cards.filter(c=>c.kind===kind),used=items.filter(c=>attempted.includes(c));html+='<h3>'+term(name)+' · '+used.length+'/'+items.length+'</h3>';for(const c of used){let w=s.work[c.id]||{},a='';if(w.pick!=null)a=term(c.choices[w.pick]);if(w.value!=null)a=esc(w.value);if(w.seq?.length)a=code(w.seq.map(i=>c.lines[i]).join('\n'));html+='<section class="paper-item"><h4>'+c.n+'. '+term(c.title)+'</h4><small>'+ (s.done[c.id]?txt('Demonstrated at least once','至少达标一次'):txt('In progress','练习中'))+'</small>'+(a?'<div>'+a+'</div>':'')+evidence(w)+'</section>'}
 const un=items.filter(c=>!attempted.includes(c)).map(c=>c.n);if(un.length)html+='<p class="paper-note">'+txt('Not attempted: ','未尝试：')+un.join(', ')+'</p>'}
 $('#printRecord').innerHTML=html
}
