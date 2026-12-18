// يبني stories.json وملف التطبيق من stories.js + template.html
const fs=require('fs'),path=require('path');
const D=require('./stories.js');let err=0;
const SC=['desert','city','base','corridor','heli','forest','sea','ruins','snow','lab'];
D.weeks.forEach(w=>w.forEach(s=>{const N=s[3];if(!N.s){console.log('no start',s[0]);err++}if(!SC.includes(s[2])){console.log('bad scene',s[0]);err++}
  for(const[k,n]of Object.entries(N)){if(!SC.includes(n[0])){console.log('bad scene',s[0],k,n[0]);err++}
    if(Array.isArray(n[4])){for(const c of n[4])if(!N[c[1]]){console.log('bad link',s[0],k,c[1]);err++}}
    else if(!['good','mid','bad'].includes(n[4])||!n[5]){console.log('bad end',s[0],k);err++}}
  // كل عقدة لازم توصل لها
  const seen=new Set(['s']),q=['s'];while(q.length){const n=N[q.shift()];if(Array.isArray(n[4]))for(const c of n[4])if(!seen.has(c[1])){seen.add(c[1]);q.push(c[1])}}
  for(const k in N)if(!seen.has(k)){console.log('unreachable',s[0],k);err++}}));
if(err)process.exit(1);
const json=JSON.stringify(D);
fs.writeFileSync(path.join(__dirname,'stories.json'),json);
const html=fs.readFileSync(path.join(__dirname,'template.html'),'utf8').replace('/*STORIES*/null',json);
fs.mkdirSync(path.join(__dirname,'../tales/src/main/assets'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'../tales/src/main/assets/index.html'),html);
console.log('ok',D.weeks.length,'weeks',D.weeks.map(w=>w.length).join(','));
