/* The lab previews and downloads the same standalone HTML document. */
(() => {
  "use strict";

  const defaults = Object.freeze({
    name: "Art Club", when: "Tuesday, 3:15 pm", where: "Studio 2",
    canGoBack: false, backLabel: "Back to clubs",
  });
  const escape = value => String(value).replace(/[&<>"']/g, character =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

  function documentFor(values = defaults, bilingual = false) {
    const club = { ...defaults, ...values };
    const text = (en, zh) => escape(en) + ' <span class="zh" lang="zh-Hans">' + escape(zh) + '</span>';
    const firstName = escape(club.name);
    const back = club.canGoBack
      ? '<button type="button" class="back" id="back"><span aria-hidden="true">←</span> ' +
        escape(club.backLabel) + ' <span class="zh" lang="zh-Hans">返回社团列表</span></button>'
      : '';
    const card = (id, name, category, zh, icon) => '<button type="button" class="club-choice" data-open="' + id +
      '"><span class="tile ' + id + '" aria-hidden="true">' + icon +
      '</span><span class="labels"><small>' + text(category, zh) + '</small><span class="club-name">' +
      name + '</span></span><span class="chevron" aria-hidden="true">›</span></button>';
    const brush = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 25c4-6 11-15 16-17-1 6-8 15-13 19z" fill="#faf0b4"/><path d="M17 25c-8-3-4 8-11 8 9 4 16-2 11-8z" fill="#fff"/></svg>';
    const rook = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"><path d="M9 8h5v5h4V8h4v5h4V8h5v10l-5 4 2 9H12l2-9-5-4z" fill="#e6f9fb"/><path d="M9 33h22"/></svg>';
    return `<!doctype html>
<html lang="en" data-bilingual="${bilingual}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${firstName} · Find my club</title>
<style>
*{box-sizing:border-box}html{color-scheme:light}body{margin:0;color:#1e2441;background:#edf1f8;font:16px/1.5 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:3px solid #5039db;outline-offset:4px}[hidden]{display:none!important}.zh{display:block;font-size:.82em;line-height:1.45;font-weight:500;letter-spacing:0}html[data-bilingual="false"] .zh{display:none}
.app{max-width:35rem;margin:auto;padding:clamp(13px,4vw,28px)}.frame{background:white;border:1px solid #c4cddd;border-radius:23px;overflow:hidden;box-shadow:0 10px 32px #17205112}.top{padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:10px}.brand{font-weight:730;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}.mark{display:inline-grid;place-items:center;background:#263d87;color:#fff;font-size:18px;width:32px;height:32px;border-radius:10px}.lang{border:1px solid #cad1df;border-radius:8px;min-height:44px;padding:4px 10px;color:#273b6a;background:white;font-size:13px;line-height:1.2}
.banner{position:relative;padding:20px 24px;background:#263d87;color:#fff}.banner:after{content:"";display:block;position:absolute;right:18px;bottom:16px;width:50px;height:10px;border-top:4px solid #98eee0;border-bottom:4px solid #ffca82;transform:rotate(-12deg)}h1,h2,p,dl,dd{margin:0}h1,h2{font-size:clamp(1.6rem,5.7vw,2.25rem);letter-spacing:-.045em;line-height:1.12;overflow-wrap:anywhere;max-width:91%}h1 .zh,h2 .zh{font-size:.57em;margin-top:4px}.banner p{margin-top:8px;max-width:85%;color:#e7efff}.directory,.information{padding:20px;display:grid;gap:12px}.club-choice{position:relative;display:flex;align-items:center;gap:12px;padding:13px;background:#fbfcff;color:#202846;border:1px solid #c4ccdf;border-radius:14px;text-align:left;width:100%}.club-choice:hover{background:#f0f4fc;border-color:#6376b1}.tile{flex:0 0 50px;width:50px;height:50px;display:grid;place-items:center;border-radius:12px}.tile.one{background:#ffdf81;color:#573c12}.tile.two{background:#9ae7d9;color:#164a47}.tile svg{width:36px;height:36px}.labels{flex:1;min-width:0}.labels small{display:block;font-weight:650;color:#556078}.club-name{display:block;font-weight:750;font-size:clamp(1.05rem,4vw,1.32rem);overflow-wrap:anywhere;line-height:1.24}.chevron{font-size:27px;color:#455ca2}.info-heading{display:grid;gap:5px}.info-heading small{font-weight:650;color:#586379}.details-grid{margin:2px 0;display:grid;gap:0}.details-grid>div{padding:11px 0;border-top:1px solid #dbe0e9;display:grid;grid-template-columns:minmax(65px,28%) 1fr;gap:10px;align-items:start}.details-grid dt{font-weight:600;color:#56617c}.details-grid dd{font-weight:720;overflow-wrap:anywhere}.back{justify-self:start;display:flex;align-items:center;flex-wrap:wrap;gap:9px;border:0;border-radius:10px;min-height:46px;padding:7px 15px;background:#263d87;color:#fff;font-weight:700;overflow-wrap:anywhere;max-width:100%}.back span:first-child{font-size:20px}html[data-bilingual="true"] .back .zh{width:100%}@media(max-width:360px){.directory,.information,.top{padding:13px}.banner{padding:17px}.tile{width:40px;flex-basis:40px;height:40px}.brand{font-size:14px}.app{padding:8px}}
</style></head>
<body><main class="app"><div class="frame">
<header class="top"><span class="brand"><span class="mark" aria-hidden="true">✳</span>Find my club</span><button class="lang" id="lang" type="button" aria-pressed="${bilingual}">English + 中文</button></header>
<section class="banner"><h1>${text("After school", "放学后")}</h1><p>${text("Choose a club to see when and where it meets.", "选择一个社团，查看活动时间和地点。")}</p></section>
<section id="clubs" class="directory" aria-label="Choose a club">
${card("one", firstName, "Creative club", "创意社团", brush)}
${card("two", "Chess Club", "Strategy club", "棋类社团", rook)}
</section>
<section id="details" class="information" hidden><div class="info-heading"><small>${text("Meeting details", "活动信息")}</small><h2 id="detail-name" tabindex="-1"></h2></div>
<dl class="details-grid"><div><dt>${text("When", "时间")}</dt><dd id="display-when"></dd></div><div><dt>${text("Where", "地点")}</dt><dd id="display-where"></dd></div></dl>
${back}
</section></div></main>
<template id="one"><span data-when>${escape(club.when)}</span><span data-where>${escape(club.where)}</span></template>
<template id="two"><span data-when>Thursday, 3:15 pm</span><span data-where>Room 4</span></template>
<script>
const clubs=document.getElementById("clubs"), details=document.getElementById("details");
let lastChoice;
document.querySelectorAll("[data-open]").forEach(button=>{
  button.addEventListener("click",()=>{
    lastChoice=button;
    const entry=document.getElementById(button.dataset.open).content;
    document.getElementById("detail-name").textContent=button.querySelector(".club-name").textContent;
    document.getElementById("display-when").textContent=entry.querySelector("[data-when]").textContent;
    document.getElementById("display-where").textContent=entry.querySelector("[data-where]").textContent;
    clubs.hidden=true;
    details.hidden=false;
    document.getElementById("detail-name").focus();
  });
});
const back=document.getElementById("back");
if(back) back.addEventListener("click",()=>{
  details.hidden=true;
  clubs.hidden=false;
  lastChoice.focus();
});
document.getElementById("lang").addEventListener("click",event=>{
  const bilingual=document.documentElement.dataset.bilingual!=="true";
  document.documentElement.dataset.bilingual=String(bilingual);
  event.currentTarget.setAttribute("aria-pressed",String(bilingual));
});
</script></body></html>`;
  }
  window.ClubProject = Object.freeze({ defaults, documentFor });
})();
