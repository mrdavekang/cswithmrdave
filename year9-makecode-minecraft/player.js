'use strict';
(() => {
  const query = new URLSearchParams(location.search);
  const id = query.get('match');
  const role = Number(query.get('p'));
  const zh = query.get('zh') === '1';
  const frame = document.querySelector('#editor-frame');
  const peer = document.querySelector('#peer');
  const say = (en, cn) => en + (zh ? ' · '+cn : '');
  let match;
  try { if (/^[a-z0-9-]{8,60}$/.test(id)) match = JSON.parse(localStorage.getItem('pixel-match-'+id)); } catch {}
  if (!match || ![1,2].includes(role) || !match.boards?.[role-1]) {
    frame.remove(); peer.textContent = say('Return to the lesson and open your player tab again.','请返回课堂网页，重新打开玩家标签页。');return;
  }
  const title = say('Player '+role+' · Group '+match.group,'玩家 '+role+' · 第 '+match.group+' 组');
  document.title = title; document.querySelector('#identity').textContent = title;
  if (!('BroadcastChannel' in window)) {
    frame.remove();peer.textContent=say('Open both tabs in the same current Chrome or Edge browser.','请用同一个新版 Chrome 或 Edge 浏览器打开两个标签页。');return;
  }
  const channel = new BroadcastChannel('pixel-radio-'+id);
  const origin = 'https://makecode.microbit.org';
  const flags = new URLSearchParams({nestededitorsim:'1',editorlayout:'ide',nosandbox:'1',parentOrigin:location.origin});
  frame.src = origin+'/?'+flags+'#project:'+match.boards[role-1];
  let last = 0;
  function status(){
    peer.textContent = Date.now()-last<12000 ? say('Receiving Partner '+(3-role)+'’s radio','正在接收对方信号') : say('Waiting for the other player’s radio…','等待另一位玩家的无线信号…');
  }
  window.addEventListener('message', e => {
    if (e.origin!==origin || e.source!==frame.contentWindow || !e.data?.broadcast || e.data.outer || e.data.type!=='radiopacket') return;
    channel.postMessage({role,packet:e.data});
  });
  channel.onmessage = e => {
    const msg=e.data;
    if(msg?.role!==3-role || msg.packet?.type!=='radiopacket' || !msg.packet.broadcast)return;
    last=Date.now();status();frame.contentWindow.postMessage({...msg.packet,outer:true},origin);
  };
  status();setInterval(status,2500);
})();
