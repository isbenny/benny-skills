'use strict';
function article(raw, theme='pixel'){
  const color=theme==='ink'?'#155d58':theme==='sun'?'#b54728':'#5842ad';
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const lines=raw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const body=lines.map(line=>{
    const text=escape(line.replace(/^(?:#{1,6}|[-*]|>)\s+/,'')).replace(/\*\*([^*]+)\*\*/g,'<strong style="color:'+color+'">$1</strong>');
    if(/^# /.test(line))return '<h1 style="font-size:25px;line-height:1.45;margin:12px 0 24px;color:#171b2b">'+text+'</h1>';
    if(/^##+ /.test(line))return '<h2 style="font-size:19px;margin:30px 0 14px;border-left:5px solid '+color+';padding-left:10px;color:'+color+'">'+text+'</h2>';
    const quote=/^> /.test(line)?'padding:12px 16px;background:#f4f5f8;color:#555b72;':'';
    return '<p style="margin:12px 0;'+quote+'">'+(/^[-*] /.test(line)?'• ':'')+text+'</p>';
  }).join('\n');
  return '<section style="font:16px/1.85 system-ui,sans-serif;letter-spacing:.5px;overflow-wrap:anywhere;color:#303447">'+body+'</section>';
}
if(typeof module!=='undefined'){
  module.exports=article;
  if(require.main===module)process.stdout.write('<!doctype html><meta charset="utf-8">'+article(require('node:fs').readFileSync(process.argv[2],'utf8'),process.argv[3]));
}
