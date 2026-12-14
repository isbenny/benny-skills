'use strict';
// Section-based pagination and a scalable illustration. Rendering never loads remote assets.
function cards(raw,theme='pixel',byline=''){
  const escape=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const widths=s=>[...s].reduce((v,c)=>v+(c===' '?0.35:/[\x00-\x7F]/.test(c)?0.68:1),0);
  function wrap(s,max){
    const lines=[];let row='';
    for(const w of s.match(/\d+(?:[.,:]\d+)*(?:%|％|件|元)?|[a-zA-Z]+|./gu)||[]){
      const chunks=widths(w)>max?[...w]:[w];
      for(const token of chunks){
        if(row&&widths(row+token)>max&&!/^[，。、：！？,?!]/.test(token)){lines.push(row.trim());row=''}
        row+=token;
      }
    }
    if(row.trim())lines.push(row.trim());
    return lines;
  }
  const sections=[];
  for(const line of raw.split(/\r?\n/)){
    const s=line.trim().replaceAll('**','');
    if(!s)continue;
    if(/^#{1,6}\s+/.test(s))sections.push({title:s.replace(/^#+\s+/,''),lines:[]});
    else {
      if(!sections.length)sections.push({title:'',lines:[]});
      sections.at(-1).lines.push(...wrap(s.replace(/^[-*] /,'• '),18));
    }
  }
  const pages=[];
  for(const section of sections){
    let titles=wrap(section.title,9), lines=section.lines.slice();
    do{
      const title=titles.splice(0,3);
      const body=titles.length?[]:lines.splice(0,Math.floor((680-title.length*120)/75));
      pages.push({title,body});
      if(pages.length>80)throw Error('超过 80 张，请分篇导出');
    }while(titles.length||lines.length);
  }
  const [paper,fg,accent,sub]=theme==='ink'?['#f5f4ec','#133e38','#007869','#345650']:
    theme==='sun'?['#ffe6c1','#412130','#bc3d26','#683940']:['#201e46','#fff6da','#ffcc70','#dfdffa'];
  const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
  function landscape(){
    if(theme!=='pixel'){
      const colors=theme==='ink'?['#f4b861','#bddbcd','#72b8a3','#12554e']:['#f95c38','#ffba71','#d94d39','#57243d'];
      return '<circle cx="807" cy="1144" r="167" fill="'+colors[0]+'"/>'+
        ['M0 1050 Q220 920 470 1100 T1080 1090','M0 1240 Q310 1310 550 1150 T1080 1210','M0 1200 Q260 1090 560 1250 T1080 1180'].map((d,i)=>'<path d="'+d+' V1440 H0Z" fill="'+colors[i+1]+'"/>').join('');
    }
    let art='';
    const block=(x,y,w,h,c)=>{art+=rect(x*9,900+y*9,w*9,h*9,c)};
    ['#25224c','#2e285d','#423576','#604689','#8a559b','#bc648f','#ef877e','#ffac78','#ffcd86'].forEach((c,i)=>block(0,i*4,120,4,c));
    for(let i=0;i<45;i++)block(i*47%118,i*i%21,1,1,i%4?'#9e8acf':'#fff4db');
    for(let y=-12;y<=12;y++){
      const dx=Math.round(Math.sqrt(144-y*y));
      block(87-dx,20+y,2*dx+1,1,y>5?'#ffdc8b':'#fff0b4');
    }
    for(const [x,y,w] of [[11,13,15],[29,21,15],[66,24,14],[100,10,13],[47,11,5],[91,27,13]]){
      block(x,y,w,1,'#efa3a2');block(x+4,y-1,Math.floor(w/2),1,'#f3ada1')
    }
    for(let x=0;x<120;x++){
      const h=Math.round(24+6*Math.sin(x/9)+4*Math.cos(x/5));
      block(x,h,1,60-h,'#654986');
      const k=Math.round(32+5*Math.sin(x/11)+3*Math.sin(x/7));
      block(x,k,1,60-k,'#3b306a');
    }
    block(0,37,120,23,'#342c60');
    for(let i=0;i<48;i++)block(73+(i*7)%25,37+i%16,1+i%6,1,i%3?'#a56698':'#ffc581');
    for(let x=0;x<120;x++){
      const k=43+Math.round(Math.sin(x/15)*5);
      block(x,k,1,60-k,'#181835')
    }
    function fir(x,y,h){
      block(x,y,1,h,'#181835');
      for(let k=0;k<h-2;k++){
        const half=Math.floor(k/4)+(k%6>3?1:0);
        block(x-half,y+k,half*2+1,1,'#181835')
      }
    }
    for(const tree of [[7,15,34],[17,25,25],[24,33,16],[60,24,19],[67,28,15],[113,11,35],[103,23,25]])fir(...tree);
    block(29,33,24,15,'#181835');block(31,35,20,10,'#663862');
    block(45,20,4,9,'#181835');
    for(let i=0;i<12;i++){block(41-i,22+i,i*2+2,1,'#191735');block(40-i,22+i,2,1,'#ec8b7d')}
    block(28,33,27,2,'#181835');block(40,37,5,10,'#281d45');
    for(const x of [33,36,47]){block(x,37,2,3,'#ffbd68');block(x,41,2,2,'#ff9765')}
    for(const [x,y] of [[47,17],[49,14],[48,11],[50,9]])block(x,y,2,2,'#b697c1');
    return '<g shape-rendering="crispEdges">'+art+'</g>';
  }
  const scenery=landscape();
  const text=(x,y,size,color,v,weight=500)=>'<text x="'+x+'" y="'+y+'" font-weight="'+weight+'" font-size="'+size+'" fill="'+color+'">'+escape(v)+'</text>';
  return pages.map(({title,body},i)=>{
    const n=String(i+1).padStart(2,'0'),len=String(pages.length).padStart(2,'0');
    const tag=wrap(byline.trim()||'FIELD NOTES',16);
    const drawing=rect(0,0,1080,1440,paper)+scenery+
      rect(85,84,32,32,accent)+rect(97,72,8,56,accent)+rect(73,96,56,8,accent)+
      text(150,115,37,accent,tag[0]+(tag.length>1?'…':''),700)+text(835,115,36,fg,n+' / '+len,650)+
      rect(82,164,916,3,sub)+rect(82,160,Math.floor(916*(i+1)/pages.length),11,accent)+
      title.map((line,j)=>text(76,310+j*120,91,fg,line,800)).join('')+
      body.map((line,j)=>text(82, title.length*120+290+j*75,48,sub,line)).join('');
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1440" viewBox="0 0 1080 1440" font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">'+drawing+'</svg>';
    return {title,body,svg};
  });
}
if(typeof module!=='undefined'){
  module.exports=cards;
  if(require.main===module){
    const fs=require('node:fs'),path=require('node:path');
    const [, ,input,folder,theme,name]=process.argv;
    const slides=cards(fs.readFileSync(input,'utf8'),theme,name);
    if(!slides.length)throw Error('稿件为空');
    fs.mkdirSync(folder,{recursive:true});
    slides.forEach(({svg},i)=>fs.writeFileSync(path.join(folder,'card-'+String(i+1).padStart(2,'0')+'.svg'),svg,{flag:'wx'}));
  }
}
