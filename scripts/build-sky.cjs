const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'ui');
const files=['hero','account','library','grant','timetable','research','subdomain'];
const editorialIds=new Set(['hero','account','grant','timetable','research','subdomain']);
const photos=Object.fromEntries(files.map(id=>[id,'data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,'photos',id+(editorialIds.has(id)?'-editorial':'')+'.jpg')).toString('base64')]));
const block='<!-- signallab-sky:start -->\n<style>'+fs.readFileSync(path.join(dir,'sky.css'),'utf8')+'</style>\n<script>window.SIGNAL_SKY_ART='+JSON.stringify(photos)+';</script>\n<!-- signallab-sky:end -->';
const file=path.join(root,'dist','index.html');
let html=fs.readFileSync(file,'utf8');
if(html.includes('<!-- signallab-sky:start -->'))html=html.replace(/<!-- signallab-sky:start -->[\s\S]*?<!-- signallab-sky:end -->/,()=>block);
else{if(!html.includes('<!-- signallab-motion:end -->'))throw Error('Motion block missing');html=html.replace('<!-- signallab-motion:end -->',()=> '<!-- signallab-motion:end -->\n'+block);}
fs.writeFileSync(file,html);
console.log('Embedded Sky / Cobalt theme and seven independent photo assets.');
