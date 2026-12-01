const art = new URL("./media/sample-art/", import.meta.url);
const sheet = new URL("./samples.css", import.meta.url).href;
let instanceNumber = 0;

function installStyles() {
  if (document.querySelector("link[data-jam-samples]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = sheet;
  link.dataset.jamSamples = "";
  document.head.append(link);
}

function chip(text, kind = "") {
  return '<span class="toy-chip ' + kind + '">' + text + "</span>";
}

function icon(kind) {
  const shapes = {
    rock: '<path d="M6 22l3-9 6-5 9 1 5 8-2 8-9 4-8-2z" fill="#b8b3f3" stroke="#392d62"/><path d="M9 14l8 3 6-7m-6 7 2 11" fill="none" stroke="#7566bd"/>',
    paper:
      '<path d="M8 5h15l5 5v19H8z" fill="#fff1cf" stroke="#674f3e"/><path d="M23 5v6h5m-15 5h10m-10 5h8" fill="none" stroke="#9f7148"/>',
    scissors:
      '<path d="M15 21L27 6M18 20 8 6" stroke="#d6f0fc" stroke-width="4"/><path d="M15 21L27 6M18 20 8 6" stroke="#42677b" stroke-width="1.7"/><circle cx="11" cy="24" r="4.9" fill="#fa8e70" stroke="#683d46"/><circle cx="22" cy="24" r="4.9" fill="#fa8e70" stroke="#683d46"/><circle cx="16.6" cy="17.5" r="1.8" fill="#2f4352"/>',
    mystery:
      '<path d="M11 12a6 6 0 0 1 12 0c0 5-6 5-6 10" stroke="#a69ec9" stroke-width="2.8" fill="none"/><circle cx="17" cy="27" r="1.5" fill="#a69ec9" stroke="none"/>',
  };
  return (
    '<svg aria-hidden="true" viewBox="0 0 35 35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    shapes[kind] +
    "</svg>"
  );
}

function forKit(root, t, improved) {
  const home = art + "kit-home.svg";
  const away = art + "kit-away.svg";
  root.innerHTML =
    '<div class="toy-top"><h3>' +
    t("Design our team kit", "设计队服") +
    "</h3></div>" +
    '<button type="button" data-action="kit" data-art class="kit-stage" aria-label="' +
    t("Tap the tiger to switch kits", "点击老虎切换队服") +
    '">' +
    '<img class="kit-field" src="' +
    art +
    'pitch.svg" alt="">' +
    '<img class="kit-tiger" src="' +
    home +
    '" alt="">' +
    (improved ? '<span class="kit-key"></span>' : "") +
    '<span class="kit-invite">' +
    t("Tap the tiger", "点击老虎") +
    "</span>" +
    '</button><div class="toy-result" data-status role="status"></div>';
  const picture = root.querySelector(".kit-tiger");
  const label = root.querySelector(".kit-key");
  const status = root.querySelector("[data-status]");
  let awayKit = false;
  function show(justTapped) {
    picture.src = awayKit ? away : home;
    const style = awayKit
      ? t("Coral stripes", "珊瑚色条纹")
      : t("Blue sash", "蓝色斜纹");
    if (label) {
      label.textContent = awayKit ? t("AWAY", "客场") : t("HOME", "主场");
      label.classList.toggle("away", awayKit);
    }
    const name = awayKit
      ? t("Away kit", "客场队服")
      : t("Home kit", "主场队服");
    status.textContent = improved ? name + " · " + style : style;
    root.dataset.kit = awayKit ? "away" : "home";
    if (
      justTapped &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      picture.animate
    ) {
      picture.animate(
        [
          { transform: "translateY(3px) rotate(-2deg)" },
          { transform: "translateY(-5px) rotate(2deg)" },
          { transform: "none" },
        ],
        { duration: 310 },
      );
    }
  }
  root.querySelector('[data-action="kit"]').addEventListener("click", () => {
    awayKit = !awayKit;
    show(true);
  });
  show(false);
}

function forTour(root, t, improved) {
  const label = (x, y, w, words, kind) =>
    '<g transform="translate(' +
    x +
    " " +
    y +
    ')" class="tour-label ' +
    kind +
    '"><rect x="' +
    -w / 2 +
    '" y="-13" width="' +
    w +
    '" height="18" rx="5"/><text text-anchor="middle" y="0">' +
    words +
    "</text></g>";
  root.innerHTML =
    '<div class="toy-top"><h3>' +
    t("Find the hall", "去礼堂") +
    "</h3></div>" +
    '<div class="tour-map" data-art role="img" aria-label="' +
    t(
      "A sample school map. The route starts at the gate.",
      "示例校园地图。路线从校门开始。",
    ) +
    '">' +
    '<img src="' +
    art +
    'campus.svg" alt=""><svg aria-hidden="true" viewBox="0 0 480 215">' +
    '<g class="tour-way"><path d="M72 174H227V91H400" class="tour-path"/><path d="M393 86l8 5-8 5" fill="none" stroke="#19736e" stroke-width="4"/>' +
    '<circle cx="400" cy="91" r="4" fill="#19736e"/>' +
    label(
      400,
      20,
      t("Hall", "礼堂").length > 5 ? 74 : 46,
      t("Hall", "礼堂"),
      "map-hall",
    ) +
    (improved
      ? '<path d="M244 136l-15 29" fill="none" stroke="#6a4388" stroke-width="2"/><circle cx="227" cy="174" r="7" fill="none" stroke="#6a4388" stroke-width="3"/>' +
        label(
          276,
          132,
          t("Library", "图书馆").length > 9 ? 101 : 62,
          t("Library", "图书馆"),
          "map-library",
        )
      : "") +
    '</g><circle cx="72" cy="174" r="5" fill="#173b48" stroke="white" stroke-width="2"/>' +
    label(
      73,
      202,
      t("Gate", "校门").length > 6 ? 81 : 51,
      t("Gate", "校门"),
      "map-gate",
    ) +
    '</svg></div><div class="toy-controls"><button class="toy-button" type="button" data-action="hall">' +
    t("Find the hall", "找到礼堂") +
    '</button></div><div class="toy-result" data-status role="status"></div>';
  const status = root.querySelector("[data-status]");
  status.textContent = t("Start at the gate.", "从校门出发。");
  const map = root.querySelector(".tour-map");
  root.querySelector('[data-action="hall"]').addEventListener("click", () => {
    map.classList.add("with-route");
    status.textContent = improved
      ? t(
          "From the gate, turn left at the library, then right to the hall.",
          "从校门出发，在图书馆左转，再右转到礼堂。",
        )
      : t(
          "From the gate, turn left, then right.",
          "从校门出发，先左转，再右转。",
        );
    map.setAttribute("aria-label", status.textContent);
    root.dataset.route = "shown";
  });
}

function forDots(root, t, improved) {
  const id = "jam-dot-grid-" + ++instanceNumber;
  root.innerHTML =
    '<div class="toy-top"><h3>' +
    t("Five-dot face", "五点表情") +
    "</h3>" +
    chip("0 / 5", "dot-count") +
    "</div>" +
    '<svg class="dot-pad" data-art data-action="canvas" viewBox="0 0 400 170" tabindex="0" role="button" aria-label="' +
    t(
      "Drawing pad. Tap to place a dot. With a keyboard, move with arrow keys and press Space.",
      "画板。点击画点；用键盘时，按方向键移动，再按空格键画点。",
    ) +
    '">' +
    '<defs><pattern id="' +
    id +
    '" width="18" height="18" patternUnits="userSpaceOnUse">' +
    '<path d="M18 0H0v18" fill="none" stroke="#d9cacf" stroke-width=".75"/></pattern></defs>' +
    '<rect width="400" height="170" fill="#fff9f3"/><rect width="400" height="170" fill="url(#' +
    id +
    ')"/>' +
    '<g class="drawn-dots"></g><g class="dot-cross" fill="none" stroke="#514179" stroke-width="2"><circle r="7"/><path d="M-11 0h5m12 0h5M0-11v5m0 12v5"/></g></svg>' +
    '<div class="dots-toolbar"><span class="dot-help">' +
    t("Tap the grid to draw a face.", "点击方格，画一张脸。") +
    "</span>" +
    (improved
      ? '<button type="button" data-action="clear" class="toy-button small">' +
        t("Clear", "清空") +
        "</button>"
      : "") +
    '</div><div class="toy-result" data-status role="status"></div>';
  const canvas = root.querySelector('[data-action="canvas"]');
  const layer = root.querySelector(".drawn-dots");
  const counter = root.querySelector(".dot-count");
  const status = root.querySelector("[data-status]");
  const cross = root.querySelector(".dot-cross");
  let count = 0;
  let x = 200;
  let y = 85;
  function crossAt() {
    cross.setAttribute("transform", "translate(" + x + " " + y + ")");
  }
  function addDot(px, py) {
    if (count >= 5) return;
    const dot = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    dot.setAttribute("cx", String(Math.max(7, Math.min(393, px))));
    dot.setAttribute("cy", String(Math.max(7, Math.min(163, py))));
    dot.setAttribute("r", "6.5");
    dot.setAttribute("fill", "#403861");
    layer.append(dot);
    count++;
    counter.textContent = count + " / 5";
    root.dataset.dots = count;
    status.textContent =
      count === 5
        ? t(
            "Five dots! Ask a friend to guess the expression.",
            "五个点画好了！请朋友猜猜这是什么表情。",
          )
        : t(count + " of 5 dots placed.", "已画 " + count + " 个点，共 5 个。");
  }
  canvas.addEventListener("click", (event) => {
    if (!event.detail) {
      addDot(x, y);
      return;
    }
    const transform = canvas.getScreenCTM();
    if (!transform) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      transform.inverse(),
    );
    addDot(point.x, point.y);
  });
  canvas.addEventListener("keydown", (event) => {
    const moves = {
      ArrowLeft: [-14, 0],
      ArrowRight: [14, 0],
      ArrowUp: [0, -14],
      ArrowDown: [0, 14],
    };
    if (moves[event.key]) {
      event.preventDefault();
      canvas.classList.add("keys");
      x = Math.max(8, Math.min(392, x + moves[event.key][0]));
      y = Math.max(8, Math.min(162, y + moves[event.key][1]));
      crossAt();
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      canvas.classList.add("keys");
      addDot(x, y);
    }
  });
  canvas.addEventListener("blur", () => canvas.classList.remove("keys"));
  const clear = root.querySelector('[data-action="clear"]');
  if (clear)
    clear.addEventListener("click", () => {
      count = 0;
      root.dataset.dots = 0;
      layer.replaceChildren();
      counter.textContent = "0 / 5";
      status.textContent = t(
        "A clean canvas. Pass it to the next player.",
        "画板清空了，把它交给下一位玩家。",
      );
    });
  crossAt();
  root.dataset.dots = 0;
  status.textContent = t(
    "Can you make a face in five dots?",
    "你能用五个点画出一张脸吗？",
  );
}

function forGame(root, t, improved) {
  const moves = ["rock", "paper", "scissors"];
  const names = {
    rock: t("Rock", "石头"),
    paper: t("Paper", "布"),
    scissors: t("Scissors", "剪刀"),
  };
  const beats = { rock: "scissors", paper: "rock", scissors: "paper" };
  function tile(key, title) {
    return (
      '<div class="rps-tile" data-tile="' +
      key +
      '"><span>' +
      title +
      '</span><div class="rps-token">' +
      icon("mystery") +
      "</div><b>?</b></div>"
    );
  }
  root.innerHTML =
    '<div class="toy-top"><h3>' +
    t("Who goes first?", "谁先开始？") +
    "</h3></div>" +
    '<div class="rps-arena" data-art>' +
    tile("you", t("You", "你")) +
    "<strong>VS</strong>" +
    tile("opponent", t("Partner’s move¹", "同伴的招式¹")) +
    '</div><div class="rps-moves">' +
    moves
      .map(
        (move) =>
          '<button class="rps-pick" type="button" data-action="' +
          move +
          '">' +
          icon(move) +
          "<span>" +
          names[move] +
          "</span></button>",
      )
      .join("") +
    '</div><div class="rps-bottom"><div class="toy-result" data-status role="status"></div>' +
    (improved
      ? '<button type="button" class="toy-button small" data-action="again" hidden></button>'
      : "") +
    '</div><small class="rps-foot">' +
    t("¹ The computer picks for your partner.", "¹ 电脑为同伴随机出招。") +
    "</small>";
  const status = root.querySelector("[data-status]");
  const replay = root.querySelector('[data-action="again"]');
  function setTile(who, move) {
    const el = root.querySelector('[data-tile="' + who + '"]');
    el.querySelector(".rps-token").innerHTML = icon(move || "mystery");
    el.querySelector("b").textContent = move ? names[move] : "?";
  }
  function startRound() {
    setTile("you");
    setTile("opponent");
    root.dataset.outcome = "ready";
    status.textContent = t(
      "Pick your move. Win to go first.",
      "选择一招，胜者先开始。",
    );
    root.querySelectorAll(".rps-pick").forEach((b) => {
      b.disabled = false;
      b.removeAttribute("aria-pressed");
    });
    if (replay) replay.hidden = true;
  }
  for (const move of moves) {
    root
      .querySelector('[data-action="' + move + '"]')
      .addEventListener("click", () => {
        const computer = moves[Math.floor(Math.random() * moves.length)];
        setTile("you", move);
        setTile("opponent", computer);
        const tie = computer === move;
        root.dataset.outcome = tie
          ? "draw"
          : beats[move] === computer
            ? "win"
            : "loss";
        status.textContent = tie
          ? t("Draw! Nobody goes first yet.", "平局！暂时没人先开始。")
          : beats[move] === computer
            ? t("You win! You go first.", "你赢了！你先开始。")
            : t("Your partner wins and goes first.", "同伴赢了，先开始。");
        root.querySelectorAll(".rps-pick").forEach((b) => {
          if (improved) b.disabled = true;
          b.setAttribute("aria-pressed", String(b.dataset.action === move));
        });
        if (replay) {
          replay.textContent = tie
            ? t("Play the tie again", "平局再来一轮")
            : t("New round", "新一轮");
          replay.hidden = false;
        }
      });
  }
  if (replay)
    replay.addEventListener("click", () => {
      startRound();
      root.querySelector('[data-action="rock"]').focus({ preventScroll: true });
    });
  startRound();
}

const factories = { kit: forKit, tour: forTour, dots: forDots, game: forGame };

export function mountSample(
  id,
  host,
  { lang = "en", version = "improved" } = {},
) {
  if (!Object.hasOwn(factories, id))
    throw new Error("Unknown Coding Jam sample: " + id);
  installStyles();
  const root = document.createElement("section");
  root.className = "jamtoy jamtoy-" + id;
  root.dataset.version = version;
  const bilingual = lang === "zh" || lang === "both";
  const t = (en, zh) => (bilingual ? en + " / " + zh : en);
  factories[id](root, t, version === "improved");
  host.replaceChildren(root);
  return () => root.remove();
}
