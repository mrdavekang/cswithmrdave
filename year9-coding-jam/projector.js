import { stages, ids } from "./content.js";
const $ = (s) => document.getElementById(s),
  storeKey = "tenby.y9.codingjam.projector.v1";
let state = {
  at: 0,
  remaining: stages[0].min * 60000,
  deadline: 0,
  zh: false,
  finished: false,
};
try {
  const cached = JSON.parse(localStorage.getItem(storeKey));
  if (
    cached &&
    Number.isInteger(cached.at) &&
    stages[cached.at] &&
    Number.isFinite(cached.deadline) &&
    Number.isFinite(cached.remaining)
  )
    Object.assign(state, cached);
} catch {}
if (new URLSearchParams(location.search).get("lang") === "zh") state.zh = true;
const data = [
  [
    [
      "Open your class in Teams. Work solo or sit with one partner. Have one device and a coding tool ready.",
      "在 Teams 打开班级。独自完成或与一位搭档合作，准备好设备和编程工具。",
    ],
    ["Who could you make something for?", "你想为谁制作作品？"],
    [
      "Think of someone whose day you could improve.",
      "想一想你能让谁的一天更好。",
    ],
    "draw-cover",
  ],
  [
    [
      "Press A for a drawing idea. Let the words finish. Press B to see the same idea again.",
      "按 A 获取绘画灵感。等文字滚完，再按 B 看同一个题目。",
    ],
    ["What changed when you pressed B?", "按 B 后发生了什么？"],
    [
      "Notice which problem the replay button solves.",
      "找出重播按钮解决的问题。",
    ],
    "draw-cover",
  ],
  [
    [
      "Try a sample, sketch an idea, or ask Canva AI or Copilot for ideas. Choose who to help and one action they can take.",
      "试玩示例、画草图，或请 Canva AI、微软 Copilot 帮你想点子。选出你想帮助的人，以及他们能做的一个操作。",
    ],
    [
      "What will one action do in your app?",
      "一个动作会在应用中产生什么结果？",
    ],
    [
      "Pick a learning focus: knowledge, skills or understanding.",
      "选择今天的学习重点：知识、技能或理解。",
    ],
    "gallery",
  ],
  [
    [
      "Build one action that produces one visible or audible result. Run it, then give it to a friend.",
      "制作一个产生可见或可听结果的操作。运行后交给朋友试用。",
    ],
    ["Can another person make it work?", "别人能操作成功吗？"],
    ["Change the sample to suit your own user.", "为自己的使用者调整示例。"],
    "kit-cover",
  ],
  [
    [
      "Swap devices or seats. Let your partner try the project before you explain. Observe where they pause.",
      "交换设备或座位。让搭档先试用，观察对方在哪里停下来。",
    ],
    ["What did your tester need?", "测试者需要什么帮助？"],
    ["Write down one thing you saw or heard.", "记下一件你看到或听到的事。"],
    "draw-test",
  ],
  [
    [
      "Open the same project. Change one thing that your tester needed. Ask them to try the same action again.",
      "打开同一个项目，只改进测试者需要的一处，再请对方试用相同的操作。",
    ],
    ["Can you show the difference?", "能演示改进前后的差别吗？"],
    [
      "Extension: invite a second tester to try the improved version.",
      "拓展：邀请第二位同学试用改进版。",
    ],
    "tour-cover",
  ],
  [
    [
      "Pair up with another team. You have 45 seconds to name the user, show the feature and explain your improvement. Then swap.",
      "与另一组配对，限时 45 秒说明使用者、展示功能和解释改进，再交换。",
    ],
    ["Which change helped your user?", "哪一处改进帮助了使用者？"],
    [
      "Give your visitor the controls during the demo.",
      "展示时，让访客动手操作。",
    ],
    "game-cover",
  ],
  [
    [
      "Save your version. Open the assignment your teacher directs you to in Teams. Attach the playable link or project file, turn it in, then pack up.",
      "保存作品。在 Teams 打开老师指定的作业，附上可运行链接或项目文件，提交后收拾好物品。",
    ],
    ["Can your teacher open what you shared?", "老师能打开你分享的作品吗？"],
    [
      "Check the attachment before you close your device.",
      "合上设备前检查附件。",
    ],
    "dots-cover",
  ],
];
function bi(a, b) {
  return (
    a +
    (state.zh && b
      ? '<span class="teach-zh" lang="zh-Hans">' + b + "</span>"
      : "")
  );
}
function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {}
}
function duration(i) {
  return stages[i].min * 60000;
}
function left() {
  return Math.max(
    0,
    state.deadline ? state.deadline - Date.now() : state.remaining,
  );
}
function showClock() {
  const t = Math.ceil(left() / 1000);
  $("timer").textContent = state.finished
    ? "00:00"
    : String(Math.floor(t / 60)).padStart(2, "0") +
      ":" +
      String(t % 60).padStart(2, "0");
  $("play").textContent = state.finished
    ? "Replay lesson"
    : state.deadline
      ? "Pause"
      : "Start timer";
}
function render() {
  const i = state.at,
    e = stages[i],
    [action, question, challenge, photo] = data[i];
  const picture =
    photo === "gallery"
      ? '<div class="teach-mini-gallery">' +
        ids
          .map((id) => '<img alt="" src="media/guides/' + id + '-cover.jpg">')
          .join("") +
        "</div>"
      : '<img src="media/guides/' + photo + '.jpg" alt="">';
  $("slide").innerHTML =
    '<aside class="teach-side"><section><h2>' +
    bi("Topic", "主题") +
    "</h2><p>Coding Jam · Year 9</p></section><section><h2>WAGBA</h2><p>" +
    bi(
      "Build for someone. Watch them try it. Improve it for them.",
      "为别人制作，观察他们试用，再为他们改进。",
    ) +
    "</p></section><section><h2>" +
    bi("Keywords", "关键词") +
    "</h2><p>" +
    bi("User · action · result · feedback", "使用者 · 操作 · 结果 · 反馈") +
    '</p><div class="teach-ksu"><p><b>K</b> ' +
    bi("Recognise an action and result.", "辨认操作和结果。") +
    "</p><p><b>S</b> " +
    bi("Build a working feature.", "制作可用的功能。") +
    "</p><p><b>U</b> " +
    bi("Explain why a change helps.", "解释改进的作用。") +
    '</p></div></section></aside><header class="teach-heading"><p>Year 9 · ' +
    e.min +
    " min</p><h1>" +
    bi(...e.title) +
    '</h1></header><div class="teach-visual">' +
    picture +
    "<div><p>" +
    bi(...action) +
    "</p>" +
    (i === 1
      ? '<button type="button" class="proj-watch" id="film">Play WAGOLL · 播放示范</button>'
      : "") +
    '</div></div><div class="teach-question"><b>' +
    bi("Class question", "全班讨论") +
    "</b><p>" +
    bi(...question) +
    '</p></div><section class="teach-challenge"><h2>' +
    bi("Challenge Task", "挑战任务") +
    "</h2><p>" +
    bi(...challenge) +
    '</p></section><img class="teach-logos" src="media/tta-logos.png" alt="Tenby Schools and ISP">';
  if ($("film"))
    $("film").onclick = () => {
      const v = document.createElement("video");
      v.src = "media/guides/draw.mp4";
      v.controls = true;
      v.playsInline = true;
      v.muted = true;
      v.setAttribute("aria-label", "Drawing prompt WAGOLL");
      const p = $("slide").querySelector(".teach-visual");
      p.replaceChildren(v);
      v.play().catch(() => {});
      v.onended = render;
    };
  $("loc").textContent =
    (state.finished ? "Lesson complete · " : "") +
    (i + 1) +
    " / " +
    stages.length +
    " · " +
    e.label[0];
  $("jump").value = String(i);
  $("back").disabled = i === 0;
  $("next").disabled = i === stages.length - 1;
  $("bi").textContent = state.zh ? "English only" : "English + 中文";
  showClock();
}
function go(i) {
  const running = !!state.deadline;
  state.at = i;
  state.remaining = duration(i);
  state.deadline = running ? Date.now() + state.remaining : 0;
  state.finished = false;
  save();
  render();
}
function tick() {
  if (state.deadline && Date.now() >= state.deadline) {
    do {
      if (state.at === stages.length - 1) {
        state.deadline = 0;
        state.remaining = 0;
        state.finished = true;
        break;
      }
      state.at++;
      state.remaining = duration(state.at);
      state.deadline += state.remaining;
    } while (state.deadline && state.deadline <= Date.now());
    save();
    render();
  } else showClock();
}
$("jump").innerHTML = stages
  .map(
    (s, i) =>
      '<option value="' +
      i +
      '">' +
      (i + 1) +
      ". " +
      s.label[0] +
      " · " +
      s.min +
      " min</option>",
  )
  .join("");
$("jump").onchange = () => go(Number($("jump").value));
$("back").onclick = () => go(Math.max(0, state.at - 1));
$("next").onclick = () => go(Math.min(stages.length - 1, state.at + 1));
$("play").onclick = () => {
  if (state.finished) go(0);
  if (state.deadline) {
    state.remaining = left();
    state.deadline = 0;
  } else state.deadline = Date.now() + state.remaining;
  save();
  render();
};
$("extend").onclick = () => {
  if (state.finished) {
    state.finished = false;
    state.remaining = 0;
  }
  if (state.deadline) state.deadline += 60000;
  else state.remaining += 60000;
  save();
  showClock();
};
$("restart").onclick = () => go(state.at);
$("bi").onclick = () => {
  state.zh = !state.zh;
  save();
  render();
};
$("full").onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.();
};
render();
tick();
setInterval(tick, 250);
