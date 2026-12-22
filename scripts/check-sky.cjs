const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)];
const code=scripts.at(-1)[1];
const assets=Object.fromEntries(['hero','account','library','grant','timetable','research','subdomain'].map(k=>[k,'data:image/jpeg;base64,fixture-'+k]));
for(const k of Object.keys(assets)) assert(html.includes('"'+k+'":"data:image/jpeg;base64,'), 'Embedded photo: '+k);
// Lightweight DOM-shaped doubles exercise the real render functions and model;
// this is not a CSS/layout, accessibility, or browser interaction test.
function element(){
  return {innerHTML:'',textContent:'',hidden:false,dataset:{},style:{setProperty(){}},classList:{toggle(){},contains(){return false},add(){},remove(){}},
    querySelector(){return element()},querySelectorAll(){return []},addEventListener(){},setAttribute(){},removeAttribute(){},focus(){},animate(){},append(){},prepend(){},before(){},contains(){return false},scrollIntoView(){},getBoundingClientRect(){return {left:0,top:0,width:1,height:1}}};
}
function boot(saved){
 const nodes=new Map(); const document={getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},querySelectorAll(){return []},addEventListener(){},createElement(){return element()},hidden:false,activeElement:element()};
 const ctx=vm.createContext({document,window:{SIGNAL_SKY_ART:assets,addEventListener(){},scrollTo(){}},location:{hash:'#home'},history:{replaceState(){}},performance:{now:()=>1000},localStorage:{getItem:()=>saved?JSON.stringify(saved):null,setItem(){}},matchMedia:()=>({matches:false}),setTimeout:()=>0,clearTimeout(){},console});
 vm.runInContext(code,ctx);
 return {run:expr=>vm.runInContext(expr,ctx),main:document.getElementById('main')};
}
const t=boot();const run=t.run;
for(const [route,needle] of Object.entries({home:'Investigate emails',experiments:'Design Lab',simulation:'Adaptive difficulty',design:'Design Lab',policy:'Warning Policy',transfer:'Transfer check',report:'My notebook',research:'Research &amp; guide'})){
 run('setView('+JSON.stringify(route)+')');assert(t.main.innerHTML.includes(needle)||t.main.innerHTML.includes(needle.replace('&amp;','&')),route+' template');
}
run('setView("home")');assert.equal((t.main.innerHTML.match(/class="case-file(?: |")/g)||[]).length,6);
assert(t.main.innerHTML.includes('fixture-hero'));
assert.equal(run('ddaStatus([{id:"account",action:"report",correct:true},{id:"library",action:"continue",correct:true}],1).target'),2);
assert.equal(run('ddaStatus([{id:"grant",action:"continue",correct:false},{id:"subdomain",action:"continue",correct:false}],3).target'),2);
assert.equal(run('ddaStatus([{id:"grant",action:"continue",correct:false},{id:"account",action:"verify",correct:false}],2).target'),2);
assert.equal(run('ddaStatus([{id:"account",action:"report",correct:true},{id:"library",action:"continue",correct:true}],3).target'),3);
assert.equal(run('ddaStatus([{id:"grant",action:"continue",correct:false},{id:"subdomain",action:"continue",correct:false}],1).target'),1);
const old=boot({version:1,recall:{0:0,1:1}});assert.equal(old.run('returningRecall.has(0)'),true);assert.equal(old.run('recallAnswered(0)'),false);old.run('setView("report")');assert(old.main.innerHTML.includes('Ready to review'));
run('data.transfer=transferCases.map((q,id)=>({id,action:q.answer,reason:q.correctReason,confidence:"medium"}));setView("transfer")');
assert.equal(run('transferStats().both'),3);assert(t.main.innerHTML.includes('The reasoning behind each decision'));
run('data.attempts=[{id:"account",action:"report",profile:"clear",correct:true,seconds:3,confidence:"medium",inspected:{}},{id:"account",action:"continue",profile:"clear",correct:false,seconds:4,confidence:"medium",inspected:{}}];setView("report")');
assert.equal(run('stats().done'),1);assert.equal(run('stats().correct'),1);assert(t.main.innerHTML.includes('Review missed (1)'));assert(t.main.innerHTML.includes('1 of 6 completed'));
console.log('PASS: eight route templates; embedded photos; five DDA cases; returning recall; transfer scoring; first-attempt and missed-case statistics (DOM-shaped test doubles, not a browser).');
