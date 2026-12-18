// يبني stories.json وملف التطبيق من stories.js + template.html
const fs=require('fs'),path=require('path');
const D=require('./stories.js');let err=0;
D.weeks.forEach((w,wi)=>w.forEach(s=>{const N=s[3];if(!N.s){console.log('no start',s[0]);err++}
  for(const[k,n]of Object.entries(N)){if(n.length===6){for(const g of[n[3],n[5]])if(!N[g]){console.log('bad link',s[0],k,g);err++}}
  else if(n.length!==3||!['win','oops'].includes(n[2])){console.log('bad node',s[0],k);err++}}
  if(!Object.values(N).some(n=>n[2]==='win')){console.log('no win',s[0]);err++}}));
if(err)process.exit(1);
const json=JSON.stringify(D);
fs.writeFileSync(path.join(__dirname,'stories.json'),json);
const html=fs.readFileSync(path.join(__dirname,'template.html'),'utf8').replace('/*STORIES*/null',json);
fs.mkdirSync(path.join(__dirname,'../tales/src/main/assets'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'../tales/src/main/assets/index.html'),html);
console.log('ok',D.weeks.length,'weeks',D.weeks.map(w=>w.length).join(','));
