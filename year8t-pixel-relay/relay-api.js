'use strict';
const relayAPI = (() => {
  const host='https://qejimegoysblonawsoza.supabase.co', key='sb_publishable_bWHlzeJJdgepYefUsc16zQ_93_TEYes';
  async function call(path,body,token,signal) {
    const response=await fetch(host+path,{method:'POST',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
      signal,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
    if(!response.ok)throw Object.assign(new Error('Request failed'),{status:response.status});
    const data=await response.text();return data?JSON.parse(data):null;
  }
  return {call};
})();
