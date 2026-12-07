// Fixed, fictional class records. Store coordinates and values, not translated labels.
const DATA={
 vote:['Original playground vote|原始操场投票','Class A|A 班','Class B|B 班','Hoops|呼啦圈','Skipping ropes|跳绳',8,6,2,6],
 friday:['Friday vote · practice|星期五投票 · 练习','Class C|C 班','Class D|D 班','Hoops|呼啦圈','Skipping ropes|跳绳',5,0,3,7],
 returns:['Equipment returned · counts|器材归还记录 · 件数','Class A|A 班','Class B|B 班','Balls|球','Cones|标志筒',4,12,7,9],
 boxes:['Playground box check · counts|器材箱清点 · 件数','Red box|红箱','Blue box|蓝箱','Beanbags|豆袋','Bats|球拍',6,3,4,8],
 clubs:['Club vote · practice|社团投票 · 练习','Class C|C 班','Class D|D 班','Art|美术','Music|音乐',9,3,1,8]
};
const PARTS={1:['Read the labels|读标签','Record the vote|记录投票','Zero or missing?|零还是漏填？','Repair a record|修正记录','Check the boxes|清点器材箱'],2:['Compare one class|比较一个班','Count both classes|统计两个班','Try a new vote|试试另一组投票','Advise the school|给学校提建议']};
// evidence is a set (tap order is irrelevant); a written response may be spoken.
const q=(title,instruction,evidence='',extra={})=>({title,instruction,evidence:evidence?evidence.split(' '):[],...extra});
const TASK1=[
 q('Find the class label|找到班级标签','Which row belongs to Class A? Tap its name on the left.|哪一行属于 A 班？点击左边的班级名称。','A2'),
 q('Find the hoop heading|找到呼啦圈标题','Tap the heading that tells you which column holds the hoop votes.|哪一列记录呼啦圈票数？点击它的标题。','B1'),
 q('Find the other field|找另一个字段','A field tells us what one column records. Tap the field name for rope votes, not a vote count.|一个字段说明一列记录什么。点跳绳这一列的名称，不要点票数。','C1'),
 q('Match a number to its labels|按标签找数字','Start at Class A. Follow its row to Hoops. Tap the number where they meet.|从 A 班沿该行找到呼啦圈，点交叉格中的数字。','B2'),
 q('Read a cell address|读单元格地址','C2 means column C, row 2. Tap C2 and say what its number counts.|C2 指 C 列第 2 行。点 C2，说说这个数字表示什么。','C2'),
 q('Find the new record|找到新记录','Class B is the next record. Tap its row label before entering any votes.|下一条记录属于 B 班。输入票数前，先点它的行标签。','A3'),
 q('Copy the first count|录入第一项票数','The vote slip says Class B: 2 for hoops. Type the count into the empty hoop cell.|投票记录：B 班呼啦圈 2 票。把票数填入空白的呼啦圈格。','',{edit:'B3',answer:2,slip:'Class B · Hoops: 2 / Ropes: 6|B 班 · 呼啦圈：2 / 跳绳：6'}),
 q('Enter the rope votes|输入跳绳票数','Use the same slip. Fill in the missing skipping-rope count for Class B.|用同一张记录，填入 B 班缺少的跳绳票数。','',{edit:'C3',answer:6,slip:'Class B · Hoops: 2 / Ropes: 6|B 班 · 呼啦圈：2 / 跳绳：6'}),
 q('Which six is yours?|哪个 6 是你录入的？','Two cells say 6. Tap only the one that belongs to Class B.|两个格子都写着 6。只点属于 B 班的那个。','C3'),
 q('Read back one record|读回一条记录','Check Class B’s slip against the sheet. Tap its two counts, but leave the class name unselected.|把 B 班的记录与表格核对。点选两个票数，不选班名。','B3 C3',{slip:'Class B · Hoops: 2 / Ropes: 6|B 班 · 呼啦圈：2 / 跳绳：6'}),
 q('Find a true zero|找出真正的零','A different group voted on Friday. Tap the count that means nobody chose that item.|星期五另一组同学投票了。点出表示没有人选该器材的数字。','C2'),
 q('What is still missing?|哪一项还没有记录？','A dash means no count has been entered yet. Tap the missing count, not the recorded zero.|短横线表示还没有填。点漏填的格子，不要点已记录的零。','B3',{values:{B3:''}}),
 q('Complete Friday’s slip|补全星期五的记录','Class D sends its hoop count. Fill in the blank from the slip.|D 班送来了呼啦圈票数。根据记录填空。','',{edit:'B3',answer:3,slip:'Class D · Hoops: 3|D 班 · 呼啦圈：3'}),
 q('Read the zero in context|读懂零的含义','Which sentence can you prove from the zero in C2?|根据 C2 中的零，哪句话有依据？','',{opts:['Class D did not vote.|D 班没有投票。','No one in Class C chose ropes.|C 班没有人选跳绳。','The rope vote is missing.|跳绳票数漏填了。'],pick:1}),
 q('Find a matching pair of cells|找出同一器材的两个格子','Tap both Friday rope counts. Include a recorded zero: it is still data.|点选星期五两个班的跳绳票数。已记录的零也是数据。','C2 C3'),
 q('Read a different log|换一张表来读','These are items returned after play, not votes. Tap the heading for cones.|这张表记录课后归还的器材，不是票数。点标志筒的列标题。','C1'),
 q('Find the copying mistake|找出抄错的格子','Compare the Class A slip with its row. One count was typed backwards. Tap that cell.|对照 A 班记录与表格。有一个数的两位数字抄反了。点那个格子。','C2',{values:{C2:21},slip:'Class A · Balls: 4 / Cones: 12|A 班 · 球：4 / 标志筒：12'}),
 q('Repair the count|改正数量','Replace the incorrect cone count with the number on Class A’s slip.|用 A 班记录上的数字替换错误的标志筒数量。','',{edit:'C2',start:21,answer:12,slip:'Class A · Cones returned: 12|A 班 · 归还标志筒：12'}),
 q('Check the correct record|核对正确的记录','Another pupil says Class B returned 7 balls. Tap the cell that supports the claim.|有人说 B 班归还了 7 个球。点选能证实这句话的格子。','B3'),
 q('Which detail is not here?|哪条信息没有记录？','The table records classes, items and counts. Which question needs information that is not in this table?|表格记录班级、器材和数量。哪个问题还需要别的信息？','',{opts:['How many cones did Class A return?|A 班还了几个标志筒？','How many balls did Class B return?|B 班还了几个球？','Which pupil returned the last ball?|哪位同学最后还球？'],pick:2}),
 q('Find the box, not the class|找箱子，不是找班级','This sheet has one row per box. Tap the label for the blue box.|这张表每行代表一个箱子。点蓝箱的行标签。','A3'),
 q('Enter the inventory count|录入清点数量','The equipment monitor counted 4 beanbags in the blue box. Record that count.|器材管理员数出蓝箱里有 4 个豆袋。把数量填入表格。','',{edit:'B3',answer:4,slip:'Blue box · Beanbags: 4|蓝箱 · 豆袋：4'}),
 q('Follow a shelf label|按箱子标签核对','The red box label says “3 bats”. Tap the spreadsheet cell that should match it.|红箱标签写着“3 个球拍”。点出表中应该相符的格子。','C2'),
 q('Read down one field|沿一个字段往下读','To check the bats in both boxes, which two counts would you inspect? Tap them.|要核对两个箱子的球拍数量，需要查看哪两个数？点选它们。','C2 C3'),
 q('Sign off the blue box|核对蓝箱','The blue box slip lists two counts. Select the cells you would tick off against the slip.|蓝箱记录上有两个数。点选需要逐个核对的两个格子。','B3 C3',{slip:'Blue box · Beanbags: 4 / Bats: 8|蓝箱 · 豆袋：4 / 球拍：8'})
];
const winners=['Hoops|呼啦圈','Skipping ropes|跳绳','Tie|平局'];
const TASK2=[
 q('Read across Class A|横着读 A 班','Select Class A’s two vote counts. These are the numbers to compare for this class.|选 A 班的两个票数。比较这个班时就用这两个数。','B2 C2'),
 q('Name Class A’s winner|找出 A 班的赢家','Which item got more votes in Class A? Compare 8 with 6.|哪种器材在 A 班票数更多？比较 8 和 6。','',{opts:winners,pick:0}),
 q('Find Class A’s lead|算 A 班相差几票','How many more hoop votes than rope votes were there in Class A? Enter the difference.|A 班呼啦圈比跳绳多几票？输入差值。','',{num:2}),
 q('Does Class B agree?|B 班选得一样吗？','Select Class B’s two counts. Then choose the winner for this class only.|点选 B 班的两个票数，再选只在 B 班胜出的器材。','B3 C3',{opts:winners,pick:1}),
 q('Count the voters in one class|统计一个班的投票人数','Each pupil cast one vote. How many pupils in Class B voted? Add the two counts from its row.|每人投一票。B 班有多少人投票？把该行的两个票数相加。','',{num:8}),
 q('Collect every hoop vote|找齐呼啦圈票数','Select one hoop count from each class. Do not include any rope votes.|每个班选一个呼啦圈票数，不要选跳绳票数。','B2 B3'),
 q('Fill in the hoop total|填入呼啦圈总数','Add the hoop counts from Class A and Class B. Enter the result in the totals row.|把 A 班和 B 班的呼啦圈票数相加，填入总票数行。','',{edit:'B4',answer:10}),
 q('Do equal counts both count?|相同的数都要算吗？','Tap both rope counts. They are from different classes, so both belong in the total.|点两个跳绳票数。它们来自不同班，所以都要计入总数。','C2 C3'),
 q('Fill in the rope total|填入跳绳总数','Add the two rope counts. Enter the result below them, not in a class’s row.|把两个跳绳票数相加，填在它们的下方，不要填在班级行。','',{edit:'C4',answer:12}),
 q('Find the winning margin|算出总票数相差多少','Compare the two equipment totals. How many more votes did the winner get?|比较两种器材的总票数。赢家领先几票？','',{num:2,totals:true}),
 q('Try the club vote|试读社团投票','Here the choices are Art and Music. Tap the counts you need to find Class C’s favourite.|这次选美术或音乐。点出判断 C 班最喜欢哪个社团需要的两个数。','B2 C2'),
 q('Count the art votes|统计美术票数','Across both classes, how many votes did Art get? Fill the Art total cell.|两个班合计，美术得了几票？填入美术总票数格。','',{edit:'B4',answer:10}),
 q('Count the music votes|统计音乐票数','Across both classes, how many votes did Music get? Fill the Music total cell.|两个班合计，音乐得了几票？填入音乐总票数格。','',{edit:'C4',answer:11}),
 q('Spot a misleading claim|找出误导性的说法','“Art must win because 9 is the biggest class count.” Which evidence would settle the overall result? Select two cells.|“单个班最大的数是 9，所以美术一定赢。”要判断总结果，应看哪两个格子？','B4 C4',{totals:true}),
 q('Explain the surprise|解释意外的结果','Why does Music win overall even though Art wins in Class C?|虽然美术在 C 班胜出，为什么总结果是音乐胜出？','',{opts:['A bigger class count always wins.|一个班的最大数决定结果。','Only Class D counts.|只统计 D 班。','Both classes count: Music has 11 and Art has 10.|要算两个班：音乐 11 票，美术 10 票。'],pick:2,totals:true}),
 q('Return to the playground vote|回到操场投票','Find the total number of pupils who voted in the original poll. Add the two equipment totals once.|原来的投票共有多少人参加？将两种器材的总票数相加一次。','',{num:22,totals:true}),
 q('Avoid counting twice|不要重复统计','Why would adding the class counts AND the totals be a mistake?|为什么不能把各班票数和总票数全部加在一起？','',{opts:['The totals already include those class votes.|总数已经包含各班的票数。','The bigger number must be ignored.|一定要忽略较大的数。','We should count only Class A.|只需要算 A 班。'],pick:0,totals:true}),
 q('Check what we can claim|判断证据能说明什么','Which sentence stays true to the data we collected?|哪句话没有超出这次调查的范围？','',{opts:['Every pupil in the school wants ropes.|全校每个人都想要跳绳。','More pupils in these two classes voted for ropes.|这两个班中，投跳绳的人较多。','Ropes are always better than hoops.|跳绳永远比呼啦圈好。'],pick:1,totals:true}),
 q('Choose your evidence|选出你的依据','The school asks what these two classes chose together. Tap the two cells you would show the teacher.|学校问两个班合计选了什么。点出你要给老师看的两个格子。','B4 C4',{totals:true}),
 q('Advise the school|给学校提建议','Choose the item you recommend from this vote. Use the totals to explain why, in writing or aloud.|选出你根据票数推荐的器材。用总票数书面或口头说明理由。','',{opts:winners.slice(0,2),pick:1,reason:true,totals:true})
];
const EXT=[
 q('Make a tie|制造平局','Two extra pupils in Class B choose hoops. Update their hoop count. Then enter the new hoop total.|B 班新增两人选呼啦圈。修改该班呼啦圈票数，再填新的呼啦圈总数。','',{edit:'B3',start:2,answer:4,num:12,numberLabel:'New hoop total|呼啦圈新总数',totals:true,values:{B4:''},hint:'A tie means both totals are equal. Keep the original 8 hoop votes from Class A.|平局意味着两边总数相等。保留 A 班原来的 8 张呼啦圈票。'}),
 q('Repair the total|修正错误总数','Someone typed 14 as the rope total. Tap the two rope counts that prove this is wrong. Then replace 14 with the correct total.|有人把跳绳总数写成了 14。点出能证明错误的两个跳绳票数，再把 14 改成正确总数。','C2 C3',{edit:'C4',start:14,answer:12,totals:true,hint:'A total for one item uses a column, not a row.|一种器材的总数要沿列相加，不是沿行相加。'}),
 q('Design your own winning vote|设计你的投票结果','Six new pupils join the vote. Decide how many choose hoops and how many choose ropes. Use all six votes and make hoops win overall.|又有 6 人投票。你来决定几人选呼啦圈、几人选跳绳。用完这 6 票，并让呼啦圈总票数胜出。','',{design:true,totals:true,hint:'Start from 10 hoop and 12 rope votes. Try a split, then compare your new totals.|从呼啦圈 10 票、跳绳 12 票开始。试着分配新增票数，再比较新的总数。'})
];
function sheetKind(i,j){return i===4?['vote','vote','friday','returns','boxes'][Math.floor(j/5)]:i===6&&j>=10&&j<15?'clubs':'vote'}
