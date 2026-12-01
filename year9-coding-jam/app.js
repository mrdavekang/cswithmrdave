import { wagba, stages, projects, ids, toolsList } from "./content.js";
import { mount as mountPicker } from "./picker.js";
const STORE = "tenby.year9.coding-jam.projects.v1";
const $ = (id) => document.getElementById(id),
  el = $("workspace"),
  modal = $("preview");
let saved;
try {
  saved = JSON.parse(localStorage.getItem(STORE) || "{}") || {};
} catch {
  saved = {};
}
if (typeof saved !== "object" || Array.isArray(saved)) saved = {};
if (!saved.routes || typeof saved.routes !== "object") saved.routes = {};
if (![...ids, "own"].includes(saved.choice)) saved.choice = "";
const requestedLang = new URLSearchParams(location.search).get("lang");
if (requestedLang === "zh" || requestedLang === "en")
  saved.lang = requestedLang;
const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const bi = () => saved.lang === "zh";
const t = (en, zh) =>
  esc(en) +
  (bi() && zh ? '<span class="zh" lang="zh-Hans">' + esc(zh) + "</span>" : "");
const tx = (en, zh) => (bi() && zh ? en + " · " + zh : en);
const pair = ([en, zh]) => t(en, zh);
const opt = (id, en, zh, sel) =>
  '<option value="' +
  esc(id) +
  '"' +
  (sel === id ? " selected" : "") +
  ">" +
  esc(tx(en, zh)) +
  "</option>";
const go = (id, en, zh, light = false) =>
  '<a class="button btn ' +
  (light ? "light" : "") +
  '" href="#' +
  id +
  '">' +
  t(en, zh) +
  "</a>";
const clock =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>';
let cleanup = null,
  previewId = null,
  previewVersion = "improved",
  openLinks = {},
  transcripts = {},
  savedOk = true;
function persist() {
  try {
    localStorage.setItem(STORE, JSON.stringify(saved));
    savedOk = true;
  } catch {
    savedOk = false;
  }
  if ($("save-note"))
    $("save-note").textContent = savedOk
      ? tx("Choices save in this browser.", "选择保存在当前浏览器。")
      : tx(
          "Browser storage is off. Keep this tab open.",
          "浏览器存储已关闭，请保留此标签页。",
        );
}
function idNow() {
  const h = location.hash.slice(1);
  return stages.some((x) => x.id === h) ? h : "start";
}
function selected() {
  return projects[saved.choice] || null;
}
function route() {
  const id = saved.choice || "own";
  if (!saved.routes[id] || typeof saved.routes[id] !== "object")
    saved.routes[id] = {};
  return saved.routes[id];
}
function chosenTool() {
  const r = route();
  return Object.hasOwn(toolsList, r.tool)
    ? r.tool
    : selected()?.tool || "Other";
}
function stageLine(s) {
  return (
    '<div class="stage-line"><span class="kicker">' +
    pair(s.label) +
    '</span><span class="meta timer-pill">' +
    clock +
    " " +
    s.min +
    " " +
    t("min", "分钟") +
    "</span></div>"
  );
}
function top(id, description) {
  const s = stages.find((v) => v.id === id);
  return (
    '<header class="page-top">' +
    stageLine(s) +
    "<h1>" +
    pair(s.title) +
    '</h1><p class="lede">' +
    pair(description) +
    "</p></header>"
  );
}
function field(label, key, hint = "", multi = false) {
  const val = esc(route()[key] || "");
  return (
    '<label class="form">' +
    pair(label) +
    (multi
      ? '<textarea rows="2" maxlength="400" data-field="' +
        key +
        '" placeholder="' +
        esc(hint) +
        '">' +
        val +
        "</textarea>"
      : '<input maxlength="120" data-field="' +
        key +
        '" value="' +
        val +
        '" placeholder="' +
        esc(hint) +
        '">') +
    "</label>"
  );
}
function check(key, en, zh) {
  return (
    '<label class="checkline"><input type="checkbox" data-check="' +
    key +
    '" ' +
    (route()[key] ? "checked" : "") +
    "><span>" +
    t(en, zh) +
    "</span></label>"
  );
}
function steps(rows) {
  return (
    '<ol class="steps">' +
    rows.map((x) => "<li>" + pair(x) + "</li>").join("") +
    "</ol>"
  );
}
function actionBtn(id, en, zh, cls = "mini") {
  return (
    '<button type="button" class="' +
    cls +
    '" data-choose="' +
    id +
    '">' +
    t(en, zh) +
    "</button>"
  );
}
function previewBtn(id, en, zh, version = "improved") {
  return (
    '<button type="button" class="mini" data-preview="' +
    id +
    '" data-version="' +
    version +
    '">' +
    t(en, zh) +
    "</button>"
  );
}
function nextFoot(prev, next, n, z) {
  return (
    '<div class="stage-footer"><a href="#' +
    prev +
    '">' +
    t("Back", "上一步") +
    "</a>" +
    go(next, n, z) +
    "</div>"
  );
}
function standalone(id, version) {
  return (
    "demo.html?sample=" +
    id +
    "&version=" +
    version +
    "&lang=" +
    (bi() ? "zh" : "en")
  );
}
const ownArt =
  '<svg viewBox="0 0 320 135" aria-hidden="true"><g fill="none" stroke="#4a3b70" stroke-width="3"><rect x="42" y="23" width="96" height="88" rx="11" fill="#fff5d3" transform="rotate(-8 90 65)"/><path d="m58 77 15-19 12 12 14-25 21 35" stroke-linecap="round" stroke-linejoin="round"/><rect x="149" y="28" width="116" height="83" rx="11" fill="#fff9f3" transform="rotate(8 195 65)"/><path d="m177 82 23-37 9 5-21 38-15 9z" fill="#ecc47c"/><path d="m177 82 11 6M203 43l6 3M241 18v-8m9 14 8-4M225 15l-4-6" stroke-linecap="round"/></g></svg>';
