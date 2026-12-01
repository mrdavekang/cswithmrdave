/* The lesson and its captured demonstrations use this same table. */
window.PencilSheet = (() => {
  const headings=['Day','Lesson','Blunt pencils returned'];
  const zh={'Day':'日期','Lesson':'课节','Blunt pencils returned':'交回的钝铅笔数','Monday':'星期一','Tuesday':'星期二','Wednesday':'星期三','Thursday':'星期四','Morning writing':'上午写作课','Afternoon maths':'下午数学课','Choose day':'选择日期','Choose lesson':'选择课节','Enter count':'输入数量'};
  const cols='ABC', days=['Monday','Tuesday','Wednesday','Thursday'], lessons=['Morning writing','Afternoon maths'];
  const el=(tag,cl)=>Object.assign(document.createElement(tag),{className:cl||''});
  function render(target,opt={}) {
    const {lang='en',rows=[],editable=[],marks=[],onPick,onEdit,axis=''}=opt;
    const both=lang==='both', caption=both?'Pencil pot log · 铅笔记录表':'Pencil pot log';
    const table=el('table','pencil-sheet'); table.setAttribute('aria-label',caption);
    const letters=el('thead'),line=el('tr');
    function axisButton(th,label,addr,description){const b=el('button','axis-pick');b.type='button';b.textContent=label;b.dataset.axisPick=addr;b.setAttribute('aria-label',description);b.setAttribute('aria-pressed',String(marks.includes(addr)));b.onclick=()=>onPick(addr,'axis');th.replaceChildren(b)}
    for(const h of ['',...cols]){const th=el('th','axis');th.textContent=h;th.scope='col';if(h&&axis==='col'&&onPick)axisButton(th,h,h+'1','Column '+h+(both?' · '+h+' 列':''));line.append(th);} letters.append(line);table.append(letters);
    const body=el('tbody');
    [headings,...rows].forEach((row,i)=>{
      const n=i+1,tr=el('tr'),idx=el('th','axis');idx.textContent=n;idx.scope='row';if(axis==='row'&&n>1&&onPick)axisButton(idx,n,'A'+n,'Row '+n+(both?' · 第 '+n+' 行':''));tr.append(idx);
      for(let k=0;k<3;k++){
        const addr=cols[k]+n, val=String(row[k]??''),td=el(i===0?'th':'td',i===0?'field':'');td.dataset.addr=addr;
        if(marks.includes(addr))td.classList.add('marked');
        if(editable.includes(n)){
          const control=el(k<2?'select':'input','sheet-edit');control.setAttribute('aria-label',addr+' · '+headings[k]+(both?' · '+zh[headings[k]]:''));
          if(k<2){const choices=k===0?days:lessons;for(const v of ['',...choices]){const o=el('option');o.value=v;const label=v||(k===0?'Choose day':'Choose lesson');o.textContent=label+(both?' · '+zh[label]:'');control.append(o);}}
          else{control.type='text';control.inputMode='numeric';control.maxLength=4;control.placeholder=both?'数量 / Count':'Count';}
          control.value=val;control.addEventListener(k<2?'change':'input',()=>onEdit?.(addr,control.value));td.append(control);
        }else{
          const b=el(onPick?'button':'span','cell-content'); if(onPick){b.type='button';b.setAttribute('aria-pressed',String(marks.includes(addr)));b.setAttribute('aria-label',addr+' · '+(val||'blank')+(both&&zh[val]?' · '+zh[val]:''));td.onclick=()=>onPick(addr);}
          b.append(document.createTextNode(val||'—'));if(both&&zh[val]){const sub=el('small','zh');sub.lang='zh-Hans';sub.textContent=zh[val];b.append(sub);}td.append(b);
        }tr.append(td);
      }body.append(tr);
    });table.append(body);target.replaceChildren(table);return table;
  }return {render,zh,headings};
})();
