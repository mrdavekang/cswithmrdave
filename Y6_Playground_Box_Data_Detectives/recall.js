// Retrieval uses the same headings and figures as The Pencil Pot.
const RECALL_STAGE=15;
const PENCIL_ROWS=[
 ['Day|日期','Lesson|课节','Blunt pencils returned|交回的钝铅笔数'],
 ['Monday|星期一','Morning writing|上午写作课','4'],
 ['Monday|星期一','Afternoon maths|下午数学课','9'],
 ['Tuesday|星期二','Morning writing|上午写作课','6'],
 ['Tuesday|星期二','Afternoon maths|下午数学课','8'],
 ['Wednesday|星期三','Morning writing|上午写作课','12'],
 ['Wednesday|星期三','Afternoon maths|下午数学课','5']
];
const RECALL=[
 {title:'What does the 4 count?|数字 4 表示什么？',
  prompt:'Find the 4 in row 2 of last lesson’s pencil log. Look up the same column and read its heading. Choose the sentence that says what the 4 counts, then select Check my answer.|在上节课的铅笔记录表里找到第 2 行的 4。沿同一列往上读标题。选出说明 4 表示什么的一句话，再点“检查答案”。',
  opts:['Four blunt pencils came back.|交回了四支钝铅笔。','Four pupils were in class.|班里有四位同学。','The lesson lasted four minutes.|这节课上了四分钟。'],answer:0,marks:['C1','C2'],
  hint:'Look above the 4. What do the words at the top of column C tell you?|向上看 4 所在的那一列。C 列顶端的文字告诉你什么？',
  why:'The column heading tells us that 4 is a count of blunt pencils returned.|列标题告诉我们，4 是交回的钝铅笔数。'},
 {title:'Which is the lesson field?|哪一列是课节字段？',
  prompt:'Look across the headings at the top. A field is one kind of information the table keeps. Which heading tells you where names such as Morning writing belong? Choose one and check.|看表格最上方的标题。字段是表格记录的一类信息。“上午写作课”这类名称应该填在哪个标题下面？选一个，再检查。',
  opts:['Day|日期','Blunt pencils returned|交回的钝铅笔数','Lesson|课节'],answer:2,marks:['B1','B2'],
  hint:'Morning writing names a lesson. It is not a day or a number.|“上午写作课”是一节课，不是日期，也不是数字。',
  why:'The Lesson field holds the name of each lesson. In this sheet, that field is in column B.|课节字段记录每节课的名称。在这张表里，它在 B 列。'},
 {title:'Read one whole record.|读一条完整的记录',
  prompt:'Read row 2 from left to right. A record keeps the day, lesson and pencil count together for one lesson. Choose the answer that gives all three details from row 2, then check.|从左往右读第 2 行。一条记录把同一节课的日期、名称和铅笔数量放在一起。选出包含第 2 行全部三项信息的答案，再检查。',
  opts:['Monday · Morning writing|星期一 · 上午写作课','Monday · Morning writing · 4|星期一 · 上午写作课 · 4','Monday · Afternoon maths · 9|星期一 · 下午数学课 · 9'],answer:1,marks:['A2','B2','C2'],
  hint:'Start on the row labelled 2. Include every detail, but do not borrow one from row 3.|从标有 2 的那一行开始。包括这一行的每项信息，不要用第 3 行的数据。',
  why:'Monday, Morning writing and 4 are the three details on row 2. They describe one lesson.|星期一、上午写作课和 4 都在第 2 行，描述的是同一节课。'},
 {title:'Find C3.|找到 C3',
  prompt:'An address tells you where one cell is. Find C at the top and 3 at the left. Follow the column and row until they meet. What number is inside C3?|单元格地址告诉你一格的位置。在上方找 C，在左边找 3，再找到两者相交的格子。C3 里是哪个数？',
  opts:['4|4','6|6','9|9'],answer:2,marks:['C3'],
  hint:'Use the row number 3 beside Monday afternoon maths. Stay in column C.|找星期一下午数学课旁边的行号 3，并留在 C 列。',
  why:'C3 is in column C, row 3. Its value is 9.|C3 是 C 列第 3 行，里面是 9。'},
 {title:'Compare Monday’s lessons.|比较星期一的两节课',
  prompt:'Find the two rows that start with Monday. Ignore Tuesday for now. Read the two numbers in the last column. Which pair of counts would you use to compare Monday’s lessons?|找两条以“星期一”开头的记录，先不看星期二。读这两行最后一列的数字。要比较星期一的两节课，该用哪两个数？',
  opts:['4 and 9|4 和 9','6 and 8|6 和 8','9 and 8|9 和 8'],answer:0,marks:['C2','C3'],
  hint:'Read right across both Monday rows. Check the date before including a count.|横着读星期一的两行。选数字前，先核对那一行的日期。',
  why:'Writing returned 4 and maths returned 9 on Monday. The other counts are from Tuesday.|星期一写作课交回 4 支，数学课交回 9 支。其余数量来自星期二。'},
 {title:'The biggest count is not always the answer.|最大的数不一定是答案',
  prompt:'The helper asks about Tuesday only. Find both Tuesday rows and compare their pencil counts. Choose the lesson with the larger count that day, even if another day has a bigger number.|小助手只问星期二的情况。找出星期二的两行，比较铅笔支数。即使别的日期有更大的数，也只选星期二支数较多的课节。',
  opts:['Morning writing|上午写作课','Afternoon maths|下午数学课','Both had the same count.|两节课的支数一样。'],answer:1,marks:['C4','C5'],
  hint:'Compare the two counts beside Tuesday, not the 9 beside Monday.|比较星期二旁边的两个数，不要用星期一旁边的 9。',
  why:'On Tuesday, maths had 8 and writing had 6. Maths had more on that day.|星期二数学课交回 8 支，写作课交回 6 支，所以那天数学课更多。'},
 {title:'Does a blank mean zero?|空白就等于零吗？',
  prompt:'Look at Wednesday morning writing. The day and lesson are there, but there is a dash where the count should go. It means no number has been entered. What can we say about Wednesday’s count so far?|看星期三上午写作课。日期和课节都填了，但数量格里有一条短横线，表示还没填数字。现在我们对数量知道什么？',
  opts:['We know the tray was empty.|我们知道回收盘是空的。','We do not know how many came back yet.|我们还不知道交回了几支。','We know that nobody used a pencil.|我们知道没有人用铅笔。'],answer:1,rows:6,blank:true,marks:['C6'],
  hint:'A recorded 0 means someone counted none. Is a 0 actually written in C6?|填了 0 表示数过，结果一支也没有。C6 里真的写了 0 吗？',
  why:'The count is missing. A blank is not proof that the helper counted zero.|数量还没填。空格不能证明小助手数到的是零。'},
 {title:'Enter a count without replacing a record.|填数量，不盖掉已有记录',
  prompt:'A slip says Wednesday morning writing returned 12 blunt pencils. The day and lesson are already in row 6. Choose the cell where 12 belongs so you do not change an earlier record.|便条上写着星期三上午写作课交回 12 支钝铅笔。日期和课节已填在第 6 行。选出应填写 12 的格子，不要改掉旧记录。',
  opts:['C6 · The Wednesday count|C6 · 星期三的数量','B6 · The Wednesday lesson name|B6 · 星期三的课节名称','C2 · The Monday count|C2 · 星期一的数量'],answer:0,rows:6,blank:true,marks:['C6'],
  hint:'Stay on row 6. Find the column that holds counts, not names.|留在第 6 行。找记录数量的列，不要选记录名称的列。',
  why:'C6 is the empty count cell for Wednesday morning writing. Putting 12 there keeps the earlier records safe.|C6 是星期三上午写作课空着的数量格。在这里填 12，不会改掉之前的记录。'},
 {title:'Did Wednesday change the pattern?|星期三的情况变了吗？',
  prompt:'The missing records are now filled in. Read the two Wednesday counts at the bottom. Choose the sentence that matches those two numbers, rather than assuming Wednesday was the same as Monday.|缺少的记录现在填好了。读表格底部星期三的两个数。选择符合这两个数的一句话，不要假定星期三和星期一一样。',
  opts:['Maths had more: 12 compared with 5.|数学课更多：12 比 5。','The two lessons had the same count.|两节课的支数一样。','Writing had more: 12 compared with 5.|写作课更多：12 比 5。'],answer:2,rows:7,marks:['C6','C7'],
  hint:'Read left from 12 to find the lesson name. Then check which number goes with maths.|从 12 向左读，找对应课节，再看看数学课对应哪个数。',
  why:'On Wednesday, writing had 12 and maths had 5. Writing had more that day.|星期三写作课交回 12 支，数学课交回 5 支，所以那天写作课更多。'},
 {title:'Same log, two questions.|同一张表，两个问题',
  prompt:'One pupil asks which lesson had more pencils on more days. Another asks which lesson had the largest count on a single day. Look at all six records. Which answer uses the right evidence for both questions?|一位同学问：哪节课交回铅笔较多的天数更多？另一位问：哪节课单次交回的支数最多？看全部六条记录。哪项为两个问题都找对了依据？',
  opts:['Both answers are writing because 12 is the biggest number.|两个答案都是写作课，因为 12 最大。','Maths wins on more days. Writing has the largest single count.|数学课占优的天数更多，写作课单次交回的支数最多。','Writing wins on more days. Maths has the largest single count.|写作课占优的天数更多，数学课单次交回的支数最多。'],answer:1,rows:7,marks:['C3','C5','C6'],
  hint:'First compare the two lessons on each day. Then look for the biggest single number anywhere in the count column.|先每天比较两节课，再在数量列里找单独最大的那个数。',
  why:'Maths had more on Monday and Tuesday. Writing’s 12 on Wednesday was the highest single count. The question tells you which numbers to use.|星期一和星期二都是数学课更多。写作课星期三的 12 是最大的单次记录。问题决定要用哪些数。'}
];
L.stages[9]='Today’s mission|今天的任务';
L.cards[0][0]=L.cards[1][0]=9;
L.cards[RECALL_STAGE]=[0,'Pencil Pot recap|铅笔筒回顾',RECALL[0].prompt];
function recall(){return s.recall??={at:0,answers:{}}}
function recallAnswer(){const r=recall();return r.answers[r.at]??={pick:null,tries:0,outcome:'',seen:[]}}
function recallHeading(){const q=RECALL[recall().at];return [L.stages[0],q.title,q.prompt]}
function teacherRecallSelect(){return '<label class="field no-print">'+t('Preview a Do Now question|预览热身题')+'<select id="recallJump">'+RECALL.map((q,j)=>'<option value="'+j+'" '+(recall().at===j?'selected':'')+'>'+esc((j+1)+'. '+en(q.title))+'</option>').join('')+'</select></label>'}
function recallBody(){
 const {at}=recall(),q=RECALL[at],w=recallAnswer(),vals={};
 PENCIL_ROWS.slice(0,q.rows||5).forEach((row,r)=>row.forEach((v,c)=>{vals['ABC'[c]+(r+1)]=v}));if(q.blank)vals.C6='';
 return '<div class="recall-layout"><section id="recallSheet">'+sheet({height:q.rows||5,vals,marks:w.outcome?q.marks:[],tag:'Last lesson · Pencil Pot log|上节课 · 铅笔记录表'})+'</section><section class="recall-answer"><div class="coach-heading"><h2>'+t('Choose one answer|选一个答案')+'</h2>'+(at===0?portrait('point'):'')+'</div>'+buttons(q.opts,w.pick,'recallPick')+'<div class="actions">'+b('recallCheck','Check my answer|检查答案','primary')+b('next',at<RECALL.length-1?'Next question|下一题':'Start the playground task|开始操场任务')+'</div><div id="recallMsg" class="feedback" role="status"></div></section></div>'
}
function patchRecall(){
 const q=RECALL[recall().at],w=recallAnswer();
 patchChoices([],w.pick,'recallPick');
 const checked=!!w.outcome;
 app.querySelectorAll('[data-act^="recallPick:"]').forEach(el=>{
   const right=Number(el.dataset.act.split(':')[1])===q.answer;el.disabled=checked;el.classList.toggle('recall-correct',checked&&right)
 });
 const btn=app.querySelector('[data-act=recallCheck]');btn.disabled=checked;
 btn.classList.toggle('primary',!checked);app.querySelector('[data-act=next]').classList.toggle('primary',checked)
 showFeedback('recallMsg',feedback||(checked?[w.outcome==='correct'?'ok':'note',w.outcome==='correct'?'That’s right. '+en(q.why)+'|答对了。'+zh(q.why):'Look at the highlighted cells. '+en(q.why)+'|看看高亮的格子。'+zh(q.why)]:w.tries?['warn',q.hint]:null))
}
function recallClick(a){
 const r=recall(),q=RECALL[r.at],w=recallAnswer();
 if(a==='back'){if(r.at===0)return goHome(),true;r.at--;go(RECALL_STAGE);return true}
 if(a==='next'){if(!w.outcome&&!s.teacher){feedback=['warn',w.tries?'Read the clue and check a different answer before you continue.|读提示后，换一个答案来检查，再继续。':'Choose an answer and select Check my answer before you continue.|请选择答案并点击“检查答案”，再继续。'];patchRecall();return true}if(r.at+1===RECALL.length)go(0);else{r.at++;go(RECALL_STAGE)}return true}
 if(a.startsWith('recallPick:')){if(w.outcome)return true;w.pick=Number(a.split(':')[1]);feedback=null}
 else if(a==='recallCheck'){
   if(w.outcome)return true;
   if(w.pick===null)feedback=['warn','Tap one of the three answers first.|请先点选三个答案中的一个。'];
   else if(w.pick===q.answer||w.tries&&w.seen.indexOf(w.pick)<0){
     w.outcome=w.pick===q.answer?'correct':'reviewed';feedback=null;
     const table=app.querySelector('#recallSheet table');
     for(const address of q.marks){const row=table.tBodies[0].rows[Number(address.slice(1))-1];row?.cells['ABC'.indexOf(address[0])+1]?.classList.add('lit')}
     app.querySelector('[data-act=next]')?.focus({preventScroll:true})
   }else{if(!w.tries){w.tries=1;w.seen.push(w.pick)}feedback=['warn',en(q.hint)+' Try a different choice.|'+zh(q.hint)+' 换一个选项再试。']}
 }else return false;
 patchRecall();queueSave();return true
}
