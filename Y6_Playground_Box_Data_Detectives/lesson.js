const L={
 stages:['Do Now|热身','Types of Learning · WAGBA|学习类型与目标','Main Task 1|主要任务一','Main Task 2|主要任务二','Learning Pitstop|学习小站','Practice & extension|练习与挑战','Plenary|课堂小结','Exit reflection|离堂反思'],
 cards:[
 [0,'What goes in the playground box?|操场器材箱里该放什么？','The school can buy hoops or skipping ropes. Two classes voted. Each pupil chose one item. Can you help the school decide?|学校可以买呼啦圈或跳绳。两个班投了票，每人只选一种。你能帮学校做决定吗？'],
 [0,'Eight what?|“8”指什么？','Find the 8 in the spreadsheet. Tap it, then read its two labels. Say what the number counts.|在表格中找到 8，点一下，再看它对应的两个标签。说说这个数统计的是什么。'],
 [1,'What will help you today?|今天哪种帮助对你有用？','We are getting better at reading a spreadsheet and using numbers to explain a choice. Choose one thing you would like to practise.|我们要学会读电子表格，并用数字解释自己的选择。选一项你想练习的内容。'],
 [2,'Watch one vote count go in.|看看怎样录入票数','Class B has sent its vote slip. Follow the three pictures to see how to enter the hoop votes. Then it will be your turn with the ropes.|B 班交来了投票记录。跟着三张图，看看怎样填入呼啦圈的票数。接下来由你填写跳绳的票数。'],
 [2,'Enter the missing votes.|填入缺少的票数','Use the vote slip. Tap the empty cell where the Class B row meets the skipping ropes column. Type the number from the slip. Then check your cell.|看投票记录。点击 B 班这一行与跳绳这一列相交的空格，输入记录上的票数，再检查。'],
 [2,'Two sixes. Which one is yours?|两个 6，哪一个是你刚填的？','These cells show the same number. Tap the 6 that belongs to Class B, then check. Use the label on the left to tell them apart.|这两个格子里的数字一样。点出属于 B 班的 6，再检查。看左边的标签来区分它们。'],
 [3,'Who won in Class A?|哪种器材在 A 班胜出？','This question is about Class A only. Tap its two vote counts. Then choose the item with more votes in that class.|这道题只问 A 班。点选 A 班的两个票数，再选出这个班票数较多的器材。'],
 [3,'Count every hoop vote.|数一数所有呼啦圈的票','Now the question is about both classes. Tap the hoop count for each class. Add the two numbers and enter the total.|现在要看两个班。点选两个班的呼啦圈票数，把它们相加，再填入总数。'],
 [3,'Count every rope vote.|数一数所有跳绳的票','Find the skipping rope votes from both classes. Tap both cells, even if their numbers match. Add them and enter the total.|找出两个班的跳绳票数。即使数字相同，两个格子都要点选。相加后填入总数。'],
 [3,'What should the school buy?|学校应该买什么？','Tap the two totals that answer the school’s question. Choose an item. Explain your choice in writing or tell someone aloud.|点选能回答学校问题的两个总数，再选一种器材。你可以写下理由，也可以说给别人听。'],
 [4,'How is your detective work going?|你的数据侦探任务进行得怎样？','Point across one class. Now point down one item. Which statement sounds like you? Your choice sets up the next activity.|横着指出一个班的票数，再竖着指出一种器材的票数。选出最像你现在情况的一句话，下一页会给你合适的练习。'],
 [5,'Try it on a practice copy.|用练习副本试一试','Your first result is safe. Follow the task below. You can switch between guided practice and the challenge.|原来的结果不会改变。按下面的指示练习；你也可以切换到引导练习或挑战。'],
 [6,'Same table. Different questions.|同一张表，不同的问题','We are back to the original vote. Answer each question, then check. Notice which cells you need each time.|现在回到原来的投票表。依次回答两个问题并检查，留意每次需要看哪些格子。'],
 [7,'Show what you found.|展示你的发现','Here is your original vote record and your decision. You can print this page or save it as a PDF using the print window.|这是原始投票记录和你的决定。可以打印这一页，也可以在打印窗口选择另存为 PDF。']
 ],
 support:['Reading a cell|读懂一个单元格','Entering a vote|输入票数','Comparing results|比较结果','I’m ready to try|我准备好试一试了'],
 phases:['New learning · Show me one more example.|新学习：我想再看一个例子。','Consolidating · Let me try another.|巩固中：我想自己再试一次。','Treading water · Give me a challenge.|太容易了：我想接受挑战。','Drowning · Help me find the first cell.|遇到困难：请帮我找到第一个格子。'],
 items:['Hoops|呼啦圈','Skipping ropes|跳绳'],
 guides:{
 read:{title:'Read a cell|读懂一个单元格',frames:[['B2','Start at the number 8.|先找到数字 8。'],['B2 A2','Look left. This row belongs to Class A.|向左看。这是 A 班的一行。'],['B2 A2 B1','Look up. Eight pupils in Class A voted for hoops.|向上看。A 班有 8 人选呼啦圈。']]},
 entry:{title:'Put a vote in the right place|把票数填在正确的位置',frames:[['A3','Find Class B on the left.|在左边找到 B 班。'],['A3 B1 B3','Find Hoops at the top. Follow the row and column to the empty cell.|在上面找到呼啦圈。沿着行和列找到交叉的空格。'],['B3','The slip says 2 hoop votes. Type 2 here.|记录上写着呼啦圈 2 票。在这里输入 2。']]},
 six:{title:'Same value, different records|相同的数字，不同的记录',frames:[['C2 C3','Both cells say 6. Read the class label beside each row.|两个格子都是 6。读一读每行旁边的班级标签。']]},
 row:{title:'Read across one class|横着读一个班',frames:[['A2 B2 C2','Follow the Class A row. Compare the two equipment choices.|沿着 A 班这一行，比较两种器材。']]},
 down:{title:'Read down one item|竖着读一种器材',frames:[['B1 B2','Start under Hoops. This is just one class so far.|从呼啦圈标题往下看。目前只算了一个班。'],['B1 B2 B3','Stay in the same column. The hoop total needs 8 and 2.|继续沿着同一列看。呼啦圈总票数要用 8 和 2。']]},
 practice:{title:'Change a count, not a heading|改票数，不改标题',frames:[['B3','Only Class B has extra hoop votes. This is the count that can change.|只有 B 班增加了呼啦圈票数。要改的是这个格子。']]},
 exit:{title:'Compare the two questions|比较两个问题',frames:[['A2 B2 C2','For Class A, compare the two counts in its row.|只问 A 班时，比较该行的两个票数。'],['A4 B4 C4','For both classes together, compare the two totals.|问两班合计时，比较两个总数。']]}
 }
};
