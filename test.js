'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), {spawnSync}=require('node:child_process');
const cards=require('./skills/benny-cards/scripts/cards.js');
const article=require('./skills/benny-wechat/scripts/wechat.js');
const captions=require('./skills/benny-captions/scripts/captions.js');
const diff=require('./skills/benny-numbers/scripts/numbers.js');
const bundle=require('./zip.js');
const text=fs.readFileSync('examples/stock.md','utf8');
test('example and website use the same four sections',()=>{
  assert.ok(fs.readFileSync('index.html','utf8').includes(text.trim()));
  for(const theme of ['ink','sun','pixel']){
    const slides=cards(text,theme);assert.equal(slides.length,4);
    assert.ok(slides.every(s=>s.svg.includes('width="1080" height="1440"')));
  }
});
test('paginate dense text without losing content or clipping',()=>{
  const src='中文文本'.repeat(240);
  const result=cards('# 测试\n'+src);
  assert.ok(result.length>1);
  assert.equal(result.flatMap(s=>s.body).join(''),src);
  for(const {svg} of result)for(const match of svg.matchAll(/<text x="\d+" y="(\d+)"/g))assert.ok(+match[1]<900);
});
test('raw markup remains text',()=>{
  const bad='<img src=x onerror=alert(1)>';
  assert.doesNotMatch(article(bad),/<img/);
  assert.doesNotMatch(cards(bad,'ink',bad)[0].svg,/<img/);
  assert.match(article('**重点**'),/<strong/);
});
test('SRT preserves decimals and timing',()=>{
  assert.equal(captions('支付 3,000.50 元。').count,1);
  const slow=captions(text,3),fast=captions(text,5);
  assert.ok(slow.seconds>fast.seconds);
  const times=[...slow.srt.matchAll(/(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})/g)];
  assert.equal(times.length,slow.count);
  times.forEach((m,i)=>{assert.ok(m[1]<m[2]);if(i)assert.equal(m[1],times[i-1][2])});
  assert.throws(()=>captions('x',0));
});
test('number and unit changes show their source lines',()=>{
  assert.deepEqual(diff('1,000.00 元\n８％','1000元\n8%'),{added:[],omitted:[]});
  assert.deepEqual(diff('45 件\n45 件','54 件'),{added:[{value:'54件',lines:[1]}],omitted:[{value:'45件',lines:[1,2]}]});
  assert.equal(diff('8%','8个百分点').added.length,1);
  assert.equal(diff('A 店 3 件，B 店 4 件','A 店 4 件，B 店 3 件').added.length,0);
});
test('archive contains one SVG per card',async()=>{
  const bytes=Buffer.from(await bundle(cards(text)).arrayBuffer());
  assert.equal(bytes.readUInt32LE(0),0x04034b50);
  assert.equal(bytes.readUInt16LE(bytes.length-12),4);
  assert.ok(bytes.includes('card-04.svg'));
});
test('CLI flags differences with exit code 2',()=>{
  const run=spawnSync(process.execPath,['skills/benny-numbers/scripts/numbers.js','examples/stock.md','examples/rewrite.md']);
  assert.equal(run.status,2);
  assert.equal(JSON.parse(run.stdout).added[0].value,'54件')
});
