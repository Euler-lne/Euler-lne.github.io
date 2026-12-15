// 系列导航使用真实分类；主题排序覆盖全部文章，保留已有分页地址。
const {parseDocument}=require('htmlparser2');
const dom=require('domutils');
const serialize=require('dom-serializer').default;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const has=(n,c)=>(n.attribs?.class||'').split(/\s+/).includes(c);
const href=p=>'/'+String(p).replace(/^\/+/, '');
function route(value){try{return decodeURIComponent(new URL(value,'https://euler-lne.github.io/').pathname).replace(/^\/+/, '').replace(/index\.html$/,'');}catch{return '';}}
let snapshot;
hexo.extend.filter.register('before_generate',()=>{snapshot=undefined;});
function data(){
 if(snapshot)return snapshot;
 const categories=hexo.locals.get('categories').toArray();
 const byId=new Map(categories.map(c=>[c._id,c]));
 const chain=c=>{const result=[];const seen=new Set();while(c&&!seen.has(c._id)){result.unshift(c);seen.add(c._id);c=byId.get(c.parent);}return result;};
 const posts=hexo.locals.get('posts').toArray().filter(p=>p.published!==false).map(post=>{
   const list=post.categories.toArray();const category=[...list].sort((a,b)=>chain(b).length-chain(a).length)[0];
   return {post,category,ids:new Set(list.map(c=>c._id))};
 });
 snapshot={categories,chain,posts,byPath:new Map(posts.map(p=>[route(p.post.path),p])),hasChildren:c=>categories.some(x=>x.parent===c._id&&x.length)};
 return snapshot;
}
const sortAsc=(a,b)=>Number(a.post.date)-Number(b.post.date)||(Number(a.post.note_series_order)||0)-(Number(b.post.note_series_order)||0)||a.post.path.localeCompare(b.post.path);
function dateParts(value){
 const date=new Date(Number(value));
 const parts=Object.fromEntries(new Intl.DateTimeFormat('zh-CN',{timeZone:hexo.config.timezone||'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(p=>[p.type,p.value]));
 return {iso:date.toISOString(),day:`${parts.year}-${parts.month}-${parts.day}`,clock:`${parts.hour}:${parts.minute}`};
}
function titleFor(post,category){
 let text=post.title||'';
 for(const name of [category.name,post.note_series].filter(Boolean)){
   for(const separator of ['｜','|'])if(text.startsWith(name+separator))text=text.slice(name.length+separator.length).trim();
 }
 return text||post.title;
}
function library(category,direct){
 const state=data();
 const posts=state.posts.filter(p=>direct?p.category?._id===category._id:p.ids.has(category._id)).sort(sortAsc);
 if(!posts.length)return '';
 const earliest=dateParts(posts[0].post.date),latest=dateParts(posts[posts.length-1].post.date);
 const range=earliest.day===latest.day?earliest.day:`${earliest.day} — ${latest.day}`;
 const crumbs=direct?'':`<nav class="topic-library-crumbs" aria-label="主题路径"><a href="/">首页</a>${state.chain(category).map(c=>`<span aria-hidden="true">/</span><a href="${esc(href(c.path))}"${c._id===category._id?' aria-current="page"':''}>${esc(c.name)}</a>`).join('')}</nav>`;
 const ranked=posts.map((p,i)=>({...p,rank:i})).reverse();
 const rows=ranked.map(({post,rank},i)=>{
   const date=dateParts(post.date);
   return `<li class="topic-library-entry" data-time="${Number(post.date)}" data-rank="${rank}"><a href="${esc(href(post.path))}" class="topic-library-link" aria-label="${esc(post.title)}"><span class="topic-entry-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span class="topic-entry-copy"><span class="topic-entry-title">${esc(titleFor(post,category))}</span><span class="topic-entry-context">${esc(category.name)} · 开发笔记</span></span><time datetime="${date.iso}" title="${date.day} ${date.clock}"><span>${date.day}</span><span>${date.clock}</span></time><svg class="topic-entry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a></li>`;
 }).join('');
 return `<section id="topic-library" data-category="${esc(state.chain(category).map(c=>c.name).join('/'))}" data-direct="${direct}" aria-label="${esc(category.name)}主题目录">${crumbs}<header class="topic-library-heading"><div><span class="topic-library-eyebrow">TOPIC ARCHIVE</span><h2>${esc(direct?'基础与通用笔记':category.name)}<span class="topic-library-count">${posts.length} 篇</span></h2><p>${range}</p></div><label class="topic-library-sort"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16m-4-4 4 4 4-4M14 5h7m-7 6h5m-5 6h3"/></svg><span>时间排序</span><select aria-label="文章时间排序"><option value="desc" selected>晚到早 · 最新优先</option><option value="asc">早到晚 · 从头学习</option></select></label></header><p class="topic-sort-status" role="status" aria-live="polite">共 ${posts.length} 篇，按时间晚到早排列</p><ol class="topic-library-list">${rows}</ol></section>`;
}
hexo.extend.filter.register('after_render:html',html=>{
 if(!html.includes('rel="canonical"'))return html;
 const doc=parseDocument(html);
 const canonical=dom.findOne(n=>n.name==='link'&&n.attribs?.rel==='canonical',doc.children,true);
 if(!canonical)return html;
 const current=route(canonical.attribs.href),state=data();
 const record=state.byPath.get(current);
 if(record?.category){
   // 顶部与底部系列入口都指向最具体的主题；不改源文和真实文章地址。
   const navs=dom.findAll(n=>has(n,'note-series')||has(n,'workbench-series'),doc.children);
   for(const nav of navs)for(const link of dom.findAll(n=>n.name==='a',nav.children)){
     if(dom.textContent(link).trim()==='系列目录'){link.attribs.href=href(record.category.path);link.attribs['aria-label']='查看'+record.category.name+'主题目录';link.attribs.title='查看'+record.category.name+'主题目录';}
   }
   return serialize(doc,{encodeEntities:'utf8'});
 }
 const category=state.categories.find(c=>route(c.path)===current)||state.categories.find(c=>!state.hasChildren(c)&&current.startsWith(route(c.path)+(hexo.config.pagination_dir||'page')+'/'));
 if(!category)return html;
 let changed=false;
 if(!state.hasChildren(category)){
   const target=dom.findOne(n=>n.attribs?.id==='category',doc.children,true);
   const content=library(category,false);
   if(target&&content){
     target.children=[];for(const child of [...parseDocument(content).children])dom.appendChild(target,child);
     const aside=dom.findOne(n=>n.attribs?.id==='aside-content',doc.children,true);if(aside)dom.removeElement(aside);
     for(const id of ['hide-aside-btn','mobile-toc-button']){const n=dom.findOne(n=>n.attribs?.id===id,doc.children,true);if(n)dom.removeElement(n);}
     const htmlNode=dom.findOne(n=>n.name==='html',doc.children,true);htmlNode.attribs.class=((htmlNode.attribs.class||'')+' topic-library-page').trim();
     canonical.attribs.href=new URL(href(category.path),hexo.config.url).href;
     changed=true;
   }
 }else{
   const oldList=dom.findOne(n=>n.name==='ul'&&has(n,'topic-articles'),doc.children,true);
   const content=library(category,true);
   if(oldList&&content){
     if(oldList.prev?.name==='h2')dom.removeElement(oldList.prev);
     dom.replaceElement(oldList,parseDocument(content).children[0]);changed=true;
   }
 }
 if(!changed)return html;
 const body=dom.findOne(n=>n.name==='body',doc.children,true);
 dom.appendChild(body,parseDocument('<script src="/assets/topic-library.js" defer></script>').children[0]);
 return serialize(doc,{encodeEntities:'utf8'});
},25);
hexo.extend.injector.register('head_end','<link rel="stylesheet" href="/assets/topic-library.css">');
