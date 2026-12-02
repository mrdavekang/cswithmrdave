window.BADGE_DATA = {
  "quiz": [
    {
      "type": "mcq",
      "en": "Which line stores Coral under the name colour?",
      "zh": "哪一行把 Coral 存到变量 colour 中？",
      "qcode": "",
      "choices": [
        "print(\"Coral\")",
        "colour = \"Coral\"",
        "print(colour)"
      ],
      "key": 1,
      "why": "Assignment stores the value; print displays it.",
      "whyZh": "赋值保存值；print 显示值。"
    },
    {
      "type": "mcq",
      "en": "Which part is the variable name?",
      "zh": "哪一部分是变量名？",
      "qcode": "club_name = \"Film Club\"",
      "choices": [
        "\"Film Club\"",
        "=",
        "club_name"
      ],
      "key": 2,
      "why": "The name is to the left of =.",
      "whyZh": "变量名在等号左边。"
    },
    {
      "type": "mcq",
      "en": "What appears when this is the only line?",
      "zh": "只有这一行时，会显示什么？",
      "qcode": "room = 12",
      "choices": [
        "No output / 无输出",
        "12",
        "room"
      ],
      "key": 0,
      "why": "This stores a number but does not display it.",
      "whyZh": "这一行保存数字，但不会显示。"
    },
    {
      "type": "mcq",
      "en": "Which marks show where the text starts and ends?",
      "zh": "哪些符号标出文字的开始和结束？",
      "qcode": "print(\"Open!\")",
      "choices": [
        "Round brackets / 圆括号",
        "Quotation marks / 引号",
        "Exclamation mark / 感叹号"
      ],
      "key": 1,
      "why": "The inner quotes surround the text.",
      "whyZh": "里面的一对引号包住文字。"
    },
    {
      "type": "mcq",
      "en": "Which line stores the number eight, not text?",
      "zh": "哪一行保存数字 8，而不是文字？",
      "qcode": "",
      "choices": [
        "seats = \"8\"",
        "print(8)",
        "seats = 8"
      ],
      "key": 2,
      "why": "Write a number without quotes.",
      "whyZh": "把 8 当作数字时，不加引号。"
    },
    {
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "mascot = \"Bee\"\nprint(mascot)",
      "choices": [
        "Bee",
        "mascot",
        "\"Bee\""
      ],
      "key": 0,
      "why": "Without quotes, Python looks up the stored value.",
      "whyZh": "没有引号，Python 会查找已保存的值。"
    },
    {
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "club = \"Art\"\nprint(\"club\")",
      "choices": [
        "Art",
        "club",
        "No output / 无输出"
      ],
      "key": 1,
      "why": "The quotes keep club as literal text.",
      "whyZh": "有引号时，club 是原样显示的文字。"
    },
    {
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "desk = \"Open\"\ndesk = \"Closed\"\nprint(desk)",
      "choices": [
        "Open",
        "Open Closed",
        "Closed"
      ],
      "key": 2,
      "why": "The second assignment replaces the value before print.",
      "whyZh": "执行 print 前，第二次赋值已替换原来的值。"
    },
    {
      "type": "mcq",
      "en": "How does Python show these messages?",
      "zh": "Python 会怎样显示两条消息？",
      "qcode": "print(\"Game\")\nprint(\"On\")",
      "choices": [
        "Game, then On on the next line / 分两行",
        "Game On on one line / 在同一行",
        "On first, then Game / On 在前"
      ],
      "key": 0,
      "why": "Each print call here starts a new line.",
      "whyZh": "这里每条 print 都从新的一行开始。"
    },
    {
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "locker = \"007\"\nprint(\"Locker:\", locker)",
      "choices": [
        "Locker: 7",
        "Locker: 007",
        "Locker:, 007"
      ],
      "key": 1,
      "why": "007 is text. The comma separates the items but is not displayed.",
      "whyZh": "007 是文字；逗号分开两项，本身不显示。"
    },
    {
      "type": "mcq",
      "en": "Which line repairs the code?",
      "zh": "哪一行正确修复了代码？",
      "qcode": "print(\"Welcome!'",
      "choices": [
        "print(\"Welcome!)",
        "print(\"Welcome!\"))",
        "print(\"Welcome!\")"
      ],
      "key": 2,
      "why": "Use matching quotes and one closing bracket.",
      "whyZh": "配对引号，再加一个右圆括号。"
    },
    {
      "type": "mcq",
      "en": "Which line looks up the same variable?",
      "zh": "哪一行查找的是同一个变量？",
      "qcode": "Team = \"Lynx\"",
      "choices": [
        "print(Team)",
        "print(team)",
        "print(\"Team\")"
      ],
      "key": 0,
      "why": "The capital T must match. Do not quote the lookup.",
      "whyZh": "大写 T 必须一致；查找变量时不加引号。"
    },
    {
      "type": "mcq",
      "en": "Which symbol belongs in the box to display Badge: Silver?",
      "zh": "要显示 Badge: Silver，方框应填哪个符号？",
      "qcode": "badge = \"Silver\"\nprint(\"Badge:\" □ badge)",
      "choices": [
        "=",
        ",",
        "\""
      ],
      "key": 1,
      "why": "A comma separates the label and variable.",
      "whyZh": "逗号分隔固定标签和变量。"
    },
    {
      "type": "mcq",
      "en": "Which edit shows Room: 18 without changing print?",
      "zh": "如何显示 Room: 18，又不改 print 行？",
      "qcode": "room = 12\nprint(\"Room:\", room)",
      "choices": [
        "Replace room inside print / 改 print 中的 room",
        "Change the label / 改标签",
        "Set room = 18 / 改为 room = 18"
      ],
      "key": 2,
      "why": "Change the stored value; print looks up the new one.",
      "whyZh": "改保存的值，print 会查找新值。"
    },
    {
      "type": "mcq",
      "en": "What changes if you swap these two lines?",
      "zh": "交换这两行，结果会怎样？",
      "qcode": "print(\"Welcome\")\nprint(\"Badge desk\")",
      "choices": [
        "Badge desk appears first / Badge desk 先显示",
        "Both appear on one line / 两句显示在同一行",
        "No output / 无输出"
      ],
      "key": 0,
      "why": "Python runs these lines from top to bottom.",
      "whyZh": "Python 从上到下执行这些行。"
    }
  ],
  "starter": [
    {
      "type": "mcq",
      "en": "What does this line do?",
      "zh": "这一行有什么作用？",
      "qcode": "team = \"Owls\"",
      "choices": [
        "Displays Owls / 显示 Owls",
        "Stores Owls under team / 把 Owls 存到 team",
        "Checks if these are equal / 检查是否相等"
      ],
      "key": 1,
      "why": "The right side is the value, the left is its name. No print instruction appears.",
      "whyZh": "右边是值，左边是名字；没有 print 指令。"
    },
    {
      "type": "mcq",
      "en": "What does this program display?",
      "zh": "程序会显示什么？",
      "qcode": "team = \"Owls\"\nprint(\"team\")",
      "choices": [
        "Owls",
        "No output / 无输出",
        "team"
      ],
      "key": 2,
      "why": "Quotes make team exact text; no quotes would mean a lookup.",
      "whyZh": "有引号就原样显示 team；没有引号才查找变量。"
    },
    {
      "type": "mcq",
      "en": "Which symbol is missing at the end?",
      "zh": "末尾缺少哪个符号？",
      "qcode": "print(\"Ready!\"",
      "choices": [
        ")",
        "\"",
        "="
      ],
      "key": 0,
      "why": "The quotes match already. Find the partner of the round bracket.",
      "whyZh": "引号已经配对；找左圆括号的配对符号。"
    }
  ],
  "a": [
    {
      "title": "The badge that says nothing",
      "read": "A badge printer is waiting for its first job. The line below gives Python something to remember, but it does not ask for anything to appear. A blank Output panel can mean the program worked exactly as written.",
      "readZh": "徽章打印机收到了要保存的内容，却还没收到显示指令。先预测，再运行；输出区空白不一定是出错。",
      "code": "badge = \"Gold\"",
      "task": "Predict: will you see Gold, badge, or no output? Run the line. Then add print(badge) on a new line and run again.",
      "taskZh": "先预测运行结果。再另起一行加上 print(badge)，比较两次的输出。",
      "type": "predict",
      "i": 1,
      "group": "a"
    },
    {
      "title": "Read the equal sign",
      "read": "Read an assignment from the value back to the name: take the value on the right and store it under the name on the left. The equal sign gives an instruction here; it is not asking a maths question.",
      "readZh": "在赋值语句中，把等号右边的值存到左边的变量名下。这里的等号不是在问“两边相等吗？”",
      "code": "team = \"Owls\"",
      "task": "Point to the name and the value. Fill the gaps aloud: “Store ___ under the name ___.” Then change only the value to Foxes.",
      "taskZh": "指出变量名和值，口头补全“把___存到___这个名字下”，再只把值改为 Foxes。",
      "type": "fill",
      "prompt": "Which symbol stores the value?",
      "promptZh": "哪个符号保存值？",
      "scaffold": "team □ \"Owls\"",
      "answer": "=",
      "choices": [
        "=",
        ")",
        "\""
      ],
      "why": "Start on the right: what should be stored? Its name is on the left.",
      "whyZh": "先看右边保存什么，再看左边的名字。",
      "i": 2,
      "group": "a"
    },
    {
      "title": "Run is not print",
      "read": "Run tells Python to carry out the lines in the editor. The print command tells Python to show a value in the Output panel. The printer on your desk has nothing to do with it, and the code stays in the editor.",
      "readZh": "Run 运行编辑器里的代码；print 把内容显示在输出区，并不会使用真正的打印机。",
      "code": "print(\"Open!\")",
      "task": "Before pressing Run, say what should appear in Output. Change the exclamation mark to a question mark and test again.",
      "taskZh": "先预测输出，再按 Run。把感叹号改成问号，重新运行。",
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "mascot = \"Bee\"\nprint(mascot)",
      "choices": [
        "Bee",
        "mascot",
        "\"Bee\""
      ],
      "key": 0,
      "why": "Without quotes, Python looks up the stored value.",
      "whyZh": "没有引号，Python 会查找已保存的值。",
      "i": 3,
      "group": "a"
    },
    {
      "title": "What are speech marks?",
      "read": "Speech marks and quotation marks are two names for the same marks. In Python, they tell you where a piece of text begins and ends. Spaces and punctuation inside them belong to the message; the outside quotes are not displayed.",
      "readZh": "“Speech marks”和“quotation marks”都指引号。引号内的空格和标点属于文字，两端的引号不显示。",
      "code": "print(\"Game on!\")",
      "task": "Which characters appear on screen? Add a second exclamation mark inside the quotes. Run again and check which marks you actually see.",
      "taskZh": "哪些字符会显示？在引号内再加一个感叹号，运行后检查。",
      "type": "mcq",
      "en": "Which marks show where the text starts and ends?",
      "zh": "哪些符号标出文字的开始和结束？",
      "qcode": "print(\"Open!\")",
      "choices": [
        "Round brackets / 圆括号",
        "Quotation marks / 引号",
        "Exclamation mark / 感叹号"
      ],
      "key": 1,
      "why": "The inner quotes surround the text.",
      "whyZh": "里面的一对引号包住文字。",
      "i": 4,
      "group": "a"
    },
    {
      "title": "Same letters, different jobs",
      "read": "Two lines can contain the letters b, a, d, g and e, yet show different things. Quotes ask for those exact letters. Without quotes, Python treats badge as a name and looks up the value stored under it.",
      "readZh": "同样是 badge，有引号就显示这几个字母；没有引号，就去查这个变量保存的值。",
      "code": "badge = \"Gold\"\nprint(\"badge\")\nprint(badge)",
      "task": "Predict both output lines. Change Gold to Silver and run again. Which line changed, and which one stayed the same?",
      "taskZh": "预测两行输出。把 Gold 改为 Silver，重新运行：哪一行变了，哪一行没变？",
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "club = \"Art\"\nprint(\"club\")",
      "choices": [
        "Art",
        "club",
        "No output / 无输出"
      ],
      "key": 1,
      "why": "The quotes keep club as literal text.",
      "whyZh": "有引号时，club 是原样显示的文字。",
      "i": 5,
      "group": "a"
    },
    {
      "title": "Match the pair",
      "read": "You can put text between two single quotes or between two double quotes. Python needs to recognise the end of the text, so the closing quote must match the opening one. Switching styles halfway leaves the message unfinished.",
      "readZh": "单引号和双引号都可以包住文字，但同一段文字两端的引号必须配对。",
      "code": "print(\"Join us!')",
      "task": "Repair one quote so the sign displays Join us! Then try the other matching pair. Does the output change?",
      "taskZh": "只改一个引号，让招牌显示 Join us!。再改用另一对引号，看看输出是否改变。",
      "type": "fill",
      "prompt": "Match the opening quote.",
      "promptZh": "与左边的引号配对。",
      "scaffold": "print(\"Join us!□)",
      "answer": "\"",
      "choices": [
        "\"",
        ")",
        "'"
      ],
      "why": "Find the mark before Join. Close the text with the same kind of quote.",
      "whyZh": "看 Join 前面的引号，用同样的引号结束文字。",
      "i": 6,
      "group": "a"
    },
    {
      "title": "Close the brackets",
      "read": "Look at a print instruction from the outside in. The round brackets hold what you give to print. Quotes mark the text itself. A program can have both quotes in the right places and still be missing a bracket.",
      "readZh": "圆括号括住交给 print 的内容，引号标出文字。即使引号配对，也可能缺少右括号。",
      "code": "print(\"Ready\"",
      "task": "Read the starter without running it. Type only the missing character at the end, then run it. Keep both quotes.",
      "taskZh": "先读代码，只在末尾补一个字符，再运行。不要删掉引号。",
      "type": "fill",
      "prompt": "Both quotes are present. Close the round bracket.",
      "promptZh": "引号已配对。补上右圆括号。",
      "scaffold": "print(\"Ready\"□",
      "answer": ")",
      "choices": [
        "\"",
        "=",
        ")"
      ],
      "why": "Look for the partner of the opening bracket after print.",
      "whyZh": "找 print 后左圆括号的配对符号。",
      "i": 7,
      "group": "a"
    },
    {
      "title": "Which way does the value travel?",
      "read": "Imagine labelling a drawer. The variable name is the label Python will recognise later; the text you want to keep goes inside. To print the contents of that drawer, use its name rather than writing the same text again.",
      "readZh": "变量名好比抽屉上的标签，右侧的值好比抽屉里的物品。想取出内容，就用变量名。",
      "code": "colour = \"Blue\"\nprint(colour)",
      "task": "Change only the stored text to Red. Before you run it, point to the line that stores and the line that displays.",
      "taskZh": "只把保存的文字改为 Red。运行前指出：哪一行负责保存？哪一行负责显示？",
      "type": "fill",
      "prompt": "Use a lookup so the output changes when the colour changes.",
      "promptZh": "用变量名，使保存的颜色改变时输出也改变。",
      "scaffold": "colour = \"Blue\"\nprint(□)",
      "answer": "colour",
      "choices": [
        "\"colour\"",
        "colour",
        "\"Blue\""
      ],
      "why": "Use the exact name on the left of =, with no quotes.",
      "whyZh": "使用等号左边完全相同的名字，不加引号。",
      "i": 8,
      "group": "a"
    },
    {
      "title": "A space belongs to the message",
      "read": "The badge desk has space for two words on one line. Python keeps a space that sits between words inside quotes. It will not guess that you wanted two words if you typed them joined together in the message.",
      "readZh": "引号内的空格会保留下来。若两个英文单词连在一起，Python 不会自动把它们分开。",
      "code": "message = \"GameDay\"\nprint(message)",
      "task": "Make the output read Game Day by adding one character. Leave the print line alone.",
      "taskZh": "只加一个字符，把输出改为 Game Day。不要改 print 那一行。",
      "type": "code",
      "tests": [],
      "need": [
        "assign",
        "lookup"
      ],
      "target": "Game Day",
      "model": "message = \"Game Day\"\nprint(message)",
      "seed": "message = \"GameDay\"\nprint(message)",
      "i": 9,
      "group": "a"
    },
    {
      "title": "Room number or room code?",
      "read": "A room number can be stored as a number without quotes. A locker code is different: its first zero may be part of the label. Quotation marks let you keep all the characters of a code exactly as you want them displayed.",
      "readZh": "房间号可以作为数字保存。柜子编号开头的零也是编号的一部分，所以用引号把它作为文字保存。",
      "code": "room = 7\nlocker = \"007\"\nprint(room)\nprint(locker)",
      "task": "Predict both lines. Make the room number 8 and the locker code 008. Check that the locker still shows three characters.",
      "taskZh": "预测两行输出。把房间号改为 8，把储物柜编号改为 008，检查编号仍有三位。",
      "type": "mcq",
      "en": "Which line stores the number eight, not text?",
      "zh": "哪一行保存数字 8，而不是文字？",
      "qcode": "",
      "choices": [
        "seats = \"8\"",
        "print(8)",
        "seats = 8"
      ],
      "key": 2,
      "why": "Write a number without quotes.",
      "whyZh": "把 8 当作数字时，不加引号。",
      "i": 10,
      "group": "a"
    },
    {
      "title": "Python notices capitals",
      "read": "You may read Team and team as the same English word. Python does not: capital and lowercase letters make different names. Before changing a value, check whether the print line uses the name that was actually given a value.",
      "readZh": "Python 区分大小写。先比较赋值行与打印行中的变量名，再决定需要改哪个字母。",
      "code": "team = \"Foxes\"\nprint(Team)",
      "task": "Keep the first line. Change one letter on the second line so the program displays Foxes.",
      "taskZh": "保留第一行，只改第二行的一个字母，让程序显示 Foxes。",
      "type": "mcq",
      "en": "Which line looks up the same variable?",
      "zh": "哪一行查找的是同一个变量？",
      "qcode": "Team = \"Lynx\"",
      "choices": [
        "print(Team)",
        "print(team)",
        "print(\"Team\")"
      ],
      "key": 0,
      "why": "The capital T must match. Do not quote the lookup.",
      "whyZh": "大写 T 必须一致；查找变量时不加引号。",
      "i": 11,
      "group": "a"
    },
    {
      "title": "Name a two-word idea",
      "read": "It is useful to give a variable a name that reminds you what it stores. A space is fine inside a text value, but it cannot join words in a variable name. An underscore can join those words instead.",
      "readZh": "变量名可以说明用途。文字值中可以有空格，但变量名中的两个单词要用下划线连接，不能用空格。",
      "code": "club_name = \"Art Club\"\nprint(club name)",
      "task": "Repair the name in the print line. Keep the space between Art and Club in the output.",
      "taskZh": "改正打印行中的变量名，但要保留输出 Art Club 中间的空格。",
      "type": "fill",
      "prompt": "Match the variable name on the first line.",
      "promptZh": "填入与第一行相同的变量名。",
      "scaffold": "club_name = \"Art Club\"\nprint(□)",
      "answer": "club_name",
      "choices": [],
      "why": "A name can use an underscore, but not a space.",
      "whyZh": "变量名可以用下划线，不能用空格。",
      "i": 12,
      "group": "a"
    },
    {
      "title": "One label, one changing value",
      "read": "On a team badge, the word Team stays the same even when the team changes. A comma lets print show a fixed piece of text and a stored value together. It normally puts one space between those two items.",
      "readZh": "逗号可以让 print 在同一行显示固定文字和变量值，默认会在两者之间加一个空格。",
      "code": "team = \"Owls\"\nprint(\"Team:\", team)",
      "task": "Predict the whole line, including the space. Change Owls to Lynx. Can you get Team: Lynx without changing the second line?",
      "taskZh": "预测整行输出，包括空格。只把 Owls 改为 Lynx，看看是否显示 Team: Lynx。",
      "type": "fill",
      "prompt": "Separate the label and the looked-up value.",
      "promptZh": "分隔固定标签和变量值。",
      "scaffold": "team = \"Owls\"\nprint(\"Team:\" □ team)",
      "answer": ",",
      "choices": [
        ",",
        "\"",
        "="
      ],
      "why": "The label is already quoted. Separate the two items.",
      "whyZh": "标签已有引号；还需要分隔两项。",
      "i": 13,
      "group": "a"
    },
    {
      "title": "What is an argument?",
      "read": "An argument is something you give to a function when you use it. In a print instruction, the arguments are the items you want it to show. A comma between two items separates the arguments; it is not printed between them.",
      "readZh": "调用函数时交给它的内容叫实参（argument）。这里逗号分隔两项，本身不会被打印。",
      "code": "colour = \"Red\"\nprint(\"Colour:\", colour)",
      "task": "Point to the two arguments inside print. Run the code. What appears between the colon and Red: a comma, a space or nothing?",
      "taskZh": "指出 print 圆括号里的两个实参。运行后观察：冒号和 Red 之间是什么？",
      "type": "mcq",
      "en": "What appears between the colon and Red?",
      "zh": "冒号和 Red 之间会显示什么？",
      "qcode": "colour = \"Red\"\nprint(\"Colour:\", colour)",
      "choices": [
        "A comma / 逗号",
        "A space / 空格",
        "Nothing / 什么都没有"
      ],
      "key": 1,
      "why": "The comma separates items; print puts a space between them here.",
      "whyZh": "逗号分隔实参；此处 print 在两项之间显示空格。",
      "i": 14,
      "group": "a"
    },
    {
      "title": "The sign has two lines",
      "read": "Imagine the output as a noticeboard that Python fills from top to bottom. Each of these print instructions starts its own line. The order comes from the order of the instructions in the editor, not from the words being printed.",
      "readZh": "Python 按照代码从上到下执行。这里每个 print 各输出一行，输出顺序由指令的位置决定。",
      "code": "print(\"Welcome\")\nprint(\"Badge desk\")",
      "task": "Predict the first line. Swap the two instructions and run again. Which word or phrase is now at the top?",
      "taskZh": "先预测第一行，再交换两条指令的位置并运行。最上面变成了什么？",
      "type": "parsons",
      "prompt": "Make Badge desk show first and Welcome show second.",
      "promptZh": "先显示 Badge desk，再显示 Welcome。",
      "lines": [
        "print(\"Welcome\")",
        "print(\"Badge desk\")"
      ],
      "order": [
        1,
        0
      ],
      "why": "The top print runs first. Each one makes its own line.",
      "whyZh": "最上面的 print 先执行，每条各输出一行。",
      "i": 15,
      "group": "a"
    },
    {
      "title": "Print twice or print together?",
      "read": "Two separate print instructions normally give you two output lines. Giving two items to one print instruction keeps them on one line instead. Choose the version that suits the space available on the badge rather than changing the words.",
      "readZh": "两条 print 通常输出两行；把两项放进同一条 print 里就能显示在同一行。",
      "code": "print(\"Blue\")\nprint(\"Owls\")",
      "task": "Replace the two lines with one print call using a comma. The output must be Blue Owls on one line.",
      "taskZh": "用一条含逗号的 print 替换这两行，让 Blue Owls 显示在同一行。",
      "type": "fill",
      "prompt": "Put both words on the same output line.",
      "promptZh": "让两个词显示在同一行。",
      "scaffold": "print(\"Blue\" □ \"Owls\")",
      "answer": ",",
      "choices": [],
      "why": "Use one print call and separate the two items.",
      "whyZh": "用一条 print，把两项分开。",
      "i": 16,
      "group": "a"
    },
    {
      "title": "Which value wins?",
      "read": "The badge colour changes just before the desk opens. Giving the same variable another value replaces the value Python will find the next time it looks up that name. Follow the lines in order and pause when you reach print.",
      "readZh": "同一个变量再次赋值后，下一次查到的就是新值。按顺序读，读到 print 时再判断输出。",
      "code": "badge = \"Bronze\"\nbadge = \"Silver\"\nprint(badge)",
      "task": "Choose the output: Bronze, Silver, or both? Run to check. Move the print line between the two assignments and predict again.",
      "taskZh": "先选 Bronze、Silver 或两者都有，再运行。把打印行移到两次赋值之间，重新预测。",
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "desk = \"Open\"\ndesk = \"Closed\"\nprint(desk)",
      "choices": [
        "Open",
        "Open Closed",
        "Closed"
      ],
      "key": 2,
      "why": "The second assignment replaces the value before print.",
      "whyZh": "执行 print 前，第二次赋值已替换原来的值。",
      "i": 17,
      "group": "a"
    },
    {
      "title": "Yesterday’s sign does not change",
      "read": "Once a line has appeared in Output, a later assignment does not go back and rewrite that line. To show an updated value as well, the program needs to print again after the change has taken place.",
      "readZh": "已经输出的那一行不会被后面的赋值改写。若要显示更新后的值，还要再打印一次。",
      "code": "room = \"Hall\"\nprint(room)\nroom = \"Lab\"",
      "task": "Run the starter. Add one line at the end so visitors can see the old room first and the new room underneath.",
      "taskZh": "先运行，再在末尾加一行。让旧地点显示在上，新地点显示在下。",
      "type": "parsons",
      "prompt": "Show the old location Hall and then the new location Lab.",
      "promptZh": "先显示旧地点 Hall，再显示新地点 Lab。",
      "lines": [
        "room = \"Lab\"",
        "print(room)",
        "room = \"Hall\"",
        "print(room)"
      ],
      "order": [
        2,
        1,
        0,
        3
      ],
      "why": "Store Hall before the first print, then Lab before the second.",
      "whyZh": "先存 Hall 再打印；然后存 Lab，再打印。",
      "i": 18,
      "group": "a"
    },
    {
      "title": "A name used too soon",
      "read": "When Python reaches a name inside print, it needs to know what value that name holds at that moment. It does not first search through the lines below for a value you are going to store later.",
      "readZh": "执行到 print 时，变量必须已经有值。Python 不会先到后面的代码里找将来才会保存的值。",
      "code": "print(mascot)\nmascot = \"Bee\"",
      "task": "These two lines belong in a fresh program. Keep every character, but move one line so Bee appears without an error.",
      "taskZh": "从空白程序开始，保留所有字符，只移动一行，让程序正常显示 Bee。",
      "type": "parsons",
      "prompt": "Give mascot a value before Python looks it up.",
      "promptZh": "先给 mascot 赋值，再查找它。",
      "lines": [
        "print(mascot)",
        "mascot = \"Bee\""
      ],
      "order": [
        1,
        0
      ],
      "why": "The name needs a value when Python reaches print.",
      "whyZh": "执行 print 时，变量必须已经有值。",
      "i": 19,
      "group": "a"
    },
    {
      "title": "Save a copy before an edit",
      "read": "The desk keeps a record of the first team name before it is changed. When you assign one name to another, the new name receives the current value. Changing the original name afterwards does not change the text already copied.",
      "readZh": "把一个变量赋给另一个变量时，复制的是当时的值。之后给原变量赋新值，不会把已复制的文字一并改掉。",
      "code": "team = \"Owls\"\nfirst = team\nteam = \"Foxes\"\nprint(first, team)",
      "task": "Predict the two words in order. Then move first = team below the change to Foxes. Run it and explain the difference to yourself.",
      "taskZh": "预测两个单词的先后顺序。把 first = team 移到改名为 Foxes 的下一行，运行并比较。",
      "type": "parsons",
      "prompt": "Save the old name, update the team, then print both.",
      "promptZh": "先保存旧名，再更新队名，然后打印两者。",
      "lines": [
        "team = \"Foxes\"",
        "print(first, team)",
        "team = \"Owls\"",
        "first = team"
      ],
      "order": [
        2,
        3,
        0,
        1
      ],
      "why": "Copy the first value before the second assignment to team.",
      "whyZh": "在给 team 第二次赋值之前，先复制旧值。",
      "i": 20,
      "group": "a"
    }
  ],
  "b": [
    {
      "title": "Switch on the desk",
      "read": "You have one line on a tiny welcome screen. The visitors should see an announcement, not the Python instruction that produced it. Decide which characters are part of the message and which marks Python needs around the message in your code.",
      "readZh": "小屏幕只显示一句欢迎语，而不是代码。想想哪些字符属于消息，哪些符号只属于 Python 代码。",
      "task": "Write one print instruction to match the output. Then change only open to closed and run it again.",
      "taskZh": "写一条 print 指令得到示例输出。只把 open 改成 closed，再运行一次。",
      "target": "Badge desk open!",
      "model": "print(\"Badge desk open!\")",
      "type": "code",
      "tests": [
        [
          "Badge desk closed!",
          "Change the message to say closed.",
          "把消息改成 closed。"
        ]
      ],
      "need": [],
      "i": 1,
      "group": "b"
    },
    {
      "title": "Make a reusable badge",
      "read": "Today the badge is Gold, but another visitor may choose a different colour. If you store the colour once, the line that displays it can stay exactly the same. Your second run is how you will prove that your badge is reusable.",
      "readZh": "把徽章颜色保存一次，再用变量名显示。第二次运行时只改颜色，不改打印行，就能检验程序是否可以重复使用。",
      "task": "Store Gold in badge. Print the variable on the next line. Change only its stored value to Silver and run again.",
      "taskZh": "把 Gold 存入 badge，下一行打印该变量。然后只把值改为 Silver，再运行。",
      "target": "Gold",
      "model": "badge = \"Gold\"\nprint(badge)",
      "type": "code",
      "tests": [
        [
          "Silver",
          "Change only the stored value to Silver.",
          "只把保存的值改成 Silver。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "seed": "badge = \"Gold\"\n",
      "i": 2,
      "group": "b"
    },
    {
      "title": "Keep the name together",
      "read": "The new club has a two-word name. The visitors should see the space between the words, but the variable name in the editor must stay in one piece. The name you choose for a variable does not need to appear on the sign.",
      "readZh": "社团名称的两个单词之间要留空格，编辑器里的变量名则必须连在一起。招牌上不用显示变量名。",
      "task": "Store Moon Makers in club_name and display it using the variable. Rename the club to Game Crew without touching print.",
      "taskZh": "把 Moon Makers 存入 club_name 并用变量打印。只改存储的值，把社团改名为 Game Crew。",
      "target": "Moon Makers",
      "model": "club_name = \"Moon Makers\"\nprint(club_name)",
      "type": "fill",
      "prompt": "Write the name with an underscore.",
      "promptZh": "填入带下划线的变量名。",
      "scaffold": "club_name = \"Moon Makers\"\nprint(□)",
      "answer": "club_name",
      "choices": [],
      "why": "Match the name to the left of =, not the text.",
      "whyZh": "匹配等号左边的名字，不是文字。",
      "i": 3,
      "group": "b"
    },
    {
      "title": "Send visitors to a room",
      "read": "The badge desk moves around the school. This sign only needs to show the room number, so there is no need to store words with it. Use a number as the value and let the print line look it up.",
      "readZh": "这块招牌只需要显示房间号。把房间号作为数字保存，再让打印行通过变量名读出它。",
      "task": "Store the number 12 without quotes in room and display it. Move the desk to room 18 by changing that number only.",
      "taskZh": "把数字 12 存入 room，不加引号，然后打印。只改数字，把地点换到 18 号房间。",
      "target": "12",
      "model": "room = 12\nprint(room)",
      "type": "code",
      "tests": [
        [
          "18",
          "Move the desk to room 18.",
          "把地点改到 18 号房。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "i": 4,
      "group": "b"
    },
    {
      "title": "Add a team label",
      "read": "A visitor should be able to tell whether Falcons is a club, a team or a colour. Keep a short label on the badge and place the team name beside it. Only the team name should need editing for the next visitor.",
      "readZh": "固定标签告诉读者 Falcons 是队名。下位访客可能换队，但标签应该不用改。",
      "task": "Store Falcons in team. Use one print call with a label and the variable. Change the team to Otters; keep the label and spacing.",
      "taskZh": "把 Falcons 存入 team。用一条 print 同时显示标签和变量。把队名改成 Otters，保持标签和间距。",
      "target": "Team: Falcons",
      "model": "team = \"Falcons\"\nprint(\"Team:\", team)",
      "type": "code",
      "tests": [
        [
          "Team: Otters",
          "Change only the team name to Otters.",
          "只把队名改成 Otters。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "i": 5,
      "group": "b"
    },
    {
      "title": "Print the label and the value",
      "read": "The badge technician wants to show beginners why quotes matter. The first output line must show the actual word badge. The second must show the colour saved under that name. The two lines look similar in the editor but have different jobs.",
      "readZh": "第一行要显示单词 badge 本身，第二行要显示 badge 保存的颜色。这两行看起来相似，作用却不同。",
      "task": "Store Teal in badge. Write two print lines. Change Teal to Coral and check that only the second output line changes.",
      "taskZh": "把 Teal 存入 badge，写两条打印指令。将值换成 Coral，检查只有第二行输出改变。",
      "target": "badge\nTeal",
      "model": "badge = \"Teal\"\nprint(\"badge\")\nprint(badge)",
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "club = \"Art\"\nprint(\"club\")",
      "choices": [
        "Art",
        "club",
        "No output / 无输出"
      ],
      "key": 1,
      "why": "The quotes keep club as literal text.",
      "whyZh": "有引号时，club 是原样显示的文字。",
      "i": 6,
      "group": "b"
    },
    {
      "title": "Preserve the locker code",
      "read": "The last three characters on a locker pass are a code, not a number for doing sums. A code can start with zero. The visitor needs to see every character because locker 007 has a label with three places on it.",
      "readZh": "储物柜编号是代码，不是用来计算的数。开头的零也要显示，所以这三个字符都要保留。",
      "task": "Store 007 as text in locker. Print a label and the code on one line. Change the code to 042 and check its length.",
      "taskZh": "把 007 作为文字存入 locker，在同一行显示标签和编号。改为 042 后检查是否仍有三个字符。",
      "target": "Locker: 007",
      "model": "locker = \"007\"\nprint(\"Locker:\", locker)",
      "type": "mcq",
      "en": "What appears?",
      "zh": "输出是什么？",
      "qcode": "locker = \"007\"\nprint(\"Locker:\", locker)",
      "choices": [
        "Locker: 7",
        "Locker: 007",
        "Locker:, 007"
      ],
      "key": 1,
      "why": "007 is text. The comma separates the items but is not displayed.",
      "whyZh": "007 是文字；逗号分开两项，本身不显示。",
      "i": 7,
      "group": "b"
    },
    {
      "title": "Save the visitor’s first badge",
      "read": "One visitor arrives with a Bronze badge and leaves with Silver. We want both moments in the record, not just the colour they leave with. Think about when each display instruction must run compared with the line that changes the colour.",
      "readZh": "访客进来时是 Bronze，离开时是 Silver。两次状态都要显示，关键是把打印指令放在正确的位置。",
      "task": "Use just one variable, badge. Give it two values in turn and print after each assignment. Do not write either colour directly inside print.",
      "taskZh": "只用 badge 一个变量，先后赋两个值，每次赋值后打印。不要在 print 中直接写颜色。",
      "target": "Bronze\nSilver",
      "model": "badge = \"Bronze\"\nprint(badge)\nbadge = \"Silver\"\nprint(badge)",
      "type": "parsons",
      "prompt": "Show Bronze and then Silver using one variable.",
      "promptZh": "用一个变量先显示 Bronze，再显示 Silver。",
      "lines": [
        "badge = \"Silver\"",
        "print(badge)",
        "badge = \"Bronze\"",
        "print(badge)"
      ],
      "order": [
        2,
        1,
        0,
        3
      ],
      "why": "Print once before and once after changing the value.",
      "whyZh": "改值前后各打印一次。",
      "i": 8,
      "group": "b"
    },
    {
      "title": "Make a club door pass",
      "read": "Someone holding your pass should know which club to visit and which room to find. Keep the club name and room number as separate values. Changing the meeting room should not change the club name or the order of the display.",
      "readZh": "通行证要说明社团和房间。用两个变量分别保存，改房间时不要影响社团名称或输出顺序。",
      "task": "Use club and room to match the two lines. Then move Robotics to room 9 by changing one stored value.",
      "taskZh": "用 club 和 room 两个变量做出示例。只改一个值，把 Robotics 移到 9 号房间。",
      "target": "Club: Robotics\nRoom: 14",
      "model": "club = \"Robotics\"\nroom = 14\nprint(\"Club:\", club)\nprint(\"Room:\", room)",
      "type": "code",
      "tests": [
        [
          "Club: Robotics\nRoom: 9",
          "Move the same club to room 9.",
          "保持原社团，搬到 9 号房。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "i": 9,
      "group": "b"
    },
    {
      "title": "Put two saved words together",
      "read": "At a sports day, the colour and the mascot can change independently. The badge has room for one line only. Give each piece of information its own variable, then decide how to display both values without joining the words by hand.",
      "readZh": "运动会徽章的颜色和吉祥物可以分别改变，但徽章只有一行。用两个变量分别保存，再一起显示。",
      "task": "Store Blue in colour and Owls in mascot. Display both variables in one print call. Change only the mascot to Bears.",
      "taskZh": "把 Blue 和 Owls 分别存入 colour 和 mascot，用一条 print 显示两者。然后只把吉祥物改为 Bears。",
      "target": "Blue Owls",
      "model": "colour = \"Blue\"\nmascot = \"Owls\"\nprint(colour, mascot)",
      "type": "fill",
      "prompt": "Separate the names to display them on one line.",
      "promptZh": "分隔两个变量名，让它们显示在同一行。",
      "scaffold": "colour = \"Blue\"\nmascot = \"Owls\"\nprint(colour □ mascot)",
      "answer": ",",
      "choices": [],
      "why": "One print call can display two items separated by a comma.",
      "whyZh": "一条 print 可以显示两项，用逗号分隔。",
      "i": 10,
      "group": "b"
    },
    {
      "title": "One edit, two signs",
      "read": "The club name appears at the welcome desk and on a little badge below it. If somebody renames the club, you do not want to hunt for the old name in two messages. Make both displays use the same stored value.",
      "readZh": "同一个社团名要出现在两行里。让两处都读取同一个变量，改名时就不必分别修改两行文字。",
      "task": "Store Art once. Match the two output lines using that variable twice. Rename the club to Film by editing only one line of code.",
      "taskZh": "Art 只保存一次，两行都使用同一变量。只改一行代码，把两处的社团名都改为 Film。",
      "target": "Welcome to Art\nBadge: Art",
      "model": "club = \"Art\"\nprint(\"Welcome to\", club)\nprint(\"Badge:\", club)",
      "type": "code",
      "tests": [
        [
          "Welcome to Film\nBadge: Film",
          "Rename the club to Film in one edit.",
          "只改一处，把社团名换成 Film。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "i": 11,
      "group": "b"
    },
    {
      "title": "Remember the old team",
      "read": "The event organiser wants a record of a team name before and after a rename. Printing the same current name twice will not do that. Keep the original text under a second name before you change the first one.",
      "readZh": "改队名之前要保留旧名。更新原变量前，先把当时的值复制给另一个变量。",
      "task": "Store Comets in team, copy its value into old_team, then change team to Rockets. Print both labelled lines after the change.",
      "taskZh": "把 Comets 存入 team，再复制到 old_team，然后把 team 改为 Rockets。最后打印两行带标签的结果。",
      "target": "Before: Comets\nNow: Rockets",
      "model": "team = \"Comets\"\nold_team = team\nteam = \"Rockets\"\nprint(\"Before:\", old_team)\nprint(\"Now:\", team)",
      "type": "parsons",
      "prompt": "Keep the old name, rename the team, then print Before and Now.",
      "promptZh": "保留旧队名，再改队名，最后打印 Before 和 Now。",
      "lines": [
        "team = \"Rockets\"",
        "print(\"Now:\", team)",
        "team = \"Comets\"",
        "old_team = team",
        "print(\"Before:\", old_team)"
      ],
      "order": [
        2,
        3,
        0,
        4,
        1
      ],
      "why": "Copy Comets first. Both print calls come after the change.",
      "whyZh": "先复制 Comets；改名后再执行两条 print。",
      "i": 12,
      "group": "b"
    },
    {
      "title": "Frame a tiny sign",
      "read": "A strip of symbols can act as the top and bottom edges of a tiny sign. If both edges come from one stored value, you can restyle the frame in a single edit. The message between the edges should stay untouched.",
      "readZh": "用同一变量保存上下边框，这样只改一处就能换边框，中间消息不受影响。",
      "task": "Store three equals signs as text in border and store Open in message. Print a framed sign. Replace the border value with three stars; check both edges.",
      "taskZh": "把三个等号作为文字存入 border，把 Open 存入 message。打印带边框的招牌，再把边框换成三个星号。",
      "target": "===\nOpen\n===",
      "model": "border = \"===\"\nmessage = \"Open\"\nprint(border)\nprint(message)\nprint(border)",
      "type": "code",
      "tests": [
        [
          "***\nOpen\n***",
          "Change only the border value to three stars.",
          "只把边框改成三个星号。"
        ]
      ],
      "need": [
        "assign",
        "lookup"
      ],
      "preserve": true,
      "i": 13,
      "group": "b"
    },
    {
      "title": "Make an apostrophe survive",
      "read": "The visitor wants the badge to say Captain's Club, including the apostrophe. An apostrophe looks like a single quote, but here it belongs to the name. Choose outer quotation marks that let Python tell the text and its boundaries apart.",
      "readZh": "Captain's Club 中的撇号是名字的一部分。选择合适的外层引号，让 Python 分清哪里是文字，哪里是边界。",
      "task": "Store Captain's Club in club and print it with the label Club:. Keep the apostrophe on screen but not the outer quotes.",
      "taskZh": "把 Captain's Club 存入 club，加上 Club: 标签打印。撇号应保留，外层引号不显示。",
      "target": "Club: Captain's Club",
      "model": "club = \"Captain's Club\"\nprint(\"Club:\", club)",
      "type": "mcq",
      "en": "Which assignment keeps the apostrophe in the name?",
      "zh": "哪一条赋值能保留名称中的撇号？",
      "qcode": "",
      "choices": [
        "club = \"Captain's Club\"",
        "club = 'Captain's Club'",
        "club = Captain's Club"
      ],
      "key": 0,
      "why": "Double quotes can enclose text containing a single apostrophe.",
      "whyZh": "外层双引号可以包住含有撇号的文字。",
      "i": 14,
      "group": "b"
    },
    {
      "title": "Design a pass somebody else could use",
      "read": "A useful badge program is easy to personalise. Choose a gaming, sport or art pass. Someone else should be able to change the title and meeting place without touching your display instructions. The example shows the layout, not the theme you must pick.",
      "readZh": "选择游戏、运动或美术主题。别人只改保存的标题和地点，就应该能制作自己的通行证。示例只规定排版，不限制主题。",
      "task": "From a blank editor, use two variables and two labelled output lines. Run it, change just the place, and run again. Check that only the second line changes.",
      "taskZh": "从空白编辑器开始，用两个变量输出两行带标签的文字。运行后只改地点，再运行，检查只有第二行变化。",
      "target": "",
      "model": "title = \"Pixel Crew\"\nplace = \"Lab\"\nprint(\"Pass:\", title)\nprint(\"Place:\", place)",
      "type": "code",
      "tests": [],
      "need": [
        "assign",
        "lookup"
      ],
      "creative": true,
      "twoRuns": true,
      "preserve": true,
      "i": 15,
      "group": "b"
    }
  ],
  "x": [
    {
      "title": "The pop-up club kiosk",
      "read": "Your pop-up club runs in two rooms during the day. Visitors need a morning ticket and an afternoon ticket. The club name stays the same on both, so the program should remember it once. Only the room changes between the two tickets.",
      "readZh": "快闪社团上午和下午在不同房间。社团名只保存一次，两张票都用它；只在两张票之间更新房间号。",
      "requires": "Builds 05 and 08: print a label with a value, then reassign a variable. / 会打印标签和变量值，也会给变量重新赋值。",
      "task": "Write a program with one club variable and one room variable. Print the morning ticket, change the room, then print the afternoon ticket. Test by renaming the club once.",
      "taskZh": "用 club 和 room 两个变量先打印上午的票，再改房间、打印下午的票。最后只改一次社团名，检查两张票。",
      "target": "Morning: Film 12\nAfternoon: Film 18",
      "model": "club = \"Film\"\nroom = 12\nprint(\"Morning:\", club, room)\nroom = 18\nprint(\"Afternoon:\", club, room)",
      "type": "code",
      "need": [
        "assign",
        "lookup"
      ],
      "i": 1,
      "group": "x"
    },
    {
      "title": "Guest list with a souvenir",
      "read": "At a game convention, visitors choose a new display name, but their souvenir must keep their original name. Both lines are printed after the rename. Copying the value at the right moment matters more than the order of the two print instructions.",
      "readZh": "玩家可以改昵称，但纪念品要保留旧名。两行都在改名后打印，关键是何时复制旧名。",
      "requires": "Build 12: copy a value to a second variable before updating the first. / 会在更新原变量前把值复制到另一个变量。",
      "task": "Store Nova, copy it, and rename the player to Echo. Only then print both labels. Change the original starting value to Moss and check that only the souvenir changes.",
      "taskZh": "先保存 Nova、复制旧名，再把玩家改名为 Echo，之后才打印两行。把起始值换成 Moss，检查只有纪念品名字变化。",
      "target": "Player: Echo\nSouvenir: Nova",
      "model": "player = \"Nova\"\nsouvenir = player\nplayer = \"Echo\"\nprint(\"Player:\", player)\nprint(\"Souvenir:\", souvenir)",
      "type": "code",
      "need": [
        "assign",
        "lookup"
      ],
      "i": 2,
      "group": "x"
    },
    {
      "title": "Swap two team badges",
      "read": "Two teams picked up each other’s badges. You need to swap the stored values, but changing one name too soon can lose the value you still need. Imagine holding one badge in a spare hand while you move the other one across.",
      "readZh": "两队拿错了徽章。交换变量值时，先用一个临时变量“拿住”其中一个值，否则可能会丢失它。",
      "requires": "Cards 1.20 and 2.12: copy a value and trace the order of assignments. / 会复制变量值，并能按顺序追踪赋值。",
      "task": "Start with left = \"Owls\" and right = \"Bears\". Use a third variable to swap them. After setup, do not type the team names again. Print both labels.",
      "taskZh": "让 left 从 Owls 开始、right 从 Bears 开始，用第三个变量交换。不再输入两个队名，最后打印左右标签。",
      "target": "Left: Bears\nRight: Owls",
      "model": "left = \"Owls\"\nright = \"Bears\"\nspare = left\nleft = right\nright = spare\nprint(\"Left:\", left)\nprint(\"Right:\", right)",
      "type": "code",
      "need": [
        "assign",
        "lookup"
      ],
      "i": 3,
      "group": "x"
    },
    {
      "title": "A badge inside a speech bubble",
      "read": "Your comic club wants a mascot to speak on the badge. This time the quotation marks around the spoken word must actually appear in Output. Marks used only to tell Python where a string begins and ends will not appear there.",
      "readZh": "漫画社要在输出里显示角色说话时的双引号。仅用来标出字符串边界的外层引号不会显示。",
      "requires": "Cards 1.06 and 2.14: use one kind of quote as text inside the other. / 能用一种外层引号包住另一种需要显示的引号。",
      "task": "Store the mascot and its spoken word separately. Include the visible double quotes in the stored speech. Use both variables in one print call. Then make the mascot say \"Go!\" instead.",
      "taskZh": "分别保存吉祥物名字和台词，把需要显示的双引号也放进台词里。用一条 print 显示。然后只改台词，让它说 \"Go!\"。",
      "target": "Pip says \"Hello!\"",
      "model": "mascot = \"Pip\"\nspeech = '\"Hello!\"'\nprint(mascot, \"says\", speech)",
      "type": "code",
      "need": [
        "assign",
        "lookup"
      ],
      "i": 4,
      "group": "x"
    },
    {
      "title": "Mini badge shop: sold out!",
      "read": "Your badge shop needs a sign that records two moments: when it opens and when the last badge is gone. You have room for one program. Store the shop name once, update its status, and reuse one border design around the whole display.",
      "readZh": "招牌要记录开店和售罄两个时刻。店名只存一次，状态在中途更新，上下边框使用同一个变量。",
      "requires": "Builds 08, 11 and 13: update a value, reuse a name and print a frame. / 会更新变量值、重复使用变量名并打印边框。",
      "task": "Use shop, status and border. Print the four-line example in one run. Rename the shop and change the border style without editing any print line. Both copies of each must update.",
      "taskZh": "用 shop、status 和 border，一次运行输出四行。只改店名和边框变量，不改打印行，检查两处店名和两条边框都变化。",
      "target": "***\nPixel Shop - Open\nPixel Shop - Sold out\n***",
      "model": "shop = \"Pixel Shop\"\nstatus = \"Open\"\nborder = \"***\"\nprint(border)\nprint(shop, \"-\", status)\nstatus = \"Sold out\"\nprint(shop, \"-\", status)\nprint(border)",
      "type": "code",
      "need": [
        "assign",
        "lookup"
      ],
      "i": 5,
      "group": "x"
    }
  ],
  "typing1": [
    "badge",
    "badge =",
    "\"Gold\"",
    "'Silver'",
    "badge = \"Gold\"",
    "print()",
    "print(\"Go!\")",
    "print(badge)",
    "club_name = \"Art Club\"",
    "print(\"Badge:\", badge)"
  ],
  "typing2": [
    "print(\"Welcome!\")",
    "club = \"Chess\"\nprint(club)",
    "room = 12\nprint(room)",
    "print(\"Badge desk\")\nprint(\"Open\")",
    "club_name = \"Game Crew\"\nprint(club_name)",
    "team = \"Owls\"\nprint(\"Team:\", team)",
    "locker = \"007\"\nprint(\"Locker:\", locker)",
    "badge = \"Teal\"\nprint(\"badge\")\nprint(badge)",
    "badge = \"Bronze\"\nprint(badge)\nbadge = \"Silver\"\nprint(badge)",
    "club = \"Art\"\nprint(\"Welcome to\", club)\nprint(\"Badge:\", club)"
  ]
};
