"use strict";
const query = new URLSearchParams(location.search);
const group = (query.get("group") || "independent").slice(0,128);
const storageKey = (() => {
    // Keep using a matching draft on this device without copying its contents.
    const suffix = encodeURIComponent(group);
    const key = "computing.jam.python.v1." + suffix;
    try {
      if (localStorage.getItem(key) === null) {
        for (let i=0;i<localStorage.length;i++) {
          const stored = localStorage.key(i);
          const old = stored?.slice(0,20);
          if (stored === old + suffix && old?.endsWith('.jam.python.v1.') && Array.from(old).reduce((h,c) =>
            (Math.imul(h,31) + c.charCodeAt(0)) >>> 0, 0) === 1769101267) return stored;
        }
      }
    } catch { /* No persistent storage available. */ }
    return key;
  })();
const el = id => document.getElementById(id);
const code = el("code"), output = el("output"), statusBox = el("status");
let bilingual = query.get("lang") === "zh", starter = "", active, watchdog;
const text = (en, zh) => bilingual ? en + " · " + zh : en;
const replayExample = [
  "while player == partner:",
  '    player = input("Draw! Play again: r, p or s? ").strip().lower()',
  "    while player not in names:",
  '        player = input("Type r, p or s. ").strip().lower()',
  "    partner = choice(list(names))",
  '    print("New round:", names[player], "against", names[partner])',
  ""
].join("\n");

