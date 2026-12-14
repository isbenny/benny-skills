'use strict';
function captions(raw, speed=4) {
  if(!Number.isFinite(speed)||speed<2||speed>8)throw Error('语速应在每秒 2 到 8 字之间');
  const lines=[];
  for(const line of raw.split(/\r?\n/)){
    const text=line.replace(/^#{1,6}\s+/,'').replace(/^[-*] /,'').replaceAll('**','').trim();
    let part='';
    for(const token of text.match(/\d+(?:[.,:]\d+)*(?:%|％|元|件|倍|台)?|[a-zA-Z]+|./gu)||[]){
      if(part&&[...part+token].length>18&&!/^[，。？！：、,.?!]/.test(token)){
        lines.push(part.trim());part='';
      }
      part+=token;
      if(/[。？！!?；]/.test(token)||(/^[，,：]$/.test(token)&&part.length>8)){
        lines.push(part.trim());part='';
      }
    }
    if(part.trim())lines.push(part.trim());
  }
  const pad=(v,n=2)=>String(v).padStart(n,'0');
  const time=ms=>pad(Math.floor(ms/3600000))+':'+pad(Math.floor(ms/60000)%60)+':'+pad(Math.floor(ms/1000)%60)+','+pad(ms%1000,3);
  let ms=0;
  const cues=lines.map((line,i)=>{
    const start=ms;ms+=Math.max(1100,Math.round([...line].length*1000/speed));
    return (i+1)+'\n'+time(start)+' --> '+time(ms)+'\n'+line+'\n';
  });
  return {srt:cues.join('\n'),count:cues.length,seconds:Math.ceil(ms/1000)};
}
if(typeof module!=='undefined'){
  module.exports=captions;
  if(require.main===module)process.stdout.write(captions(require('node:fs').readFileSync(process.argv[2],'utf8'),Number(process.argv[3]||4)).srt);
}
