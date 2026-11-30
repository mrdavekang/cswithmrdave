// Every item is available in Practice shelf; stars belong to the timed classroom route.
const banks={type:'Typing studio|打字练习',mc:'Choose and explain|选择与理解',gap:'Fill the gap|补全代码',order:'Put code in order|排列代码',build:'Build a program|编写程序'};
const cards=[];
function card(kind,title,extras){let n=1+cards.filter(x=>x.kind===kind).length;cards.push({id:kind+n,kind,n,title,...extras})}
const typing=[
['Light the sign|点亮招牌','print("Open")','Open','Copy the brackets and the pair of quotes. The quotes do not appear on the sign.|照着输入括号和一对引号。引号本身不会出现在招牌上。'],
['Name your club|给社团命名','club = "Chess"\nprint(club)','Chess','Press Enter after Chess’s closing quote. Start print at the left edge on line 2.|在 Chess 的右引号后按回车。第二行从最左边开始写 print。'],
['A number on the door|门上的数字','room = 12\nprint(room)','12','Store a number without quotes. Print the name, not the word “room”.|数字不用加引号。打印变量的值，不是单词 room。'],
['A name with two words|两个单词的变量名','club_name = "Art"\nprint(club_name)','Art','Use an underscore in both copies of the name.|变量名两处都要写下划线。'],
['Keep the space|保留空格','event = "Game Day"\nprint(event)','Game Day','The space inside the quotes belongs to the value.|引号内的空格也是值的一部分。'],
['Print the label|打印标签','club = "Film"\nprint("club")\nprint(club)','club\nFilm','Compare the two print lines. Only one looks up a variable.|比较两个 print：只有一行会查找变量。'],
['Move the meeting|更改地点','room = "Hall"\nroom = "Lab"\nprint(room)','Lab','Assign the name twice. The last value is the one you see.|给同一变量赋值两次。显示的是最后一次保存的值。'],
['Two announcements|两条通知','day = "Friday"\nprint("Meet on")\nprint(day)','Meet on\nFriday','Each print starts a new output line.|每个 print 的输出各占一行。'],
['Pass the badge|传递徽章','leader = "Kai"\nhost = leader\nprint(host)','Kai','No quotes around leader on line 2: copy its value.|第二行的 leader 不加引号：复制的是它的值。'],
['One-line invitation|一行邀请','club = "Robotics"\nprint("Join", club)','Join Robotics','The comma gives print two things to show, separated by a space.|逗号把两个要显示的内容分开。输出中间会有空格。']];
typing.forEach(([t,model,target,hint])=>card('type',t,{model,target,hint}));
const mc=[
['What appears on the sign?|招牌上会显示什么？','club = "Film"\nprint(club)',['club','Film','"Film"'],1,'Without quotes, club is a name. Python finds the value Film and prints it without quote marks.|club 没加引号，是变量名。Python 找到值 Film，输出时不显示引号。'],
['Which line stores a value?|哪一行保存了一个值？','',['team = "Owls"','print("Owls")','print(team)'],0,'The equals sign stores the value on its right under the name on its left. print only displays something.|等号把右边的值存到左边的变量名下。print 只负责显示。'],
['Which mark is missing?|缺少哪个符号？','print("Welcome"',['=','_',')'],2,'The string already has two quotes. The opening bracket still needs a closing bracket.|文字已有一对引号。左括号还需要右括号配对。'],
['Which name works in Python?|哪个变量名可以使用？','',['club name','club_name','2club'],1,'An underscore can join words in a name. Spaces split words and a name cannot start with a digit.|下划线能连接单词。变量名不能有空格，也不能以数字开头。'],
['Which value is shown last?|最后显示哪个值？','day = "Tue"\nday = "Fri"\nprint(day)',['Tue','day','Fri'],2,'Read down the page. The second assignment replaces Tue before print runs.|从上往下读。运行 print 前，第二次赋值已把 Tue 换成 Fri。'],
['Why does this show club?|为什么显示 club？','club = "Art"\nprint("club")',['Quotes mean exact text|引号表示原样文字','The variable is empty|变量为空','Art is a command|Art 是命令'],0,'Between quotes, club is just four letters. Remove the quotes to look up the name.|引号中的 club 只是四个字母。去掉引号才会查找变量。'],
['Choose the matching name.|选择相同的变量名。','Team = "Foxes"',['print(team)','print(TEAM)','print(Team)'],2,'Uppercase and lowercase matter. Only Team matches the stored name exactly.|大小写有区别，只有 Team 与变量名完全一致。'],
['What appears first?|先显示什么？','print("Ready")\nprint("Go")',['Go','Ready','Ready Go'],1,'Python runs the top print first. Each print puts its text on a separate line.|Python 先运行上面的 print，每个 print 各输出一行。'],
['Which line stores the number seven?|哪行存入数字七？','',['seats = 7','seats = "seven"','print(7)'],0,'7 is a number; "seven" is text. print(7) shows a number without naming it.|7 是数字，"seven" 是文字。print(7) 显示数字，但不为它命名。'],
['Which edit changes the sign to Music?|怎样让招牌显示 Music？','club = "Art"\nprint(club)',['Rename print|更改 print 的名字','Replace Art with Music|把 Art 换成 Music','Delete line 1|删除第一行'],1,'Change the stored value, not the print instruction. The display then uses the new value.|改保存的值，不改 print。显示的就是新值。'],
['Which line prints two values together?|哪一行把两个值显示在同一行？','club = "Art"\nday = "Fri"',['print("club day")','print(clubday)','print(club, day)'],2,'A comma separates the two names inside one print. Python inserts a space in the output.|在同一个 print 里用逗号分开变量名，输出时中间有空格。'],
['Why does this fail?|为什么运行失败？','print(mascot)\nmascot = "Bee"',['The lookup happens too early|查找变量时还没赋值','Bee is too short|Bee 太短了','print needs quotes every time|print 总要加引号'],0,'Python needs a value for mascot when it reaches the first line. Store it first.|执行第一行时还没有 mascot 的值。应先赋值。'],
['What does copy store?|copy 保存什么？','club = "Art"\ncopy = club\nclub = "Film"\nprint(copy)',['Film','Art','club'],1,'copy received Art on line 2. Changing club afterwards does not change copy.|第二行把 Art 存入 copy。之后改 club 不会改变 copy。'],
['Which line has matching quotes?|哪一行的引号是配对的？','',[ `print("Hi')`,`print('Hi")`,`print('Hi')`],2,'Open and close text with the same kind of quote. Single or double quotes both work when paired.|文字两端必须使用同一种引号，成对的单引号或双引号都可以。'],
['What appears if you only assign?|只赋值会显示什么？','badge = "Gold"',['Nothing yet|暂时没有输出','badge','Gold'],0,'Storing a value and displaying it are different jobs. Add print(badge) to see Gold.|保存和显示是两回事。添加 print(badge) 才能看到 Gold。']];
mc.forEach(([t,code,choices,key,why])=>card('mc',t,{code,choices,key,why}));
const gaps=[
['Display the value Art.|显示值 Art。','club = "Art"\n___(club)',['print'],'Use the display command in lowercase.|用小写的显示命令。'],
['Store the day.|保存日期。','day ___ "Fri"',['='],'Put the assignment symbol between the name and the value.|在变量名和值之间写赋值符号。'],
['Look up the team name.|查找队名。','team = "Owls"\nprint(___)',['team'],'Use the variable name without quotes, not the value.|使用不带引号的变量名，不是值本身。'],
['Close the command.|补全命令。','print("Open"___',[')'],'Pair the opening round bracket with a closing one.|给左圆括号配上右圆括号。'],
['Finish the text.|补全文字。','club = "Music___',['"'],'Match the double quote at the start of the word.|与单词开头的双引号配对。'],
['Display the number 12.|显示数字 12。','room = ___\nprint(room)',['12'],'Type the number, not its name in words.|输入数字本身，不是拼写。'],
['Match the capital letter.|注意大写字母。','Day = "Wed"\nprint(___)',['Day'],'The variable starts with a capital D.|变量的首字母是大写 D。'],
['Print a label and a value.|显示标签和值。','room = 4\nprint("Room" ___ room)',[','],'A comma separates items in one print command.|同一个 print 的各项之间用逗号分隔。'],
['Copy a stored value.|复制一个已保存的值。','mascot = "Owl"\nbadge = ___\nprint(badge)',['mascot'],'Look up the original name. Quotes would copy its letters instead.|使用原变量名。加引号则会复制字母本身。'],
['Change the same variable.|修改同一个变量。','club = "Art"\n___ = "Film"\nprint(club)',['club'],'Assign Film to the same name if the last line should show Film.|若最后一行要显示 Film，就给原来的变量重新赋值。']];
gaps.forEach(([t,code,keys,why])=>card('gap',t,{code,keys,why}));
const orders=[
['Welcome sign|欢迎招牌',['club = "Art"','print(club)'],'Art'],
['Door number|门牌号',['room = 8','print("Room")','print(room)'],'Room\n8'],
['Before and after|更改前后',['day = "Mon"','print(day)','day = "Fri"','print(day)'],'Mon\nFri'],
['Team introduction|介绍队伍',['team = "Foxes"','print("Meet")','print(team)'],'Meet\nFoxes'],
['Copy the badge|复制徽章',['colour = "Gold"','badge = colour','print(badge)'],'Gold'],
['Move the club|更换场地',['room = "Lab"','print(room)','room = "Hall"','print(room)'],'Lab\nHall'],
['Countdown board|倒计时牌',['print("Ready")','print("Set")','print("Go")'],'Ready\nSet\nGo'],
['One-line ticket|单行门票',['seat = 4','print("Seat", seat)','print("Enjoy!")'],'Seat 4\nEnjoy!'],
['Keep the old name|保留旧名称',['club = "Art"','old = club','club = "Film"','print(old, club)'],'Art Film'],
['Double announcement|双重通知',['host = "Kai"','print(host)','host = "Mei"','print("Next", host)'],'Kai\nNext Mei']];
orders.forEach(([t,lines,target])=>card('order',t,{lines,target}));
card('build','Design a club sign|设计社团招牌',{goal:'Choose a club. Store its name in a variable and print that variable. Change the name and run again: does your sign update?|自选社团，把名称存入变量并打印该变量。换一个名称再次运行：招牌更新了吗？',example:'Chess',hint:'Try a name like club on both lines. Only the club’s actual name belongs in quotes.|两行使用同一个变量名，例如 club。只有社团的实际名称加引号。'});
card('build','Make a two-line invitation|制作两行邀请',{goal:'Store a club and a meeting day in two different variables. Show the club on line 1 of Output and the day on line 2.|用两个不同的变量保存社团和活动日。输出第一行显示社团，第二行显示活动日。',example:'Art\nFriday',hint:'Store both values first. Use two print commands, one for each variable.|先保存两个值，再用两条 print 分别打印两个变量。'});
card('build','Announce a room change|发布换教室通知',{goal:'Store a room, then print it. Give the same variable a different room and print it again. The board should show the old and new rooms in order.|保存教室并打印。给同一变量换一个新教室，再次打印。公告应先显示旧教室，再显示新教室。',example:'Hall\nLab',hint:'Read from the top. The first print must happen before you replace the value.|从上往下读。先打印旧值，再给变量赋新值。'});

