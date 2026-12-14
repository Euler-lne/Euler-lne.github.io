hexo.extend.injector.register('head_end', '<link rel="stylesheet" href="/assets/notes.css">');
const {parseDocument}=require('htmlparser2');
const dom=require('domutils');
const serialize=require('dom-serializer').default;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
hexo.extend.filter.register('after_render:html',html=>{
  if(!html.includes('class="note-series"')||!html.includes('class="note-lead"'))return html;
  html=html.replace(/<html\b([^>]*)>/,(tag,attrs)=>{
    if(/\bclass=/.test(attrs))return tag.replace(/class="([^"]*)"/,(_,classes)=>`class="${classes} notes-reader"`);
    return `<html${attrs} class="notes-reader">`;
  });
  const document=parseDocument(html);
  const article=dom.findOne(n=>n.name==='article'&&n.attribs?.id==='article-container',document.children,true);
  if(!article)return html;
  const ids=new Set(dom.findAll(n=>n.attribs?.id,document.children).map(n=>n.attribs.id));
  for(const heading of dom.findAll(n=>/^h[234]$/.test(n.name),article.children)){
    if(heading.attribs.id)continue;
    const base=dom.textContent(heading).trim().normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,80)||'section';
    let id=base,index=2;while(ids.has(id))id=base+'-'+index++;
    heading.attribs.id=id;ids.add(id);
  }
  const headings=dom.findAll(n=>n.name==='h2'&&n.attribs?.id,article.children);
  const card=dom.findOne(n=>n.attribs?.id==='card-toc',document.children,true);
  const tocContent=card&&dom.findOne(n=>(n.attribs?.class||'').split(/\s+/).includes('toc-content'),card.children,true);
  if(tocContent&&headings.length){
    tocContent.children=parseDocument('<ol class="toc">'+headings.map((h,i)=>`<li class="toc-item toc-level-2"><a class="toc-link" href="#${escape(encodeURIComponent(h.attribs.id))}"><span class="toc-number">${i+1}. </span><span class="toc-text">${escape(dom.textContent(h).trim())}</span></a></li>`).join('')+'</ol>').children;
    for(const child of tocContent.children)child.parent=tocContent;
  }
  html=serialize(document,{encodeEntities:'utf8'});
  if(headings.length>1){
    const items=headings.map(h=>`<li><a href="#${escape(encodeURIComponent(h.attribs.id))}">${escape(dom.textContent(h).trim())}</a></li>`).join('');
    const toc=`<details class="note-reading-toc"><summary><span>文章目录</span><span aria-hidden="true">＋</span></summary><nav aria-label="文章目录"><ol>${items}</ol></nav></details>`;
    const marker=/<aside class="note-editorial">[\s\S]*?<\/aside>/;
    html=marker.test(html)?html.replace(marker,m=>m+toc):html.replace(/<div class="note-lead">[\s\S]*?<\/div>/,m=>m+toc);
  }
  return html;
});