function gallery() {
  return (
    '<div class="project-grid">' +
    ids
      .map((id) => {
        const a = projects[id];
        return (
          '<article class="card"><img class="cover" src="media/guides/' +
          id +
          '-cover.jpg" alt="' +
          esc(a.name[0]) +
          '" loading="lazy"><div class="card-main"><span class="platform">' +
          esc(toolsList[a.tool].name) +
          "</span><h3>" +
          pair(a.name) +
          "</h3><p>" +
          pair(a.short) +
          '</p></div><div class="card-actions">' +
          previewBtn(id, "Try the app", "试玩") +
          actionBtn(id, "Choose idea", "选择创意") +
          "</div></article>"
        );
      })
      .join("") +
    '<article class="card own"><div class="own-art">' +
    ownArt +
    '</div><div class="card-main"><span class="platform">' +
    t("Any tool", "任意工具") +
    "</span><h3>" +
    t("My own idea", "我自己的创意") +
    "</h3><p>" +
    t(
      "What would make life a little better for someone you know?",
      "什么能让你认识的人的一天更美好？",
    ) +
    '</p></div><div class="card-actions">' +
    actionBtn("own", "Use my idea", "用我的创意") +
    "</div></article></div>"
  );
}
function galleryHeader() {
  return (
    '<div class="section-top"><div><h2>' +
    t("Find an idea to make your own", "找一个可以自己改造的创意") +
    "</h2><p>" +
    t(
      "Try a sample, sketch your own idea, or ask Canva AI or Microsoft Copilot for ideas. Pick one you can build in a tool you know.",
      "试玩示例、画出自己的创意，或请 Canva AI、微软 Copilot 帮你想点子。选一个能用熟悉的工具做出来的。",
    ) +
    "</p></div></div>"
  );
}
const ideaPrompt = {
  en: "I want to help [who] with [a small problem]. I know how to use [tool]. Give me three app ideas I could build in 18 minutes. For each idea, tell me one thing the user does and what happens next.",
  zh: "我想帮［谁］解决［一个小问题］。我会用［工具］。请给我三个能在 18 分钟内做出初版的应用创意。每个创意都说清楚：使用者做一个什么动作，接下来会发生什么。",
};
function ideaHelp() {
  return (
    '<details class="details idea-help"><summary>' +
    t(
      "Need an idea? Try Canva AI or Microsoft Copilot",
      "需要灵感？试试 Canva AI 或微软 Copilot",
    ) +
    "</summary><p>" +
    t(
      "Use either tool with your school account if you have access. You can ask in English or Mandarin. Replace the words in brackets with your own.",
      "如果学校账号可以使用，就任选一个工具。可以用英文或中文提问，把方括号里的内容换成自己的想法。",
    ) +
    '</p><blockquote class="idea-prompt"><span id="prompt-en" lang="en">' +
    esc(ideaPrompt.en) +
    "</span>" +
    (bi()
      ? '<span id="prompt-zh" class="zh" lang="zh-Hans">' +
        esc(ideaPrompt.zh) +
        "</span>"
      : "") +
    '</blockquote><div class="resource-links"><button class="mini" type="button" data-copy-idea="en">' +
    t("Copy English prompt", "复制英文提示词") +
    "</button>" +
    (bi()
      ? '<button class="mini" type="button" data-copy-idea="zh" lang="zh-Hans">复制中文提示词</button>'
      : "") +
    '<span role="status" data-copy-status></span></div><div class="resource-links"><a class="button light" target="_blank" rel="noopener" href="https://www.canva.com/ai/">' +
    t("Open Canva AI", "打开 Canva AI") +
    '</a><a class="button light" target="_blank" rel="noopener" href="https://m365.cloud.microsoft/chat">' +
    t("Open Microsoft Copilot", "打开微软 Copilot") +
    "</a></div><p>" +
    t(
      "For example, a new student needs to find the hall. They tap the school gate on a map and an arrow shows the next turn. Pick an idea you like, change something to make it yours, then choose “Use my idea” below. A paper sketch works too.",
      "例如，新同学想找礼堂。点地图上的校门，箭头就会指出下一步往哪走。选一个喜欢的点子，按自己的想法改一改，再点下方的“用我的创意”。也可以先在纸上画。",
    ) +
    "</p></details>"
  );
}
async function copyIdeaPrompt(lang) {
  const status = document.querySelector("[data-copy-status]");
  try {
    await navigator.clipboard.writeText(ideaPrompt[lang]);
    status.textContent = tx(
      "Copied. Paste it into the AI chat.",
      "已复制，可以粘贴到 AI 对话。",
    );
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("prompt-" + lang));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = tx(
      "Prompt selected. Choose Copy on your device.",
      "已选中提示词，请点设备上的“复制”。",
    );
  }
}
function film(id, caption) {
  const lines = transcripts[id]?.cues;
  let transcript = "";
  if (Array.isArray(lines))
    transcript =
      '<details class="details"><summary>' +
      t("Read the captions", "阅读字幕") +
      "</summary><ol>" +
      lines.map((l) => "<li>" + t(l.en, l.zh) + "</li>").join("") +
      '</ol><a href="media/guides/' +
      id +
      '.vtt" download>' +
      t("Download bilingual captions", "下载双语字幕") +
      "</a></details>";
  return (
    '<figure class="film"><video controls playsinline preload="none" poster="media/guides/' +
    id +
    '.jpg" aria-label="' +
    esc(tx(caption[0], caption[1])) +
    '"><source src="media/guides/' +
    id +
    '.mp4" type="video/mp4"></video><figcaption>' +
    pair(caption) +
    "</figcaption>" +
    transcript +
    "</figure>"
  );
}
function picture(path, alt) {
  return (
    '<button type="button" class="zoom" data-zoom="' +
    esc(path) +
    '" aria-label="' +
    esc(tx("Enlarge image", "放大图片")) +
    '"><img class="zoom-img" src="' +
    esc(path) +
    '" alt="' +
    esc(tx(alt[0], alt[1])) +
    '" loading="lazy"></button>'
  );
}
function hero() {
  return (
    '<section class="hero"><div class="hero-intro"><div class="stage-line"><span class="kicker">' +
    t("Year 9 · Coding Jam", "九年级 · 编程挑战") +
    '</span><span class="meta timer-pill">' +
    clock +
    " 60 min</span></div><h1>" +
    t("Make someone’s day a little better.", "让别人的一天更美好。") +
    '</h1><p class="objective"><b>WAGBA</b> · ' +
    pair(wagba) +
    '</p><div class="btn-row">' +
    go("choose", "Choose an idea", "挑选创意") +
    go("watch", "See the change", "看改进过程", true) +
    '</div><p class="get-ready">' +
    t(
      "Get ready · Open Teams and work solo or with a partner.",
      "准备 · 打开 Teams，自己做或与搭档合作。",
    ) +
    '</p></div><article class="hero-work"><div class="hero-work-top"><span class="kicker">' +
    t("Working example · WAGOLL", "可操作的作品示范") +
    '</span><span class="live-tag"><i></i>' +
    t("Try it", "动手试试") +
    "</span></div><h2>" +
    pair(projects.draw.name) +
    '</h2><div id="hero-picker"></div><a class="hero-bottom" href="#watch">' +
    t(
      "Watch the first build, the playtest and the improvement.",
      "观看初版、同学试用和改进后的效果。",
    ) +
    '</a></article></section><section class="section">' +
    galleryHeader() +
    gallery() +
    "</section>"
  );
}
function clipStory() {
  const entries = [
    [
      "draw-first",
      ["First build", "初版"],
      [
        "A gives a drawing prompt. What could your partner sketch?",
        "按 A 得到绘画题目。搭档会画什么？",
      ],
    ],
    [
      "draw-test",
      ["A friend tries it", "请朋友试用"],
      [
        "The words have scrolled away. The tester wants the same prompt again.",
        "文字滚完了，测试者想再看一遍同一个题目。",
      ],
    ],
    [
      "draw",
      ["One improvement", "做一处改进"],
      [
        "B shows the stored prompt again. A can still choose a prompt.",
        "B 重播已保存的题目，A 仍可选题。",
      ],
    ],
  ];
  return (
    '<div class="films">' +
    entries
      .map(
        ([id, title, desc]) =>
          "<article><h3>" +
          pair(title) +
          "</h3>" +
          film(id, desc) +
          "</article>",
      )
      .join("") +
    "</div>"
  );
}
function watch() {
  return (
    top("watch", [
      "First, press A. When the words disappear, press B. Watch how a friend helped improve this app.",
      "先按 A，等文字消失后按 B。看看朋友如何帮助改进这个应用。",
    ]) +
    '<div class="stage-body"><section class="hero-work"><h2>' +
    pair(projects.draw.name) +
    '</h2><div id="hero-picker"></div></section><div class="stack"><section class="panel"><h3>' +
    t("What makes this a working app?", "为什么它是一个能用的应用？") +
    "</h3>" +
    steps([
      [
        "Someone has a reason to use it. They need an idea to draw.",
        "有人需要它：他们需要绘画灵感。",
      ],
      [
        "One action has a visible effect. A makes a prompt scroll.",
        "一个动作产生看得见的结果：A 让题目滚动显示。",
      ],
      [
        "One change helps the user. B repeats the prompt they missed.",
        "一处改进帮助使用者：B 重播错过的题目。",
      ],
    ]) +
    '</section></div></div><section class="section"><h2>' +
    t("See the same app develop", "看同一个作品怎样改进") +
    "</h2>" +
    clipStory() +
    "</section>" +
    nextFoot("start", "choose", "Choose an idea", "挑选创意")
  );
}
function choose() {
  const ksu = [
    ["K", ["Spot the action and result", "找出操作与结果"]],
    ["S", ["Build a working interaction", "制作可操作的功能"]],
    ["U", ["Explain how a change helps", "解释改动怎样帮助使用者"]],
  ];
  return (
    top("choose", [
      "Try one model or bring an idea of your own. Your tool can be different from the sample’s.",
      "试玩一个示范，也可以用自己的创意。可以选择与示范不同的工具。",
    ]) +
    ideaHelp() +
    gallery() +
    '<section class="panel section"><h3>' +
    t("Which skill will you focus on today?", "今天你想重点练习什么？") +
    '</h3><div class="focus-picks">' +
    ksu
      .map(
        ([key, label]) =>
          '<button type="button" class="mini" data-focus="' +
          key +
          '" aria-pressed="' +
          (saved.focus === key) +
          '">' +
          key +
          " · " +
          pair(label) +
          "</button>",
      )
      .join("") +
    "</div></section>"
  );
}
function projectLabel() {
  return selected()
    ? pair(selected().name)
    : esc(route().title || tx("My own idea", "我自己的创意"));
}
function routeBox() {
  const r = route(),
    tool = chosenTool();
  return (
    '<div class="route-box"><div class="route-line"><div><b>' +
    projectLabel() +
    "</b><span>" +
    t("Your project across both Main Tasks", "两个主任务都使用这个作品") +
    '</span></div><a href="#choose">' +
    t("Change idea", "换个创意") +
    '</a></div></div><label class="form">' +
    t("My build tool", "我的制作工具") +
    '<select data-field="tool">' +
    Object.entries(toolsList)
      .map(([id, v]) => opt(id, v.name, id === "Other" ? "其他工具" : "", tool))
      .join("") +
    "</select></label>" +
    (tool === "Other" ? field(["Tool name", "工具名称"], "otherTool", "") : "")
  );
}
function resourceLinks(a, tool, phase) {
  const native = a && a.tool === tool;
  const lesson = toolsList[tool];
  let links = [];
  if (native) {
    if (
      a === projects.draw &&
      openLinks[phase === "first" ? "first" : "improved"]
    )
      links.push(
        '<a class="button" target="_blank" rel="noopener" href="' +
          esc(openLinks[phase === "first" ? "first" : "improved"]) +
          '">' +
          t("Open this model in MakeCode", "在 MakeCode 打开此模型") +
          "</a>",
      );
    const path = phase === "first" ? a.model : a.endModel;
    links.push(
      '<a class="button light" download href="projects/' +
        path +
        '">' +
        t(
          phase === "first"
            ? "Download first build"
            : "Download improved model",
          phase === "first" ? "下载初版模型" : "下载改进版模型",
        ) +
        " <small>." +
        path.split(".").pop() +
        "</small></a>",
    );
    if (tool === "Python")
      links.push(
        '<a href="projects/' +
          path +
          '" target="_blank" rel="noopener">' +
          t("View model code", "查看模型代码") +
          "</a>",
      );
  }
  if (lesson.url)
    links.push(
      '<a href="' +
        lesson.url +
        '" target="_blank" rel="noopener">' +
        t("Open " + lesson.name, "打开 " + lesson.name) +
        "</a>",
    );
  return links.length
    ? '<div class="resource-links">' + links.join("") + "</div>"
    : "";
}
function setup(a, tool, phase) {
  const lesson = toolsList[tool];
  return (
    '<details class="details"><summary>' +
    t(
      "How to open and save in " + lesson.name,
      "怎样在 " + lesson.name + " 打开和保存",
    ) +
    "</summary>" +
    steps(lesson.steps) +
    "</details>"
  );
}
const firstEdits = {
  draw: [
    "In your first-build model, change the two words or phrases inside the A button event. Then press A in the simulator.",
    "打开初版模型，改 A 按钮事件里的两个词或短语，再在模拟器中按 A。",
  ],
  kit: [
    "Select Tiger, then Costumes. Recolour one shirt in each of the two existing costumes. Click the tiger on the stage to swap kits.",
    "选 Tiger，再点 Costumes。在两个已有造型里分别改球衣颜色，点舞台上的老虎试换装。",
  ],
  tour: [
    "Select Stage, then Backdrops → Route. Add a label with the Text tool. Click the green flag, then Find the hall to see it on your map.",
    "选 Stage，再选 Backdrops → Route。用文字工具加上标注。点绿旗再点 Find the hall，在地图上查看。",
  ],
  dots: [
    "In Designer, select the existing Pad canvas. Change PaintColor, then tap the running app five times to make your own face.",
    "在 Designer 选择已有的画布 Pad，改 PaintColor。运行后点五下，画出自己的表情。",
  ],
  game: [
    "Open game-first.py. Find the two print lines for winning and losing. Rewrite them for your own activity, then run one round.",
    "打开 game-first.py，找到胜负结果的两行 print。改成适合你活动的文字，再运行一局。",
  ],
};
function toolFilm(id) {
  const path =
    id === "draw"
      ? "media/drawing-illustrations/makecode-workspace.mp4"
      : "media/tools/" + id + "-start.mp4";
  const posters = {
    kit: "media/tools/kit-editor.jpg",
    tour: "media/tools/tour-editor.jpg",
    draw: "media/drawing-illustrations/makecode-improved-guide.jpg",
    game: "media/tools/game.jpg",
    dots: "media/tools/dots.jpg",
  };
  const action = {
    draw: [
      "Find the A and B blocks in MakeCode.",
      "在 MakeCode 中找到 A 和 B 的积木。",
    ],
    kit: [
      "Open the Tiger sprite’s costumes in Scratch.",
      "在 Scratch 中打开老虎角色的造型。",
    ],
    tour: [
      "Find the sign and its directions in Scratch.",
      "在 Scratch 中找到路牌与路线说明。",
    ],
    dots: [
      "Starting from an empty screen? Watch how to add a canvas. The downloaded starter already has one named Pad.",
      "从空白屏幕开始？看怎样添加画布。下载的初版已经有名为 Pad 的画布。",
    ],
    game: [
      "In the original Python example, choose Run and enter a move in the output panel. Use the same controls for your version.",
      "在 Python 原始示例中点 Run，在输出区输入招式。运行自己的版本时也这样做。",
    ],
  }[id];
  return (
    '<figure class="film tool-film"><video preload="none" playsinline controls poster="' +
    posters[id] +
    '" aria-label="' +
    esc(tx(...action)) +
    '"><source src="' +
    path +
    '" type="video/mp4"></video><figcaption>' +
    pair(action) +
    '</figcaption><div class="clip-tools"><button type="button" class="link-btn" data-zoom="' +
    posters[id] +
    '" data-alt="' +
    esc(tx(...action)) +
    '">' +
    t("Enlarge the editor screenshot", "放大编辑器截图") +
    '</button><a href="' +
    path.replace(/\.mp4$/, ".vtt") +
    '" download>' +
    t("Caption file", "字幕文件") +
    "</a></div></figure>"
  );
}
function sampleMedia(id, phase) {
  const a = projects[id];
  if (!a) return "";
  const fst = phase === "first",
    still = "media/guides/" + id + (fst ? "-start" : "") + ".jpg";
  return (
    '<aside class="stack"><section class="media-panel"><h3>' +
    t(
      fst ? "See the first build" : "See the improvement",
      fst ? "看看初版" : "看看改进结果",
    ) +
    "</h3>" +
    picture(still, [
      a.name[0] + " with labelled controls",
      a.name[1] + "，标示出操作位置",
    ]) +
    '<div class="resource-links">' +
    previewBtn(
      id,
      fst ? "Try first build" : "Try improved build",
      fst ? "试试初版" : "试试改进版",
      phase,
    ) +
    '</div></section><section class="media-panel"><h3>' +
    t("Watch the short recording", "观看双语短片") +
    "</h3>" +
    film(fst && id === "draw" ? "draw-first" : id, a.short) +
    "</section>" +
    originalGuide(id) +
    "</aside>"
  );
}
function originalGuide(id) {
  const a = projects[id];
  return (
    '<details class="details"><summary>' +
    t("See the original tool and example", "查看原始工具及示例") +
    "</summary>" +
    picture("media/tools/" + id + ".jpg", a.sourceAlt) +
    '<p class="subtle">' +
    esc(a.credit) +
    '</p><div class="resource-links"><a href="' +
    a.original +
    '" target="_blank" rel="noopener">' +
    pair(a.originCta) +
    "</a>" +
    (a.source !== a.original
      ? '<a href="' +
        a.source +
        '" target="_blank" rel="noopener">' +
        t("Source guide", "原版指南") +
        "</a>"
      : "") +
    (id === "draw"
      ? '<a href="https://microbit.org/zh-cn/projects/make-it-code-it/activity-picker/" target="_blank" rel="noopener">简体中文原版指南</a>'
      : "") +
    "</div></details>"
  );
}
function noIdea(id) {
  return (
    top(id, [
      "Choose the project you want to work on. Your choice follows you into both Main Tasks.",
      "选择你想制作的作品。这一选择会延续到两个主任务。",
    ]) + gallery()
  );
}
function task(phase) {
  const first = phase === "first",
    id = first ? "build" : "improve";
  if (!saved.choice) return noIdea(id);
  const a = selected(),
    tool = chosenTool(),
    native = a?.tool === tool;
  const builtFromEmpty = saved.choice !== "draw" && saved.choice !== "game";
  const core = first
    ? a?.first || [
        "Choose one person, one action they can take, and one result your app will show.",
        "选一位使用者、一种操作和一个可见的结果。",
      ]
    : a?.improvement || [
        "Make one change to the feature your partner just tried.",
        "改进搭档刚刚试用的同一个功能。",
      ];
  const generic = first
    ? [
        [
          "Choose a control in your tool, such as a clickable character, a button or typed input.",
          "在工具中选择一种操作，例如点击角色、按钮或输入文字。",
        ],
        [
          "Connect that action to one result that someone can see, hear or read.",
          "把动作连接到别人能看见、听到或读到的一个结果。",
        ],
        [
          "Run it from the beginning. Try it once yourself, then hand it to someone else.",
          "从头运行，自己试一次，再请别人试用。",
        ],
      ]
    : [
        [
          "Use your tester’s observation to choose one change.",
          "根据测试者的反馈选择一个改动。",
        ],
        [
          "Edit the same control or result in the project you already built.",
          "在原来的项目里修改同一操作或结果。",
        ],
        [
          "Try the original action again and show what is different.",
          "再次尝试原来的操作，展示不同之处。",
        ],
      ];
  let left =
    '<div class="stack"><section class="form-panel">' +
    routeBox() +
    (!a && first
      ? field(["Name your idea", "给创意起名"], "title", "") +
        field(["What will the user do?", "使用者会做什么？"], "action", "")
      : "") +
    '</section><section class="panel"><h3>' +
    t(
      first ? "Your first working feature" : "One useful change",
      first ? "你的第一个可用功能" : "一处有用的改动",
    ) +
    "</h3><p>" +
    pair(core) +
    "</p>" +
    (!first && route().feedback
      ? '<p class="route-box"><b>' +
        t("Your tester noticed", "测试者发现") +
        "</b>" +
        esc(route().feedback) +
        "</p>"
      : "") +
    (native
      ? first
        ? ""
        : '<p class="subtle">' +
          t(
            "Keep editing your first build. Use the improved model to compare how the feature works.",
            "继续编辑自己的初版。需要比较时再查看改进版模型。",
          ) +
          "</p>"
      : "") +
    resourceLinks(a, tool, phase) +
    (native && first
      ? '<div class="starter-tip"><b>' +
        t("Using the downloaded first build?", "已经打开下载的初版？") +
        "</b><p>" +
        pair(firstEdits[saved.choice]) +
        "</p></div>" +
        toolFilm(saved.choice) +
        '<details class="details"><summary>' +
        t(
          builtFromEmpty
            ? "Building from a blank project?"
            : "Look at each step",
          builtFromEmpty ? "从空白项目开始？" : "查看每个步骤",
        ) +
        "</summary>" +
        steps(a.buildSteps) +
        "</details>"
      : steps(native ? a.upgradeSteps : generic)) +
    setup(a, tool, phase) +
    "</section>";
  if (a === projects.draw && native)
    left +=
      '<details class="details"><summary>' +
      t("Find these exact blocks in MakeCode", "在 MakeCode 中找到这些积木") +
      "</summary>" +
      picture(
        "media/drawing-illustrations/makecode-" +
          (first ? "first" : "improved") +
          "-guide.jpg",
        [
          "Annotated drawing prompt project in the MakeCode editor",
          "绘画题目项目在 MakeCode 中的积木标注图",
        ],
      ) +
      "</details>";
  if (!native && a)
    left +=
      '<details class="details"><summary>' +
      t(
        "How the sample works in " + toolsList[a.tool].name,
        "示范在 " + toolsList[a.tool].name + " 中的做法",
      ) +
      "</summary>" +
      steps(first ? a.buildSteps : a.upgradeSteps) +
      "</details>";
  if (!first)
    left +=
      '<section class="panel extension"><h3>' +
      t("Extension · A fresh pair of eyes", "拓展 · 再请一人试用") +
      "</h3><p>" +
      t(
        "Finished the change? Give the same version to someone new. Can they use it without a hint? Fix the first thing that slows them down.",
        "改完了吗？请一位新同学独立试用，改进第一个让对方停下来的地方。",
      ) +
      "</p></section>";
  left +=
    '<section class="form-panel">' +
    (first
      ? check(
          "built",
          "I can run my version and show one action and result.",
          "我能运行自己的初版并展示一个操作和结果。",
        )
      : field(["What did you change?", "你改进了什么？"], "change", "", true) +
        check(
          "retested",
          "My tester tried the changed feature again.",
          "测试者已再次试用改进后的功能。",
        )) +
    "</section></div>";
  const right = a
    ? sampleMedia(saved.choice, phase)
    : '<aside class="panel highlight"><h3>' +
      t("A working idea in one sentence", "用一句话说明可用的创意") +
      "</h3><p>" +
      t(
        "When my user ___, my app ___. Give your own project one clear result.",
        "当使用者___，我的应用就___。给作品设定一个明确的结果。",
      ) +
      "</p>" +
      previewBtn("draw", "Try the WAGOLL", "体验作品示范", phase) +
      "</aside>";
  return (
    top(
      id,
      first
        ? [
            "Make your own first version in your chosen tool. Use the example below if you want a starting point.",
            "用选定的工具制作自己的初版。需要起点时，参考下面的示范。",
          ]
        : [
            "Reopen the same project. Use what your tester noticed to improve your original feature.",
            "继续用同一个项目，根据测试者的观察改进原来的功能。",
          ],
    ) +
    '<div class="stage-body">' +
    left +
    right +
    "</div>" +
    nextFoot(
      first ? "choose" : "test",
      first ? "test" : "present",
      first ? "Hand it to a tester" : "Prepare your demo",
      first ? "交给测试者" : "准备展示",
    )
  );
}
function test() {
  if (!saved.choice) return noIdea("test");
  const a = selected();
  return (
    top("test", [
      "Let a partner try your first build while you watch. Working solo? Ask a nearby student.",
      "请搭档试用你的初版，你来观察。独自制作也可以请旁边的同学试用。",
    ]) +
    '<div class="stage-body"><section class="panel"><h2>' +
    projectLabel() +
    "</h2>" +
    steps([
      [
        "Run your own project and hand over the controls. Let your partner try it before you explain.",
        "运行自己的项目，把设备交给搭档，让对方先试。",
      ],
      a?.test || [
        "Where did your partner pause or need a hint?",
        "搭档在哪里停了下来或需要提示？",
      ],
      [
        "Ask “What would make that easier?” Remember their words for Main Task 2.",
        "问“怎样能更容易使用？”记下这句话，在主任务二用。",
      ],
    ]) +
    field(
      ["One thing my tester noticed", "测试者发现的一件事"],
      "feedback",
      tx("A few words are enough", "写几个词就可以"),
      true,
    ) +
    '</section><div class="media-panel"><h3>' +
    t("Playtest example · Drawing Prompt Picker", "试用示范 · 绘画题目抽选器") +
    "</h3>" +
    film("draw-test", [
      "The drawing prompt disappears before the tester has finished reading it.",
      "测试者还没读完，绘画题目就消失了。",
    ]) +
    "</div></div>" +
    nextFoot("build", "improve", "Improve this project", "改进这个作品")
  );
}
function present() {
  if (!saved.choice) return noIdea("present");
  const r = route();
  return (
    top("present", [
      "Pair up with another team. Give a 45-second live demonstration, then swap.",
      "与另一组配对。每组进行 45 秒现场演示，然后交换。",
    ]) +
    '<div class="stage-body"><section class="panel"><h2>' +
    projectLabel() +
    '</h2><p class="pitch">' +
    t(
      "“I made this for ___. Try ___. After someone tested it, I changed ___.”",
      "“这是给___做的。请试试___。试用后，我改进了___。”",
    ) +
    "</p>" +
    steps([
      ["Name the person your app helps.", "说出你的应用能帮助谁。"],
      [
        "Let a visitor do the action. Show the real result on your device.",
        "请访客动手操作，在设备上展示真实结果。",
      ],
      [
        "Show the change and explain what your tester noticed.",
        "演示改进之处，解释测试者发现了什么。",
      ],
    ]) +
    '</section><aside class="form-panel"><h3>' +
    t("My demo notes", "我的展示笔记") +
    "</h3>" +
    field(["Who is it for?", "为谁而做？"], "audience", "") +
    field(["My improvement", "我的改进"], "change", "", true) +
    (r.feedback
      ? '<p class="subtle">' +
        t("Tester", "测试者") +
        " · " +
        esc(r.feedback) +
        "</p>"
      : "") +
    "</aside></div>" +
    nextFoot("improve", "finish", "Submit and pack up", "提交并收拾")
  );
}
function finish() {
  return (
    top("finish", [
      "Give your teacher a version they can open, then get ready for the next lesson.",
      "将老师能打开的版本交上，然后准备下一节课。",
    ]) +
    '<div class="stage-body"><section class="panel"><h3>' +
    t("Share your own working version", "分享你自己制作的可运行版本") +
    "</h3>" +
    steps([
      [
        "Save your project. Include your name or team name in the file name.",
        "保存项目，在文件名加上你的名字或组名。",
      ],
      [
        "Open your class in Teams. Open the Coding Jam assignment your teacher points to and attach the project file or a playable project link.",
        "在 Teams 进入班级，打开老师指定的编程挑战作业，附上项目文件或能运行的项目链接。",
      ],
      [
        "Check the attachment, then choose Turn in. Return any equipment and pack up.",
        "确认附件正确，再点 Turn in（提交）。归还设备并收拾。",
      ],
    ]) +
    '</section><aside class="panel"><h3>' +
    t("Which file do I share?", "提交哪一种文件？") +
    "</h3><p>Scratch <b>.sb3</b><br>MIT App Inventor <b>.aia</b><br>Python <b>.py</b></p><p>" +
    t(
      "MakeCode or another tool? Share its playable project link, or an exported project file the teacher can reopen.",
      "用 MakeCode 或其他工具？交可运行的项目链接，或交老师能重新打开的项目文件。",
    ) +
    '</p><p class="tiny">' +
    t(
      "A screenshot can show your improvement alongside the working project.",
      "还可以附上截图，展示作品的改进。",
    ) +
    "</p></aside></div>" +
    nextFoot("present", "start", "Return to the examples", "返回示例")
  );
}
function drawPage(focus = false) {
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
  const id = idNow();
  $("stages").innerHTML = stages
    .map(
      (s) =>
        '<a href="#' +
        s.id +
        '" ' +
        (id === s.id ? 'aria-current="step"' : "") +
        ">" +
        pair(s.label) +
        "</a>",
    )
    .join("");
  $("lang").textContent = bi() ? "English only" : "English + 中文";
  $("lang").setAttribute("aria-pressed", String(bi()));
  document.querySelector(".projector-link").href =
    "projector.html" + (bi() ? "?lang=zh" : "");
  document.querySelector(".projector-link").textContent = tx(
    "Projector",
    "投屏",
  );
  const pages = {
    start: hero,
    watch,
    choose,
    build: () => task("first"),
    test,
    improve: () => task("improved"),
    present,
    finish,
  };
  el.innerHTML = pages[id]();
  if ($("hero-picker"))
    cleanup = mountPicker($("hero-picker"), {
      lang: bi() ? "zh" : "en",
      version: "improved",
    });
  persist();
  if (focus) {
    el.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    const n = $("stages").querySelector("[aria-current]");
    if (n) {
      const bar = $("stages");
      bar.scrollLeft +=
        n.getBoundingClientRect().left -
        bar.getBoundingClientRect().left -
        bar.clientWidth / 2 +
        n.offsetWidth / 2;
    }
  }
}
function renderPreview() {
  const a = projects[previewId];
  $("preview-title").innerHTML = pair(a.name);
  document.querySelector("[data-close]").textContent = tx("Close", "关闭");
  $("preview-body").innerHTML =
    '<div class="preview-versions">' +
    [
      ["first", "First build", "初版"],
      ["improved", "Improved", "改进版"],
    ]
      .map(
        ([id, en, zh]) =>
          '<button class="mini" type="button" data-switch="' +
          id +
          '" aria-pressed="' +
          (previewVersion === id) +
          '">' +
          t(en, zh) +
          "</button>",
      )
      .join("") +
    '</div><iframe id="sample-frame" src="' +
    standalone(previewId, previewVersion) +
    '&embed=1" title="' +
    esc(a.name[0]) +
    '"></iframe><div class="resource-links">' +
    actionBtn(previewId, "Choose this idea", "选择这个创意") +
    '<a target="_blank" rel="noopener" href="' +
    standalone(previewId, previewVersion) +
    '">' +
    t("Open full size", "在新标签页放大") +
    "</a></div>" +
    originalGuide(previewId) +
    '<details class="details"><summary>' +
    t("See the annotated demo and film", "查看标注示范和短片") +
    "</summary>" +
    picture(
      "media/guides/" +
        previewId +
        (previewVersion === "first" ? "-start" : "") +
        ".jpg",
      a.short,
    ) +
    film(
      previewVersion === "first" && previewId === "draw"
        ? "draw-first"
        : previewId,
      a.short,
    ) +
    '</details><details class="details"><summary>' +
    t("Show me where to start in the tool", "看看在工具中怎样开始") +
    "</summary>" +
    toolFilm(previewId) +
    "</details>";
}
function showModal() {
  if (!modal.open) modal.showModal();
}
function backToPreview() {
  const back = document.createElement("button");
  back.type = "button";
  back.className = "mini";
  back.textContent = tx("Back to the sample", "返回示例");
  back.onclick = renderPreview;
  $("preview-body").append(back);
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.copyIdea) {
    copyIdeaPrompt(btn.dataset.copyIdea);
    return;
  }
  if (btn.id === "lang") {
    saved.lang = bi() ? "en" : "zh";
    drawPage();
    return;
  }
  if (btn.hasAttribute("data-close")) {
    modal.close();
    return;
  }
  if (btn.dataset.zoom) {
    $("preview-title").textContent = tx("Annotated screenshot", "标注截图");
    document.querySelector("[data-close]").textContent = tx("Close", "关闭");
    const im = document.createElement("img");
    im.className = "zoomed";
    im.src = btn.dataset.zoom;
    im.alt = btn.querySelector("img")?.alt || btn.dataset.alt || "";
    $("preview-body").replaceChildren(im);
    if (previewId) backToPreview();
    showModal();
    return;
  }
  if (btn.dataset.choose) {
    saved.choice = btn.dataset.choose;
    persist();
    if (modal.open) modal.close();
    if (idNow() === "build") drawPage(true);
    else location.hash = "build";
    return;
  }
  if (btn.dataset.preview) {
    previewId = btn.dataset.preview;
    previewVersion = btn.dataset.version === "first" ? "first" : "improved";
    renderPreview();
    showModal();
    return;
  }
  if (btn.dataset.switch) {
    previewVersion = btn.dataset.switch;
    renderPreview();
    modal.querySelector('[data-switch="' + previewVersion + '"]').focus();
    return;
  }
  if (btn.dataset.focus) {
    saved.focus = btn.dataset.focus;
    document
      .querySelectorAll("[data-focus]")
      .forEach((n) => n.setAttribute("aria-pressed", String(n === btn)));
    persist();
  }
});
document.addEventListener("input", (e) => {
  const k = e.target.dataset.field;
  if (k && k !== "tool") {
    route()[k] = e.target.value;
    persist();
  }
});
document.addEventListener("change", (e) => {
  const n = e.target;
  if (n.dataset.field === "tool") {
    route().tool = n.value;
    persist();
    drawPage();
    el.querySelector('[data-field="tool"]')?.focus({ preventScroll: true });
  } else if (n.dataset.check) {
    route()[n.dataset.check] = n.checked;
    persist();
  }
});
modal.addEventListener("close", () => {
  $("preview-body").replaceChildren();
  previewId = null;
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const box = modal.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    )
      modal.close();
  }
});
window.addEventListener("message", (e) => {
  const f = $("sample-frame");
  if (
    f &&
    e.origin === location.origin &&
    e.source === f.contentWindow &&
    e.data?.type === "coding-jam-height" &&
    Number.isFinite(e.data.height)
  )
    f.style.height = Math.max(100, Math.min(1600, e.data.height + 4)) + "px";
});
window.addEventListener("hashchange", () => drawPage(true));
const assets = await Promise.allSettled([
  fetch("projects/drawing-open.json").then((r) => r.json()),
  fetch("media/guides/transcripts.json").then((r) => r.json()),
]);
if (assets[0].status === "fulfilled") openLinks = assets[0].value;
if (assets[1].status === "fulfilled") transcripts = assets[1].value;
drawPage();