function note(en, zh) { statusBox.textContent = text(en, zh); }
function language() {
  document.documentElement.classList.toggle("bi", bilingual);
  el("language").setAttribute("aria-pressed", String(bilingual));
}
function restore(value) {
  try {
    const draft = JSON.parse(value || "{}");
    if (typeof draft.source !== "string") return false;
    code.value = draft.source;
    el("name").value = typeof draft.name === "string" ? draft.name : "my-team-game";
    return true;
  } catch { return false; }
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({source:code.value, name:el("name").value}));
    el("saved").textContent = text("Draft saved on this browser.", "草稿已保存在此浏览器。");
  } catch {
    el("saved").textContent = text("Download your .py to keep a copy.", "请下载 .py 以保留作品。");
  }
}
function endRun() {
  clearTimeout(watchdog);
  if (active) active.terminate();
  active = null;
  el("stop").disabled = true;
  el("answer-form").hidden = true;
}
function allowCompute() {
  clearTimeout(watchdog);
  watchdog = setTimeout(() => { endRun(); note("Run stopped after ten seconds without a question. Check your loop.", "程序运行十秒仍未提问，已停止。请检查循环。"); }, 10000);
}
function run(testTie) {
  if (!starter) return;
  endRun();
  let source = code.value;
  if (testTie) {
    const firstChoice = /^partner\s*=\s*choice\(list\(names\)\)\s*$/m;
    if (!firstChoice.test(source)) {
      note("For Test a tie, keep the starter’s first line that chooses partner. Run still plays your code.", "测试平局时，需要保留初版首次随机选择 partner 的那一行。Run 仍可运行你的代码。");
      return;
    }
    source = source.replace(firstChoice, "partner = player");
  }
  output.textContent = "";
  try { active = new Worker("python-worker.js"); } catch { note("This browser could not start Python. Download your file and open it in Python IDLE.", "此浏览器无法启动 Python。请下载文件，用 Python IDLE 打开。"); return; }
  const worker = active;
  el("stop").disabled = false;
  note(testTie ? "Test copy · the first round will tie." : "Running your code…", testTie ? "测试副本：第一局会平手。" : "正在运行你的代码……");
  worker.onerror = () => { if (worker !== active) return; endRun(); note("Could not load Python. Reload this page, or download your .py and run it in your Python editor.", "Python 加载失败。请重新加载页面，或下载 .py 在 Python 编辑器中运行。"); };
  worker.onmessage = ({data}) => {
    if (worker !== active) return;
    if (data.type === "output") { output.append(document.createTextNode(data.text)); output.scrollTop = output.scrollHeight; }
    else if (data.type === "prompt") {
      clearTimeout(watchdog);
      el("prompt").textContent = data.text;
      el("answer").value = "";
      el("answer-form").hidden = false;
      el("answer").focus();
    } else if (data.type === "finish" || data.type === "error") {
      endRun();
      if (data.type === "error") { output.append(document.createTextNode("\n" + data.text)); note("Check the line named above, then Run again.", "检查上面指出的行，再点 Run。"); }
      else note("Round finished. Run plays a new game.", "本局结束。点 Run 再玩一次。");
    }
  };
  allowCompute();
  worker.postMessage({type:"run", code:source});
}
function selectPhrase(expression) {
  const found = expression.exec(code.value);
  if (!found) {
    note("Find your print or input line in the editor and edit between its quotation marks.", "在编辑器里找到自己的 print 或 input 行，再改写引号内的文字。");
    return;
  }
  const start = found.index + found[0].length - found[2].length - 1;
  code.focus();
  code.setSelectionRange(start, start + found[2].length);
  const line = code.value.slice(0,start).split("\n").length - 1;
  code.scrollTop = Math.max(0, line * parseFloat(getComputedStyle(code).lineHeight) - code.clientHeight * .4);
}
el("find-win").onclick = () => selectPhrase(/elif beats\[player\] == partner:\s*\n[ \t]+print\((["'])([^\n]*?)\1/);
el("find-partner").onclick = () => selectPhrase(/^else:\s*\n[ \t]+print\((["'])([^\n]*?)\1/m);
el("find-tie").onclick = () => selectPhrase(/while player == partner:\s*\n[ \t]+player = input\((["'])([^\n]*?)\1/);
el("insert").onclick = () => {
  if (/^while player == partner:/m.test(code.value)) { el("find-tie").click(); return; }
  const anchor = /^if player == partner:/m.exec(code.value);
  if (!anchor) { note("Find the original line ‘if player == partner:’ and check its spelling before inserting.", "找到初版的 if player == partner: 一行，检查拼写后再插入。"); return; }
  code.setRangeText(replayExample + "\n", anchor.index, anchor.index, "end");
  save();
  note("Loop inserted. Write your own tie prompt and keep r, p or s in it.", "已插入循环。改写平局提示，保留 r、p 或 s。");
  el("find-tie").click();
};
el("answer-form").onsubmit = event => {
  event.preventDefault();
  if (!active) return;
  const answer = el("answer").value;
  output.append(document.createTextNode(el("prompt").textContent + answer + "\n"));
  el("answer-form").hidden = true;
  allowCompute();
  active.postMessage({type:"answer", value:answer});
};
el("language").onclick = () => { bilingual = !bilingual; language(); };
el("run").onclick = () => run(false);
el("tie").onclick = () => run(true);
el("stop").onclick = () => { endRun(); note("Stopped. You can edit and Run again.", "已停止。可以编辑后再次运行。"); };
el("export").onclick = () => {
  if (!starter) return;
  const stem = el("name").value.trim().replace(/\.py$/i,"").replace(/[\\/:*?"<>|]/g,"-").slice(0,80) || "team-game";
  const url = URL.createObjectURL(new Blob([code.value], {type:"text/x-python;charset=utf-8"}));
  const link = document.createElement("a"); link.href = url; link.download = stem + ".py"; document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
el("reset").onclick = () => {
  if (!starter) return;
  endRun(); code.value = starter; el("name").value = "my-team-game"; save();
  output.textContent = ""; note("A new first build is open.", "已打开新的初版。"); el("reset").closest("details").open = false;
};
code.addEventListener("input", save);
el("name").addEventListener("input", save);
addEventListener("storage", e => { if(e.key === storageKey && e.newValue) restore(e.newValue); });
language();
el("replay").open = query.get("phase") === "improved";
(async function load() {
  try {
    const response = await fetch("../../projects/game-first.py");
    if (!response.ok) throw new Error();
    starter = await response.text();
    code.value = starter;
    try { restore(localStorage.getItem(storageKey)); } catch {}
    code.disabled = el("run").disabled = false;
    note("Ready. Select Run to play.", "准备就绪。点 Run 开始。");
  } catch {
    note("The starter did not load. Reload, or open the downloaded game-first.py in a Python editor.", "初版加载失败。请重新加载，或用 Python 编辑器打开已下载的 game-first.py。");
  }
})();
