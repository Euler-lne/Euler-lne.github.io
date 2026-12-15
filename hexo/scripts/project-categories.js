// Parent categories are directories; leaf categories retain article lists.
const original=require('hexo-generator-category/lib/generator');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=p=>'/'+p.replace(/^\/+/, '');
hexo.extend.generator.register('category',function(locals){
 const categories=locals.categories.toArray();
 const parents=categories.filter(c=>categories.some(x=>x.parent===c._id&&x.length));
 // Only remove a parent's own pagination, preserving all descendant routes.
 const kept=original.call(this,locals).filter(r=>!parents.some(c=>r.path===c.path||r.path.startsWith(c.path+(this.config.pagination_dir||'page')+'/')));
 for(const c of parents){
  const children=categories.filter(x=>x.parent===c._id&&x.length).sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'));
  const direct=c.posts.toArray().filter(p=>!p.categories.toArray().some(x=>children.some(k=>k._id===x._id)));
  let chain=[],parent=c;
  while(parent){chain.unshift(parent);parent=categories.find(x=>x._id===parent.parent);}
  const crumbs='<nav class="category-breadcrumb" aria-label="分类路径"><a href="/">首页</a>'+chain.map(x=>' / <a href="'+esc(href(x.path))+'">'+esc(x.name)+'</a>').join('')+'</nav>';
  const cards='<div class="topic-grid project-category-grid">'+children.map(x=>'<a class="topic-card" href="'+esc(href(x.path))+'"><strong>'+esc(x.name)+'</strong><span>'+x.length+' 篇文章 · 进入查看 →</span></a>').join('')+'</div>';
  const articles=direct.length?'<h2>基础与通用笔记</h2><ul class="topic-articles">'+direct.map(p=>'<li><a href="'+esc(href(p.path))+'">'+esc(p.title)+'</a></li>').join('')+'</ul>':'';
  kept.push({path:c.path,layout:['page'],data:{title:c.name,aside:false,comments:false,content:crumbs+'<div class="note-lead"><p>选择一个项目或主题，再查看对应笔记。</p></div>'+cards+articles}});
 }
 return kept;
});
