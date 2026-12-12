import { theme, wagba, stages, projects, ids, toolsList } from "./content.js";
import { mount as mountPicker } from "./picker.js";
import { guided, projectOrder, toolGuides, cardText, teamSizes, roleNames, roleInstructions,
  teamReady, freeGuide, recordedSteps, stepKey, journalText } from "./workshop.js";
const STORE = (() => {
    // Keep using a matching draft on this device without copying its contents.
    const key = "computing.year9.coding-jam.projects.v1";
    try {
      if (localStorage.getItem(key) === null) {
        for (let i=0;i<localStorage.length;i++) {
          const old = localStorage.key(i)?.slice(0,34);
          if (old?.endsWith('.year9.coding-jam.projects.v1') && Array.from(old).reduce((h,c) =>
            (Math.imul(h,31) + c.charCodeAt(0)) >>> 0, 0) === 1940354368) return old;
        }
      }
    } catch { /* No persistent storage available. */ }
    return key;
  })();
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
if (![...ids, ...projectOrder, "own"].includes(saved.choice)) saved.choice = "";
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
let editTeam = false;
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
  if (!saved.routes[id] || typeof saved.routes[id] !== "object" ||
      (id === "own" && !Object.keys(saved.routes[id]).length))
    saved.routes[id] = id === "own" ? {tool:"", useExampleSteps:false} : {};
  return saved.routes[id];
}
function chosenTool() {
  const r = route();
  return Object.hasOwn(toolsList, r.tool)
    ? r.tool
    : guided[saved.choice]?.platform || selected()?.tool || (saved.choice === "own" && r.tool === undefined ? "HTML" : "Other");
}
function activeGuide() {
  if (saved.choice === "own" && route().useExampleSteps === false) return freeGuide;
  const native = guided[saved.choice];
  const tool = chosenTool();
  if (native && native.platform === tool) return native;
  if (selected()?.tool === tool && !native) return null;
  return toolGuides[tool] || freeGuide;
}
function sampleTitle(id) {
  return guided[id]?.title || projects[id]?.name;
}
function editorUrl(guide, phase) {
  const url = new URL(guide.editor, document.baseURI);
  url.searchParams.set("phase", phase === "build" ? "first" : "improved");
  url.searchParams.set("lang", bi() ? "zh" : "en");
  url.searchParams.set("group", saved.team.id + "-" + saved.choice);
  return url.href;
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
  if (guided[id]?.preview) {
    const url = new URL(guided[id].preview, document.baseURI);
    url.searchParams.set("version", version);
    url.searchParams.set("lang", bi() ? "zh" : "en");
    return url.href;
  }
  return (
    "demo.html?sample=" +
    id +
    "&version=" +
    version +
    "&lang=" +
    (bi() ? "zh" : "en")
  );
}
function sampleCard(id) {
  const guide = guided[id];
  const old = projects[id];
  const name = sampleTitle(id);
  const cover = guide?.cover || `media/guides/${id}-cover.jpg`;
  const tool = guide?.platform || old.tool;
  return `<article class="card" data-card="${id}">
    <img class="cover" src="${esc(cover)}" alt="${esc(tx(...name))}" loading="lazy">
    <div class="card-main"><span class="platform">${esc(toolsList[tool].name)}</span>
    <h3>${pair(name)}</h3><p>${pair(cardText[id] || old.short)}</p></div>
    <div class="card-actions">${previewBtn(id, "Try the app", "试玩")}
    ${actionBtn(id, "Choose idea", "选择创意")}</div></article>`;
}
function projectChoices() {
  return `<div class="project-choices">
    <section class="own-choice"><div><h2>${t("Have an idea of your own?", "已经有自己的创意了？")}</h2>
    <p>${t("Pick the person you want to help. Use any tool you like to build one feature for them.", "想一想你想帮助谁。用你喜欢的工具，为对方做一个能用的功能。")}</p></div>
    ${actionBtn("own", "Use my idea", "用我的创意", "button")}</section>
    <section class="quick-start"><div><h2>${t("Need a starting idea?", "需要一个起点？")}</h2>
    <p>${t("Try a starter below, or start here. Change a club’s name, time and room to make your own working website.", "可以试玩下面的起始项目，也可以从这里开始。改社团名称、时间和地点，就能做出自己的网站。")}</p></div>
    ${actionBtn("club","Start the club website","开始做社团网站","button")}</section></div>`;
}
function gallery() {
  return `<div class="project-grid">${projectOrder.map(sampleCard).join("")}</div>
    <details class="details"><summary>${t("Looking for Five-dot face or Find the hall?", "寻找“五点画脸”或“找到礼堂”？")}</summary>
    <div class="project-grid extras">${["dots","tour"].map(sampleCard).join("")}</div></details>`;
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
      "For example, a new pupil taps the school gate on a map and an arrow points towards the hall. You can sketch your idea on paper first. When you’re ready to build, select Use my idea.",
      "例如，新同学点地图上的校门，箭头就指出礼堂的方向。也可以先在纸上画出自己的想法。准备制作时，选“用我的创意”。",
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
function teamDisplay() {
  return saved.team.members.map(esc).join(" · ");
}
function teamForm() {
  const draft = saved.teamDraft || {size: saved.team?.members?.length || 0, members: saved.team?.members || []};
  const size = Number(draft.size);
  const names = Array.isArray(draft.members) ? draft.members : [];
  return `<form id="team-form" class="team-form">
    <fieldset><legend>${t("Who are you working with?", "你和谁一起做？")}</legend>
    <div class="team-choices">${teamSizes.map((label, i) => `<label class="team-option"><input type="radio" name="team-size" value="${i+1}" ${size===i+1?"checked":""} required><span>${pair(label)}</span></label>`).join("")}</div></fieldset>
    ${size ? `<p class="role-help">${pair(roleInstructions[size])}</p>
    <div class="member-fields">${roleNames.slice(0,size).map((role,i) => `<label class="form">
      ${size === 1 ? t("Your first name or initials", "你的名字或姓名缩写") : pair(role)}
      <input data-member="${i}" maxlength="30" value="${esc(names[i]||"")}" placeholder="${esc(tx("First name or initials","名字或缩写"))}" autocomplete="off" required></label>`).join("")}</div>` : ""}
    <button class="button" type="submit">${saved.team && editTeam ? t("Save group", "保存分组") : t("Save group and continue", "保存分组并继续")}</button>
    <p class="tiny">${t("Use one device for your group notes. They save in this browser.", "用一台设备记录小组过程。记录保存在这个浏览器中。")}</p></form>`;
}
function roleNote(phase) {
  const names = saved.team.members;
  let words;
  if (names.length===1) {
    words = phase === "build"
      ? ["You are building solo. At the Pit stop, ask someone nearby to try your first version.", "你独立制作。到试用环节，请旁边的同学试用你的初版。"]
      : ["Keep the controls while you edit. Hand the updated project back to the person who tested it.", "改进时由你操作，完成后让刚才的测试者再试一次。"];
  } else if (phase === "build") {
    words = [`${names[0]} controls the device. ${names[1]} reads the step and checks the result.`,
             `${names[0]} 操作设备，${names[1]} 读当前步骤并检查结果。`];
  } else {
    words = [`Swap roles. ${names[1]} edits the improvement. ${names[0]} checks the guide.`,
             `交换分工：${names[1]} 动手改进，${names[0]} 核对指南。`];
  }
  if (names.length===3) {
    words[0] += ` ${names[2]} tests and writes down what happens.`;
    words[1] += ` ${names[2]} 试用并记录结果。`;
  }
  return `<div class="role-strip">${pair(words)}</div>`;
}
function hero(returnToStage = false) {
  const ready = teamReady(saved.team);
  const returnTo = stages.some(s => s.id===saved.lastStage && s.id!=="start") ? saved.lastStage : "watch";
  return `<section class="launch"><div class="launch-intro">
    <div class="stage-line"><span class="kicker">${t("Year 9 · 60-minute Coding Jam", "九年级 · 60分钟编程挑战")}</span></div>
    <h1>${pair(stages[0].title)}</h1>
    <p class="jam-theme"><b>${t("Today’s theme","今天的主题")}</b>${pair(theme)}</p>
    <p class="jam-brief">${t("Who would you like to help? Choose your own idea and tool, or adapt one of our five starters. You could build a website, a game or a phone app.", "你想帮助谁？可以自己想点子、选工具，也可以改编五个起始项目中的一个。你可以做网站、游戏或手机应用。")}</p>
    <p class="objective"><b>WAGBA</b> · ${pair(wagba)}</p>
    <p class="jam-outcome">${t("By the end of the hour, show Mr Dave one working feature at your desk and what you improved after a classmate tried it.", "这节课结束前，在座位上向老师演示一个能用的功能，并说说同学试用后你改进了哪里。")}</p>
    ${returnToStage ? `<p class="role-help">${t("Save your group here to continue to the stage you opened.", "先在这里保存分组，然后就会回到刚才打开的环节。")}</p>` : ""}
    ${ready&&!editTeam ? `<section class="team-return"><h2>${teamDisplay()}</h2>
      <p>${pair(roleInstructions[saved.team.members.length])}</p>
      <div class="btn-row">${go(returnTo,"Continue the jam","继续挑战")}
      <button type="button" class="mini" data-team-edit>${t("Edit our group","修改分组")}</button></div>
      <details class="new-group"><summary>${t("A new group is using this device", "另一个小组要使用这台设备")}</summary>
      <p>${t("Download the previous group’s notes first if needed. Starting fresh clears the current lesson notes on this device.", "如有需要，请先下载上一组的记录。重新开始会清除这台设备目前的课堂记录。")}</p>
      ${saved.choice ? notesButton() : ""} <button type="button" class="mini" data-fresh-team>${t("Start a fresh group","开始新的小组")}</button></details></section>` : teamForm()}
    </div><article class="hero-work launch-demo"><div class="hero-work-top"><span class="kicker">${t("One example · MakeCode", "一个示例 · MakeCode")}</span></div>
    <h2>${pair(projects.draw.name)}</h2><div id="hero-picker"></div>
    <a class="hero-bottom" href="#watch">${t("See how a tester changed this app", "看看同学试用后，作品有了什么改进")}</a>
    <div class="launch-samples">${previewBtn("club","Try a club website","试试社团网站")}${previewBtn("quote","Try a phone app","试试手机应用")}</div></article></section>`;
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
      "This MakeCode example helps a friend choose what to draw. Press A for an idea, then B to see it again. Who could your own app help?",
      "这个 MakeCode 示例帮朋友决定画什么。按 A 看一个点子，再按 B 重看。你自己的应用能帮到谁？",
    ]) +
    '<div class="stage-body"><section class="hero-work"><h2>' +
    pair(projects.draw.name) +
    '</h2><div id="hero-picker"></div><div class="watch-next">' +
    go("choose","Choose our project","选择我们的项目") + '</div></section><div class="stack"><section class="panel"><h3>' +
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
  const focus = [
    ["K", ["Spot the action and result", "看懂操作和结果"]],
    ["S", ["Build a feature that runs", "做出能运行的功能"]],
    ["U", ["Explain why a change helps", "解释改进的作用"]],
  ];
  return top("choose", ["How could your app make someone’s day a little better? Choose one idea to build and improve today.", "你的应用可以怎样让别人的一天更美好？选一个点子，今天把它做出来，再改进。"]) +
    projectChoices() + ideaHelp() + `<section class="focus-inline"><h3>${t("Which part would you like to practise?", "你想重点练习哪一部分？")}</h3>
    <div class="focus-picks">${focus.map(([k,l]) => `<button type="button" class="mini" data-focus="${k}" aria-pressed="${saved.focus===k}">${k} · ${pair(l)}</button>`).join("")}</div></section>
    <section class="section"><h2>${t("Five starters you can try and change", "五个可以试玩和改编的起始项目")}</h2>${gallery()}</section>`;
}
function projectLabel() {
  return sampleTitle(saved.choice)
    ? pair(sampleTitle(saved.choice))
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
    '" type="video/mp4"><track kind="captions" label="English + 中文" srclang="en" src="' +
    path.replace(/\.mp4$/, ".vtt") +
    '" default></video><figcaption>' +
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
    ]) + projectChoices() + gallery()
  );
}
function notesButton() {
  return `<button type="button" class="mini" data-notes>${t("Download our project notes (.txt)", "下载项目记录（.txt）")}</button>`;
}
function downloadJournal() {
  if (!teamReady(saved.team) || !saved.choice) return;
  const title = sampleTitle(saved.choice)?.[0] || route().title || tx("My own idea","自己的创意");
  const tool = chosenTool();
  const text = journalText(saved.team, title, tool==="Other" ? route().otherTool || "Other" : toolsList[tool].name, route(), activeGuide(), bi());
  const clean = saved.team.members.join("-").replace(/[^\p{L}\p{N}_-]+/gu, "-").slice(0,80) || "Team";
  const url = URL.createObjectURL(new Blob(["\uFEFF",text],{type:"text/plain;charset=utf-8"}));
  const a = document.createElement("a");
  a.href = url;
  a.download = clean + "-Coding-Jam-notes.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function resourceAnchor(href, label, download=false, primary=false) {
  const attrs = download ? "download" : 'target="_blank" rel="noopener"';
  return `<a class="${primary?"button":"mini resource-anchor"}" href="${esc(href)}" ${attrs}>${pair(label)}</a>`;
}
function ownFileTester(g) {
  if (!g?.tester) return "";
  const url = new URL(g.tester, document.baseURI);
  url.searchParams.set("lang", bi() ? "zh" : "en");
  return resourceAnchor(url.href, ["Test my exported quote project","测试我导出的语录项目"]);
}
function workTools(g, phase) {
  const first = phase==="build";
  const links = [];
  if (g === freeGuide && saved.choice === "own") {
    const tool = chosenTool(), platform = toolsList[tool];
    if (platform.url) return `<div class="resource-links">${resourceAnchor(platform.url, [`Open ${platform.name}`,`打开 ${platform.name}`], false, true)}</div>`;
    if (tool === "HTML") return `<p>${t("Open your HTML editor. Save your page as index.html and open that file in your browser to try it.", "打开 HTML 编辑器，把网页另存为 index.html，再用浏览器打开这个文件试一试。")}</p>`;
    return `<p>${t("Open your chosen tool in a second tab or window so you can keep this guide beside it.", "在另一个标签页或窗口打开你选的工具，这样可以同时看着这份指南。")}</p>`;
  }
  const platform = toolsList[g.platform];
  if (g.editor) {
    const name = g.platform === "HTML" ? ["Open the club website editor","打开社团网站编辑器"] : ["Open the Python editor","打开 Python 编辑器"];
    links.push(resourceAnchor(editorUrl(g,phase), name, false, true));
    if (first) links.push(resourceAnchor(g.starter, ["Download the starter","下载初版"], true));
  } else if (first && g.id==="draw" && openLinks.first) {
    links.push(resourceAnchor(openLinks.first, ["Open this model in MakeCode","在 MakeCode 打开此模型"],false,true));
    links.push(resourceAnchor(g.starter,["Download the starter (.mkcd)","下载初版（.mkcd）"],true));
  } else if (platform) {
    if (first && g.starter) {
      const suffix = g.starter.split(".").pop();
      links.push(resourceAnchor(g.starter,[`Download starter (.${suffix})`,`下载初版（.${suffix}）`],true,true));
    }
    if (platform.url) links.push(resourceAnchor(platform.url,[`Open ${platform.name}`,`打开 ${platform.name}`]));
  }
  if (g.tester) links.push(ownFileTester(g));
  if (g.film || ids.includes(g.id)) {
    links.push(`<button class="mini" type="button" data-guide-film="${esc(g.id)}">${t("Watch a short demonstration","看操作短片")}</button>`);
  }
  const help = first ? "" : `<p class="editor-return">${t("Continue in the editor tab with your own first build. If you closed it, reopen your saved file or project.", "回到有自己初版的编辑器标签页。如果已关闭，请重新打开自己保存的文件或项目。")}</p>`;
  return help + `<div class="resource-links">${links.join("")}</div>`;
}
function stepGuide(g, phase) {
  const list = g[phase], done = recordedSteps(route(),g,phase);
  const next = list.findIndex((_,i) => !done.includes(i));
  const count = list.reduce((n,_,i) => n + Number(done.includes(i)), 0);
  const items = list.map((step,i) => {
    const complete = done.includes(i);
    return `<details class="work-step${complete?" complete":""}" data-step="${i}" ${i===next?"open":""}>
      <summary><span class="step-number" aria-hidden="true">${complete?"✓":i+1}</span>
      <span class="step-title"><span class="sr">${t("Step","步骤")} ${i+1}. </span>${pair(step.title)}</span></summary>
      <div class="step-content"><div><p class="step-action">${pair(step.action)}</p>
      <p class="step-check"><b>${t("Check your screen","核对画面")}</b>${pair(step.check)}</p>
      <button type="button" class="${complete?"mini":"button"}" data-step-done="${i}" aria-pressed="${complete}">
      ${complete?t("Mark as unfinished","标为未完成"):t("I’ve done this step","这一步做好了")}</button></div>
      ${step.image ? `<figure>${picture(step.image,step.alt || step.title)}<figcaption>${t("Tap the picture to enlarge it.","点图可放大。")}</figcaption></figure>` : ""}
      </div></details>`;
  });
  return `<section class="steps-panel" data-phase="${phase}"><div class="steps-head"><div>
    <h2>${firstTitle(phase)}</h2><span class="tiny" role="status">${t(`${count} of ${list.length} steps done`,`已完成 ${count}/${list.length} 步`)}</span>
    </div><button class="link-btn" data-all-steps type="button" aria-expanded="false">${t("Show all steps","展开所有步骤")}</button></div>
    <progress class="steps-progress" max="${list.length}" value="${count}" aria-label="${esc(tx("Steps completed","已完成步骤"))}"></progress>
    ${items.join("")}</section>`;
}
function firstTitle(phase) {
  return phase==="build" ? t("Follow the first build","跟着做出初版") : t("Improve your own version","改进你自己的初版");
}
function taskGuide(phase) {
  if (!saved.choice) return noIdea(phase==="build"?"build":"improve");
  const g = activeGuide();
  if (!g) return legacyTask(phase==="build"?"first":"improved");
  const first = phase==="build", own = saved.choice==="own";
  const meta = guided[saved.choice] || projects[saved.choice];
  const customTool = !own && g.id !== saved.choice;
  const choosingTool = own && route().tool === "";
  const ownSample = own && !choosingTool ? toolGuides[chosenTool()] : null;
  const summary = own && g === freeGuide ? pair(first ? freeGuide.first : freeGuide.upgrade) : own || customTool
    ? t("Use the steps for your chosen tool. Change the words, picture or action to suit your own user.", "跟着所选工具的步骤操作，再把文字、图片或动作改成适合自己使用者的内容。")
    : pair(first ? g.first : g.upgrade);
  const toolName = toolsList[chosenTool()].name;
  const title = own ? esc(route().title || tx("My own idea","我的创意")) : pair(meta.title || meta.name);
  const tools = `<div class="tool-row"><label class="form">${t("My build tool","我的制作工具")}
    <select data-field="tool">${choosingTool ? `<option value="" selected disabled>${esc(tx("Choose your tool","请选择工具"))}</option>` : ""}${Object.entries(toolsList).map(([k,v])=>opt(k,v.name,k==="Other"?"其他工具":"",choosingTool ? "" : chosenTool())).join("")}</select></label>
    ${!choosingTool && chosenTool()==="Other"?field(["Tool name","工具名称"],"otherTool"):""}</div>`;
  const options = own ? tools : `<details class="details tool-choice"><summary>${t("Use a different tool","改用其他工具")}</summary>${tools}</details>`;
  const ownFields = own && first ? `<div class="form-grid own-plan">${field(["What will you call it?","给项目起个名字"],"title")}
    ${field(["What will your user do?","使用者会怎样操作？"],"action",tx("Tap a club to find its room","点社团来查活动室"))}</div>` : "";
  if (choosingTool) return top(phase, ["Choose the tool you want to use for your idea. The steps will appear here.", "为自己的创意选一个制作工具，步骤就会显示在这里。"]) +
    `<section class="task-project"><h2>${title}</h2>${tools}${ownFields}</section>`;
  const exampleChoice = ownSample ? `<button type="button" class="mini" data-use-example aria-pressed="${g !== freeGuide}">${g === freeGuide ?
    t(`See pictured steps for “${ownSample.title[0]}”`,`查看“${ownSample.title[1]}”的图解步骤`) :
    t("Use the steps for my own idea","使用我自己创意的制作步骤")}</button>` : "";
  const example = g===freeGuide ? "" : `<div class="task-preview">${previewBtn(g.id, "Try the finished example", "试玩完成版")}</div>`;
  const compare = !first && g.improved ? `<details class="details"><summary>${t("Compare with a finished model","对照完成版")}</summary>
    <p>${t("Use this file to compare. Make your change in your group’s own project.", "这个文件用于对照。请在你们自己的项目里完成改进。")}</p>
    ${resourceAnchor(g.improved,["Download comparison model","下载对照模型"],true)}</details>` : "";
  const tester = !first && route().feedback ? `<p class="tester-note"><b>${t("Your tester noticed","同学的反馈")}</b> ${esc(route().feedback)}</p>` : "";
  const rescue = g===freeGuide ? "" : `<details class="details"><summary>${t("Stuck or the editor won’t open?","卡住了，或者编辑器打不开？")}</summary>
    <p>${t("Open a step picture to match your screen. Tell your guide or Mr Dave, “I’m on step __. I tried __. I expected __.” Keep this project open while you ask.", "点开步骤图片，对照自己的画面。告诉组员或老师：“我在第__步。我试了__。我原来以为会__。” 求助时先保留这个项目。")}</p>
    ${g.id!=="club"?`<p>${t("If your device still cannot open the editor, you can make the club website in this browser. Your notes for this project stay here if you return.", "如设备仍无法打开编辑器，可以直接用本浏览器制作“找社团”。回来时此项目的记录还在。")}</p>${actionBtn("club","Use the club website guide","使用社团网站指南")}`:""}</details>`;
  return top(first?"build":"improve", first ? ["Make one change of your own and run it. Keep this guide beside your editor.", "做一处自己的改动并运行。将指南和编辑器放在一起。"] : ["Open the project you just tested. Make one improvement and hand it back.", "打开刚才试用的同一个项目，改进一处，再交给同学试。"]) +
    `<article class="task-project"><div class="task-goal"><div><span class="platform">${esc(toolName)}</span><h2>${title}</h2>
    <p>${summary}</p></div>${example}</div>${roleNote(phase)}${tester}
    ${own?options:""}${ownFields}${workTools(g,phase)}${exampleChoice}${own?"":options}</article>
    ${stepGuide(g,phase)}
    <section class="form-panel jam-journal" id="stage-evidence"><h2>${t("Your project notes","你们的项目记录")}</h2>
    <p>${t("A short phrase in English or Mandarin is enough. You can use these notes when Mr Dave visits.", "用中文或英文写短语即可。老师到你们桌边时，可以看这些记录。")}</p>
    ${first ? field(["What did you change, and what happened when you ran it?","你改了什么？运行时发生了什么？"],"result",tx("We changed ___. When we tried it, ___.","我们改了___。运行时，___。"),true)+check("built","Our own first version runs.","我们自己的初版能运行。")
      : field(["What did you change after the test?","试用后你改了什么？"],"change","",true)+field(["What happened when the tester tried again?","同学再试一次时发生了什么？"],"retestResult","",true)+check("retested","Our tester tried the changed feature.","同学已经试了改进的功能。")}
    </section>${first?"":`<details class="details extension"><summary>${t("Finished early? Try a fresh tester","提前完成了？请另一人试试")}</summary>
    <p>${t("Let a new person use your improved version without a hint. Does the change help them too?", "请另一位同学不看提示试用改进版。这处改动也能帮助对方吗？")}</p></details>`}
    ${rescue}${compare}${nextFoot(first?"choose":"test",first?"test":"present",first?"Hand it to a tester":"Prepare our desk demo",first?"交给同学试用":"准备桌边展示")}`;
}
function guideFilm(f) {
  return `<figure class="film"><video controls playsinline preload="none" poster="${esc(f.poster)}" aria-label="${esc(tx(...f.caption))}">
    <source src="${esc(f.src)}" type="video/mp4">${f.track?`<track kind="captions" label="English + 中文" srclang="en" src="${esc(f.track)}" default>`:""}</video>
    <figcaption>${pair(f.caption)}</figcaption></figure>`;
}

