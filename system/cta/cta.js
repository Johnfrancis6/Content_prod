const fs=require('fs'),{chromium}=require('playwright'),R='/home/user/Content_prod/';const uri=(p,m)=>`data:${m};base64,`+fs.readFileSync(p).toString('base64');
(async()=>{const [k,only]=process.argv.slice(2);const n=k==1?6:k==2?5:6;const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});
let h=fs.readFileSync('cta.html','utf8').replace('FONT',uri(R+'system/remotion/node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2','font/woff2')).replace('LOGO',uri(R+'channel/branding/profile_800.png','image/png'));
await p.setContent(h);await p.evaluate(s=>{document.getElementById('bg').src=s;return document.fonts.load('10px T')},uri({1:'bg34.png',2:'bg380.png',3:'bg555.png'}[k],'image/png'));
fs.mkdirSync('o'+k,{recursive:true});const F=only?only.split(',').map(Number):[...Array(n*24).keys()];
for(const f of F){let s='';if(k==1){let g=Math.floor(f/2)*2;const q=`s/f${String(g).padStart(4,'0')}.png`;s=fs.existsSync(q)?uri(q,'image/png'):''}
await p.evaluate(async([k,t,s])=>{seek(k,t,s);await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>0)))},[+k,f/24,s]);await p.screenshot({path:`o${k}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}await b.close()})()
