const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {parseDocument}=require('htmlparser2');
const dom=require('domutils');
const root=path.resolve(__dirname,'..'),publicDir=path.join(root,'public');
const has=(n,c)=>(n.attribs?.class||'').split(/\s+/).includes(c);
const route=value=>decodeURIComponent(new URL(value,'https://euler-lne.github.io').pathname).replace(/^\//,'').replace(/index\.html$/,'');
const posts=fs.readdirSync(path.join(root,'source/_posts')).filter(f=>f.endsWith('.md')).map(f=>{
 const source=fs.readFileSync(path.join(root,'source/_posts',f),'utf8');
 if(!source.includes('class="onenote-article"'))return null;
 const categories=JSON.parse(source.match(/^categories:\s*(\[.*\])$/m)[1]);
 const permalink=source.match(/^permalink:\s*(.+)$/m)[1].trim().replace(/^["']|["']$/g,'');
 return {categories,route:route(permalink)};
}).filter(Boolean);
let series=0,libraries=0,entries=0;
for(const post of posts){
 const doc=parseDocument(fs.readFileSync(path.join(publicDir,post.route,'index.html'),'utf8'));
 const metadata=dom.findOne(n=>n.attribs?.id==='post-meta',doc.children,true);
 const categoryLinks=dom.findAll(n=>n.name==='a'&&n.attribs.href?.startsWith('/categories/'),metadata.children);
 const expected=route(categoryLinks[categoryLinks.length-1].attribs.href);
 assert.ok(fs.existsSync(path.join(publicDir,expected,'index.html')),'主题目录不存在');
 const navs=dom.findAll(n=>has(n,'workbench-series')||has(n,'note-series'),doc.children);
 let links=0;
 for(const nav of navs)for(const link of dom.findAll(n=>n.name==='a'&&dom.textContent(n).trim()==='系列目录',nav.children)){
   assert.equal(route(link.attribs.href),expected,post.route+': 系列目录没有指向所属主题');links++;
 }
 assert.equal(links,2,post.route+': 顶部与底部系列目录均应存在');series++;
}
for(const file of fs.readdirSync(publicDir,{recursive:true}).filter(f=>f.endsWith('.html'))){
 const doc=parseDocument(fs.readFileSync(path.join(publicDir,file),'utf8'));
 const library=dom.findOne(n=>n.attribs?.id==='topic-library',doc.children,true);if(!library)continue;
 const category=library.attribs['data-category'];
 const expected=posts.filter(p=>p.categories.join('/')===category).map(p=>p.route).sort();
 const rows=dom.findAll(n=>n.name==='li'&&has(n,'topic-library-entry'),library.children);
 const actual=rows.map(n=>route(dom.findOne(a=>a.name==='a',n.children,true).attribs.href)).sort();
 const known=new Set(posts.map(p=>p.route));
 assert.equal(new Set(actual).size,actual.length,file+': 主题条目重复');
 assert.deepEqual(actual.filter(r=>known.has(r)),expected,file+': 排序列表未覆盖全部主题笔记');
 const times=rows.map(n=>Number(n.attribs['data-time']));assert.ok(times.every(Number.isFinite));
 for(let i=1;i<times.length;i++)assert.ok(times[i-1]>=times[i],file+': 默认时间降序错误');
 const options=dom.findAll(n=>n.name==='option',library.children).map(n=>n.attribs.value);assert.deepEqual(options,['desc','asc']);
 assert.equal(dom.findAll(n=>n.name==='script'&&n.attribs.src==='/assets/topic-library.js',doc.children).length,1);
 libraries++;entries+=rows.length;
}
assert.equal(series,posts.length);
assert.ok(libraries>0);
const robbie=parseDocument(fs.readFileSync(path.join(publicDir,'categories/游戏开发/Unity/Robbie/index.html'),'utf8'));
assert.equal(dom.findAll(n=>has(n,'topic-library-entry'),robbie.children).length,15,'Robbie应显示15篇完整文章');
console.log(`通过：${series}篇文章的系列入口正确，${libraries}个主题目录/兼容分页包含${entries}个完整条目，默认时间排序和双向选项有效。`);