function legacyTask(phase) {
  const first = phase === "first", a = selected(), stage = first ? "build" : "improve";
  const firstEdit = firstEdits[saved.choice];
  const main = first ? `<p class="starter-tip">${pair(firstEdit)}</p>${toolFilm(saved.choice)}
    <details class="details"><summary>${t("Building from a blank project?","从空白项目开始？")}</summary>${steps(a.buildSteps)}</details>`
    : `<p>${t("Open your existing first build and make the change there. Use the downloadable finished model to compare.","打开已有初版，并在其中进行改进。完成版文件可用来对照。")}</p>${steps(a.upgradeSteps)}`;
  return top(stage, first ? a.first : a.improvement) + `<div class="stage-body"><div class="stack">
    <section class="form-panel">${routeBox()}${roleNote(stage)}</section>
    <section class="panel"><h3>${t("In your editor","在编辑器中")}</h3>
    ${!first&&route().feedback?`<p class="tester-note">${t("Your tester noticed","同学的反馈")} · ${esc(route().feedback)}</p>`:""}
    ${resourceLinks(a,a.tool,phase)}${main}${setup(a,a.tool,phase)}</section>
    <section class="form-panel jam-journal"><h3>${t("Your project notes","你们的项目记录")}</h3>
    ${first?field(["What happened when you ran your version?","运行自己的版本时发生了什么？"],"result","",true)+check("built","Our first build runs.","我们的初版能运行。"):
      field(["What did you change?","你改进了什么？"],"change","",true)+field(["What happened on the second try?","再次试用的结果是什么？"],"retestResult","",true)+check("retested","Our tester tried the change.","同学已经试了改进的功能。")}
    </section></div>${sampleMedia(saved.choice,phase)}</div>`+
    nextFoot(first?"choose":"test",first?"test":"present",first?"Hand it to a tester":"Prepare our desk demo",first?"交给同学试用":"准备桌边展示");
}

