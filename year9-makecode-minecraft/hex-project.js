'use strict';

function errorText(en,zh){return bilingual?en+' / '+zh:en}

// MakeCode HEX exports store the editable project after the PXT source marker.
function readBlocksHex(text) {
  const retry = () => new Error(errorText('Choose a .hex downloaded from your micro:bit Blocks project.','请选择从 micro:bit 积木项目下载的 .hex 文件。'));
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex(line=>/^:[\da-f]{8}41140e2fb82fa2bb/i.test(line));
  if(start<0)throw retry();
  function bytes(line){return Uint8Array.from((line.slice(9,-2).match(/../g)||[]).map(s=>parseInt(s,16)))}
  const header=bytes(lines[start]);
  if(header.length<16)throw retry();
  const metaSize=header[8]+header[9]*256;
  const dataSize=header[10]+header[11]*256+header[12]*65536+header[13]*16777216;
  if(!metaSize||!dataSize||dataSize>1500000)throw retry();
  const source=new Uint8Array(metaSize+dataSize);
  let position=0;
  function take(chunk){const n=Math.min(chunk.length,source.length-position);source.set(chunk.subarray(0,n),position);position+=n}
  take(header.subarray(16));
  for(let i=start+1;i<lines.length && position<source.length;i++){
    const line=lines[i].trim();
    if(!/^:[\da-f]+$/i.test(line))continue;
    const type=line.slice(7,9).toUpperCase();
    if(type==='00'||type==='0E')take(bytes(line));
    else if(type==='01')break;
  }
  if(position!==source.length)throw retry();
  try{
    const meta=JSON.parse(new TextDecoder().decode(source.subarray(0,metaSize)));
    if(meta.pxtTarget && meta.pxtTarget!=='microbit')throw retry();
    const payload=source.subarray(metaSize);
    const raw=meta.compression==='LZMA'?LZMA.decompress(payload):new TextDecoder().decode(payload);
    const files=JSON.parse(raw.slice(meta.headerSize||0));
    if(!files['main.blocks'] || typeof files['main.ts']!=='string')throw retry();
    return files;
  }catch{throw retry()}
}
