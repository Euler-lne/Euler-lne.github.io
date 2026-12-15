const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {parseDocument}=require('htmlparser2');
const dom=require('domutils');
const root=path.resolve(__dirname,'..');
const has=(n,c)=>(n.attribs?.class||'').split(/\s+/).includes(c);
const normalize=s=>s.replaceAll('\u00a0',' ').replace(/^\n+|\n+$/g,'');
let articles=0,blocks=0,sourceSnippets=0,images=0;
for(const name of fs.readdirSync(path.join(root,'source/_posts')).filter(n=>n.endsWith('.md'))){
 const source=fs.readFileSync(path.join(root,'source/_posts',name),'utf8');
 if(!source.includes('class="onenote-article"'))continue;
 const route=source.match(/^permalink:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g,'').replace(/^\//,'');assert.ok(route,name+': 缺少固定路由');
 const html=fs.readFileSync(path.join(root,'public',route,'index.html'),'utf8');
 const doc=parseDocument(html),sourceDoc=parseDocument(source);
 const article=dom.findOne(n=>n.attribs?.id==='article-container',doc.children,true);assert.ok(article,name+': 正文缺失');
 assert.ok(dom.findOne(n=>n.name==='html'&&has(n,'charge-workbench-reader'),doc.children,true),name+': 缺少工作台布局');
 const config=dom.findOne(n=>n.attribs?.id==='config-diff',doc.children,true);assert.match(dom.textContent(config),/isToc:\s*false/,name+': 原生侧栏目录未禁用');
 assert.equal(dom.findAll(n=>['aside-content','hide-aside-btn','mobile-toc-button'].includes(n.attribs?.id),doc.children).length,0,name+': 仍有侧栏或旧目录控件');
 assert.equal(dom.findAll(n=>has(n,'charge-workbench-toolbar'),doc.children).length,1,name+': 顶部工具栏数量错误');
 const codeBlocks=dom.findAll(n=>has(n,'charge-code'),article.children);
 const codes=codeBlocks.map(block=>{
   assert.ok(dom.findOne(n=>n.name==='button'&&has(n,'charge-code-copy'),block.children,true),name+': 缺少复制按钮');
   const code=dom.findOne(n=>n.name==='code',block.children,true);assert.ok(code);return normalize(dom.textContent(code));
 });
 for(const pre of dom.findAll(n=>n.name==='pre',sourceDoc.children)){
   const value=normalize(dom.textContent(pre));assert.ok(codes.includes(value),name+': 原代码文本发生变化');sourceSnippets++;
 }
 const before=dom.findAll(n=>n.name==='img'&&/^\/images\//.test(n.attribs.src||''),sourceDoc.children).map(n=>n.attribs.src);
 const after=dom.findAll(n=>n.name==='img'&&/^\/images\//.test(n.attribs.src||''),article.children).map(n=>n.attribs['data-zoom-src']||n.attribs.src);
 assert.deepEqual(after,before,name+': 正文原图引用变化');
 for(const caption of dom.findAll(n=>n.name==='figcaption',article.children))assert.doesNotMatch(dom.textContent(caption),/原笔记配图/);
 const ids=new Set(dom.findAll(n=>!!n.attribs?.id,doc.children).map(n=>n.attribs.id));
 const toolbar=dom.findOne(n=>has(n,'charge-workbench-toolbar'),doc.children,true);
 for(const link of dom.findAll(n=>n.name==='a'&&n.attribs.href?.startsWith('#'),toolbar.children))assert.ok(ids.has(decodeURIComponent(link.attribs.href.slice(1))),name+': 目录锚点失效');
 articles++;blocks+=codeBlocks.length;images+=before.length;
}
assert.ok(articles>0);
const example=fs.readFileSync(path.join(root,'public/notes/note-e53ccc3ae966/index.html'),'utf8');
const exampleDoc=parseDocument(example);
const exampleCodes=dom.findAll(n=>n.name==='code',exampleDoc.children).map(n=>dom.textContent(n));
assert.ok(exampleCodes.includes('Speed = UKismetMathLibrary::VSizeXY(PlayerCharacterMovement->Velocity);'));
assert.match(example,/<th[^>]*scope="col"/);
console.log(`通过：${articles}篇工作台布局、${blocks}个代码区、${sourceSnippets}段原代码及${images}处原图引用完整，目录锚点有效。`);
