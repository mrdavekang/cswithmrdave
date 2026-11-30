// Sentence scaffolds for the three parts of one reflection.
const reflectionCards = [
 {find:['Below the coloured topic list, read Strengths on the left. Find one thing your teacher says you can do. Look for an action like read, find, draw or explain.','在彩色主题列表下方，读左边的 Strengths（优点）。找一件老师说你会做的事，留意“读、找、画、解释”等动作词。'],
 frame:['I can ___ when I ___.','当我……时，我能……。'],
 model:['I can find the cells I need when I use a spreadsheet.','用电子表格时，我能找到需要的单元格。'],
 check:['Does your sentence tell someone what you can do, not just the name of a topic?','你写出了自己会做什么吗？不要只写主题名称。'],
 cue:['Start with a skill. What can you read, find, draw or explain?','从技能开始：你能读懂、找到、画出或解释什么？']},
 {find:['Now read Area for improvement on the right. Pick just one part to practise. Amber or red can help you choose; if your topics are green, pick something you want to explain better.','读右边的 Area for improvement（改进方向），只选一项来练习。可以参考黄色或红色的主题；如果都是绿色，选一项你想讲得更清楚的技能。'],
 frame:['I want to get better at ___ because ___.','我想练习……，因为……。'],
 model:['I still get stuck choosing the symbol for a calculation.','我还不太会为计算选择合适的符号。'],
 check:['Could your teacher tell which part you want to practise?','老师读完这句话，能知道你具体想练哪一步吗？'],
 cue:['Name the tricky part. For example, is it choosing a symbol or checking the result?','说出具体难点。例如，是选择符号，还是检查结果？']},
 {find:['Read your teacher’s suggestion on the right again. Find something you could actually try: draw it, say it aloud, compare answers or ask for an example. Choose what would help you.','再读右边老师给的建议，找一种可以试的方法：画出来、说出步骤、比较答案或请老师示范。选择适合你的方法。'],
 frame:['Next time I will ___ so I can ___.','下次我会……，这样我就能……。'],
 model:['Next time I will say the calculation aloud before deciding which symbol to use.','下次我会先说出计算方法，再决定用哪个符号。'],
 check:['Have you named something you could actually do next lesson?','你写出了一件下节课可以实际尝试的事吗？'],
 cue:['Choose one action. What will you try first next time?','选一个行动：下次你会先尝试什么？']}
];
const reflectionIdeas=[
 [['Spreadsheets','电子表格'],['find a cell • read a label','找单元格 · 读标签'],['choose a symbol • check a total','选择符号 · 检查总数'],['say the calculation aloud • change one number to test it','说出计算方法 · 改一个数来检验']],
 [['Binary numbers','二进制数'],['read a bit pattern • use place values','读懂位串 · 使用位值'],['build a number • spot a missing bit','拼出一个数 · 找出漏掉的一位'],['draw the columns • read my number back','画位值表 · 把结果读回来检查']],
 [['Pictures and text','图片与文字'],['read a pixel row • look up a letter','读一行像素 · 查找字母'],['choose the right key • keep the bits in order','选对编码表 · 保持位的顺序'],['sketch the squares • check one group at a time','画出方格 · 逐组检查']],
 [['Data and storage','数据与存储'],['read a table • tell bits from bytes','读表格 · 区分位和字节'],['explain what a number counts • choose the right unit','说明数字代表什么 · 选对单位'],['label each number • group bits in eights','给数字加标签 · 每八位分一组']]
];
function combinedReflection(){return s.answers.map(v=>v.trim()).filter(Boolean).join(' ')}
function wordEstimate(v){
 if(globalThis.Intl?.Segmenter)return [...new Intl.Segmenter('zh',{granularity:'word'}).segment(v)].filter(x=>x.isWordLike).length;
 return /[\u3400-\u9fff]/u.test(v)?null:(v.trim().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length;
}
function reflectionPanel(i){
 const c=reflectionCards[i];
 return note(...c.find)+'<label for="words">'+bi('Write one sentence','写一句话')+'</label><p class="frame">'+bi(...c.frame)+'</p><textarea id="words" maxlength="1000" placeholder="'+esc(en(...refs[i]))+'">'+esc(s.answers[i])+'</textarea>'+
 '<div class="reflection-check"><span id="presence"></span> '+B('checkSentence','Check my sentence','检查我的句子')+'</div><p id="selfcheck" role="status"></p>'+
 '<details><summary>'+bi('Need words or an example?','需要关键词或示例？')+'</summary>'+paragraph('Choose words that fit your own report. Alex’s sentence is an example, not an answer to copy.','选择符合你报告的词。Alex 的句子只是示例，不是标准答案。')+
 '<dl>'+reflectionIdeas.map(row=>'<dt>'+bi(...row[0])+'</dt><dd>'+bi(...row[i+1])+'</dd>').join('')+'</dl>'+paragraph('Alex: “'+c.model[0]+'”','Alex：“'+c.model[1]+'”')+(i===0?guide(1,'See Alex’s visual','查看 Alex 的图示'):'')+'</details>'+
 (i===2?'<section class="joined"><h2>'+bi('Read your three sentences together','连起来读读你的三句话')+'</h2><p id="joinedText"></p><p class="quiet" id="wordGoal"></p><details><summary>'+bi('Read Alex’s full reflection','阅读 Alex 的完整反思')+'</summary>'+paragraph(reflectionCards.map(x=>x.model[0]).join(' '),reflectionCards.map(x=>x.model[1]).join(''))+'</details></section>':'')+
 paragraph('Aim for about 30–40 words across all three answers, not for each box. English, Mandarin or both. You can always continue.','三句话合起来用英文写约 30–40 词，不是每题 30–40 词。中文或中英结合也可以，随时可以继续。');
}
function refreshReflection(i){
 const filled=!!s.answers[i].trim(),badge=$('#presence');
 if(!badge)return;
 badge.textContent=filled?en('✓ Answer added','✓ 已填写'):en('Not written yet','尚未填写');
 if(i===2){const combined=combinedReflection(),n=wordEstimate(combined);
 $('#joinedText').textContent=combined||en('Your sentences will appear here as you write.','开始写后，三句话会显示在这里。');
 $('#wordGoal').textContent=(n===null?'':en('About '+n+' words in total.','合计约 '+n+' 词。')+' ')+en('Three ideas matter most: a strength, a next step and a way to practise.','最重要的是写出三点：一项优点、一个改进方向、一种练习方法。');}
}
