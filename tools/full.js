const {chromium}=require('playwright');const path=require('path');
const [,,file,out,w='1440',h='900']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto('file://'+path.resolve(file));await p.waitForTimeout(2500);
const H=await p.evaluate(()=>document.body.scrollHeight);for(let y=0;y<H;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(250)}
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);
await p.screenshot({path:out,fullPage:true});console.log(H);await b.close()})();
