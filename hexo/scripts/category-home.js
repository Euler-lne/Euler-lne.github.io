const { parseDocument } = require('htmlparser2');
const dom = require('domutils');
const serialize = require('dom-serializer').default;
const escapeHtml = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups = [
  {name:'游戏开发',icon:'fa-gamepad',path:'/topics/game-development/',root:'游戏开发',description:'引擎基础、玩法实现与完整项目实践。',label:'GAME DEVELOPMENT'},
  {name:'编程',icon:'fa-code',path:'/topics/programming/',root:'编程',description:'语言、算法与代码中的解决问题之道。',label:'PROGRAMMING'},
  {name:'灵感生活',icon:'fa-bolt',path:'/shuoshuo/',description:'开发之外，也收藏沿途的灵感和日常。',label:'SIDE QUESTS'}
];
function publishedIn(name) {
  return hexo.locals.get('posts').filter(post=>(post.published || (hexo.config.notes_editorial_preview===true&&hexo.config.render_drafts===true)) && post.categories.toArray().some(c=>c.name===name));
}
hexo.extend.generator.register('index', () => ({
  path:'index.html', layout:['index'],
  data:{__index:true,posts:{data:[],length:0},total:1,current:1,current_url:'',base:'',aside:false}
}));
hexo.extend.filter.register('after_render:html', html => {
  if(!html.includes('id="recent-posts"'))return html;
  const document=parseDocument(html);
  const recent=dom.findOne(n=>n.attribs?.id==='recent-posts',document.children,true);
  if(!recent)return html;
  const cards=groups.map(g=>`<a class="home-category" href="${g.path}"><span class="home-category-icon"><i class="fas ${g.icon}" aria-hidden="true"></i></span><span class="home-category-label">${g.label}</span><h2>${g.name}</h2><p>${g.description}</p><span class="home-category-action">进入分类 <span aria-hidden="true">↗</span></span></a>`).join('');
  const preview=hexo.config.notes_editorial_preview===true&&hexo.config.render_drafts===true?'<p class="notes-preview-entry">当前是图文整理预览 · <a href="/games/">查看全部游戏笔记与整理进度 ↗</a></p>':'';
  const replacement=parseDocument(`<section id="category-home" aria-label="博客大分类"><div class="home-category-heading"><span>CHOOSE YOUR NEXT QUEST</span><h2>从一个主题开始</h2><p>找到感兴趣的方向，再慢慢深入。</p>${preview}</div><div class="home-category-grid">${cards}</div></section>`).children[0];
  dom.replaceElement(recent,replacement);
  const aside=dom.findOne(n=>n.attribs?.id==='aside-content',document.children,true);
  if(aside)dom.removeElement(aside);
  return serialize(document,{encodeEntities:'utf8'});
});
hexo.extend.tag.register('notes_topic', args => {
  const group=groups.find(g=>g.path===`/topics/${args[0]}/`);
  if(!group)return '';
  const posts=publishedIn(group.root).sort('date',-1).toArray();
  const categories=hexo.locals.get('categories').filter(c=>c.parent && posts.some(p=>p.categories.toArray().some(pc=>pc._id===c._id))).toArray();
  const roots=hexo.locals.get('categories').filter(c=>c.name===group.root&&!c.parent).toArray();
  const children=categories.filter(c=>roots.some(root=>c.parent===root._id));
  const grid=children.length?'<div class="topic-grid">'+children.map(c=>`<a class="topic-card" href="/${escapeHtml(c.path)}"><strong>${escapeHtml(c.name)}</strong><span>${c.length} 篇文章</span></a>`).join('')+'</div>':'';
  const direct=posts.filter(p=>!p.categories.toArray().some(c=>children.some(child=>child._id===c._id)));
  const list=direct.length?'<ul class="topic-articles">'+direct.map(p=>`<li><a href="/${escapeHtml(p.path.replace(/^\/+/, ""))}">${escapeHtml(p.title)}</a></li>`).join('')+'</ul>':children.length?'':'<p class="topic-empty">这里收藏游戏与代码的学习记录，新的文章会陆续来到这里。</p>';
  return `<div class="note-lead"><span class="note-eyebrow">${group.label}</span><p>${group.description}</p></div>${grid}${list}`;
});
hexo.extend.injector.register('head_end','<link rel="stylesheet" href="/assets/home-categories.css">');
