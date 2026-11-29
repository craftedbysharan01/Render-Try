const {chromium}=require('playwright');const path=require('path');
const [,,file,out,times='2500']=process.argv;
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader"]});
for(const [w,h,tag] of [[1440,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.resolve(file));await p.mouse.move(w*0.12,h*0.4);
let prev=0;for(const t of times.split(',').map(Number)){await p.waitForTimeout(t-prev);prev=t;await p.screenshot({path:`${out}-${tag}-${t}.png`});}
if(errs.length)console.log(tag,errs);await p.close();}
await b.close()})();
