'use strict';
const ArcadeLive=(()=>{
  const identityKey='fca8t.live.identity.v1', preview=new URLSearchParams(location.search).has('preview'), $=id=>document.getElementById(id);
  let self=null, read, pending, busy=false, retry=2400, sent='', persisted=true;
  for(const item of ['localStorage','sessionStorage']){
    try{const p=JSON.parse(window[item].getItem(identityKey));if(p?.name&&p?.key){self=p;persisted=item==='localStorage';break;}}catch{}
  }
  function status(en,cn,s){
    const el=$('connection');el.textContent=en+' / '+cn;el.dataset.status=s;
  }
  function show(){
    $('joinForm').hidden=preview||!!self;
    $('reconnect').hidden=preview||!self;
    $('connectedName').textContent=preview?'Teacher preview · no pupil data sent / 教师预览，不上传数据':self?'Year 8T · '+self.name:'Year 8T · Classroom tracking';
  }
  function queue(delay=1450,force=false){
    if(preview||!self||!read)return;
    clearTimeout(pending);pending=setTimeout(()=>sync(force),delay);
  }
  async function sync(force=false){
    if(preview||!self||!read||busy)return;
    if(!navigator.onLine){status('Offline · keep working on this device','离线，可继续做题','offline');return;}
    const snapshot=read(), signature=JSON.stringify(snapshot);
    if(!force&&signature===sent)return;
    busy=true;let later=0,forceLater=false;
    try{
      const r=await arcadeApi.post('/rest/v1/rpc/fca8t_sync',{p_key:self.key,p_name:self.name,p_packet:snapshot});
      if(r?.state==='live'){
        sent=signature;retry=2400;
        status(persisted?'Live · shared with your teacher':'Live · keep this tab open',persisted?'已同步给老师':'已连接，请保持页面打开','ok');
        if(JSON.stringify(read())!==sent)later=1450;
      }else if(r?.state==='waiting'){
        sent='';status('Waiting for your teacher to open the classroom · keep working','等老师开启课堂，可继续做题','waiting');
        later=6000;forceLater=true;
      }else if(r?.state==='slow'){later=1500;forceLater=force;}
      else if(r?.state==='full'){
        sent='';status('Live room full · keep working and tell your teacher','课堂人数已满，请告诉老师','waiting');
        later=18000;forceLater=true;
      }else{throw new Error('Unknown connection state');}
    }catch{
      sent='';status('Not live yet · your work stays on this device. Retrying…','尚未同步，作品保存在此设备，正在重试…','offline');
      later=retry;retry=Math.min(retry*2,30000);forceLater=true;
    }finally{
      busy=false;if(later)queue(later,forceLater);
    }
  }
  function uuid(){
    if(crypto.randomUUID)return crypto.randomUUID();
    const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
    const s=Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
    return s.slice(0,8)+'-'+s.slice(8,12)+'-'+s.slice(12,16)+'-'+s.slice(16,20)+'-'+s.slice(20);
  }
  function init(reader){
    read=reader;show();
    if(preview){status('Preview only','仅预览','waiting');return;}
    $('joinForm').addEventListener('submit',e=>{
      e.preventDefault();
      const input=$('className'),name=input.value.trim();
      if(!name||/[\x00-\x1f\x7f]/.test(name)){input.setCustomValidity('Enter your first name or class nickname.');input.reportValidity();return;}
      self={name,key:uuid()};persisted=false;
      for(const storage of ['localStorage','sessionStorage']){
        try{window[storage].setItem(identityKey,JSON.stringify(self));persisted=storage==='localStorage';break;}catch{}
      }
      show();status('Connecting…','正在连接…','waiting');queue(0,true);
    });
    $('className').addEventListener('input',e=>e.target.setCustomValidity(''));
    $('reconnect').onclick=()=>{status('Reconnecting…','正在重新连接…','waiting');queue(0,true);};
    window.addEventListener('online',()=>queue(0,true));
    window.addEventListener('offline',()=>{if(self)status('Offline · keep working on this device','离线，可继续做题','offline');});
    window.addEventListener('pageshow',()=>queue(0,true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue(0,true);});
    setInterval(()=>{if(!document.hidden)sync(true);},24000);
    if(self)queue(0,true);
  }
  return Object.freeze({init,changed:()=>queue()});
})();
window.ArcadeLive=ArcadeLive;
