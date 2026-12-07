const ROUTE=[RECALL_STAGE,0,1,2,3,4,6,10,11,12,13,14],banks={4:TASK1,6:TASK2,11:EXT};
let saveTimer;
function patchGuide(){
 const box=app.querySelector('.guide');if(!box)return;const frames=L.guides[activeGuide].frames,ix=Math.min(stepFrame,frames.length-1),caption=frames[ix][1],img=box.querySelector('img');if(img){img.src='assets/'+activeGuide+'-'+(ix+1)+(bi?'-zh':'-en')+'.png';img.alt=en(caption)+(bi?' '+zh(caption):'')}
 box.querySelector('.picture')?.classList.toggle('magnified',zoom);box.closest('.grid')?.classList.toggle('wide',zoom);
 box.querySelector('.caption').innerHTML='<b>'+(ix+1)+' / '+frames.length+'</b> · '+t(caption);
 for(const btn of box.querySelectorAll('[data-act^="frame:"]')){if(btn.dataset.act==='frame:'+ix)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current')}
 let next=box.querySelector('[data-act="advance"]');if(next)next.disabled=ix===frames.length-1;
 else if(frames.length>1&&ix<frames.length-1)box.querySelector('.actions').insertAdjacentHTML('afterbegin',b('advance','Next picture|下一张图','frame-next'));
 box.querySelector('[data-act="zoom"]').innerHTML=t(zoom?'Normal size|恢复大小':'Enlarge guide|放大指南')
}
function instructions(line){
 const split=(text,re)=>{const m=text.match(re);return !m?[text]:[m[0].trim(),text.slice(m[0].length).trim()].filter(Boolean)};
 const english=split(en(line),/^.*?[.!?](?:[”"])?(?:\s+|$)/),chinese=split(zh(line),/^.*?[。！？](?:[”」])?/);
 return '<div class="lead instructions">'+english.map((v,j)=>'<div class="instruction-line"><span class="en-line">'+esc(v)+'</span>'+(bi&&chinese[j]?'<span class="zh" lang="zh-Hans">'+esc(chinese[j])+'</span>':'')+'</div>').join('')+(bi&&english.length<chinese.length?'<span class="zh" lang="zh-Hans">'+esc(chinese.slice(english.length).join(''))+'</span>':'')+'</div>'
}
function queueSave(){clearTimeout(saveTimer);saveTimer=setTimeout(save,150)}
window.addEventListener('pagehide',()=>{clearTimeout(saveTimer);save()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function teacherBankSelect(){if(!banks[s.i])return '';const opts=banks[s.i].map((q,j)=>'<option value="'+j+'" '+(bank().at===j?'selected':'')+'>'+esc((j+1)+'. '+en(q.title))+'</option>');return '<label class="field no-print">'+t('Preview a challenge|预览挑战')+'<select id="bankJump">'+(s.i===11?'<option value="-1">'+t('Menu|菜单')+'</option>':'')+opts.join('')+'</select></label>'}
const stepsIn={[RECALL_STAGE]:RECALL.length,4:25,6:20,11:1},sumBefore=i=>ROUTE.slice(0,ROUTE.indexOf(i)).reduce((a,n)=>a+(stepsIn[n]||1),0);
function bank(i=s.i){s.books??={};return s.books[i]??={at:i===11?-1:0,answers:{}}}
function entry(book){return book.answers[book.at]??={sel:[],choice:null,n:'',value:null,text:'',oral:false,hoop:'',rope:'',passed:false}}
function countBank(i){return Object.values(s.books?.[i]?.answers||{}).filter(x=>x.passed).length}
function adapt(){if(s.version===2)return;const old=!s.teacher&&(s.i>=4||s.done.some(i=>i>=4));if(old&&s.i<12){s.i=4;s.legacy=true;s.done=s.done.filter(i=>i<4)}s.version=2}
function board(i,j,q,w){
 const d=DATA[sheetKind(i,j)],height=q.totals||q.edit?.endsWith('4')?4:3,values={A1:sheetKind(i,j)==='boxes'?'Box|箱子':'Class|班级',B1:d[3],C1:d[4],A2:d[1],A3:d[2],B2:d[5],C2:d[6],B3:d[7],C3:d[8],B4:q.totals?d[5]+d[7]:'',C4:q.totals?d[6]+d[8]:'',...q.values};
 if(i===4&&j<=5){values.C3='';if(j<5)values.B3=''}if(i===4&&j===6)values.C3='';
 if(i===6&&[8,12].includes(j))values.B4=d[5]+d[7];if(q.edit)values[q.edit]=w.value??q.start??'';
 return sheet({height,vals:values,edit:q.edit||'',field:'bankValue',live:!!q.evidence.length,choose:w.sel,tag:i===11?'Practice copy · original vote is safe|练习副本 · 不会改动原始记录':d[0]});
}
const extName='Extensions|拓展挑战';
function extMenu(){const n=countBank(11);return coach('surprise','What if the numbers change?|如果数字变了呢？','Choose an investigation, or continue to the plenary. Each one starts with a fresh copy of the vote.|选一个调查，也可以直接进入课堂小结。每项挑战都从新的投票副本开始。')+'<div class="ext-menu">'+EXT.map((x,j)=>b('ext:'+j,(j+1)+'. '+en(x.title)+'|'+(j+1)+'. '+zh(x.title),'',s.books?.[11]?.answers?.[j]?.passed?'data-done="yes"':'')+(s.books?.[11]?.answers?.[j]?.passed?'<span class="ok mini">'+t('✓ Completed|✓ 已完成')+'</span>':'')).join('')+'</div><p>'+t(n+' of 3 completed|已完成 '+n+' / 3')+'</p>'}
function bankHeading(i){const j=bank(i).at;if(i===11&&j<0)return [extName,'Choose a playground challenge|选择一个操场挑战','Choose a challenge to try on a fresh copy of the playground vote. Check your work, then return here to try another if you have time. When your teacher calls the class together, go to the plenary.|选择一个挑战，在新的投票副本上尝试。检查后可以回到菜单试另一项。老师请大家集中时，就进入课堂小结。'];const q=banks[i][j];return [i===11?extName:L.stages[i===4?2:3],q.title,q.instruction]}
function tip(q){return q.hint||(q.edit?'Find the row name first, then the item at the top. The outlined cell is where you type.|先找行名，再找上方的器材名。在有边框的输入格中填写。':q.reason?'Use the frame: “I recommend ___ because ___ votes is more than ___.”|可以这样说：“我推荐___，因为___票比___票多。”':q.evidence.length?'Read the labels before the numbers. Tap a selected cell again to take it out.|先读标签，再读数字。再点已选的格子即可取消。':q.num!==undefined?'Read the question again: are you adding counts or finding a difference?|再读题目：是要将数量相加，还是求相差多少？':'Read each choice against the table. What do the labels actually tell you?|对照表格读每个选项。标签实际上能告诉你什么？')}
function bankBody(i){const bk=bank(i),j=bk.at;if(i===11&&j<0)return extMenu();const q=banks[i][j],w=entry(bk);
 let controls='';const input=(id,label,val)=>'<label class="field">'+t(label)+'<input class="num" inputmode="numeric" maxlength="3" data-field="'+id+'" value="'+esc(val)+'"></label>';
 if(q.evidence.length)controls+='<div class="pick-status" aria-live="polite" id="counter"></div>';
 if(q.opts)controls+=buttons(q.opts,w.choice,'answer');
 if(q.num!==undefined)controls+=input('bankN',q.numberLabel||'Your number|你的答案',w.n);
 if(q.reason)controls+=p('I recommend ___ because it got ___ votes. The other item got ___.|我推荐___，因为它有___票，而另一种器材有___票。')+'<label class="field">'+t('My reason · write, or choose the speaking option|我的理由 · 可以写，也可以口头说明')+'<textarea data-field="bankText" maxlength="280">'+esc(w.text)+'</textarea></label>'+b('oral','I explained it aloud|我已口头说明','','aria-pressed="'+w.oral+'"');
 if(q.design)controls+=input('bankHoop','New hoop votes|新增呼啦圈票数',w.hoop)+input('bankRope','New rope votes|新增跳绳票数',w.rope)+'<p id="liveTotals" aria-live="polite"></p>';
 const gid=i===11?(j===0?'practice':j===1?'down':'exit'):i===6?(j<5?'row':j<10?'down':j>14?'exit':null):j<5?'read':j<8?'entry':j===8?'six':null;
 const help=note(tip(q))+(gid?guide(gid):'');return '<div class="round-label">'+t(i===11?'What if? · Practice copy|如果……？· 练习副本':PARTS[i===4?1:2][Math.floor(j/5)])+'</div>'+wrap((q.slip?'<div class="slip"><b>'+t('Source slip|原始记录')+'</b>'+p(q.slip)+'</div>':'')+board(i,j,q,w)+controls+'<div class="actions">'+b('check','Check my work|检查我的答案','primary')+'</div><div id="bankMsg" class="feedback" role="status"></div>',(s.partner&&j%5===0?note('Swap jobs for this round: one reads the question, one works on the sheet.|这一轮交换角色：一人读题，一人操作表格。'):'')+'<details class="guidance" '+(expanded?'open':'')+'><summary>'+t('How to do this|怎样操作')+'</summary>'+help+'</details>')+(i===11?b('extMenu','Choose another extension|另选拓展挑战','ext-return'):'')}
function patchBank(){const bk=bank(),q=banks[s.i][bk.at];if(!q)return;const w=entry(bk);patchChoices(w.sel,w.choice,'answer');const count=document.querySelector('#counter');if(count)count.innerHTML=t('Selected: '+w.sel.length+' / '+q.evidence.length+' cells|已选 '+w.sel.length+' / '+q.evidence.length+' 格');const oral=document.querySelector('[data-act="oral"]');oral?.setAttribute('aria-pressed',String(w.oral));const totals=document.querySelector('#liveTotals');if(totals){const ok=v=>/^\d+$/.test(v);totals.innerHTML=t('New totals · Hoops: '+(ok(w.hoop)?10+Number(w.hoop):'…')+' / Ropes: '+(ok(w.rope)?12+Number(w.rope):'…')+'|新总数 · 呼啦圈：'+(ok(w.hoop)?10+Number(w.hoop):'…')+' / 跳绳：'+(ok(w.rope)?12+Number(w.rope):'…'))}showFeedback('bankMsg',w.passed&&!feedback?['ok','✓ Checked. You can continue.|✓ 已检查。你可以继续。']:feedback)}
function patchChoices(sel,choice,key='pick'){app.querySelectorAll('[data-cell]').forEach(el=>{const on=sel.includes(el.dataset.cell);el.setAttribute('aria-pressed',String(on));el.closest('td').classList.toggle('selected',on)});app.querySelectorAll('[data-act^="'+key+':"]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.act.split(':')[1])===choice)))}
function showFeedback(id,pair){const el=document.getElementById(id);if(!el)return;el.className='feedback '+(pair?.[0]||'');el.innerHTML=pair?t(pair[1]):''}
function bankInput(id,value){const map={bankValue:'value',bankN:'n',bankText:'text',bankHoop:'hoop',bankRope:'rope'};if(!map[id])return false;const w=entry(bank());w[map[id]]=value;w.passed=false;feedback=null;patchBank();queueSave();return true}
function verifyBank(q,w){const equal=(v,n)=>/^\d+$/.test(String(v??'').trim())&&Number(v)===n;
 if(q.evidence.length&&!same(w.sel,q.evidence))return 'Not quite. '+en(q.instruction)+' Tap a chosen cell again to remove it.|再看一看。'+zh(q.instruction)+' 再点已选格可取消。';
 if(q.edit&&!equal(w.value??q.start,q.answer))return q.slip?'Compare the number you typed with the source slip, then check again.|把输入的数字和原始记录对照，再检查。':q.hint||'Look down the item column. Add the two class counts, then check the number you entered.|沿器材列往下看，把两班的数相加，再检查输入的数字。';
 if(q.num!==undefined&&!equal(w.n,q.num))return q.hint||'Check the two numbers named in the question. “How many more” means subtract; “altogether” means add.|核对题目所指的两个数。“多几”用减法，“合计”用加法。';
 if(q.opts&&w.choice!==q.pick)return 'Compare your choice with the table. '+en(q.instruction)+'|把你的选择和表格对照。'+zh(q.instruction);
 if(q.reason&&!w.text.trim()&&!w.oral)return 'Write a few words or tell someone your reason and select “I explained it aloud”.|写几个字，或说出理由并点“我已口头说明”。';
 if(q.design){if(!/^\d+$/.test(w.hoop)||!/^\d+$/.test(w.rope)||(+w.hoop)+(+w.rope)!==6)return 'Use exactly six new votes. Zero is allowed. Check that your two entries add up to 6.|正好分配 6 张新票，可以有一项是 0。检查两格相加是否等于 6。';if(10+(+w.hoop)<=12+(+w.rope))return 'All six votes are used. Now move a new vote from ropes to hoops until hoops lead.|6 票已分完。把新增票从跳绳转给呼啦圈，直到呼啦圈领先。'}return ''}
function turnBank(j){bank().at=j;feedback=null;stepFrame=0;zoom=false;expanded=false;go(s.i)}
function bankClick(a,addr){const i=s.i,bk=bank(),j=bk.at,q=banks[i][j];
 if(a.startsWith('ext:')){turnBank(Number(a.slice(4)));return true}if(a==='extMenu'){turnBank(-1);return true}
 if(!q)return false;const w=entry(bk);
 if(addr){w.sel=w.sel.includes(addr)?w.sel.filter(x=>x!==addr):q.evidence.length===1?[addr]:[...w.sel,addr];w.passed=false;feedback=null}
 else if(a.startsWith('answer:')){w.choice=Number(a.slice(7));w.passed=false;feedback=null}
 else if(a==='oral'){w.oral=!w.oral;w.passed=false;feedback=null}
 else if(a==='check'){const msg=verifyBank(q,w);w.passed=!msg;feedback=msg?['warn',msg]:['ok',i===11?['Yes! Both totals are 12. The result is a tie.|对！两个总数都是 12，结果是平局。','Correct: 6 + 6 = 12. The figure 14 used the wrong cells.|对：6 + 6 = 12。14 用错了格子。','Your six new votes give hoops the lead. Other splits can work too.|你的 6 张新票让呼啦圈领先。还可能有别的分法。'][j]:'✓ Checked. Your evidence is saved.|✓ 已检查。你的答案已记录。']}
 else if(a==='next'){if(i===11){go(12);return true}if(!w.passed&&!s.teacher){feedback=['warn','Finish the action above and tap Check my work first.|先完成上面的操作，再点“检查我的答案”。']}else if(j<banks[i].length-1){turnBank(j+1);return true}else{go(ROUTE[ROUTE.indexOf(i)+1]);return true}}
 else if(a==='back'&&i===11){turnBank(-1);return true}else if(a==='back'&&j>0){turnBank(j-1);return true}else return false;
 patchBank();queueSave();return true}
