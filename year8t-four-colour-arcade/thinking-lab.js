'use strict';
const ArcadeThinking=(()=>{
  const cards=window.arcadeThinkingCards;
  const config=()=>state.thinking??={a:0,b:0,seen:[],night:false,width:4};
  const bilingual=([en,cn])=>esc(en)+zh(cn);
  const chip=(n,label='')=>'<span class="thinkChip"'+style(n)+'>'+esc(label||asCode(n))+'</span>';
  const toggle=(label,other,act,current)=>'<button type="button" data-think="'+act+'" aria-pressed="'+(current?'true':'false')+'">'+esc(label)+zh(other)+'</button>';
  const paletteNames=[['White','白色'],['Blue','蓝色'],['Gold','金色'],['Red','红色']];
  const swatch=(n,isNight=false)=>{
    const purple=isNight&&n===2;
    return '<div class="thinkPixel"'+(purple?' style="--fill:#7852a2;--p-ink:#fff"':style(n))+'>'+
      '<span>'+asCode(n)+'</span><span>'+bilingual(purple?['Purple','紫色']:paletteNames[n])+'</span></div>';
  };
  function pairs(){
    const s=config(), now=2*s.a+s.b;
    return '<figure class="thinkVisual"><figcaption>'+bilingual(['Build a pair · tap either bit to flip it','组成两位编码 · 点按任意一位来翻转'])+'</figcaption>'+
      '<div class="buttons bitMaker">'+toggle('First bit: '+s.a,'第一位：'+s.a,'a',s.a===1)+toggle('Second bit: '+s.b,'第二位：'+s.b,'b',s.b===1)+
      '<span class="thinkArrow" aria-hidden="true">→</span>'+swatch(now)+'</div>'+
      '<div class="buttons"><button type="button" data-think="capture">Record this pair / 记录这组编码</button></div>'+
      '<div class="foundPairs" aria-label="Recorded pairs / 已记录的组合">'+[0,1,2,3].map(n=>s.seen.includes(n)?swatch(n):'<div class="thinkPixel waitingPair">?</div>').join('')+'</div>'+
      '<p class="thinkFeedback" role="status" data-thinking-status>'+bilingual([s.seen.length+' of 4 different pairs recorded','已记录 '+s.seen.length+' 种，共 4 种组合'])+'</p></figure>';
  }
  function key(){
    const night=!!config().night;
    return '<figure class="thinkVisual"><figcaption>'+bilingual(['Same message: 01 | 10 | 01','相同编码：01 | 10 | 01'])+'</figcaption>'+
      '<div class="buttons">'+toggle('Day key','日间颜色表','day',!night)+toggle('Night key','夜间颜色表','night',night)+'</div>'+
      '<div class="foundPairs three">'+[1,2,1].map(n=>swatch(n,night)).join('')+'</div>'+
      '<p class="thinkFeedback" role="status">'+bilingual(night?['This key maps 10 to purple. The pairs stayed the same.','这张颜色表用 10 表示紫色。编码没有变。']:['This key maps 10 to gold. Predict before you switch.','这张颜色表用 10 表示金色。切换前先预测。'])+'</p></figure>';
  }
  function width(){
    const width=config().width===2?2:4;
    const values='12300110', rows=values.match(new RegExp('.{'+width+'}','g'));
    return '<figure class="thinkVisual"><figcaption>'+bilingual(['Same eight pairs','相同的八组编码'])+'</figcaption>'+
      '<div class="thinkStrip">'+[...values].map(c=>chip(Number(c))).join('')+'</div>'+
      '<div class="buttons">'+toggle('Width: 4','宽度：4','wide',width===4)+toggle('Width: 2','宽度：2','narrow',width===2)+'</div>'+
      '<p class="thinkFeedback">'+bilingual(['The red outline follows the third pair.','红色外框标出第三组编码的位置。'])+'</p>'+
      '<div class="thinkReflow" style="--reflow-size:'+(width===4?224:110)+'px">'+grid(rows,{mark:2})+'</div></figure>';
  }
  function five(){
    return '<figure class="thinkVisual"><figcaption>'+bilingual(['The current key has used all four patterns','目前颜色表的四种组合已全部使用'])+'</figcaption>'+
      '<div class="foundPairs">'+[0,1,2,3].map(n=>swatch(n)).join('')+'</div>'+
      '<p class="thinkFeedback">'+bilingual(['Design request: add green as a fifth colour.','设计需求：加入绿色，作为第五种颜色。'])+'</p></figure>';
  }
  const visuals={pairs,key,width,five};
  const name=id=>'reason-'+id;
  function panel(id){
    const c=cards[id];if(!c)return '';
    const written=state.lesson?.reflections?.[name(id)]||'';
    return '<section class="thinking" data-thinking="'+id+'" aria-labelledby="think-title-'+id+'">'+
      '<p class="kicker">Extra thinking · optional / 加餐思考 · 选做</p>'+
      '<h3 id="think-title-'+id+'">'+bilingual(c.title)+'</h3>'+
      '<details class="thinkOpen"'+(id==='pairs'?' open':'')+'><summary>Try this discussion / 试试这项讨论</summary>'+
      '<p class="reading">'+bilingual(c.reading)+'</p>'+
      '<div class="thinkDemo">'+visuals[id]()+'</div>'+
      '<ol class="thinkSteps">'+c.steps.map(([en,cn,actionEn,actionCn])=>'<li><strong>'+bilingual([en,cn])+'</strong><p>'+bilingual([actionEn,actionCn])+'</p></li>').join('')+'</ol>'+
      '<p class="prompt">'+bilingual(c.prompt)+'</p>'+
      '<p class="thinkWordBank"><strong>Keywords / 关键词</strong> '+bilingual(c.words)+'</p>'+
      '<p class="thinkStem"><strong>Start your sentence / 句子开头</strong>'+bilingual(c.stem)+'</p>'+
      '<details class="thinkExample"><summary>See an example with a different idea / 查看不同主题的示例</summary><p>'+bilingual(c.example)+'</p></details>'+
      '<label class="stageReflect"><strong>Write your own explanation / 写出你自己的解释</strong>'+
      '<span>'+bilingual(['Say it to your partner first. You can write in English or Chinese.','先说给同伴听，再用英文或中文写下来。'])+'</span>'+
      '<textarea rows="3" maxlength="500" data-reflection="'+name(id)+'" placeholder="One or two sentences… / 用一两句话说明…">'+esc(written)+'</textarea></label>'+
      '<div class="buttons thinkSave"><button type="button" data-think="save">Save my explanation / 保存我的解释</button>'+
      '<span class="result" data-thinking-save role="status"></span></div></details></section>';
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-think]'), area=button?.closest('[data-thinking]');
    if(!area)return;
    const id=area.dataset.thinking, action=button.dataset.think, s=config();
    if(action==='save'){
      const entry=area.querySelector('textarea');
      const status=area.querySelector('[data-thinking-save]');
      const value=entry.value.trim();
      if(!value){
        status.classList.remove('ok');status.textContent='Try one idea first. / 先写出你的一个想法。';entry.focus();return;
      }
      state.lesson.reflections[name(id)]=value;
      save();
      status.classList.add('ok');status.textContent='Explanation saved. / 已保存解释。';return;
    }
    let duplicate=false;
    if(action==='a'||action==='b')s[action]=s[action]?0:1;
    if(action==='capture'){const n=2*s.a+s.b;duplicate=s.seen.includes(n);if(!duplicate)s.seen.push(n);}
    if(action==='day'||action==='night')s.night=action==='night';
    if(action==='wide'||action==='narrow')s.width=action==='wide'?4:2;
    save();
    const demo=area.querySelector('.thinkDemo');demo.innerHTML=visuals[id]();
    demo.querySelector('[data-think="'+action+'"]')?.focus({preventScroll:true});
    const message=demo.querySelector('[data-thinking-status]');
    if(duplicate&&message)message.textContent='Already found this pair. Change one bit and try again. / 这组已经记录。改变一位再试。';
    else if(action==='capture'&&s.seen.length===4&&message)message.textContent='All four found. Can you explain why there cannot be a fifth? / 四种都找到了。为什么不会有第五种？';
  });
  return Object.freeze({panel});
})();
window.ArcadeThinking=ArcadeThinking;
