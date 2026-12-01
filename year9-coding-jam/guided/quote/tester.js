// A local interpreter for the two button events taught in this route.
const params = new URLSearchParams(location.search);
const zh = params.get("lang") === "zh";
const say = (en, cn) => zh ? en + " / " + cn : en;
const element = id => document.getElementById(id);
const caption = element("caption");
const status = element("status");

function sample() {
  const improved = params.get("version") !== "first";
  const messages = ["Take one small step.", "You can try again."];
  const welcome = "Tap for a quote.";
  return {
    title: "Pocket Pep Talk", tag: "A little encouragement for a classmate.",
    welcome, pick: "New quote", reset: "Start over", showReset: improved,
    next: () => messages[Math.floor(Math.random() * messages.length)],
    startOver: () => welcome,
  };
}

function display(model) {
  element("title").textContent = model.title;
  element("tag").textContent = model.tag;
  element("quote").textContent = model.welcome;
  element("pick").textContent = model.pick;
  element("reset").textContent = model.reset;
  element("reset").hidden = !model.showReset;
  const activate = fn => () => {
    try { element("quote").textContent = fn(); }
    catch (error) { status.textContent = error.message; }
  };
  element("pick").onclick = activate(model.next);
  element("reset").onclick = activate(model.startOver);
}

