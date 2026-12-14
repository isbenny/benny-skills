'use strict';
const $=id=>document.getElementById(id);
let mode='cards',theme='pixel',page=0,slides=[],timed,preview;
const source=$('source'),sample=source.value;
const say=s=>$('status').textContent=s;
const svgBlob=slide=>new Blob([slide.svg],{type:'image/svg+xml;charset=utf-8'});
function download(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function draw(){
  if(preview)URL.revokeObjectURL(preview);
  const img=$('picture');
  if(!slides.length){img.removeAttribute('src');img.alt='请先填写原稿';return}
  img.src=preview=URL.createObjectURL(svgBlob(slides[page]));
  img.alt=[...slides[page].title,...slides[page].body].join(' ');
  $('prev').disabled=!page;$('next').disabled=page===slides.length-1;
  $('info').textContent=(page+1)+' / '+slides.length+'　1080 × 1440';
}
function audit(){
  const draft=$('draft').value,box=$('diff');box.replaceChildren();
  if(!draft.trim()){box.textContent='请输入改写稿。';return ''}
  const {added,omitted}=numberDiff(source.value,draft);
  for(const [label,items] of [['改写稿新增',added],['原稿未保留',omitted]]){
    for(const {value,lines} of items){
      const p=document.createElement('p');p.textContent=label+'　'+value+' · 第 '+lines.join('、')+' 行';box.append(p)
    }
  }
  if(!box.childElementCount)box.textContent='已识别的数字与单位集合一致，仍需核对语义。';
  return box.innerText;
}
function refresh(){
  const s=source.value;
  $('size').textContent=s.length+' 字符';
  $('appearance').hidden=!['cards','post'].includes(mode);
  $('signature').hidden=mode!=='cards';$('pace').hidden=mode!=='srt';
  for(const k of ['slide','post','srt','audit'])$(k).hidden=k!==(mode==='cards'?'slide':mode);
  const save=$('save'),extra=$('extra');
  save.textContent={cards:'下载 PNG',post:'复制富文本',srt:'下载 SRT',audit:'复制差异'}[mode];
  extra.hidden=!['cards','post'].includes(mode);
  extra.textContent=mode==='cards'?'整组 SVG 打包':'下载 HTML';
  save.disabled=extra.disabled=true;
  $('info').textContent='';say('');
  $('post').replaceChildren();$('srt').textContent='';$('diff').replaceChildren();
  slides=[];draw();
  if(!s.trim()||s.length>40000){say('请填写 1 至 40,000 个字符。');return}
  try{
    if(mode==='cards'){
      slides=cards(s,theme,$('byline').value);page=Math.min(page,slides.length-1);
      if(!slides.length)throw Error('请填写正文');
      page=Math.max(page,0);draw();
    }else if(mode==='post'){
      $('post').innerHTML=article(s,theme);
      $('info').textContent='粘贴后请核对样式';
    }else if(mode==='srt'){
      timed=captions(s,Number($('speed').value));
      $('srt').textContent=timed.srt;
      $('info').textContent=timed.count+' 段 · 估算 '+timed.seconds+' 秒，需对照录音';
    }else if(!audit())return;
    save.disabled=extra.disabled=false;
  }catch(err){say(err.message)}
}
$('prev').onclick=()=>{if(page>0){page--;draw()}};
$('next').onclick=()=>{if(page+1<slides.length){page++;draw()}};
for(const key of ['mode','theme']){
  const group=document.querySelectorAll('[data-'+key+']');
  for(const b of group)b.onclick=()=>{
    if(key==='mode')mode=b.dataset.mode;else theme=b.dataset.theme;
    group.forEach(x=>x.setAttribute('aria-pressed',x===b));refresh()
  }
}
for(const id of ['source','speed','draft','byline'])$(id).oninput=()=>{if(id==='source')page=0;refresh()};
$('sample').onclick=()=>{
  if(source.value&&source.value!==sample&&!confirm('用示例替换当前原稿？'))return;
  source.value=sample;page=0;refresh()
};
$('clear').onclick=()=>{
  if((source.value!==sample&&source.value||$('draft').value)&&!confirm('清空原稿和改写稿？'))return;
  source.value=$('draft').value=$('byline').value='';page=0;refresh();source.focus()
};
$('install').onclick=async()=>{
  const cmd=$('install').querySelector('code').textContent;
  try{await navigator.clipboard.writeText(cmd);$('install').querySelector('span').textContent='已复制'}
  catch{prompt('复制安装命令',cmd)}
};
$('extra').onclick=()=>{
  if(mode==='cards')download(bundle(slides),'cards.zip');
  else download(new Blob(['<!doctype html><meta charset="utf-8">',$('post').innerHTML],{type:'text/html'}),'article.html')
};
$('save').onclick=async()=>{
  try{
    if(mode==='cards'){
      const img=$('picture'),i=page,url=preview;
      await img.decode();if(url!==preview)return;
      const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1440;
      canvas.getContext('2d').drawImage(img,0,0);
      const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!png)throw Error('PNG 生成失败');
      download(png,'card-'+String(i+1).padStart(2,'0')+'.png')
    }else if(mode==='post'){
      await navigator.clipboard.write([new ClipboardItem({
        'text/html':new Blob([$('post').innerHTML],{type:'text/html'}),
        'text/plain':new Blob([$('post').innerText],{type:'text/plain'})
      })]);say('已复制，粘贴到公众号编辑器后核对样式。')
    }else if(mode==='srt'){
      download(new Blob([timed.srt],{type:'text/plain;charset=utf-8'}),'narration.srt');
    }else{
      await navigator.clipboard.writeText(audit());say('已复制核对结果。')
    }
  }catch{say(mode==='cards'?'无法导出 PNG，请改用整组 SVG。':'浏览器无法复制，请手动选择内容。')}
};
refresh();
