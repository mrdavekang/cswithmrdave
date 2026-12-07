(() => {
'use strict';
const t=(en,zh)=>[en,zh];
const q=(type,title,zh,code,ask,askZh,choices,correct,explain,explainZh,more={})=>({
 type,title:t(title,zh),code,ask:t(ask,askZh),choices,correct,explain:t(explain,explainZh),...more
});
const pick=(...args)=>q('pick',...args);
const pred=(title,zh,code,choices,key,out,en,cn)=>q('predict',title,zh,code,'What happens when you run this?','运行这段代码会发生什么？',choices,key,en,cn,{out});
const fill=(title,zh,code,ask,askZh,answer,choices,en,cn,more={})=>q('fill',title,zh,code,ask,askZh,choices,answer,en,cn,more);
const order=(title,zh,tiles,key,out,en,cn,more={})=>q('parsons',title,zh,'','Arrange the lines to match the target output.','排列代码行，使输出与目标一致。',tiles,key,en,cn,{out,...more});
const debug=(title,zh,code,out,actual,choices,key,en,cn,more={})=>q('debug',title,zh,code,'Choose one edit that fixes this program.','选择一种能修复程序的改法。',choices,key,en,cn,{out,actual,...more});
const build=(title,zh,ask,askZh,out,model,en,cn,more={})=>q('code',title,zh,'',ask,askZh,[],null,en,cn,{out,model,...more});
const neutral=s=>t(s,s);
const none=t('Nothing is displayed','不显示内容'), syntax=t('Syntax error','语法错误');
const sep=t('Put the separator just after the closing quote, between the two items.','分隔符应写在右引号之后、两项之间。');
const colon=t('The colon inside the quotes is already part of the label. Keep it there.','引号内的冒号已经是标签的一部分，保留它。');
const assign=t('Use = on the line that stores a value, not between the items in print().','在保存值的赋值行用 =，不要在 print() 的两项之间用它。');
const lookup=t('Leave the variable name unquoted so Python looks up its value.','变量名不加引号，Python 才会查找它的值。');
const match=t('Match the letters and capitalisation in the name on the assignment line.','变量名的字母和大小写要与赋值行一致。');
const close=t('Look at the opening round bracket. What closes that pair?','看看左圆括号，哪个符号和它配对？');
const quote=t('The closing quote must match the opening quote.','左右引号要使用同一种。');
const before=t('Give the variable its value before Python reaches print().','在 Python 执行 print() 之前先给变量赋值。');
const standard=t('Read the labelled code, then compare the parts with the choices.','先看代码，再把各部分与选项对照。');
const guide=(hint,asset)=>({hint,asset});

const starter=[
 pred('Does saving show anything?','保存值时会显示吗？','club = "Chess"',[none,'Chess','club'],0,'','Assignment stores a value. It does not display it.','赋值保存值，不负责显示。'),
 pred('Show the message','显示文字','print("Chess")',['"Chess"','Chess',none],1,'Chess','Python displays what is inside the quotes, without the quotes themselves.','Python 显示引号里的文字，不显示引号本身。'),
 pred('The quoted word','带引号的单词','club = "Chess"\nprint("club")',['Chess','club',none],1,'club','Quotes tell Python to display the word club exactly.','引号告诉 Python 原样显示 club。'),
 pred('The unquoted name','不带引号的名称','club = "Chess"\nprint(club)',['club',none,'Chess'],2,'Chess','Without quotes, Python looks up the value stored under club.','没有引号时，Python 查找 club 保存的值。'),
 pred('The club changes','社团名称变了','club = "Robotics"\nprint(club)',['Chess','Robotics','club'],1,'Robotics','The print instruction uses the current value of club.','print 指令使用 club 当前保存的值。'),
 pred('How many lines?','会显示几行？','print("Open")\nprint("Now")',[t('Open Now on one line','Open Now 在同一行'),t('Now, then Open on the next line','先 Now，下一行 Open'),t('Open, then Now on the next line','先 Open，下一行 Now')],2,'Open\nNow','Each of these print calls ends its output line.','这里每条 print 指令各输出一行。'),
 pred('The club sign','社团招牌','club = "Chess"\nprint("Club:", club)',['Club: Chess','Club:, Chess','Club: club'],0,'Club: Chess','The colon is part of the label. The separating comma is not printed.','冒号是标签的一部分；用来分隔的逗号不会显示。'),
 pred('One extra pair of quotes','多加一对引号','club = "Chess"\nprint("Club:", "club")',['Club: Chess','Club: club','Club: "club"'],1,'Club: club','Both items are quoted. Python displays both as text.','两项都有引号，Python 把两项都当作文字显示。'),
 pred('A comma inside a message','文字里的逗号','print("Hello, team")',['Hello team','Hello, team',syntax],1,'Hello, team','This comma is inside the quotation marks, so it appears in Output.','这里的逗号在引号内，所以会显示。'),
 pred('Something missing between items','两项之间少了什么','club = "Chess"\nprint("Club:" club)',['Club: Chess','Club: club',syntax],2,'SyntaxError','There are two items, but there is no comma between them.','这里有两项，但中间缺少逗号。')
];

const a=[
 pick('Spot the name','找变量名','colour = "Blue"','Which part is the variable name?','哪部分是变量名？',['"Blue"','colour','='],1,'The name is to the left of =.','变量名在等号左边。',{hint:t('Find = first. Which word is on its left?','先找等号。左边是哪个词？')}),
 pick('Spot the value','找保存的值','animal = "Panda"','Which part is the value being stored?','保存的值是哪部分？',['animal','=','"Panda"'],2,'The value is on the right of =. Its quotes mark it as text.','值在等号右边，引号标明它是文字。',{hint:t('Which side of = holds what is being stored?','等号哪一边是要保存的内容？')}),
 pick('Assignment is not comparison','赋值不是比较','level = 4','What does = do here?','这里的等号有什么作用？',[t('Displays 4','显示 4'),t('Stores 4 under the name level','把 4 存到 level'),t('Adds 4 to level','给 level 加 4')],1,'This uses = to store 4. It does not display or add anything.','这里用等号保存 4，不会显示或相加。',{hint:t('Look for a print call. Is there one?','找找有没有 print 指令。')}),
 pick('Find the command that shows','找出显示内容的指令','badge = "Teal"\nprint(badge)','Which line makes text appear in Output?','哪一行让文字出现在输出区？',[t('Line 1 stores the value','第 1 行保存值'),t('Line 2 uses print()','第 2 行用 print()'),t('Neither line','两行都不显示')],1,'The first line stores Teal. The second line displays it.','第一行保存 Teal，第二行显示它。',{hint:t('Which line actually asks Python to display something?','哪一行明确要求 Python 显示内容？')}),
 pick('Find the speech marks','找引号','print("Ready!")','Which marks show where the text starts and ends?','哪对符号标出文字的开始和结束？',[t('Round brackets','圆括号'),t('Quotation marks','引号'),t('Exclamation mark','感叹号')],1,'The two straight quotation marks surround Ready!.','两个直引号包住 Ready!。',{hint:t('Look immediately before R and after the exclamation mark.','看 R 的前面和感叹号的后面。')}),
 pick('Inside the brackets','圆括号里面','print("Welcome")','What do the round brackets hold here?','这里的圆括号里放什么？',[t('What print() should show','print() 要显示的内容'),t('The name of the program','程序的名称'),t('The line number','行号')],0,'The item inside the brackets is given to print().','圆括号里的内容交给 print() 显示。',{hint:t('Trace from the opening bracket to its closing partner.','从左圆括号找到与它配对的右圆括号。')}),
 fill('The missing assignment sign','缺少的赋值符号','badge □ "Copper"','Type only the symbol that stores the value.','只输入用来保存值的符号。','=',[':',',','='],'Use = to store Copper under badge.','用 = 把 Copper 存到 badge。',{asset:'04-fill-with-a-symbol.png',hint:assign,wrong:{':':t('A colon is not an assignment sign. Look for =.','冒号不是赋值符号，找等号。'),',':t('A comma can separate items in print(); this line stores a value.','逗号可以分隔 print() 的项目；这一行要保存值。')}}),
 fill('Close the text','补上结束引号','print("Go!□)','Add the missing mark after Go!.','在 Go! 后补上缺少的符号。','"',[')',"'",'"'],'A double quote closes the opening double quote.','用右双引号与左双引号配对。',{hint:quote}),
 fill('Close the call','补上右圆括号','print("Good morning"□','The text is complete. What closes the call?','文字已经完整。用什么结束这条指令？',')',['"',')',':'],'The closing round bracket completes the print call.','右圆括号结束这条 print 指令。',{hint:close}),
 fill('Give the display command','补上显示指令','□("Ready")','Type the command name only.','只输入指令名称。','print',['store','Print','print'],'Python’s name for this function is print, all lowercase.','Python 中这个函数叫 print，字母全小写。',{hint:t('The command sends something to Output. Keep its spelling lowercase.','这个指令把内容送到输出区，名称要全小写。')}),
 fill('Find the value, not the word','显示变量的值，不是名字','shape = "Star"\nprint(□)','Fill the blank so the output is Star.','填空，使输出为 Star。','shape',['"shape"','shape','Star'],'Use shape without quotes to look up Star.','用不带引号的 shape 查找 Star。',{out:'Star',hint:lookup,wrong:{'"shape"':t('That would display the letters shape. Use the name as a lookup.','这会显示单词 shape。请用变量名查找值。')}}),
 fill('Keep the underscore','保留下划线','club_name = "Film"\nprint(□)','Type only the variable name that displays Film.','只输入能显示 Film 的变量名。','club_name',[],'The same name, including the underscore, must appear in both lines.','两行的变量名必须相同，包括下划线。',{out:'Film',hint:match}),
 order('Store before showing','先赋值，再显示',['print(mascot)','mascot = "Fox"'],[1,0],'Fox',...before,{asset:'05-parsons-order-and-check.png'}),
 order('Welcome, then open','先欢迎，再显示营业',['print("Open")','print("Welcome")'],[1,0],'Welcome\nOpen','Python runs these lines from top to bottom.','Python 从上往下执行。'),
 order('Send visitors to room 7','把访客带到 7 号房',['print(room)','room = 7'],[1,0],'7',...before),
 order('Yesterday, then today','先显示昨天，再显示今天',['badge = "Silver"','print(badge)','badge = "Gold"','print(badge)'],[2,1,0,3],'Gold\nSilver','Print the first value before replacing it.','先显示第一个值，再用新值替换它。'),
 order('Only show the updated desk','只显示更新后的状态',['desk = "Closed"','print(desk)','desk = "Open"'],[2,0,1],'Closed','The second assignment replaces the first before print runs.','运行 print 之前，第二次赋值替换第一次的值。'),
 order('Keep a copy of the first mascot','保留第一个吉祥物',['mascot = "Bee"','print(first)','mascot = "Owl"','first = mascot'],[2,3,0,1],'Owl','Copy the original value before updating mascot.','在更新 mascot 之前复制原来的值。'),
 debug('Make the quotes match','配对引号',"print(\"Hello!')",'Hello!','SyntaxError',[t('Add another (','再加一个 ('),t('Change the ending single quote to a double quote','把结尾的单引号改成双引号'),t('Replace the first quote with =','把第一个引号换成 =')],1,...quote,{hint:quote}),
 debug('Leave the quotes; fix the bracket','保留引号，修复括号','print("Open"','Open','SyntaxError',[t('Add a closing round bracket','加一个右圆括号'),t('Add another double quote','再加一个双引号'),t('Add a colon','加一个冒号')],0,...close,{hint:close}),
 debug('Check the spelling','检查拼写','prnit("Start")','Start','NameError',[t('Remove Start’s quotes','去掉 Start 的引号'),t('Change prnit to print','把 prnit 改成 print'),t('Change the brackets to quotes','把括号改成引号')],1,'Correct print so Python recognises the command.','把 print 拼对，Python 才能识别指令。',{hint:t('Read the command name from left to right.','从左到右读指令名。')}),
 debug('Make the names match','让两个名称一致','Team = "Owls"\nprint(team)','Owls','NameError',[t('Write "team" in print','在 print 中写 "team"'),t('Add a colon before team','在 team 前加冒号'),t('Use Team in print','在 print 中使用 Team')],2,...match,{hint:match}),
 debug('Move the assignment','移动赋值行','print(dest)\ndest = "Hall"','Hall','NameError',[t('Move the assignment above print','把赋值行移到 print 上方'),t('Put dest in quotation marks','给 dest 加引号'),t('Change = to a colon','把等号改为冒号')],0,...before,{hint:before}),
 debug('The code runs, but shows the name','程序能运行，却显示了名称','pet = "Otter"\nprint("pet")','Otter','pet',[t('Remove the quotes around pet in print','去掉 print 中 pet 的引号'),t('Remove the quotes around Otter','去掉 Otter 的引号'),t('Put a comma after pet','在 pet 后加逗号')],0,...lookup,{hint:lookup}),
 build('Light up the welcome sign','点亮欢迎招牌','Write one print() instruction to display Welcome!.','写一条 print() 指令，显示 Welcome!。','Welcome!','print("Welcome!")','Quotes keep the message as fixed text.','引号把消息标为固定文字。',{hint:t('Put the message in matching quotes inside print().','把消息放在 print() 的括号里，并加上配对的引号。')}),
 build('Show a badge colour','显示徽章颜色','Store Violet in a variable, then print the value.','把 Violet 存到变量中，再显示它的值。','Violet','colour = "Violet"\nprint(colour)','Store first, then look up the name.','先保存，再查找变量名。',{lookup:true,hint:lookup}),
 build('Send a room number','显示房间号','Store 21 as a number, then print the stored value.','把 21 作为数字保存，再显示保存的值。','21','room = 21\nprint(room)','21 is written without quotes when storing it as a number.','把 21 保存为数字时，不加引号。',{lookup:true,number:21,hint:t('Store the number on the right of =. Do not put quotation marks around it.','把数字放在等号右边，不要加引号。')}),
 build('Pick a mascot','选择吉祥物','Choose Owl, Fox or Bee. Store it and print the value.','选 Owl、Fox 或 Bee。保存后显示它的值。','Owl','mascot = "Owl"\nprint(mascot)','Any of the three values works when it is looked up.','只要通过变量查找，三个值都可以。',{lookup:true,accepted:['Owl','Fox','Bee'],hint:lookup,example:true}),
 build('Change a badge in two lines of output','显示改值前后的徽章','Use one variable. Print Bronze, change the value, then print Silver.','用一个变量。先显示 Bronze，改值后再显示 Silver。','Bronze\nSilver','badge = "Bronze"\nprint(badge)\nbadge = "Silver"\nprint(badge)','Change the stored value in between the print calls.','在两条 print 指令之间改变保存的值。',{lookup:true,reuse:true,hint:t('Check the order: store, show, replace, show.','检查顺序：保存、显示、替换、再显示。')}),
 build('Make a two-line badge','制作两行徽章','Store the club and the room separately. Display Film, then 6 on its own line.','分别保存社团和房间号。先显示 Film，下一行显示 6。','Film\n6','club = "Film"\nroom = 6\nprint(club)\nprint(room)','Each print call reads one variable and shows its value.','每条 print 指令查找一个变量并显示它的值。',{lookup:true,distinct:2,hint:t('Store two values first. Use a separate print instruction for each.','先保存两个值，每个值单独用一条 print 指令。')})
];

const b=[
 pick('Read the whole output line','读完整的输出行','project = "Kite"\nprint("Project:", project)','Which line appears in Output?','输出区会显示哪一行？',['Project: project','Project:, Kite','Project: Kite'],2,'The label is displayed as written, then Python looks up project.','标签原样显示，随后 Python 查找 project。',{hint:lookup}),
 pick('Keep the label fixed','保持标签不变','animal = "Bee"\nprint("Animal:", animal)','Which item changes if Bee becomes Ant?','如果 Bee 改成 Ant，哪一项会改变？',[t('The fixed label Animal:','固定标签 Animal:'),t('The value shown after the label','标签后显示的值'),t('Both items','两项都改变')],1,'Only the looked-up stored value changes.','只有通过变量查到的值会改变。',{hint:t('Which item in print is not quoted?','print 里的哪一项没有引号？')}),
 pick('Which comma can you see?','哪个逗号会显示？','animal = "Bee"\nprint("Hello,", animal)','What appears in Output?','输出区会显示什么？',['Hello, Bee','Hello Bee','Hello,, Bee'],0,'The comma inside quotes is text. The second comma separates items.','引号里的逗号是文字；第二个逗号分隔两项。',{hint:t('Look for which comma sits inside the quotation marks.','看哪个逗号在引号内。')}),
 pick('Change the room, not the message','改房间，不改标签','room = 8\nprint("Room:", room)','How can you show Room: 9 without editing print()?','怎样在不改 print() 的情况下显示 Room: 9？',['room: 9','room = 9','room = "Room: 9"'],1,'Use = to assign the new value. The colon is already part of the label.','用等号保存新值，冒号已经在标签里。',{hint:assign}),
 fill('Separate the two items','把两项分开','team = "Foxes"\nprint("Team:" □ team)','Choose the missing symbol. Keep the colon in its original place.','选择缺少的符号，保留原来的冒号位置。',',',[':',',','='],'The comma goes outside the quotes, between the label and name.','逗号放在引号外，分隔标签和变量名。',{out:'Team: Foxes',hint:sep,wrong:{':':colon,'=':assign}}),
 fill('Complete the lookup','补全变量查找','place = "Library"\nprint("Place:", □)','Make the second item show the stored place.','让第二项显示保存的地点。','place',['"place"','place','"Place:"'],'An unquoted place looks up Library.','不带引号的 place 会查找到 Library。',{out:'Place: Library',hint:lookup,wrong:{'"place"':t('Quotes would display place, not Library.','加引号会显示 place，而不是 Library。')}}),
 fill('Add the label, including its colon','补上带冒号的标签','pet = "Otter"\nprint(□, pet)','Type only the quoted label, including its colon.','只输入带引号的标签，包含冒号。','"Pet:"',[],'Keep Pet: inside matching quotes so it appears exactly.','把 Pet: 放在配对引号内，就会原样显示。',{out:'Pet: Otter',literal:true,hint:colon}),
 fill('Give print both items','给 print 两项内容','guest = "Ari"\nprint(□)','Type both items inside the brackets, including the separator.','输入括号里的两项，包含分隔符。','"Guest:", guest',[],'Quote the fixed label, then a comma, then the unquoted name.','给标签加引号，再写逗号，然后写不带引号的变量名。',{out:'Guest: Ari',snippet:true,hint:sep}),
 order('Make a room sign','制作房间标牌',['print("Room:", room)','room = 25'],[1,0],'Room: 25',...before),
 order('Show the club then the place','先显示社团，再显示地点',['print("Place:", place)','place = "Gym"','print("Club:", club)','club = "Dance"'],[3,1,2,0],'Club: Dance\nPlace: Gym','Store each value before reading it. Match the two output lines in order.','先保存再查找，每条输出按目标顺序排列。'),
 order('One sign before and after','显示改动前后的标牌',['room = 4','print("Room:", room)','room = 3','print("Room:", room)'],[2,1,0,3],'Room: 3\nRoom: 4','Show the old value before changing it.','先显示旧值，再改值。'),
 order('Keep the old room','保留原来的房间',['room = 15','print("Before:", old, "Now:", room)','old = room','room = 9'],[3,2,0,1],'Before: 9 Now: 15','Copy room before replacing it, then print both values.','先复制 room，再替换它，最后显示两个值。'),
 debug('Fix a missing separator','补上分隔符','game = "Tag"\nprint("Game:" game)','Game: Tag','SyntaxError',[t('Insert a comma after the closing quote','在右引号后插入逗号'),t('Insert a colon after the closing quote','在右引号后插入冒号'),t('Put game in quotes only','只给 game 加引号')],0,...sep,{hint:sep,wrong:{1:colon}}),
 debug('Move the comma outside the quotes','把逗号移出引号','team = "Lynx"\nprint("Team:," team)','Team: Lynx','SyntaxError',[t('Put another colon after the label','在标签后再放一个冒号'),t('Move the comma after the closing quote','把逗号移到右引号后'),t('Remove the colon but keep the comma inside','删去冒号，逗号留在引号内')],1,'The comma separates two items only when it sits outside the quotes.','逗号必须在引号外才能分隔两项。',{hint:sep}),
 debug('Keep quotes around the label only','只给标签保留引号','event = "Art"\nprint("Event:", "event")','Event: Art','Event: event',[t('Remove the quotes around Event:','去掉 Event: 的引号'),t('Replace the separator with a colon','把分隔逗号换成冒号'),t('Remove the quotes around the second item','去掉第二项的引号')],2,...lookup,{asset:'06-debug-with-choices.png',hint:lookup,wrong:{1:t('The comma already separates the two items. Compare the second item with the target.','逗号已经分隔两项。把第二项和目标比较。')}}),
 debug('Use one output line','在同一行显示','pet = "Fox"\nprint("Pet:")\nprint(pet)','Pet: Fox','Pet:\nFox',[t('Use print("Pet:", pet)','使用 print("Pet:", pet)'),t('Use print("Pet: pet")','使用 print("Pet: pet")'),t('Leave both print calls unchanged','两条 print 都不改')],0,'One print call can display two items on one line.','一条 print 指令可以把两项显示在同一行。',{hint:t('How many print calls are in the program now? Try one call with two items.','现在有几条 print？试着用一条显示两项。')}),
 build('Build room 12’s sign','制作 12 号房间标牌','Store 12 in a variable. Use one print() to show the label and its value.','把 12 存到变量中，用一条 print() 显示标签和值。','Room: 12','room = 12\nprint("Room:", room)','The colon belongs to the label. The comma separates the items.','冒号属于标签，逗号分隔两项。',{lookup:true,separator:true,asset:'07-build-a-visitor-pass.png',hint:sep}),
 build('Make a mascot badge','制作吉祥物徽章','Store the mascot and show Mascot: Fox on one line.','保存吉祥物，在同一行显示 Mascot: Fox。','Mascot: Fox','mascot = "Fox"\nprint("Mascot:", mascot)','Print the same stored name without quotes.','显示变量值时，变量名不要加引号。',{lookup:true,separator:true,hint:lookup}),
 build('Make a two-line visitor pass','制作两行访客证','Store the place and the room separately. Each line should show its label and the stored value.','分别保存地点和房间号。每一行都显示标签和对应的值。','Place: Gallery\nRoom: 5','place = "Gallery"\nroom = 5\nprint("Place:", place)\nprint("Room:", room)','Each label stays fixed; both values come from variables.','每个标签保持不变，两个值都来自变量。',{lookup:true,distinct:2,separator:true,hint:t('Use two print calls, with a quoted label and an unquoted name in each.','写两条 print，每条放带引号的标签和不带引号的变量名。')}),
 build('Move the club without rewriting print','不改 print，搬动社团','Build the pass. Then move the club to room 11 by editing one stored value only.','制作访客证，然后只改一个保存的值，把社团移动到 11 号房。','Club: Chess\nRoom: 9','club = "Chess"\nroom = 9\nprint("Club:", club)\nprint("Room:", room)','Keep both print lines unchanged and update the room assignment.','保留两条 print 指令，只改房间的赋值。',{lookup:true,distinct:2,separator:true,second:'Club: Chess\nRoom: 11',secondModel:'club = "Chess"\nroom = 11\nprint("Club:", club)\nprint("Room:", room)',hint:t('Compare the part that changes with the assignment for room.','把变化的部分与 room 的赋值行比较。')})
];

const extension=[
 order('Fast badge builder','快速制作徽章',['print("Badge:", badge)','badge = "Gold"'],[1,0],'Badge: Gold',...before),
 order('Two labelled lines','两行带标签的输出',['print("Room:", room)','room = 12','print("Team:", team)','team = "Owls"'],[3,1,2,0],'Team: Owls\nRoom: 12','The Team label appears first. Each name needs a value before it is used.','Team 标签先显示，每个变量都要先赋值。'),
 order('Word first, value second','先显示单词，再显示值',['print(club)','club = "Chess"','print("club")'],[1,2,0],'club\nChess','A quoted word is fixed; the unquoted name finds the stored value.','带引号的是固定文字，不带引号的变量名会查找值。',{orders:[[2,1,0]]}),
 order('Keep the zeros','保留开头的零',['print("Locker:", locker)','locker = "007"','locker = 7'],[1,0],'Locker: 007','Store 007 as text to keep the leading zeros. Leave the extra tile unused.','用文字保存 007，保留开头的零。不要用多余的代码块。'),
 order('Open then closed','先营业，再关闭',['status = "Closed"','print("Status:", status)','status = "Open"','print("Status:", status)'],[2,1,0,3],'Status: Open\nStatus: Closed','Print after each assignment.','每次赋值后都显示一次。'),
 order('Keep the first club name','保留第一个社团名称',['print("New:", club)','club = "Drama"','old = club','print("Old:", old)','club = "Film"'],[4,2,1,3,0],'Old: Film\nNew: Drama','Copy the original before updating the value.','先复制原来的值，再更新变量。'),
 order('Reuse the same name twice','重复使用同一个变量',['print("Badge:", club)','print("Welcome to", club)','club = "Chess"'],[2,1,0],'Welcome to Chess\nBadge: Chess','Use the same name in both print calls.','两条 print 都使用同一个变量名。'),
 order('A comma that appears','会显示的逗号',['print("Hello,", club)','print("Hello", club)','club = "Chess"'],[2,0],'Hello, Chess','Use the greeting with a comma inside its quotes.','选择引号内带逗号的问候语。'),
 order('A visitor pass with a distractor','有干扰项的访客证',['print("Name:", guest)','print("Room:", "room")','room = 14','guest = "Ari"','print("Room:", room)'],[3,2,0,4],'Name: Ari\nRoom: 14','Leave out the line that prints the word room.','不要用显示单词 room 的那条指令。'),
 order('Old and new on one line','同一行显示旧值和新值',['print("Old:", old, "New:", room)','room = 20','old = room','room = 6','print("Old:", "old", "New:", room)'],[3,2,1,0],'Old: 6 New: 20','The line reads both variable names. Each comma separates two items.','同一行查找两个变量，每个逗号分隔两项。')
];

const p1='badge = "Gold"\nprint(badge)';
const p2='club = "Chess"\nprint("club")\nprint(club)';
const p3='room = 12\nprint("Room:", room)';
const primm=[
 {title:t('Badge switch','切换徽章'),code:p1,out:'Gold',after:'Silver',edit:p1.replace('Gold','Silver'),ask:t('Change only the stored colour to Silver.','只把保存的颜色改成 Silver。'),
  predict:[['badge','Gold',none],1],why:t('print(badge) looks up Gold.','print(badge) 会查找 Gold。'),
  inspect:[t('Which line stores the colour?','哪一行保存颜色？'),[t('Line 1: the assignment','第 1 行：赋值'),t('Line 2: print(badge)','第 2 行：print(badge)')],0,t('The = in line 1 gives badge its value.','第 1 行的等号给 badge 存值。')],
  make:build('Make a mascot version','制作吉祥物版本','Store Otter under a variable name of your choice and show its value.','选一个变量名来保存 Otter，然后显示它的值。','Otter','mascot = "Otter"\nprint(mascot)',...lookup,{lookup:true})},
 {title:t('Word or value?','单词还是保存的值？'),code:p2,out:'club\nChess',after:'club\nRobotics',edit:p2.replace('Chess','Robotics'),ask:t('Change the stored club to Robotics. Keep both print lines.','把保存的社团改为 Robotics，保留两条 print。'),
  predict:[['Chess\nChess','club\nclub','club\nChess'],2],why:t('One call prints the word. The other looks up the value.','一条指令显示单词，另一条查找变量值。'),
  inspect:[t('Which line will change when you only edit the assigned value?','只改赋值时，哪一行输出会变？'),[t('First output line: club','第一行输出：club'),t('Second output line: Chess','第二行输出：Chess'),t('Both output lines','两行都变')],1,t('Only the unquoted name looks up the changing value.','只有不带引号的变量名会查找变化后的值。')],
  make:build('Make a team version','制作队名版本','Store Owls in team. Show the word team first, then Owls on a new line.','把 Owls 存到 team。先显示单词 team，再换行显示 Owls。','team\nOwls','team = "Owls"\nprint("team")\nprint(team)',...lookup,{lookup:true})},
 {title:t('One-line sign','单行标牌'),code:p3,out:'Room: 12',after:'Room: 18',edit:p3.replace('12','18'),ask:t('Change only the room number to 18. Keep the print line.','只把房间号改为 18，保留 print 指令。'),
  predict:[['Room: room','Room:, 12','Room: 12'],2],why:t('The colon is part of the label; the comma separates the label from the stored value.','冒号是标签文字，逗号分隔标签和保存的值。'),
  inspect:[t('Which mark separates the two items in print()?','哪个符号分隔 print() 中的两项？'),['=',':',','],2,t('The comma after the closing quote is the separator.','右引号之后的逗号是分隔符。')],
  make:build('Make a place sign','制作地点标牌','Store Lab and show Place: Lab on the same line.','保存 Lab，在同一行显示 Place: Lab。','Place: Lab','place = "Lab"\nprint("Place:", place)',...sep,{lookup:true,separator:true})}
];

[
 [a,18,[
  'print("Hello!")','print("Open")','print("Start")','Team = "Owls"\nprint(Team)',
  'dest = "Hall"\nprint(dest)','pet = "Otter"\nprint(pet)'
 ]],
 [b,12,[
  'game = "Tag"\nprint("Game:", game)','team = "Lynx"\nprint("Team:", team)',
  'event = "Art"\nprint("Event:", event)','pet = "Fox"\nprint("Pet:", pet)'
 ]]
].forEach(([items,start,fixes])=>fixes.forEach((src,i)=>{items[start+i].fix=src;}));
window.BADGE_NEXT={t,neutral,standard,lookup,sep,colon,assign,starter,a,b,extension,primm};
})();
