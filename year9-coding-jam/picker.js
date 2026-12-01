const prompts = [
  { text: "ROBOT CHEF", chinese: "机器人厨师", image: "robot-chef.svg" },
  { text: "SPACE CAT", chinese: "太空猫", image: "space-cat.svg" },
];

// Five-row glyphs are converted to vertical columns and fed across the LED window.
const letters = {
  A: ["01110", "10001", "11111", "10001", "10001"],
  B: ["11110", "10001", "11110", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "01111"],
  E: ["11111", "10000", "11110", "10000", "11111"],
  F: ["11111", "10000", "11110", "10000", "10000"],
  H: ["10001", "10001", "11111", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "11110", "10000", "10000"],
  R: ["11110", "10001", "11110", "10100", "10010"],
  S: ["01111", "10000", "01110", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100"],
};

const style = `
.cj-picker{container:picker / inline-size;--ink:#272642;--paper:#fff9e9;width:100%;min-width:0;color:var(--ink);font-family:inherit;text-align:left;line-height:1.3}
.cj-picker *{box-sizing:border-box}
.cj-picker .pj-mat{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);align-items:center;gap:clamp(8px,3.4%,29px);padding:clamp(9px,3.4%,26px);border:1px solid #c7cecb;border-radius:18px;background-color:#e2eeeb;background-image:linear-gradient(#bacfc552 1px,transparent 1px),linear-gradient(90deg,#bacfc552 1px,transparent 1px);background-size:19px 19px}
.cj-picker .pj-unit{width:100%;min-width:0;position:relative;align-self:center}
.cj-picker .pj-board{width:100%;aspect-ratio:310/208;position:relative;filter:drop-shadow(0 4px 0 #1a32432b)}
.cj-picker .pj-hardware{position:absolute;inset:0;width:100%;height:100%;display:block}
.cj-picker .pj-matrix{position:absolute;left:36.2%;top:24%;width:27.6%;height:42%;display:grid;grid-template:repeat(5,1fr)/repeat(5,1fr);gap:10% 9%;padding:1%;background:#191b32;border-radius:3px}
.cj-picker .pj-led{width:100%;height:100%;min-width:0;background:#443342;border-radius:1px;border-top:1px solid #5b4756}
.cj-picker .pj-led[data-on]{background:#ff9188;border-color:#ffb1a3;box-shadow:0 0 5px #ff5459}
.cj-picker .pj-key,.cj-picker .pj-unused{position:absolute;top:35%;left:6.4%;display:grid;place-content:center;min-width:44px;min-height:44px;width:15.4%;aspect-ratio:1;background:#d9deeb;color:#fff;border:2px solid #19192a;border-radius:8px;padding:0;font:750 clamp(13px,4.3cqi,23px)/1 ui-monospace,SFMono-Regular,Consolas,monospace;box-shadow:inset 0 0 0 2px #a6a9bf,0 2px 0 #080a19;cursor:pointer;touch-action:manipulation}
.cj-picker .pj-key span,.cj-picker .pj-unused span{display:grid;place-content:center;width:clamp(27px,8.1cqi,42px);height:clamp(27px,8.1cqi,42px);border-radius:50%;background:#39374e;box-shadow:inset 0 2px 3px #9091a1;line-height:1}
.cj-picker .pj-key[data-action=pick] span{color:#f2fdc1}
.cj-picker .pj-key[data-action=replay],.cj-picker .pj-unused{left:auto;right:6.4%}
.cj-picker .pj-unused{background:#b8b8c8;opacity:.5;cursor:default}
.cj-picker .pj-key:hover span{background:#4a4466}
.cj-picker .pj-key:active,.cj-picker .pj-key.pj-press{transform:translateY(2px);box-shadow:inset 0 0 0 2px #a6a9bf}
.cj-picker .pj-key:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 6px #6a4aca}
.cj-picker .pj-keyline{display:flex;align-items:baseline;justify-content:center;flex-wrap:wrap;gap:2px 10px;margin:11px 0 0;font-size:clamp(12px,2.4cqi,15px);font-weight:650;color:#293d40;text-align:center}
.cj-picker .pj-keyline b{font-family:ui-monospace,monospace;color:#332460;font-weight:800}
.cj-picker .pj-sheet{position:relative;min-width:0;display:grid;place-items:center;padding:6px 6px 8px;margin:0 1% 0 0;background:var(--paper);border:1px solid #d8cfae;border-radius:2px 3px 9px 3px;box-shadow:2px 4px 0 #8aa89f50;transform:rotate(2deg);background-image:repeating-linear-gradient(0deg,transparent 0 19px,#e6dbb74f 19px 20px)}
.cj-picker .pj-sheet:before{content:'';height:12px;width:34%;position:absolute;left:33%;top:-6px;background:#f8ce71cc;clip-path:polygon(2% 0,100% 1%,97% 30%,100% 58%,97% 100%,0 100%,3% 67%,0 40%);transform:rotate(-5deg)}
.cj-picker .pj-sketch{height:auto;width:100%;aspect-ratio:300/226;display:block;object-fit:contain}
.cj-picker .pj-sketch[hidden]{display:none}
.cj-picker .pj-sheet figcaption{font-family:inherit;line-height:1.3;font-size:clamp(12px,2.4cqi,15px);font-weight:650;text-align:center;color:#4d4353;padding:2px 2px 0;margin:0}
.cj-picker .pj-status{display:flex;align-items:center;justify-content:center;min-height:2.6em;padding:8px 5px 0;margin:0;color:var(--ink);font-size:clamp(15px,2.9cqi,20px);font-weight:700;line-height:1.3;text-align:center;overflow-wrap:anywhere}
.cj-picker .pj-status[lang=zh-Hans]{line-height:1.45}
@container picker (max-width:380px){.cj-picker .pj-mat{padding:9px 6px;gap:5px;grid-template-columns:minmax(0,1.2fr) minmax(0,.80fr)}.cj-picker .pj-key,.cj-picker .pj-unused{min-width:40px;min-height:44px;top:30%}.cj-picker .pj-keyline{gap:1px 6px;font-size:11px}.cj-picker .pj-sheet{padding:3px 3px 6px}}
@media(prefers-reduced-motion:no-preference){.cj-picker .pj-arrive{animation:pj-arrive .38s ease-out}@keyframes pj-arrive{from{opacity:0;transform:translateY(5px) rotate(-4deg)}to{opacity:1;transform:none}}}
`;

const shell = `<svg class="pj-hardware" viewBox="0 0 310 208" aria-hidden="true">
  <defs><pattern id="pj-gold" width="10" height="12" patternUnits="userSpaceOnUse"><path d="M1 0v9M7 1v8" stroke="#d9a850" stroke-width="1.3"/></pattern></defs>
  <path d="M19 3h272a16 16 0 0 1 16 16v170a16 16 0 0 1-16 16H19A16 16 0 0 1 3 189V19A16 16 0 0 1 19 3Z" fill="#292b46" stroke="#35334f" stroke-width="4"/>
  <path d="M3 22Q3 3 22 3h64L34 43h-9l25-22H34L3 47Z" fill="#9a86e2"/>
  <path d="M307 38v16l-17 17h-10z" fill="#f28476"/>
  <g fill="none" stroke="#575675" stroke-width="1.3"><path d="M66 154h16l8-8h19m128 11h-14l-8-8h-19M69 55h15l11 11m134-15h-13l-11 11M65 148h13l8-8h14m132 9h-10l-9-8h-9"/><circle cx="109" cy="146" r="2"/><circle cx="196" cy="149" r="2"/></g>
  <path d="M143 22h24a8 8 0 0 1 0 16h-24a8 8 0 0 1 0-16Z" fill="none" stroke="#c3adee" stroke-width="3.5"/><circle cx="146" cy="30" r="2.5" fill="#c3adee"/><circle cx="164" cy="30" r="2.5" fill="#c3adee"/>
  <g fill="#a6a2ba"><circle cx="14" cy="99" r="2.3"/><circle cx="296" cy="99" r="2.3"/><circle cx="90" cy="38" r="1.9"/><circle cx="221" cy="38" r="1.9"/></g>
  <path d="M4 182h302v11q0 11-13 11H17Q4 204 4 191Z" fill="#f2cb76"/><path d="M5 186h300v17H7Z" fill="url(#pj-gold)"/>
  <g fill="#f2cb76" stroke="#c99d55" stroke-width="1"><path d="M10 201v-17c0-9 7-16 16-16s16 7 16 16v19m42 0v-19a16 16 0 0 1 32 0v19m24 0v-19a16 16 0 0 1 32 0v19m24 0v-19a16 16 0 0 1 32 0v19m39 0v-19a16 16 0 0 1 32 0v17"/></g>
  <g fill="#262941"><circle cx="26" cy="183" r="8"/><circle cx="100" cy="183" r="8"/><circle cx="156" cy="183" r="8"/><circle cx="212" cy="183" r="8"/><circle cx="283" cy="183" r="8"/></g>
  <g font-family="sans-serif" font-size="8" font-weight="bold" fill="#342d40" text-anchor="middle"><text x="26" y="201">0</text><text x="100" y="201">1</text><text x="156" y="201">2</text><text x="212" y="201">3V</text><text x="283" y="201">GND</text></g>
</svg>`;

const emptySketch = `<svg class="pj-sketch" data-empty viewBox="0 0 300 226" aria-hidden="true" fill="none" stroke="#50486e" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="147" cy="121" rx="69" ry="61" fill="#eee3fb" stroke="none"/>
  <path d="M104 103c6-27 55-33 70-12 17 25-15 28-22 40-3 7-4 12-4 16" stroke-width="8"/><circle cx="146" cy="163" r="5" fill="#50486e"/>
  <g transform="rotate(34 219 79)" stroke-width="3"><path d="M212 40h13v76l-7 18-6-18z" fill="#ffc861"/><path d="m212 115 6 19 7-19" fill="#fbddb8"/><path d="m216 128 2 6 2-6z" fill="#50486e"/><path d="M212 40c0-7 14-7 14 0v11h-14z" fill="#f18781"/><path d="M213 54h12m-6 3v56" stroke-width="1.8"/></g>
  <path d="m74 81-6-8m8 1-3-8m13 85-9 4m120 6 8 1m-15 7 5 6" stroke-width="2.2"/>
</svg>`;

function columnsFor(message) {
  const columns = [0];
  for (const character of message) {
    const rows = letters[character];
    if (rows) {
      for (let x = 0; x < 5; x++) {
        let bits = 0;
        rows.forEach((row, y) => {
          if (row[x] === "1") bits |= 1 << y;
        });
        columns.push(bits);
      }
      columns.push(0);
    } else {
      columns.push(0, 0);
    }
  }
  return [...columns, 0, 0, 0, 0, 0];
}

export function mount(host, { lang = "en", version = "improved" } = {}) {
  const zh = /^(zh|bi|both)/i.test(lang);
  const improved = version !== "first";
  const t = (english, chinese) => (zh ? `${english} / ${chinese}` : english);
  const instructions = t(
    "Press A to get a drawing prompt.",
    "按 A，抽取一个绘画题目。",
  );
  const pickLabel = t("A · Pick a drawing prompt", "A · 抽取绘画题目");
  const replayLabel = t(
    "B · Show the same prompt again",
    "B · 再显示一次刚才的题目",
  );
  const controller = new AbortController();
  const listener = { signal: controller.signal };
  const pressedTimers = new Set();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = null;
  let timer;
  const key = (letter, action, label) =>
    `<button type="button" class="pj-key" data-action="${action}" aria-label="${label}" title="${label}" aria-keyshortcuts="${letter}"><span>${letter}</span></button>`;
  host.innerHTML = `<style>${style}</style><section class="cj-picker" aria-label="${t("Drawing prompt picker", "绘画题目抽选器")}"><div class="pj-mat" data-art><div class="pj-unit"><div class="pj-board">${shell}<div class="pj-matrix" aria-hidden="true">${'<i class="pj-led"></i>'.repeat(25)}</div>${key("A", "pick", pickLabel)}${improved ? key("B", "replay", replayLabel) : '<span aria-hidden="true" class="pj-unused"><span>B</span></span>'}</div><div class="pj-keyline"><span><b>A</b> ${t("Pick", "抽题")}</span>${improved ? `<span><b>B</b> ${t("Show again", "再显示一次")}</span>` : ""}</div></div><figure class="pj-sheet">${emptySketch}<img class="pj-sketch" data-doodle alt="" hidden><figcaption>${t("My sketchbook", "我的速写本")}</figcaption></figure></div><p class="pj-status" data-status role="status" aria-live="polite" aria-atomic="true">${instructions}</p></section>`;
  delete host.dataset.prompt;
  host.dataset.scrollState = "ready";
  const lights = [...host.querySelectorAll(".pj-led")];
  const oldPaper = host.querySelector("[data-empty]");
  const newPaper = host.querySelector("[data-doodle]");
  const status = host.querySelector("[data-status]");
  const a = host.querySelector('[data-action="pick"]');
  const b = host.querySelector('[data-action="replay"]');
  function showColumns(columns, index = 0) {
    lights.forEach((led, pixel) => {
      const column = columns[index + (pixel % 5)] || 0;
      led.toggleAttribute(
        "data-on",
        Boolean(column & (1 << Math.floor(pixel / 5))),
      );
    });
  }
  function pulse(button) {
    button.classList.add("pj-press");
    const task = window.setTimeout(() => {
      button.classList.remove("pj-press");
      pressedTimers.delete(task);
    }, 130);
    pressedTimers.add(task);
  }
  function display(replaying) {
    window.clearTimeout(timer);
    host.dataset.prompt = current.text;
    host.dataset.scrollState = replaying ? "replaying" : "scrolling";
    status.textContent = replaying
      ? t(`Same prompt · ${current.text}`, `再看一次 · ${current.chinese}`)
      : t(`Draw ${current.text}`, `来画一画 · ${current.chinese}`);
    oldPaper.setAttribute("hidden", "");
    newPaper.src = new URL(
      `./media/drawing-illustrations/${current.image}`,
      import.meta.url,
    ).href;
    newPaper.alt = t(
      `One possible sketch of ${current.text.toLowerCase()}`,
      `绘画示例：${current.chinese}`,
    );
    newPaper.hidden = false;
    newPaper.classList.remove("pj-arrive");
    if (!replaying && !reducedMotion.matches) {
      void newPaper.offsetWidth;
      newPaper.classList.add("pj-arrive");
    }
    const columns = columnsFor(current.text);
    let index = 0;
    function finish() {
      host.dataset.scrollState = "finished";
      showColumns([]);
      status.textContent = improved
        ? t("Missed it? Press B to see it again.", "没看清？按 B 再看一次。")
        : t(
            "Your turn to sketch. Press A for another draw.",
            "现在动手画。按 A 可重新抽题。",
          );
    }
    function tick() {
      showColumns(columns, index++);
      if (index >= columns.length - 4) finish();
      else timer = window.setTimeout(tick, 92);
    }
    if (reducedMotion.matches) {
      showColumns(columns, 1);
      timer = window.setTimeout(finish, 5500);
    } else tick();
  }
  function pick() {
    pulse(a);
    current = prompts[Math.random() < 0.5 ? 0 : 1];
    display(false);
  }
  function replay() {
    pulse(b);
    if (!current) {
      status.textContent = t(
        "Pick a prompt with A first. Then B will show it again.",
        "先按 A 抽题，再按 B 重看。",
      );
      return;
    }
    display(true);
  }
  a.addEventListener("click", pick, listener);
  if (b) b.addEventListener("click", replay, listener);
  host.addEventListener(
    "keydown",
    (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey)
        return;
      const letter = event.key.toLowerCase();
      if (letter === "a" || (b && letter === "b")) {
        event.preventDefault();
        if (letter === "a") pick();
        else replay();
      }
    },
    listener,
  );
  return () => {
    controller.abort();
    window.clearTimeout(timer);
    pressedTimers.forEach((id) => window.clearTimeout(id));
  };
}
