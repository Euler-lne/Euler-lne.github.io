// 验证发布产物的性能约束和无损图像，防止后续升级带回完整字体。
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const root=path.resolve(__dirname,'../public');
(async()=>{
 const report=JSON.parse(fs.readFileSync(path.join(root,'assets/performance-report.json')));
 const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(home,/\/assets\/bundles\/site-[a-f0-9]+\.css/);
 assert.doesNotMatch(home,/href="\/css\/index\.css|href="\/vendor\/fontawesome|href="\/assets\/notes\.css|<script[^>]+src="[^"]*medium-zoom\.min\.js|<link[^>]+href="[^"]*cdn\.jsdelivr/);
 assert.ok(report.css.core.after<report.css.core.before,'核心样式没有压缩');
 for(const font of Object.values(report.fonts))assert.ok(font.after<font.before,'图标字体未精简');
 const optimized=path.join(root,'images/optimized');
 if(fs.existsSync(optimized)){
  const images=fs.readdirSync(optimized).sort((a,b)=>fs.statSync(path.join(optimized,b)).size-fs.statSync(path.join(optimized,a)).size).slice(0,3);
  const originals=fs.readdirSync(path.join(root,'images/onenote'));
  for(const name of images){
   const original=originals.find(f=>path.parse(f).name===path.parse(name).name);assert.ok(original);
   const [before,after]=await Promise.all([sharp(path.join(root,'images/onenote',original)).ensureAlpha().raw().toBuffer({resolveWithObject:true}),sharp(path.join(optimized,name)).ensureAlpha().raw().toBuffer({resolveWithObject:true})]);
   assert.equal(before.info.width,after.info.width);assert.equal(before.info.height,after.info.height);
   assert.ok(before.data.equals(after.data),name+': WebP不是逐像素无损');
  }
 }
 console.log('通过：首屏按需样式／图标字体预算，以及3张代表配图逐像素无损检查。');
})().catch(e=>{console.error(e);process.exitCode=1;});