const decoder = new TextDecoder();
async function projectEntries(file) {
  const bad = () => new Error(say("Choose a .aia exported from your quote project.", "请选择你从 MIT 导出的励志语录 .aia 文件。"));
  if (file.size > 16 * 1024 * 1024) throw bad();
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  let end = bytes.length - 22;
  while (end >= Math.max(0, bytes.length - 65557) && view.getUint32(end,true) !== 0x06054b50) end--;
  if (end < Math.max(0, bytes.length - 65557)) throw bad();
  let offset = view.getUint32(end + 16,true);
  const files = {};
  for (let i=0; i<view.getUint16(end + 10,true); i++) {
    if (offset + 46 > bytes.length || view.getUint32(offset,true)!==0x02014b50) throw bad();
    const nameLength = view.getUint16(offset+28,true);
    const name = decoder.decode(bytes.slice(offset+46,offset+46+nameLength));
    if (/^src\/[^\\]+\/Screen1\.(bky|scm)$/.test(name)) {
      const compressed = view.getUint32(offset+20,true);
      const size = view.getUint32(offset+24,true);
      const local = view.getUint32(offset+42,true);
      if (size>512000 || local+30>bytes.length || view.getUint32(local,true)!==0x04034b50) throw bad();
      const from = local+30+view.getUint16(local+26,true)+view.getUint16(local+28,true);
      if (from+compressed>bytes.length) throw bad();
      const payload = bytes.slice(from, from+compressed);
      const method = view.getUint16(offset+10,true);
      let raw;
      if (method===0) raw=payload;
      else if (method===8 && typeof DecompressionStream!=="undefined") {
        const pipe = new Blob([payload]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        const reader = pipe.getReader(), chunks=[];
        let total=0;
        for (;;) {
          const {value,done}=await reader.read();
          if (done) break;
          total+=value.length;
          if (total>size || total>512000) { await reader.cancel(); throw bad(); }
          chunks.push(value);
        }
        raw=new Uint8Array(total); let pos=0;
        for (const part of chunks) {raw.set(part,pos);pos+=part.length;}
      } else throw new Error(say("Open this tester in current Chrome or Edge, or use MIT Companion.", "请用新版 Chrome、Edge 或 MIT Companion 测试。"));
      if (raw.length!==size) throw bad();
      files[name.slice(-3)] = decoder.decode(raw);
    }
    offset += 46+nameLength+view.getUint16(offset+30,true)+view.getUint16(offset+32,true);
  }
  if (!files.bky || !files.scm) throw bad();
  return files;
}

const child = (el, tag, name) => Array.from(el?.children || []).find(node =>
  node.localName === tag && (name===undefined || node.getAttribute("name")===name));
const field = (el, name) => child(el, "field", name)?.textContent;
const value = (el, name) => child(child(el,"value",name),"block");
const broken = () => new Error(say("Check your Blocks. Each socket needs the block shown in the guide. Export the project again after fixing it.", "对照图示检查每个插槽，修好积木后重新导出再试。"));
function nativeModel(files) {
  const source = files.scm.match(/\$JSON\s*([\s\S]*?)\s*\|#/);
  if (!source) throw broken();
  const form = JSON.parse(source[1]).Properties;
  const components = new Map();
  function visit(component) {
    components.set(component.$Name,component);
    for (const c of component.$Components || []) visit(c);
  }
  visit(form);
  const output = components.get("QuoteLabel"), button=components.get("QuoteButton"), reset=components.get("ResetButton");
  if (output?.$Type!=="Label" || button?.$Type!=="Button") {
    throw new Error(say("Choose the project made from PepTalkStarter. Keep the component names QuoteLabel and QuoteButton.", "请选择从 PepTalkStarter 开始的项目，组件名称应为 QuoteLabel 和 QuoteButton。"));
  }
  const doc = new DOMParser().parseFromString(files.bky,"text/xml");
  if (doc.querySelector("parsererror")) throw broken();
  const blocks = Array.from(doc.documentElement.children).filter(b=>b.localName==="block" && b.getAttribute("disabled")!=="true");
  const variables = new Map();
  const kind = b=>b?.getAttribute("type");
  const unsupported = () => new Error(say("This tester supports the blocks in the quote guide. Try extra features in MIT Companion.", "本测试器支持语录指南中的积木；额外功能请用 MIT Companion 测试。"));
  function read(b) {
    if (!b || b.getAttribute("disabled")==="true") throw broken();
    switch (kind(b)) {
      case "text": return field(b,"TEXT") ?? "";
      case "lists_create_with": {
        const count=Number(child(b,"mutation")?.getAttribute("items") ?? 2);
        if(!Number.isInteger(count)||count>128||count<0) throw broken();
        return Array.from({length:count},(_,idx)=>read(value(b,"ADD"+idx)));
      }
      case "lexical_variable_get": {
        const name=field(b,"VAR")||"";
        if (!name.startsWith("global ") || !variables.has(name.slice(7))) throw broken();
        return variables.get(name.slice(7));
      }
      case "lists_pick_random_item": {
        const items=read(value(b,"LIST"));
        if(!Array.isArray(items)||!items.length) throw broken();
        return items[Math.floor(Math.random()*items.length)];
      }
      default: throw unsupported();
    }
  }
  for (const b of blocks.filter(n=>kind(n)==="global_declaration")) variables.set(field(b,"NAME"),read(value(b,"VALUE")));
  function handler(component) {
    return () => {
      const evt = blocks.find(b=>kind(b)==="component_event" && child(b,"mutation")?.getAttribute("instance_name")===component && child(b,"mutation")?.getAttribute("event_name")==="Click");
      if(!evt) throw new Error(say("This button has no Click event yet. Open its component drawer in Blocks and add the event.", "这个按钮还没有 Click 事件。打开 Blocks 的按钮抽屉，加入点击事件。"));
      let b=child(child(evt,"statement","DO"),"block");
      if(!b) throw broken();
      let result;
      while(b) {
        const m=child(b,"mutation");
        if(kind(b)!=="component_set_get" || m?.getAttribute("instance_name")!=="QuoteLabel" || m.getAttribute("property_name")!=="Text" || m.getAttribute("set_or_get")!=="set") throw unsupported();
        result=read(value(b,"VALUE"));
        if(Array.isArray(result)) throw new Error(say("The label received a whole list. Put ‘get global quotes’ inside ‘pick a random item’, then plug that into QuoteLabel.Text.", "标签收到的是整张清单。把 get global quotes 接进 pick a random item，再接到 QuoteLabel.Text。"));
        b=child(child(b,"next"),"block");
      }
      return String(result);
    };
  }
  return {title:components.get("Heading")?.Text || form.Title || "Pocket Pep Talk",
    tag:components.get("Tagline")?.Text || "",welcome:output.Text || "",pick:button.Text || "New quote",reset:reset?.Text || "Start over",
    showReset:!!reset && String(reset.Visible || "True").toLowerCase()!=="false",next:handler("QuoteButton"),startOver:handler("ResetButton")};
}

display(sample());
caption.textContent=say("Classroom simulation of the quote app. Tap New quote.", "语录应用课堂模拟。点 New quote 抽一句。");
element("summary").textContent=say("Try my exported .aia", "测试我导出的 .aia");
element("how").textContent=say("Choose the .aia you exported from MIT. This tester runs the quote-list and label blocks on this device.", "选择从 MIT 导出的 .aia；本机将运行语录列表和标签积木。");
element("third-heading").textContent=say("Add a third quote in MIT", "在 MIT 增加第三句语录");
element("third-body").textContent=say("In Blocks click the little blue gear on make a list. Drag one item into the existing item stack. Close the gear. From Text drag an empty pink text block into the new socket and type your third message.", "在 Blocks 点 make a list 上的蓝色小齿轮，把一个 item 拖进现有项目堆，再关闭齿轮。从 Text 拖出空的粉红色文字积木，接进新插槽并写下第三句。");
element("live-heading").textContent=say("Test in MIT", "在 MIT 里测试");
element("live-body").textContent=say("In Chrome or Edge choose Connect → Test in Web and wait for a running phone preview. If the preview stays blank or reports a connection error, test your exported .aia here or use a connected iPad Companion.", "在 Chrome 或 Edge 里选 Connect → Test in Web，等待运行预览。如预览空白或提示连接错误，请在上方测试导出的 .aia，或使用已连接的 iPad Companion。");
if (params.get("mode")==="file") element("import").open=true;
let generation=0;
element("file").addEventListener("change",async event=>{
  const file=event.target.files[0];
  if (!file) return;
  const current=++generation;
  try {
    const model=nativeModel(await projectEntries(file));
    if(current!==generation)return;
    display(model);
    caption.textContent=say("Your exported project", "你导出的项目")+" · "+file.name;
    status.textContent=say("Loaded. Tap the buttons above to test your version.", "已打开。点上面的按钮测试自己的版本。");
  } catch (err) {
    if(current!==generation)return;
    display(sample()); caption.textContent=say("Showing the sample again.", "现在显示示例。");
    status.textContent=err instanceof Error && (err.message.includes("MIT")||err.message.includes("Blocks")||err.message.includes(".aia")) ? err.message : say("Couldn’t open that file. Choose an exported PepTalkStarter project.", "无法打开，请选从 MIT 导出的语录项目。");
  }
  event.target.value="";
});
