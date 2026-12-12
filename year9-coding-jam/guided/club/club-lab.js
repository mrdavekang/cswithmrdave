"use strict";

const query = new URLSearchParams(location.search);
const group = (query.get("group") || "solo").slice(0, 160);
const storageKey = (() => {
    // Keep using a matching draft on this device without copying its contents.
    const suffix = encodeURIComponent(group);
    const key = "computing.codingjam.club-draft.v1." + suffix;
    try {
      if (localStorage.getItem(key) === null) {
        for (let i=0;i<localStorage.length;i++) {
          const stored = localStorage.key(i);
          const old = stored?.slice(0,30);
          if (stored === old + suffix && old?.endsWith('.codingjam.club-draft.v1.') && Array.from(old).reduce((h,c) =>
            (Math.imul(h,31) + c.charCodeAt(0)) >>> 0, 0) === 3270750763) return stored;
        }
      }
    } catch { /* No persistent storage available. */ }
    return key;
  })();
const model = window.ClubProject;
let draft = { ...model.defaults };
let storageOK = true;

try {
  const record = JSON.parse(localStorage.getItem(storageKey) || "null");
  if (record && typeof record === "object") {
    for (const [key, initial] of Object.entries(model.defaults)) {
      if (typeof record[key] === typeof initial) draft[key] = record[key];
    }
  }
} catch { storageOK = false; }

const byId = id => document.getElementById(id);
const nameBox = byId("club-name");
const timeBox = byId("club-when");
const placeBox = byId("club-where");
const addBack = byId("add-back-input");
const backWords = byId("back-label");
const form = byId("club-form");
let bilingual = query.get("lang") === "zh";
let status = "ready";

function setLanguage() {
  document.documentElement.dataset.bilingual = String(bilingual);
  byId("language").setAttribute("aria-pressed", String(bilingual));
}

function showStatus() {
  const states = {
    ready: ["Your draft stays in this browser.", "草稿保存在这个浏览器中。"],
    edited: ["Draft saved here. Run to see your changes.", "草稿已在此保存。点运行查看改动。"],
    fresh: ["Your website is running. Tap your club.", "网页已运行。点你自己的社团。"],
    downloaded: ["Download started. Open the .html file to check it.", "已开始下载。打开 .html 文件检查你的作品。"],
  };
  const [en, zh] = states[status];
  let message = en + (bilingual ? " " + zh : "");
  if (!storageOK) message = (status === "downloaded" ? message + " " : "") +
    "Browser saving is unavailable. Download your HTML before closing." +
    (bilingual ? " 浏览器无法保存。关闭前请下载你的 HTML。" : "");
  byId("save-status").textContent = message;
}

function readDraft() {
  return { name: nameBox.value, when: timeBox.value, where: placeBox.value,
    canGoBack: addBack.checked, backLabel: backWords.value };
}
function saveDraft() {
  draft = readDraft();
  try {
    localStorage.setItem(storageKey, JSON.stringify(draft));
    storageOK = true;
  } catch { storageOK = false; }
}

function refreshSource() {
  const safe = v => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  const lines = [
    '<span class="club-name">' + safe(nameBox.value) + '</span>',
    '<span data-when>' + safe(timeBox.value) + '</span>',
    '<span data-where>' + safe(placeBox.value) + '</span>',
  ];
  byId("source-snippet").textContent = lines.join("\n");
}

function syncBackField() {
  byId("back-name-field").hidden = !addBack.checked;
  backWords.disabled = !addBack.checked;
}
function checkedValues() {
  for (const input of [nameBox, timeBox, placeBox, backWords]) {
    input.setCustomValidity(!input.disabled && !input.value.trim()
      ? (bilingual ? "Write a few words here. 请填写这一项。" : "Write a few words here.") : "");
  }
  return form.reportValidity();
}
function run(scrollToPreview) {
  if (!checkedValues()) return false;
  saveDraft();
  byId("live-site").srcdoc = model.documentFor(draft, bilingual);
  status = "fresh";
  showStatus();
  if (scrollToPreview && matchMedia("(max-width:740px)").matches) {
    byId("preview-area").scrollIntoView({ block: "start" });
  }
  return true;
}

nameBox.value = draft.name;
timeBox.value = draft.when;
placeBox.value = draft.where;
addBack.checked = draft.canGoBack;
backWords.value = draft.backLabel;
syncBackField();
setLanguage();
refreshSource();
byId("live-site").srcdoc = model.documentFor(draft, bilingual);
showStatus();

form.addEventListener("input", event => {
  if (event.target === addBack) syncBackField();
  if (event.target instanceof HTMLInputElement) event.target.setCustomValidity("");
  saveDraft();
  refreshSource();
  status = "edited";
  showStatus();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  run(true);
});
byId("language").addEventListener("click", () => {
  bilingual = !bilingual;
  setLanguage();
  byId("live-site").srcdoc = model.documentFor(readDraft(), bilingual);
  showStatus();
});
byId("return-editor").addEventListener("click", () => {
  const focus = entryPhase === "improved" ? addBack : nameBox;
  focus.focus({ preventScroll: true });
  focus.scrollIntoView({ block: "center" });
});
byId("save").addEventListener("click", () => {
  if (!run(false)) return;
  const file = new Blob([model.documentFor(draft, bilingual)], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  const clean = draft.name.trim().replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, "-").slice(0, 48);
  link.download = (clean || "club") + " - website.html";
  link.href = url;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  status = "downloaded";
  showStatus();
});
const entryPhase = query.get("phase") || query.get("stage") || "first";
if (entryPhase === "improved" || entryPhase === "improve") {
  // A checkbox can receive focus on a tablet without raising its virtual keyboard.
  requestAnimationFrame(() => {
    byId("add-back").scrollIntoView({ block: "center" });
    addBack.focus({ preventScroll: true });
  });
}
