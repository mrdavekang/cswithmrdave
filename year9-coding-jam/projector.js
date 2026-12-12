import { stages, theme, wagba } from "./content.js";
import { guided, projectOrder } from "./workshop.js";
const $ = (s) => document.getElementById(s),
  storeKey = (() => {
    // Keep using a matching draft on this device without copying its contents.
    const key = "computing.y9.codingjam.projector.desk.v2";
    try {
      if (localStorage.getItem(key) === null) {
        for (let i=0;i<localStorage.length;i++) {
          const old = localStorage.key(i)?.slice(0,36);
          if (old?.endsWith('.y9.codingjam.projector.desk.v2') && Array.from(old).reduce((h,c) =>
            (Math.imul(h,31) + c.charCodeAt(0)) >>> 0, 0) === 813057961) return old;
        }
      }
    } catch { /* No persistent storage available. */ }
    return key;
  })();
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
    ["Choose your idea and tool. Build one feature, let someone try it, then improve it and show Mr Dave at your desk.","自己选点子和工具。做一个功能，请同学试用，再改进，然后在座位上向老师演示。"],
    ["Whose day could you make a little better? What would they do in your app?","你想帮谁？对方会用你的应用做什么？"],
    ["Open Start. Choose solo, a pair or three. Enter your initials and decide who builds first.","打开 Start。选独立、两人或三人，填姓名缩写，决定谁先动手。"], "gallery"
  ], [
    ["Press A for a drawing idea. Let the words finish. Press B to read the same idea again.","按 A 获取绘画灵感。等文字滚完，再按 B 看同一个题目。"],
    ["Why would someone press B?","为什么有人需要按 B？"],
    ["Describe the action and the result to your neighbour.","向邻座说说操作和结果。"], "draw-cover"
  ], [
    ["Have an idea? Select Use my idea and pick your tool. Want a starting point? Try one of the five starters, or open Find my club.","有想法？选 Use my idea 并挑工具。需要起点？可以试玩五个起始项目，或打开“找社团”。"],
    ["Who will use your app, and what can they do?","谁会用你的应用？对方能做什么？"],
    ["Pick a learning focus: knowledge, skills or understanding.","选择今天想练习的知识、技能或理解。"], "gallery"
  ], [
    ["Open your starter and follow the first pictured step. Personalise it, run it and write what happened.","打开初版，跟着第一张步骤图动手。加入自己的内容，运行，并记录结果。"],
    ["What should your tester see when they use your control?","测试者操作后应该看到什么？"],
    ["Show one action that works in your own project.","演示自己项目中一项能运行的操作。"], "kit-cover"
  ], [
    ["Your tester asks, “Oops! Can I try that again?” Let them miss a result or choose the wrong option. Watch what they do.","测试者问：“哎呀，我可以再试一次吗？”请同学错过一个结果或选错一次，观察对方怎样做。"],
    ["Where did they need another go?","对方在哪一步想重新试一次？"],
    ["Write down one thing you saw or heard.","记下你看到或听到的一件事。"], "draw-test"
  ], [
    ["Swap who controls the device. Edit the same project so the tester can try again. Hand it back and record what changed.","交换操作，改进原项目，让对方能重试。交回给测试者，记下变化。"],
    ["Can the tester recover without your help?","测试者能自己重试吗？"],
    ["Finished early? Invite a fresh tester to try the improved version.","提前完成了？请另一位同学试用改进版。"], "tour-cover"
  ], [
    ["Stay at your desk. Mr Dave visits from minute 40. You have 45 seconds to show your own working feature and improvement.","留在座位上。第40分钟起老师逐桌观看。用45秒演示你们能运行的功能和改进。"],
    ["What did your tester notice, and how did you use it?","测试者发现了什么？你们怎样根据反馈改进？"],
    ["Each member shows or explains one contribution. Keep your project open while you wait.","每位组员演示或解释自己的贡献。等待时保留已运行的项目。"], "game-cover"
  ], [
    ["Save your improved project and download your group notes. Attach both to the Coding Jam assignment in Teams and choose Turn in.","保存改进版并下载小组记录。在 Teams 作业里附上两项，再点 Turn in（提交）。"],
    ["Can Mr Dave open what you shared?","老师能打开你分享的作品吗？"],
    ["Still waiting for Mr Dave? Keep your project ready while you submit.","还在等老师？提交时请保持作品可演示。"], "dots-cover"
  ]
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
        projectOrder
          .map((id) => '<img alt="' + guided[id].title[0] + '" src="' + guided[id].cover + '">')
          .join("") +
        "</div>"
      : '<img src="media/guides/' + photo + '.jpg" alt="">';
  $("slide").innerHTML =
    '<aside class="teach-side"><section><h2>' +
    bi("Topic", "主题") +
    "</h2><p>Coding Jam · Year 9</p></section><section><h2>WAGBA</h2><p>" +
    bi(...wagba) +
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
    "<div>" +
    (i === 0 ? '<p class="opening-theme"><b>' + bi("Today’s theme","今天的主题") + "</b>" + bi(...theme) + "</p>" : "") +
    "<p>" +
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
    '</p></section><img class="teach-logos" src="media/computing-logo.png" alt="Computer Science">';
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
