'use strict';
(()=>{
  const locale=window.arcadeLanguageData;
  const supported=new Set(['en','zh-Hans','zh-Hant','en-Hans','en-Hant']);
  const storeKey='fca8t.preferred-language.v1';
  const requested=new URLSearchParams(location.search).get('lang');
  let persisted;
  try{persisted=localStorage.getItem(storeKey);}catch{}
  let mode=supported.has(requested)?requested:supported.has(persisted)?persisted:'en';
  let pending=false;
  const isVisuals=location.pathname.endsWith('/visual-models.html');
  const cache=new WeakMap(), attrCache=new WeakMap(), wired=new WeakSet();
  const han=/\p{Script=Han}/u;
  const hanRun=/\p{Script=Han}+/gu;
  const english=/[a-z]/i;
  const explicit='[data-l10n-zh]';
  const untranslatable='[data-no-l10n],script,style,textarea';
  const doc=document.documentElement;
  const pageTitle=document.title;
  const patterns=[
    [/^· Core (\d+) \/ (\d+)$/,(a,b)=>'· 必做 '+a+' / '+b],
    [/^(Main Task [12]|Go Further) · (\d+) of (\d+)$/,(s,a,b)=>(locale.en[s]||s)+' · 第 '+a+' 题，共 '+b+' 题'],
    [/^(Main Task [12]|Go Further) · (\d+) challenges$/,(s,n)=>(locale.en[s]||s)+' · 共 '+n+' 题'],
    [/^(\d+) · (.*?)( · optional| · core)( · (?:complete|flagged|locked))?$/,(n,title,c,d)=>n+' · '+(locale.en[title]||title)+(c.endsWith('optional')?' · 选做':' · 必做')+({' · complete':' · 已完成',' · flagged':' · 已标记',' · locked':' · 暂未开放'}[d]||'')],
    [/^Your (\d+) × (\d+) canvas$/,(a,b)=>'你的 '+a+'×'+b+' 画布'],
    [/^Row (\d+) column (\d+) (.*)$/,(r,c,s)=>'第 '+r+' 行、第 '+c+' 列：'+(locale.en[s]||s)],
    [/^Row (\d+) column (\d+): (.*)$/,(r,c,s)=>'第 '+r+' 行、第 '+c+' 列：'+(locale.en[s]||s)],
    [/^Square (\d+) (?:· )?(.*)$/,(n,s)=>'第 '+n+' 格：'+(locale.en[s]||s)],
    [/^Pair ([01]+)$/,(s)=>'编码 '+s],
    [/^([01]{2}) (White|Blue|Gold|Red)$/,(p,c)=>p+' '+locale.en[c]],
    [/^Row (\d+)$/,(n)=>'第 '+n+' 行'],
    [/^Checked (\d+)\/(\d+)$/,(a,b)=>'已核对 '+a+'/'+b],
    [/^(\d+) × (\d+) · Read across each row$/,(a,b)=>a+'×'+b+' · 逐行从左往右读'],
    [/^Squares filled: (\d+) \/ (\d+)$/,(a,b)=>'已填 '+a+' / '+b+' 格'],
    [/^Receiver · rebuild row (\d+)$/,(n)=>'接收者 · 还原第 '+n+' 行'],
    [/^Compare · row (\d+)$/,(n)=>'核对 · 第 '+n+' 行'],
    [/^Row (\d+) · Read left to right$/,(n)=>'第 '+n+' 行 · 从左往右'],
    [/^Width (\d+): the next two pairs start a new row$/,(n)=>'宽度为 '+n+'：接下来的两组编码另起一行']
  ];
  function cn(value){
    const s=String(value);
    if(!mode.endsWith('Hant'))return s;
    return s.replace(hanRun,p=>locale.hant[p]??Array.from(p,c=>locale.chars[c]??c).join('')).replaceAll('二進制','二進位');
  }
  function split(raw){
    const index=raw.search(han);if(index<0)return null;
    const numericChoice=raw.trim().match(/^(\d+ pixels?)\s+(\d+\s*個?\s*\p{Script=Han}.*)$/u);
    if(numericChoice)return numericChoice.slice(1);
    const separator=raw.slice(0,index).lastIndexOf(' / ');
    if(separator>=0)return [raw.slice(0,separator).trim(),raw.slice(separator+3).trim()];
    const first=raw.slice(0,index).replace(/[\s/·(（:：]+$/u,'').trimEnd();
    return [first,raw.slice(index).trimStart()];
  }
  function getEnglish(raw){
    const text=raw.trim();if(!han.test(text))return raw;
    const [en]=split(text);
    if(!en&&!/^[\d⇆+~·✓— ?]+$/u.test(text))return '';
    if(text.includes('bit 位 · pair'))return 'bit · pair · pixel · colour key · width';
    const tail=text.match(/([✓])$/u)?.[1];
    return en+(tail&&!en.includes(tail)?' '+tail:'');
  }
  function lookup(s){
    if(Object.hasOwn(locale.en,s))return locale.en[s];
    for(const [re,fn] of patterns){const m=s.match(re);if(m)return fn(...m.slice(1));}
    return null;
  }
  function chineseText(raw){
    const s=raw.trim();
    const found=lookup(s);if(found)return cn(found);
    if(/^(?:0[1-8] · (?:Mission|Do Now|Types of Learning|Learning Pit Stop|Plenary)|Main Task [12] · [^/]+)\s*\//.test(s)){
      const [en,mandarin]=split(s);
      const numbering=en.match(/^(\d+ · )/)?.[1]??'';
      return cn(numbering+mandarin);
    }
    // Studio templates group the same numbers and dimension labels in both languages.
    let m=s.match(/^(\d+) × (\d+) · (?:4 pairs per row|Read across each row)\s*\/\s*(.+)$/);
    if(m)return cn(m[1]+'×'+m[2]+' · '+m[3]);
    m=s.match(/^([01]{2} →) [a-z]+ (\p{Script=Han}+)$/iu);
    if(m)return cn(m[1]+' '+m[2]);
    m=s.match(/^(\d+\.) .+?\s*\/\s*(\p{Script=Han}.*)$/u);
    if(m)return cn(m[1]+' '+m[2]);
    m=s.match(/^Rows checked \/ 已核对 (\d+) · Needed \/ 至少 (\d+)$/u);
    if(m)return cn('已核对 '+m[1]+' 行 · 至少 '+m[2]+' 行');
    m=s.match(/^Squares filled: (\d+) \/ (\d+) · 已填 \d+ 格$/u);
    if(m)return cn('已填 '+m[1]+' / '+m[2]+' 格');
    m=s.match(/^Pixel canvas\. Use arrow keys to move and Enter to paint\. (.+)$/u);
    if(m)return cn(m[1]);
    return null;
  }
  function bilingual(raw){
    const s=raw.trim();
    if(!mode.endsWith('Hant')||!han.test(raw))return raw;
    return cn(raw);
  }
  function attributeText(raw){
    if(mode==='en')return getEnglish(raw);
    if(mode.startsWith('en-'))return bilingual(raw);
    const mapped=chineseText(raw);
    if(mapped)return mapped;
    let m=raw.match(/^(Row \d+ column \d+:? |Square \d+(?: ·)? )([\s\S]+)$/);
    if(m&&han.test(m[2])){
      const coords=lookup(m[1].trim()+' '+getEnglish(m[2]))||m[1].replace(/Row (\d+) column (\d+):?/,'第 $1 行、第 $2 列：').replace(/Square (\d+)(?: ·)?/,'第 $1 格：');
      return cn((coord=>coord.includes('：')?coord.slice(0,coord.indexOf('：')+1):coord)(coords)+split(m[2])[1]);
    }
    return cn(han.test(raw)&&english.test(raw)?split(raw)[1]:raw);
  }
  function text(n,raw){
    const p=n.parentElement;if(!p||p.closest(untranslatable))return raw;
    if(p.id==='connectedName'&&raw.startsWith('Year 8T · ')&&raw!=='Year 8T · Classroom tracking')
      return mode.startsWith('zh')?cn('8T 班 · ')+raw.slice('Year 8T · '.length):raw;
    if(p.closest(explicit))return mode==='en'?raw:cn(raw);
    if(mode==='en')return getEnglish(raw);
    if(mode.startsWith('en-')){
      const translation=p.classList.contains('reading')&&!p.nextElementSibling?.matches(explicit)&&lookup(raw.trim());
      return translation?raw+'\n\n'+cn(translation):bilingual(raw);
    }
    if(!raw.trim())return raw;
    const directTranslation=Array.from(p.children).some(e=>e.matches(explicit));
    const sibling=p.nextElementSibling?.matches(explicit)&&p.nextElementSibling;
    if(/^H[1-6]$/.test(p.tagName)&&sibling){
      const candidate=[...sibling.childNodes].find(n=>n.nodeType===3);
      const original=cache.get(candidate)?.raw??candidate?.nodeValue??'';
      if(original.trim()&&han.test(original)){
        sibling.setAttribute('data-l10n-duplicate','');
        return cn(original);
      }
    }
    if(directTranslation&&english.test(raw)&&!han.test(raw))return '';
    if(sibling&&english.test(raw)&&!han.test(raw)&&!(p.tagName==='STRONG'&&p.parentElement.id==='bitNote'))return '';
    // E.g. a character tip puts a bold English lead-in, English body and a matching Chinese paragraph together.
    if(p.tagName==='STRONG'&&!han.test(raw)&&[...p.parentElement.children].some(e=>e.matches(explicit)))return '';
    const translated=chineseText(raw);
    if(translated)return translated;
    if(han.test(raw)){
      const [en,mandarin]=split(raw);
      if(!en||!english.test(en))return cn(raw);
      const tick=raw.includes('✓')&&!mandarin.includes('✓')?' ✓':'';
      return cn(mandarin+tick);
    }
    return raw;
  }
  function originFor(frame){
    try{
      const source=new URL(frame.src,location.href);
      if(source.origin!==location.origin||!source.pathname.endsWith('/visual-models.html'))return null;
      return source.protocol==='file:'||source.origin==='null'?'*':source.origin;
    }catch{return null;}
  }
  function inform(frame){
    const origin=originFor(frame);
    if(origin)frame.contentWindow?.postMessage({kind:'fca8t-language-v1',mode},origin);
  }
  function connectModels(){
    document.querySelectorAll('iframe[src]').forEach(frame=>{
      if(wired.has(frame))return;wired.add(frame);frame.addEventListener('load',()=>inform(frame));inform(frame);
    });
  }
  function update(full=false){
    pending=false;
    if(!document.body)return;
    observer.disconnect();
    if(full){
      document.querySelectorAll('[data-l10n-duplicate]').forEach(x=>x.removeAttribute('data-l10n-duplicate'));
      doc.dataset.uiLanguage=mode;
      doc.lang=mode.startsWith('zh')?mode:'en';
      document.title=mode.startsWith('zh')?cn(lookup(pageTitle)||pageTitle):pageTitle;
      document.querySelectorAll('[data-language-select]').forEach(select=>{select.value=mode;});
    }
    document.querySelectorAll('[lang^="zh"]:not(html):not([data-no-l10n] *),[data-l10n-zh]').forEach(e=>{
      e.setAttribute('data-l10n-zh','');e.lang=mode.endsWith('Hant')?'zh-Hant':'zh-Hans';
    });
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    for(let n=walker.nextNode();n;n=walker.nextNode()){
      const before=n.nodeValue, saved=cache.get(n), raw=saved?.applied===before?saved.raw:before;
      if(!raw||!raw.trim()||n.parentElement?.closest(untranslatable))continue;
      const after=text(n,raw);
      if(after!==before)n.nodeValue=after;
      cache.set(n,{raw,applied:after});
    }
    document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(e=>{
      if(e.closest(untranslatable)&&e.tagName!=='TEXTAREA')return;
      const stash=attrCache.get(e)||{};
      for(const prop of ['aria-label','title','placeholder']){
        if(!e.hasAttribute(prop))continue;
        const before=e.getAttribute(prop), saved=stash[prop], raw=saved?.applied===before?saved.raw:before;
        const after=attributeText(raw);
        if(after!==before)e.setAttribute(prop,after);
        stash[prop]={raw,applied:after};
      }
      attrCache.set(e,stash);
    });
    for(const link of document.querySelectorAll('a[href^="visual-models.html"]')){
      const s=new URL(link.getAttribute('href'),location.href);
      s.searchParams.set('lang',mode);link.setAttribute('href','visual-models.html'+s.search);
    }
    if(full){for(const frame of document.querySelectorAll('iframe[src]'))inform(frame);}
    connectModels();
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']});
  }
  const observer=new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>update());}});
  function change(next,{remember=false}={}){
    if(!supported.has(next))return;
    mode=next;
    if(remember){try{localStorage.setItem(storeKey,next);}catch{}}
    update(true);
  }
  document.addEventListener('change',e=>{if(e.target.matches('[data-language-select]'))change(e.target.value,{remember:true});});
  window.addEventListener('message',e=>{
    if(isVisuals&&e.source===window.parent&&e.source!==window&&(e.origin===location.origin||(location.protocol==='file:'&&e.origin==='null'))&&e.data?.kind==='fca8t-language-v1')change(e.data.mode);
  });
  window.addEventListener('storage',e=>{if(e.key===storeKey&&supported.has(e.newValue)&&!requested)change(e.newValue);});
  update(true);
})();