function test() {
  if (!saved.choice) return noIdea("test");
  const g = activeGuide();
  const prompt = g?.test || selected()?.test || freeGuide.test;
  const testPicture = g?.build?.slice().reverse().find(step => step.image);
  const model = g && g !== freeGuide ? previewBtn(g.id,"Try the comparison example","试玩对照示例") : "";
  const visual = testPicture ? picture(testPicture.image, testPicture.alt || testPicture.title) :
    (selected() ? picture("media/guides/"+saved.choice+".jpg",selected().short) : "");
  return top("test",["When the teacher reveals the tester’s message, run your own first build and pass the controls to someone else.", "老师揭晓测试者留言后，运行你们自己的初版，把设备交给另一位同学。"]) +
    `<div class="stage-body"><section class="panel"><h2>${projectLabel()}</h2>
    ${steps([
      ["Tell the tester who your app is for. Give them one thing to try. A solo builder can ask a neighbour.", "告诉对方谁会用这个作品，给对方一个小任务。独立制作的同学可以请旁边的人试。"],
      prompt,
      ["Keep your hands off the controls. Where did they pause? Ask “What would make that easier?”", "让对方自己操作。对方在哪儿停住了？问：“怎样改会更容易？”"]
    ])}
    ${field(["One thing my tester noticed","测试者发现的一件事"],"feedback",tx("They wanted to ___, but ___.","对方想___，但是___。"),true)}</section>
    <aside class="media-panel"><h3>${t("Put your own app in the tester’s hands","把你们自己的作品交给测试者")}</h3>
    <p>${t("Open the editor tab where you made your changes and run your first version. Give your tester the controls.", "回到刚才修改的编辑器标签页，运行自己的初版，让测试者自己操作。")}</p>
    ${visual}<div class="resource-links">${ownFileTester(g)}${model}</div></aside></div>`+
    nextFoot("build","improve","Improve this same project","改进同一个项目");
}
function present() {
  if (!saved.choice) return noIdea("present");
  const w = route();
  const observations = [
    [["First result","初版结果"],w.result],
    [["What the tester noticed","测试者的反馈"],w.feedback],
    [["Our change","我们的改进"],w.change],
    [["Second try","再试一次的结果"],w.retestResult],
  ].filter(([,value])=>value);
  return top("present",["Stay at your table. Mr Dave starts visiting groups at minute 40. Keep your own app open for a 45-second demonstration.", "请留在座位上。第40分钟起，老师会逐桌观看。打开你们自己的作品，准备做45秒演示。"]) +
    `<div class="stage-body"><section class="panel"><h2>${t("When Mr Dave reaches your desk","老师到你们桌边时")}</h2>${steps([
      ["Name the user and their problem. “We made this for ___, who needs ___.”","说出使用者和问题：“我们为___制作，因为对方需要___。”"],
      ["Run your own project. Let Mr Dave use the control or show him the action and its result.","运行自己的项目。让老师操作，或现场演示一次操作和结果。"],
      ["Repeat the action. Show what changed after testing. Each group member points to or explains their own contribution.","再操作一次，演示试用后改了哪里。每位组员指出或解释自己负责的部分。"]
    ])}
    <div class="desk-card" data-ready="${Boolean(w.ready)}" aria-live="polite"><span>${teamDisplay()}</span>
    <strong>${w.ready?t("Ready for Mr Dave","已准备好向老师演示"):t("Rehearsing at our desk","在座位上练习展示")}</strong><p>${projectLabel()}</p></div>
    <button type="button" class="button" data-desk-ready aria-pressed="${Boolean(w.ready)}">${w.ready?t("Back to rehearsing","返回练习"):t("Show our ready sign","显示“已准备好”")}</button>
    <p class="tiny">${t("This sign appears on your device. Leave it visible while Mr Dave walks around.", "标记显示在你们的设备上。老师巡视时，请让标记保持可见。")}</p></section>
    <section class="form-panel jam-journal"><h3>${t("Our demo notes","我们的展示笔记")}</h3>
    ${field(["Who is it for?","为谁制作？"],"audience",tx("A new pupil who…","一位刚入学的同学……"))}
    ${observations.map(([label,value])=>`<p class="note-entry"><b>${pair(label)}</b>${esc(value)}</p>`).join("")}
    ${field(["What did each person do?","每个人做了什么？"],"contributions",tx("Initials + what they made, checked or improved","姓名缩写 + 制作、检查或改进了什么"),true)}
    ${notesButton()}</section></div>`+ nextFoot("improve","finish","Save and submit","保存并提交");
}
function finish() {
  if (!saved.choice) return noIdea("finish");
  const types = {HTML:["HTML website file (.html)","HTML 网页文件（.html）"],MIT:["MIT App Inventor project (.aia)","MIT App Inventor 项目（.aia）"],Python:["Python file (.py)","Python 文件（.py）"],Scratch:["Scratch project (.sb3)","Scratch 项目（.sb3）"],MakeCode:["Playable MakeCode link or exported project","可运行的 MakeCode 链接或导出的项目"],Other:["Project file or playable link","项目文件或可运行链接"]};
  return top("finish",["Use the last five minutes to submit. If Mr Dave has not reached your desk yet, keep the app ready while you save.", "最后五分钟用于提交。如果老师还没到你们桌边，保存作品的同时保持应用可以演示。"]) +
    `<div class="stage-body"><section class="panel"><h2>${projectLabel()}</h2>
    <p class="file-kind"><b>${t("Your working file","要提交的作品")}</b> ${pair(types[chosenTool()])}</p>
    ${steps([
      ["Save or export your improved project. Include your name or team initials in the file name. Open the file or playable link once to check it.","保存或导出改进后的项目，文件名加上姓名或组员缩写。打开文件或可运行链接检查一次。"],
      ["Download your project notes here. They include the steps you checked and the results your group recorded.","在这里下载项目记录，里面包括你们已勾选的步骤和自己记下的结果。"],
      ["In Teams, open the Coding Jam assignment Mr Dave shows you. Attach your working project or playable link and your project notes. Check the attachments and select Turn in.","在 Teams 打开老师指定的 Coding Jam 作业。附上可运行的项目文件或链接，以及项目记录。检查附件后点 Turn in（提交）。"]
    ])}
    ${notesButton()}</section><aside class="panel"><h3>${t("Before you pack up","收拾前检查")}</h3>
    ${check("savedProject","We reopened our own working project.","我们重新打开了自己能运行的作品。")}
    ${check("showedTeacher","We demonstrated it to Mr Dave at our desk.","我们已在桌边向老师演示。")}
    ${check("submitted","We checked the attachments in Teams and chose Turn in.","我们在 Teams 检查了附件，并点击提交。")}
    </aside></div>`+nextFoot("present","start","Return to our group","回到小组主页");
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
    build: () => taskGuide("build"),
    test,
    improve: () => taskGuide("improve"),
    present,
    finish,
  };
  const needsTeam = !teamReady(saved.team) && id!=="start" && id!=="watch";
  if (needsTeam) {
    el.innerHTML = hero(true);
  } else {
    if (teamReady(saved.team) && id!=="start") saved.lastStage=id;
    el.innerHTML = pages[id]();
  }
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
  const g = guided[previewId];
  const name = sampleTitle(previewId);
  $("preview-title").innerHTML = pair(name);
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
    esc(tx(...name)) +
    '"></iframe><div class="resource-links">' +
    actionBtn(previewId, "Choose this idea", "选择这个创意") +
    '<a target="_blank" rel="noopener" href="' +
    standalone(previewId, previewVersion) +
    '">' +
    t("Open full size", "在新标签页放大") +
    "</a></div>" +
    (a ? originalGuide(previewId) +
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
    "</details>" : (g?.build[0]?.image ? picture(g.build[0].image, g.build[0].alt || g.build[0].title) : ""));
  const frame = $("sample-frame");
  if (g?.preview) frame.classList.add("guided-frame");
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
  if (btn.hasAttribute("data-use-example") && saved.choice === "own") {
    route().useExampleSteps = activeGuide() === freeGuide;
    drawPage();
    el.querySelector("[data-use-example]")?.focus({preventScroll:true});
    return;
  }
  if (btn.dataset.guideFilm) {
    const g = guided[btn.dataset.guideFilm];
    if (!g) return;
    $("preview-title").innerHTML = pair(g.title);
    document.querySelector("[data-close]").textContent = tx("Close", "关闭");
    $("preview-body").innerHTML = g.film ? guideFilm(g.film) : toolFilm(g.id);
    showModal();
    return;
  }
  if (btn.hasAttribute("data-team-edit")) {
    editTeam = true;
    saved.teamDraft = {size:saved.team.members.length,members:[...saved.team.members]};
    drawPage();
    el.querySelector("[name=team-size]:checked")?.focus();
    return;
  }
  if (btn.hasAttribute("data-fresh-team")) {
    saved = {lang:saved.lang, routes:{}};
    editTeam = false;
    drawPage(true);
    return;
  }
  if (btn.hasAttribute("data-notes")) {
    downloadJournal();
    return;
  }
  if (btn.hasAttribute("data-desk-ready")) {
    route().ready = !route().ready;
    drawPage();
    el.querySelector("[data-desk-ready]")?.focus({preventScroll:true});
    return;
  }
  if (btn.hasAttribute("data-all-steps")) {
    const expand = btn.getAttribute("aria-expanded")!=="true";
    const g = activeGuide(), phase = btn.closest("[data-phase]").dataset.phase;
    const next = g[phase].findIndex((_,i)=>!recordedSteps(route(),g,phase).includes(i));
    el.querySelectorAll("[data-step]").forEach((d,i)=>{ d.open = expand || i===next; });
    btn.setAttribute("aria-expanded",String(expand));
    btn.textContent = expand ? tx("Show my current step","显示当前步骤") : tx("Show all steps","展开所有步骤");
    return;
  }
  if (btn.hasAttribute("data-step-done")) {
    const phase = btn.closest("[data-phase]").dataset.phase;
    const g = activeGuide(), i = Number(btn.dataset.stepDone), work=route();
    if (!g || !Number.isInteger(i) || !g[phase]?.[i]) return;
    const done = recordedSteps(work,g,phase);
    work.progress ??= {};
    work.progress[stepKey(g,phase)] = done.includes(i) ? done.filter(n=>n!==i) : [...done,i];
    drawPage();
    const next = el.querySelector("details.work-step[open] summary") || $("stage-evidence")?.querySelector("textarea");
    if (next) { next.focus({preventScroll:true}); next.scrollIntoView({block:"nearest"}); }
    return;
  }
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
    if (!sampleTitle(btn.dataset.choose) && btn.dataset.choose!=="own") return;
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
  if (e.target.hasAttribute("data-member")) {
    if (saved.teamDraft) {
      saved.teamDraft.members[Number(e.target.dataset.member)] = e.target.value;
      persist();
    }
    return;
  }
  const k = e.target.dataset.field;
  if (k && k !== "tool") {
    route()[k] = e.target.value;
    persist();
  }
});
document.addEventListener("change", (e) => {
  const n = e.target;
  if (n.name === "team-size" && n.form?.id==="team-form") {
    const size=Number(n.value);
    if (![1,2,3].includes(size)) return;
    const members = saved.teamDraft?.members || saved.team?.members || [];
    saved.teamDraft = {size, members:[...members]};
    drawPage();
    el.querySelector('[name="team-size"]:checked')?.focus({preventScroll:true});
  } else if (n.dataset.field === "tool") {
    route().tool = n.value;
    persist();
    drawPage();
    el.querySelector('[data-field="tool"]')?.focus({ preventScroll: true });
  } else if (n.dataset.check) {
    route()[n.dataset.check] = n.checked;
    persist();
  }
});
document.addEventListener("submit", (event) => {
  if (event.target.id!=="team-form") return;
  event.preventDefault();
  const form=event.target;
  const members=[...form.querySelectorAll("[data-member]")].map(input=>input.value.trim());
  if (!members.length || !members.every(Boolean)) {
    const empty=[...form.querySelectorAll("[data-member]")].find(input=>!input.value.trim());
    if (empty) { empty.value=""; empty.reportValidity(); }
    return;
  }
  const wasEditing = editTeam && teamReady(saved.team);
  saved.team = {id: teamReady(saved.team) ? saved.team.id : crypto.randomUUID(), members};
  delete saved.teamDraft;
  editTeam=false;
  persist();
  if (idNow()==="start" && !wasEditing) location.hash="watch";
  else drawPage(true);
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
