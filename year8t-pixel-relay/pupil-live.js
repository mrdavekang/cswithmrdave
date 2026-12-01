'use strict';
const relayLive=(()=>{
  const idKey='pixelRelay.8t.live.v1', el=id=>document.getElementById(id);
  let pupil=null, sent='', timer, busy=false, generation=0, retry=0, controller, read, storageOK=true;
  try{const p=JSON.parse(localStorage.getItem(idKey));if(p?.name&&p?.token)pupil=p}catch{}
  function message(s){el('liveStatus').textContent=s}
  function ui(){el('joinLive').hidden=!!pupil;el('reconnect').hidden=!pupil;el('who').textContent=pupil?'8T · '+pupil.name:'Year 8T · Join your lesson'}
  function requireName(){if(pupil)return true;el('firstName').focus();el('firstName').reportValidity();return false}
  function queue(delay=850){if(!pupil||!read||busy)return;clearTimeout(timer);timer=setTimeout(send,delay)}
  async function send(force=false){
    if(!pupil||busy||!read)return;
    const g=generation, body={k:pupil.token,n:pupil.name,...read()}, sig=JSON.stringify(body);
    if(!force&&sig===sent)return;
    busy=true;controller=new AbortController();const timeout=setTimeout(()=>controller?.abort(),10000);
    let failed=false;
    try{
      await relayAPI.call('/rest/v1/rpc/pixel_relay_8t_studio_update',body,null,controller.signal);
      if(g!==generation)return;sent=sig;retry=0;message('Live · Shared with your teacher'+(storageOK?'':' · Keep this tab open'));
    }catch{if(g!==generation)return;failed=true;retry=Math.min(30000,retry?retry*2:2000);message('Not live yet · Keep this tab open. Retrying…')}
    finally{clearTimeout(timeout);if(g===generation){busy=false;if(failed)queue(retry);else if(JSON.stringify({k:pupil.token,n:pupil.name,...read()})!==sent)queue(50)}}
  }
  function reset(){generation++;clearTimeout(timer);controller?.abort();busy=false;sent='';retry=0;pupil=null;try{localStorage.removeItem(idKey)}catch{}el('firstName').value='';message('');ui()}
  function start(snapshot){
    read=snapshot;ui();
    el('joinLive').onsubmit=e=>{e.preventDefault();const input=el('firstName'),name=input.value.trim();if(!name){input.setCustomValidity('Enter your first name or class nickname.');input.reportValidity();return}
      const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
      const h=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');
      pupil={name,token:[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')};
      try{localStorage.setItem(idKey,JSON.stringify(pupil))}catch{storageOK=false}
      ui();message('Connecting…');send(true);document.getElementById('begin')?.focus()};
    el('firstName').oninput=e=>e.target.setCustomValidity('');
    const reconnect=()=>{if(pupil){sent='';send(true)}};
    el('reconnect').onclick=reconnect;window.addEventListener('online',reconnect);
    window.addEventListener('offline',()=>{if(pupil)message('Offline · Keep working. Reconnect when online.')});
    window.addEventListener('pageshow',reconnect);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reconnect();else send()});
    setInterval(()=>{if(!document.hidden)send(true)},30000);if(pupil)send(true);
  }
  return {start,requireName,changed:()=>queue(),reset};
})();
