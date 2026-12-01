import original from "./guided/original/routes.js";
import quote from "./guided/quote/quote-route.js";
import club from "./guided/club/club-route.js";

const guides = [...original, quote, club];
export const guided = Object.fromEntries(guides.map(guide => [guide.id, guide]));
export const projectOrder = ["club", "quote", "kit", "draw", "game"];
export const toolGuides = Object.fromEntries(guides.map(guide => [guide.platform, guide]));
export const cardText = {
  club: ["Tap a club to find out when and where it meets.", "点一个社团，看看活动的时间和地点。"],
  quote: ["Tap a button to pick an encouraging message from your own list.", "点按钮，从自己写的列表里抽出一句鼓励的话。"],
  kit: ["Click a tiger to try on the two shirts you design.", "点老虎，试穿你设计的两件队服。"],
  draw: ["Press A to get an idea to draw. Make up your own prompts.", "按 A 获取绘画题目。你可以改成自己的创意。"],
  game: ["Play rock, paper, scissors to decide who takes the first turn.", "玩一局石头剪刀布，决定谁先开始。"],
};

export const teamSizes = [["Solo", "一个人"], ["Pair", "两人"], ["Group of three", "三人组"]];
export const roleNames = [
  ["First builder", "先动手的同学"],
  ["Guide, then builder", "先读步骤，再动手改进"],
  ["Tester and reporter", "试用并记录的同学"],
];
export const roleInstructions = {
  1: ["Build on your device. At the Pit stop, ask someone nearby to try it while you watch.", "用自己的设备制作。到试用环节时，请旁边的同学试一试，你来观察。"],
  2: ["The first builder controls the device. The guide reads the current step and checks the result. Swap the controls after the first test.", "第一位同学操作设备，另一位读当前步骤并核对结果。第一次试用后交换操作。"],
  3: ["One person builds, one reads and checks the step, and one tries the result and records it. After the first test, the guide takes the controls. Everyone shows one contribution at the desk demo.", "一人操作，一人读步骤并核对，一人试用并记录。第一次试用后，读步骤的人接手操作。桌边展示时每人说或演示自己做的一件事。"],
};
export function teamReady(team) {
  return !!team && typeof team.id === "string" && team.id.length > 0 &&
    Array.isArray(team.members) && team.members.length >= 1 && team.members.length <= 3 &&
    team.members.every(name => typeof name === "string" && name.trim());
}

export const freeGuide = {
  id: "free",
  goal: ["Choose someone you know and one thing they can do on your device.", "选一位你认识的使用者，想好对方能在设备上做的一件事。"],
  first: ["Make one action produce a result someone can see, hear or read.", "让一个操作产生别人能看见、听见或读到的结果。"],
  upgrade: ["Make the same action easier to understand or try again.", "改进同一个功能，让使用者更容易理解或重试。"],
  test: ["Can someone use it and have another go without asking which control to press?", "对方能自己操作，并知道怎样再试一次吗？"],
  build: [
    {title:["Pick your user and action","选择使用者和操作"],action:["Say this to your group: “When someone ___, our app ___.” For example, a visitor taps a room name and sees a direction. Put your action in “What will your user do?” at the top of this page.", "和组员说：“当别人___，我们的应用就___。”例如，访客点房间名称就能看到方向。把操作写在本页上方的“使用者会怎样操作？”里。"],check:["You can name one action and its result.", "你能说出一个操作和一个结果。"]},
    {title:["Open your editor","打开编辑器"],action:["Open your chosen tool and give your new project a name. For a worked example, use the pictured steps for that tool if available.", "打开你选的工具，新建项目并命名。如果这个工具有图解步骤，可以打开示例作参考。"],check:["You can see the workspace where you edit your own project.", "你看到了可以编辑自己作品的工作区。"]},
    {title:["Make one control","做一个操作入口"],action:["Add one clickable object, button or typed choice. Give it words that tell the user what they can do, such as “Show directions”.", "加一个可点的对象、按钮或可输入的选项。用文字说清楚功能，例如“显示路线”。"],check:["A partner can point to the control before you explain it.", "不用解释，搭档就能指出操作入口。"]},
    {title:["Connect it to a result","连接到结果"],action:["In your editor, choose the click, tap or input event for that control. Make it show one result of your own. Run the project and use the control.", "在编辑器里选择该对象的点击、触摸或输入事件，让它显示你自己的结果。运行项目并试用。"],check:["The screen changes, a sound plays or a message appears.", "画面有变化、听到声音或出现了信息。"]},
    {title:["Save the first version","保存初版"],action:["Use the editor’s Save, Download or Share command. Put your initials in its name. Record what happened below and keep the editor tab open.", "使用编辑器的保存、下载或分享功能，文件名加上姓名缩写。在下方记下结果，并保留编辑器标签页。"],check:["You could show someone your own first version now.", "你现在能向别人演示自己的初版。"]},
  ],
  improve: [
    {title:["Find the awkward moment","找到不顺手的地方"],action:["Read your tester’s words. Point to the control or result that slowed them down.", "读一遍测试者的原话，指出让对方停下来的按钮或结果。"],check:["Your group can describe one moment to improve.", "你们能说出一个需要改进的地方。"]},
    {title:["Change the same project","修改同一个项目"],action:["Reopen your saved project. Add one way to try again, or clarify a control that already does this. Give it a name your tester understands.", "打开保存的原项目，加一个重试方法，或让已有的重试入口更清楚。用测试者看得懂的名称。"],check:["Your original feature still works and the change is visible.", "原功能仍可使用，也能看到改动。"]},
    {title:["Hand it back and save","再让对方试用并保存"],action:["Ask the same person to repeat the action. Watch without pointing. Save your improved file or playable link and record what happened below.", "请同一个人再次操作。先观察，不要指给对方看。保存改进版文件或可运行链接，并在下方记录结果。"],check:["You have an example to show Mr Dave at your table.", "你们有一个可以在座位上向老师演示的例子。"]},
  ],
};

export function stepKey(guide, phase) {
  return guide.id + "/" + phase;
}

export function recordedSteps(work, guide, phase) {
  const checked = work.progress?.[stepKey(guide, phase)];
  return Array.isArray(checked) ? checked : [];
}

export function journalText(team, title, tool, work, guide, bilingual) {
  const label = (en, zh) => bilingual ? en + " / " + zh : en;
  const fields = [
    [label("Team", "组员"), team.members.join(" · ")],
    [label("Project", "项目"), title],
    [label("Tool", "工具"), tool],
    [label("Who it helps", "使用者"), work.audience],
    [label("What we ran and saw", "初版运行结果"), work.result],
    [label("One thing our tester noticed", "同学的反馈"), work.feedback],
    [label("What we changed", "我们的改进"), work.change],
    [label("What happened on the second try", "再次试用的结果"), work.retestResult],
    [label("Our contributions", "我们的分工"), work.contributions],
  ];
  const lines = [label("Coding Jam project notes", "编程挑战项目记录"), ""];
  for (const [name, value] of fields) lines.push(name, value?.trim() || "—", "");
  if (guide) {
    for (const phase of ["build", "improve"]) {
      const list = guide[phase];
      lines.push(phase === "build" ? label("First build", "初版") : label("Improvement", "改进"));
      list.forEach((s, i) => lines.push(
        (recordedSteps(work, guide, phase).includes(i) ? "[x] " : "[ ] ") + label(...s.title)
      ));
      lines.push("");
    }
  }
  return lines.join("\n");
}
