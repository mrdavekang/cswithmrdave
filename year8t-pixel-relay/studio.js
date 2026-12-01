'use strict';
// These additional cards have their own saved positions so earlier pupils keep their original sprite and extension work.
const studioDone=()=>Math.max(0,Math.min(studioMissions.length,Number(st.studioDone)||0));
function openStudio(n=studioDone()){if(st.count<25||!st.pit)return;st.studioAt=Math.max(0,Math.min(n,studioDone(),studioMissions.length-1));go('studio')}
const studioTotal=()=>Math.min(10,Math.max(0,st.count-15))+studioDone();
const studioColours=['#116661','#743e85','#9b4039','#285d85','#76501b','#5e4c90'];
function studioTarget(m){
 const a=m.pixels,rev=s=>[...s].reverse().join('');
 switch(m.op){
 case 'copy':return a;
 case 'right':return a.map(s=>'0'+s.slice(0,-1));
 case 'down':return ['0'.repeat(a[0].length),...a.slice(0,-1)];
 case 'completeMirror':return a.map(s=>s.slice(0,3)+rev(s.slice(0,2)));
 case 'wink':return a.map((s,i)=>i===1?'01000':s);
 case 'wrap4':return a.join('').match(/.{4}/g);
 case 'vote':return [[...a[0]].map((_,i)=>a.filter(r=>r[i]==='1').length>a.length/2?'1':'0').join('')];
 case 'mirror':return a.map(rev);
 case 'vertical':return [...a].reverse();
 case 'invert':return a.map(s=>s.replace(/[01]/g,b=>b==='1'?'0':'1'));
 case 'seam':return a.map(s=>s.at(-1).repeat(s.length));
 case 'double':return a.flatMap(s=>Array(2).fill([...s].map(b=>b+b).join('')));
 case 'diff':return a.map((s,r)=>[...s].map((b,c)=>b===m.after.split('/')[r][c]?'0':'1').join(''));
 default:return null}
}
function studioSize(m){const target=studioTarget(m);return m.size||[(target||m.pixels)[0].length,(target||m.pixels).length]}
function studioCheck(m,a){
 const ref=m.pixels.join(''),[w,h]=studioSize(m),v=a.grid||'',ink=[...v].filter(b=>b==='1').length;
 if(m.mode==='row'){
 const val=(a.bits||'').replace(/\s/g,'');
 if(val.length!==w||/[^01]/.test(val))return 'Use one 0 or 1 for each of the '+w+' squares. / 每格输入一位。';
 const ix=[...val].findIndex((b,i)=>b!==m.pixels[m.row][i]);
 return ix>=0?'Compare column '+(ix+1)+' of the highlighted row with your message. / 检查标出的行中第 '+(ix+1)+' 格。':'';
 }
 if(m.mode==='pick')return a.choice===m.ans?'':a.choice==null?'Choose a caption or explanation first. / 请先选择。':'Not quite. Test that explanation against the labelled diagram. / 请对照标示图，检验你的解释。';
 if(v.length!==w*h)return 'Start on the drawing board. / 请先在画板上尝试。';
 if(m.mode==='paint'){const target=studioTarget(m).join(''),ix=[...v].findIndex((b,i)=>b!==target[i]);return ix<0?'':'Look again at row '+(1+Math.floor(ix/w))+', column '+(1+ix%w)+'. / 再比较第 '+(1+Math.floor(ix/w))+' 行、第 '+(1+ix%w)+' 列。';}
 const rows=chunks(v,w),mixed=ink>0&&ink<v.length;
 if(m.rule==='centre3'&&(ink!==3||v[2]!=='1'))return 'Use exactly three lights; the centre must be one of them. / 三盏灯中必须有正中那盏。';
 if(m.rule==='crest'&&(!mixed||new Set(rows).size<2||rows.some(s=>s!==[...s].reverse().join(''))))return 'Check each row against its mirror. Include ink, space and two different row patterns. / 逐行检查对称、有深有浅，且行不全相同。';
 if(m.rule==='add2'&&(ink!==[...ref].filter(b=>b==='1').length+2||[...ref].some((b,i)=>b==='1'&&v[i]!=='1')))return 'Keep every original mark. Switch on exactly two new pixels. / 保留原来的格子，只新增两格。';
 if(m.rule==='repeat'&&(!mixed||rows.some(s=>s.slice(0,3)!==s.slice(3))))return 'Compare positions 1 and 4, 2 and 5, then 3 and 6 in each row. Include both colours. / 每行比较第 1、4 格，第 2、5 格，以及第 3、6 格。';
 if(m.rule==='six'&&(ink!==6||rows.some(s=>!s.includes('1'))))return 'You have '+ink+' dark pixels. Use six in total with at least one in each row. / 共需六格深色，每行至少一格。';
 return '';
}
function studioDiagram(rows,caption,colour,{row=-1,axis=false,showBits=false}={}){
 const w=rows[0].length,h=rows.length,step=34,x0=28,y0=26,sw=x0+w*step+8,sh=y0+h*step+8;let shapes='';
 for(let c=0;c<w;c++)shapes+='<text x="'+(x0+c*step+15)+'" y="17">'+(c+1)+'</text>';
 rows.forEach((s,r)=>{shapes+='<text x="12" y="'+(y0+r*step+21)+'">'+(r+1)+'</text>';if(row===r)shapes+='<rect x="'+(x0-3)+'" y="'+(y0+r*step-3)+'" width="'+(w*step+2)+'" height="'+(step+2)+'" rx="5" fill="#ffcc65"/>';
 [...s].forEach((b,c)=>{let x=x0+c*step,y=y0+r*step;shapes+='<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="3" fill="'+(b==='1'?colour:'#fff')+'" stroke="'+(b==='1'?colour:'#708591')+'"/><text class="bit-digit" x="'+(x+15)+'" y="'+(y+20)+'" fill="'+(b==='1'?'#fff':'#43565c')+'">'+(showBits?b:'')+'</text>'})});
 if(axis)shapes+='<path d="M'+(x0+(w*step-4)/2)+' '+(y0-3)+'v'+(h*step)+'" stroke="#e9931e" stroke-width="2" stroke-dasharray="4 3"/>';
 return '<figure class="studio-figure"><figcaption>'+esc(caption)+'</figcaption><svg width="'+sw+'" height="'+sh+'" viewBox="0 0 '+sw+' '+sh+'" role="img" aria-label="'+esc(caption+'. '+rows.map((s,i)=>'Row '+(i+1)+': '+s).join('; '))+'">'+shapes+'</svg></figure>'
}
function studioMapButtons(){return studioMissions.map((m,j)=>(j%5===0?'<h4>'+esc(studioSets[j/5])+'</h4>':'')+'<button data-mission="'+j+'" '+(st.count<25||j>studioDone()?'disabled':'')+'>'+(j<studioDone()?'✓ ':j===studioDone()?'● ':'')+(11+j)+'. '+esc(m.title)+'</button>').join('')}
function studioView(){
 const n=st.studioAt||0,m=studioMissions[n],set=Math.floor(n/5),done=studioDone(),locked=n<done,bag=st.studioWork??={},a=bag[n]??={},[w,h]=studioSize(m),cl=studioColours[set];
 let x='';if(m.mode==='pick')x=choose(m.opts,a.choice);
 else if(m.mode==='row')x='<label class="control" for="studioBits">Your binary row / 输入一行编码</label><input id="studioBits" class="bitinput" maxlength="35" inputmode="text" autocomplete="off" spellcheck="false" value="'+esc(a.bits)+'">';
 else {a.grid??=m.seed||(m.start==='source'?m.pixels.join(''):zero(w*h));x=fig('Your board / 你的画板',grid(a.grid,w,true,[],'edit'));}
 main.innerHTML='<div class="top"><div class="eyebrow">Main Task 2 · Create</div>'+btn('showList','Challenge list')+'</div><div class="statline">Challenge <b>'+(11+n)+' of 40</b> · '+(locked?'Completed ✓':'Your turn')+'</div><progress aria-label="Main Task 2 progress" max="40" value="'+studioTotal()+'"></progress><article class="activity studio-card" style="--mission:'+cl+'"><div class="studio-kicker">Set '+(set+1)+' of 6 · '+esc(studioSets[set])+' <span class="zh" lang="zh-Hans">'+studioSetsZh[set]+'</span></div><h1>'+esc(m.title)+'</h1><div class="studio-brief"><strong>Your brief</strong><p>'+esc(m.action)+'</p>'+zh(m.cn)+'</div><div class="studio-split"><section class="studio-reading"><h2>Read the brief</h2>'+m.read.split(' | ').map(s=>'<p>'+esc(s)+'</p>').join('')+'</section><div class="studio-visuals">'+studioDiagram(m.pixels,m.caption,cl,{row:m.row,axis:m.axis,showBits:m.op==='wrap4'||m.op==='vote'})+(m.after?studioDiagram(m.after.split('/'),m.op==='diff'?'Signed target / 正确目标':m.title.includes('flicker')?'Frame B · after the blink / 第二帧':'Received copy / 接收图',cl):'')+'</div></div>'+legend+'<div class="workspace studio-work">'+x+'</div>'+msg+'<div class="actions">'+(locked?'':btn('sCheck','Check my work',true))+btn('sNext',n===29?'Finish Main Task 2':'Next challenge',locked)+'</div><div class="studio-stop"><small>Teacher called time? Your progress is saved. / 老师提醒时间到了？进度已保存。</small> '+btn('sPlenary','Go to plenary')+'</div></article>';
 on('showList',showMap);on('sPlenary',()=>go('end'));$('#sNext').disabled=!locked;
 if(locked){document.querySelectorAll('.studio-work button,.studio-work input').forEach(e=>e.disabled=true);status('Completed · Your saved response / 已完成。');}
 else {bindGrid(a,w);const inp=$('#studioBits');if(inp)inp.oninput=e=>{a.bits=e.target.value;save()};
 document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{a.choice=+b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(e=>e.setAttribute('aria-pressed',e===b));save()});
 on('sCheck',()=>{const why=studioCheck(m,a);if(why)return status(why,true);st.studioDone=n+1;save();routes();studioView();status('Checked ✓ '+(n%5===4?'Set complete. / 已完成这一组。':'You can continue. / 可以继续。'));});}
 on('sNext',()=>n===29?go('end'):openStudio(n+1));
 if(!locked){const box=main.querySelector('.studio-work');const clearWarning=()=>{const e=$('#msg');if(e.classList.contains('warn')){e.textContent='';e.className=''}};box.addEventListener('click',clearWarning);box.addEventListener('input',clearWarning)}if(locked&&m.preview){const p=document.createElement('div');p.className='studio-preview';p.innerHTML=btn('flipFrame','Compare frames / 切换两帧')+'<div id="replay"></div>';main.querySelector('.studio-work').append(p);let frameB=false;const show=()=>$('#replay').innerHTML=studioDiagram(frameB?chunks(a.grid,w):m.pixels,frameB?'Frame B · pulse':'Frame A · rest',cl);show();on('flipFrame',()=>{frameB=!frameB;show()})}
}
