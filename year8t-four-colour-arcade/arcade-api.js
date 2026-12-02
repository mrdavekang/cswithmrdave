'use strict';
const arcadeApi=(()=>{
  const host='https://qejimegoysblonawsoza.supabase.co', key='sb_publishable_bWHlzeJJdgepYefUsc16zQ_93_TEYes';
  async function post(path,body,token){
    const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const r=await fetch(host+path,{method:'POST',body:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,
        headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})}});
      if(!r.ok)throw Object.assign(new Error('Supabase request failed'),{status:r.status});
      const raw=await r.text();return raw?JSON.parse(raw):null;
    } finally{clearTimeout(timeout);}
  }
  return Object.freeze({post});
})();
