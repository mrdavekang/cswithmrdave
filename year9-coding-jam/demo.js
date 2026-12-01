const params = new URLSearchParams(location.search);
const entries = {
  draw: [
    "What shall I draw?",
    "我该画什么？",
    "MakeCode · micro:bit",
    "Press A for an idea. In the improved version, press B to see the same idea again.",
    "按 A 获取灵感。改进版中，按 B 再看同一个题目。",
  ],
  kit: [
    "Design our team kit",
    "设计队服",
    "Scratch",
    "Tap the mascot to try a different kit.",
    "点一下吉祥物，换一套队服。",
  ],
  tour: [
    "Find the hall",
    "找到礼堂",
    "Scratch",
    "Start at the school gate. Try “Find the hall”.",
    "从校门出发，点“找到礼堂”。",
  ],
  dots: [
    "Five-dot face",
    "五点画脸",
    "MIT App Inventor",
    "Use five taps to draw a face. Can a friend guess the expression?",
    "点五下画一张脸。朋友能猜出是什么表情吗？",
  ],
  game: [
    "Who goes first?",
    "谁先开始？",
    "Python",
    "Choose rock, paper or scissors. Who gets the first turn?",
    "选择石头、布或剪刀，看看谁先开始。",
  ],
};
const id = Object.hasOwn(entries, params.get("sample"))
  ? params.get("sample")
  : "draw";
const lang = params.get("lang") === "zh" ? "zh" : "en",
  version = params.get("version") === "first" ? "first" : "improved";
const embedded = params.get("embed") === "1";
document.documentElement.classList.toggle("embedded", embedded);
const e = entries[id],
  bi = (en, zh) => (lang === "zh" ? en + " · " + zh : en);
document.documentElement.lang = "en";
document.title = bi(e[0], e[1]) + " · Coding Jam";
document.querySelector("#title").textContent = bi(e[0], e[1]);
document.querySelector("#category").textContent = e[2];
document.querySelector("#hint").textContent = bi(e[3], e[4]);
document.querySelector("#return").textContent = bi(
  "Back to the jam",
  "返回创作挑战",
);
function destination(key, value) {
  const next = new URL(location.href);
  next.searchParams.set(key, value);
  return next.href;
}
const langButton = document.querySelector("#language");
langButton.textContent = lang === "en" ? "English + 中文" : "English only";
langButton.onclick = () =>
  location.assign(destination("lang", lang === "en" ? "zh" : "en"));
for (const [key, text, zh] of [
  ["first", "First build", "初版"],
  ["improved", "Improved", "改进版"],
]) {
  const a = document.createElement("a");
  a.href = destination("version", key);
  a.textContent = bi(text, zh);
  if (key === version) a.setAttribute("aria-current", "page");
  document.querySelector("#versions").append(a);
}
const host = document.querySelector("#demo-host");
try {
  const options = { lang, version };
  const clean =
    id === "draw"
      ? (await import("./picker.js")).mount(host, options)
      : (await import("./samples.js")).mountSample(id, host, options);
  if (typeof clean === "function")
    addEventListener("pagehide", clean, { once: true });
  document.body.dataset.ready = "true";
  if (embedded && window.parent !== window) {
    const update = () =>
      parent.postMessage(
        {
          type: "coding-jam-height",
          height: Math.ceil(host.getBoundingClientRect().height),
        },
        location.origin,
      );
    new ResizeObserver(update).observe(host);
    update();
  }
} catch (error) {
  host.textContent = bi(
    "The demo could not open. Reload this page to try again.",
    "示范未能打开，请刷新页面再试。",
  );
  console.error(error);
}
