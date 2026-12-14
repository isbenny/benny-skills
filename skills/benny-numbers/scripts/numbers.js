'use strict';
// Compare value AND unit, keeping the original line number. Never equate absent and zero.
function numberDiff(source, draft) {
  function scan(s) {
    const hits = new Map();
    s.split(/\r?\n/).forEach((line, i) => {
      const clean = line.normalize('NFKC').replace(/https?:\/\/\S+/g,'').replace(/^\s*\d+[.)、]\s+/, '');
      for (const m of clean.matchAll(/([+\-−]?\d+(?:,\d{3})*(?:\.\d+)?)\s*(个百分点|%|亿元|万元|千元|元|万件|件|台|份|人|次|倍|年|月|日|天|小时|分钟|秒|公里|千米|米|kg|km|GB|MB|万|亿)?/gi)) {
        const k = m[1].replaceAll(',','').replace('−','-').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/,'') + (m[2] || '');
        if (!hits.has(k)) hits.set(k, []);
        hits.get(k).push(i+1);
      }
    });
    return hits;
  }
  const a=scan(source), b=scan(draft);
  const missing=(left,right)=>[...left].filter(([k])=>!right.has(k)).map(([value,lines])=>({value,lines}));
  return {added:missing(b,a),omitted:missing(a,b)};
}
if(typeof module!=='undefined'){
  module.exports=numberDiff;
  if(require.main===module){
    const read=p=>require('node:fs').readFileSync(p,'utf8');
    const diff=numberDiff(read(process.argv[2]),read(process.argv[3]));
    console.log(JSON.stringify(diff,null,2));
    if(diff.added.length||diff.omitted.length)process.exitCode=2;
  }
}
