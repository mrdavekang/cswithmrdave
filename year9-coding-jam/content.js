export const theme = ["Make someone’s day a little better.", "让别人的一天更美好。"];
export const wagba = [
  "We are getting better at turning our own ideas into apps people can use.",
  "我们正在学习把自己的想法做成别人能用的应用。",
];
export const stages = [
  {
    id: "start",
    label: ["Start", "开始"],
    title: ["Design your own app", "设计你自己的应用"],
    min: 3,
  },
  {
    id: "watch",
    label: ["WAGOLL", "作品示范"],
    title: ["Try a working app", "体验一个能运行的应用"],
    min: 3,
  },
  {
    id: "choose",
    label: ["Choose", "选创意"],
    title: ["Choose your project", "选择你的项目"],
    min: 3,
  },
  {
    id: "build",
    label: ["Build", "制作"],
    title: ["Main Task 1 · Make it work", "主任务一 · 做出能用的初版"],
    min: 18,
  },
  {
    id: "test",
    label: ["Pit stop", "试用"],
    title: ["Learning Pit Stop · Hand it over", "学习检查站 · 请同学试用"],
    min: 3,
  },
  {
    id: "improve",
    label: ["Improve", "改进"],
    title: ["Main Task 2 · Make one change", "主任务二 · 改进同一个作品"],
    min: 10,
  },
  {
    id: "present",
    label: ["Desk demo", "桌边展示"],
    title: ["Show Mr Dave at your desk", "在座位上向老师演示"],
    min: 15,
  },
  {
    id: "finish",
    label: ["Submit", "提交"],
    title: ["Submit and pack up", "提交并收拾好物品"],
    min: 5,
  },
];
export const toolsList = {
  HTML: {
    name: "HTML website",
    steps: [
      ["Open the club website editor on the Build page. Edit, run and save your own .html file there.", "打开制作页上的社团网站编辑器，在那里修改、运行并保存自己的 .html 文件。"],
    ],
  },
  MakeCode: {
    url: "https://makecode.microbit.org/",
    name: "MakeCode",
    steps: [
      [
        "Open MakeCode for micro:bit. Choose New Project, or Import to open a downloaded .mkcd model.",
        "打开 micro:bit 的 MakeCode。选 New Project 新建，或点 Import 导入下载的 .mkcd。",
      ],
      [
        "Use the virtual board on the left. Click A or B just as you would on the real board.",
        "用左侧的模拟器，点 A 或 B 就能试用。",
      ],
    ],
  },
  Scratch: {
    url: "https://scratch.mit.edu/projects/editor/",
    name: "Scratch",
    steps: [
      [
        "Open the Scratch editor. Start a fresh project or use File → Load from your computer to open a downloaded .sb3.",
        "打开 Scratch。新建作品，或用 File → Load from your computer 导入下载的 .sb3。",
      ],
      [
        "Click the green flag, then click your sprite. Use File → Save to your computer to keep your version.",
        "点绿旗，再点角色。用 File → Save to your computer 保存自己的版本。",
      ],
    ],
  },
  MIT: {
    url: "https://ai2.appinventor.mit.edu/",
    name: "MIT App Inventor",
    steps: [
      [
        "Use your school-approved MIT login. Open your existing project or Projects → Import project (.aia) from my computer.",
        "用学校认可的方式登录 MIT。打开现有项目，或用 Projects → Import project (.aia) from my computer 导入。",
      ],
      [
        "Use your usual working test setup in class. If school devices cannot connect, try the classroom preview and choose a tool you can run to build your own version.",
        "用你平常能连接的课堂设备测试。如果连接失败，先试课堂预览，再选择可以运行的工具制作自己的版本。",
      ],
    ],
  },
  Python: {
    url: "https://editor.raspberrypi.org/en/projects",
    name: "Python",
    steps: [
      [
        "Open your usual Python editor or the Raspberry Pi Code Editor. Start a Python project.",
        "打开常用的 Python 编辑器或树莓派代码编辑器，新建 Python 项目。",
      ],
      [
        "Open the .py model in a desktop editor, or copy its text into main.py online. Select Run and type in the output panel.",
        "用桌面编辑器打开 .py，或把代码复制到在线编辑器的 main.py。点 Run，在输出区输入。",
      ],
    ],
  },
  Other: {
    name: "Another tool",
    steps: [
      [
        "Open a tool you already know. Start a project you can run on this device.",
        "打开一个你熟悉的工具，新建一个可以在此设备上运行的项目。",
      ],
      [
        "Choose one control and one result. Run your project after the first change.",
        "选一种操作和一个结果。做出第一个改动就运行试试。",
      ],
    ],
  },
};
export const ids = ["draw", "kit", "tour", "dots", "game"];
export const projects = {
  draw: {
    name: ["What shall I draw?", "我该画什么？"],
    short: ["A drawing idea at the press of a button.", "按一下就有绘画灵感。"],
    tool: "MakeCode",
    model: "drawing-first.mkcd",
    endModel: "drawing-replay.mkcd",
    credit: "Micro:bit Educational Foundation · Activity Picker",
    source: "https://microbit.org/projects/make-it-code-it/activity-picker/",
    original: "https://makecode.microbit.org/#pub:_3mmA7TW7RK53",
    originCta: ["Try Activity Picker", "试试活动选择器"],
    sourceAlt: [
      "The real MakeCode simulator beside the random-choice blocks.",
      "真实的 MakeCode 模拟器及随机选择积木。",
    ],
    first: [
      "Give a friend who is stuck for ideas one of two drawing prompts when they press A.",
      "让没有灵感的朋友按 A，从两个绘画题目中获得一个。",
    ],
    test: [
      "Can your partner read the whole prompt the first time?",
      "搭档第一次能看完整个题目吗？",
    ],
    improvement: [
      "Let B repeat the same prompt when someone misses it.",
      "如果没看清，让 B 重播同一个题目。",
    ],
    buildSteps: [
      [
        "Open the first-build model. In the Input event “on button A pressed”, find the two drawing prompts.",
        "打开初版模型。在 Input 的“on button A pressed”里找到两个绘画题目。",
      ],
      [
        "Replace the two English prompts with two short ideas of your own. Keep the LED words short, such as MOON DOG.",
        "把两个英文题目改成自己的简短创意，例如 MOON DOG。点阵屏只显示简短英文。",
      ],
      [
        "Click A on the simulator. Read the LEDs, wait for them to finish, then press A again.",
        "在模拟器点 A，读完滚动文字，再点 A。",
      ],
    ],
    upgradeSteps: [
      [
        "Keep the chosen words in one variable called lastPrompt. A picks new words and shows lastPrompt.",
        "用名为 lastPrompt 的变量保留已选题目。A 选择新题目并显示 lastPrompt。",
      ],
      [
        "From Input add “on button B pressed”. Inside, use Basic → show string with that same lastPrompt variable.",
        "从 Input 加入“on button B pressed”。在里面放 Basic → show string，并放入同一个 lastPrompt 变量。",
      ],
      [
        "Press A and read it. Press B twice. Both replays should match the first prompt.",
        "按 A 读题。再按两次 B，两次都应该重播原来的题目。",
      ],
    ],
  },
  kit: {
    name: ["Design our team kit", "设计我们的队服"],
    short: [
      "Tap a mascot to try on a second kit.",
      "点吉祥物，试穿另一套队服。",
    ],
    tool: "Scratch",
    model: "kit-first.sb3",
    endModel: "kit.sb3",
    credit: "Scratch Team · Dress Up Tera",
    source: "https://scratch.mit.edu/projects/11656680/",
    original: "https://scratch.mit.edu/projects/11656680/",
    originCta: ["Play Dress Up Tera", "试玩 Tera 换装"],
    sourceAlt: [
      "Scratch Team’s original project with a green flag and a blue shirt to click.",
      "Scratch 团队的原作，图中标出绿旗和可点的蓝色上衣。",
    ],
    first: [
      "Make a mascot swap between two kits your team designs.",
      "让吉祥物切换两套由你们设计的队服。",
    ],
    test: [
      "Can a friend tell which kit is for home games?",
      "朋友分得出哪一套是主场球衣吗？",
    ],
    improvement: [
      "Name the kits Home and Away and show the name when the kit changes.",
      "把队服命名为主场和客场，切换时显示名称。",
    ],
    buildSteps: [
      [
        "Choose a sprite. In Costumes, duplicate its costume so both versions line up.",
        "选一个角色。在 Costumes 复制它的造型，这样两种造型位置一致。",
      ],
      [
        "Draw a different shirt on each costume. In Code, snap Looks → next costume under Events → when this sprite clicked.",
        "给两个造型画不同的上衣。在 Code，把 Looks → next costume 接在 Events → when this sprite clicked 下面。",
      ],
      [
        "Start the project and click the mascot twice. You should see both kits.",
        "启动项目，点角色两次。你应该能看到两套队服。",
      ],
    ],
    upgradeSteps: [
      [
        "In Costumes, give each of your two kits a clear name, such as Home and Away.",
        "在 Costumes 给两套队服取清楚的名字，例如 Home 和 Away。",
      ],
      [
        "After next costume, add Looks → say. Put the Looks reporter costume [name] into the say block.",
        "在 next costume 后加 Looks → say，并把 Looks 中的 costume [name] 放进 say。",
      ],
      [
        "Ask your tester to find the away kit using the new label.",
        "请测试者根据新标签找到客场队服。",
      ],
    ],
  },
  tour: {
    name: ["Find the hall", "找到礼堂"],
    short: [
      "Help a new student find the next turn.",
      "帮助新同学找到该转弯的地方。",
    ],
    tool: "Scratch",
    model: "tour-first.sb3",
    endModel: "tour.sb3",
    credit: "Scratch Team · MIT Scratch Tour",
    source: "https://scratch.mit.edu/projects/11804271/",
    original: "https://scratch.mit.edu/projects/11804271/",
    originCta: ["Watch the MIT tour", "观看 MIT 导览"],
    sourceAlt: [
      "The MIT Scratch Tour starts at a real building and introduces the location.",
      "MIT Scratch 导览从一座真实建筑开始，并介绍所在地点。",
    ],
    first: [
      "Help a new student reach one place from one starting point.",
      "帮助新同学从一个起点到达一个地点。",
    ],
    test: [
      "At which turn does your partner hesitate?",
      "搭档在哪个转弯处犹豫了？",
    ],
    improvement: [
      "Add the landmark a new student needed where they had to turn.",
      "在需要转弯的位置，加入新同学需要的地标。",
    ],
    buildSteps: [
      [
        "Draw a simple campus backdrop with a start and a destination. Our demo uses a fictional campus.",
        "画一个简单的校园背景，标出起点和终点。示范使用虚构的校园。",
      ],
      [
        "Duplicate the backdrop and name it Route. Draw the route on this copy. Create a Find the hall sprite and connect when this sprite clicked to Looks → switch backdrop to Route.",
        "复制背景并命名为 Route，在副本上画路线。创建 Find the hall 角色，将 when this sprite clicked 接到 Looks → switch backdrop to Route。",
      ],
      [
        "Click the sign. Ask someone to trace the route from the start on your picture.",
        "点路牌，请同学在图上从起点描出路线。",
      ],
    ],
    upgradeSteps: [
      [
        "Ask your tester which turn was hardest to find.",
        "问测试者哪一次转弯最难找。",
      ],
      [
        "Select Stage → Backdrops → Route. Draw or label one landmark beside the turn. Add one short direction beside it.",
        "选 Stage → Backdrops → Route。在转弯处画或标出地标，并在旁边加一句简短指引。",
      ],
      [
        "Hand it back. Can the tester now point to the correct destination?",
        "交回给搭档。现在能指出正确的终点吗？",
      ],
    ],
  },
  dots: {
    name: ["Five-dot face", "五点画脸"],
    short: [
      "Draw a face in five taps. Can a friend guess it?",
      "点五下画一张脸。朋友能猜出来吗？",
    ],
    tool: "MIT",
    model: "dots-first.aia",
    endModel: "dots.aia",
    credit: "MIT App Inventor · PaintPot, Part 1",
    source: "https://appinventor.mit.edu/explore/ai2/paintpot-part1",
    original: "https://appinventor.mit.edu/explore/ai2/paintpot-part1",
    originCta: ["See MIT’s illustrated guide", "查看 MIT 图解"],
    sourceAlt: [
      "MIT’s Canvas.Touched block connected to DrawCircle, with the touch coordinates and fill socket.",
      "MIT 的 Canvas.Touched 连接到 DrawCircle，图中标出触点坐标与填充。",
    ],
    first: [
      "Tap to leave a dot exactly where you touch. Make an expression with five taps.",
      "点到哪里，哪里就出现一个点。用五下点出一种表情。",
    ],
    test: [
      "What does the next player do with a face already on the canvas?",
      "画布上已有一张脸，下一位玩家该怎么办？",
    ],
    improvement: [
      "Add Clear so the next player gets a fresh canvas.",
      "加上清空按钮，让下一位玩家从空白画布开始。",
    ],
    buildSteps: [
      [
        "In Designer, open Drawing and Animation. Drag a Canvas onto Screen1. Give it enough height to draw a face.",
        "在 Designer 的 Drawing and Animation，把 Canvas 拖到 Screen1，调高画布以便画脸。",
      ],
      [
        "In Blocks, open the canvas drawer. Put DrawCircle inside when Canvas.Touched. Use get x and get y for the centre, a small radius and true for fill.",
        "在 Blocks 中打开画布积木。把 DrawCircle 放进 when Canvas.Touched，用 get x 和 get y 作圆心，选小半径并把 fill 设为 true。",
      ],
      [
        "Run the app. Tap five spots and ask a friend to guess the expression.",
        "运行应用，点五个位置，请朋友猜表情。",
      ],
    ],
    upgradeSteps: [
      [
        "In Designer, add a Button below the canvas. Set its Text to Clear.",
        "在 Designer 的画布下加一个 Button，把 Text 设为 Clear。",
      ],
      [
        "In Blocks, put call Canvas.Clear inside when your clear button.Click. Use your actual component names.",
        "在 Blocks，把 call Canvas.Clear 接在清空按钮的 Click 事件中。使用自己组件的名称。",
      ],
      [
        "Draw a face, clear it, then give the next player a turn. If you added a counter, reset it to 0 too.",
        "画一张脸再清空，交给下一位。如果有计数器，也把它归零。",
      ],
    ],
  },
  game: {
    name: ["Who goes first?", "谁先开始？"],
    short: [
      "Let one quick round decide who takes the first turn.",
      "玩一局，决定谁先开始。",
    ],
    tool: "Python",
    model: "game-first.py",
    endModel: "game.py",
    credit: "Raspberry Pi Foundation · Rock, Paper, Scissors",
    source: "https://projects.raspberrypi.org/en/projects/rock-paper-scissors",
    original:
      "https://editor.raspberrypi.org/en/embed/viewer/rock-paper-scissors-solution",
    originCta: ["Play the Python round", "试玩 Python 游戏"],
    sourceAlt: [
      "The Raspberry Pi Code Editor asking for r, p or s and showing the result of a real round.",
      "树莓派代码编辑器提示输入 r、p 或 s，并显示真实的一局结果。",
    ],
    first: [
      "Use a round of rock, paper, scissors to decide who takes the first turn.",
      "用一局石头剪刀布决定谁先开始。",
    ],
    test: [
      "When you draw, does either player know what to do next?",
      "平局时，两位玩家知道下一步该怎么办吗？",
    ],
    improvement: [
      "Give a draw its own message and invite another round.",
      "给平局一个专属提示，并邀请玩家再来一局。",
    ],
    buildSteps: [
      [
        "Open the Python model in your usual editor. Find where it asks the player for a move.",
        "在常用的编辑器打开 Python 模型，找出询问玩家出招的位置。",
      ],
      [
        "Keep the existing game rules. Change the win and loss messages so they say who goes first in your activity.",
        "保留现有规则，修改胜负提示，说清在你设计的活动中谁先开始。",
      ],
      [
        "Run it and enter one of the moves named on screen. Read the result to your partner.",
        "运行并按屏幕提示输入一种招式，把结果读给搭档听。",
      ],
    ],
    upgradeSteps: [
      [
        "Find the branch where both moves match. Write a clear draw message for your players.",
        "找到双方出招相同的分支，为平局写一个明确的提示。",
      ],
      [
        "Use a loop or the model’s replay logic to ask for another move on a draw.",
        "使用循环或模型中的重玩逻辑，在平局时再次询问出招。",
      ],
      [
        "Try a draw and check the next round starts without restarting the whole tool.",
        "试出平局，检查下一局是否能继续，无需重启整个工具。",
      ],
    ],
  },
};
