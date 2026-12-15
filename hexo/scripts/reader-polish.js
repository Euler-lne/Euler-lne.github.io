// 只改变渲染结构：保留正文、代码字符与真实表格数据。
const {parseDocument}=require('htmlparser2');
const dom=require('domutils');
const serialize=require('dom-serializer').default;
const hljs=require('highlight.js');
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const classHas=(n,c)=>(n.attribs?.class||'').split(/\s+/).includes(c);
function codeText(n){
 if(n.type==='text')return n.data;
 if(n.name==='br')return '\n';
 const content=(n.children||[]).map(codeText).join('');
 return content+(['p','div'].includes(n.name)?'\n':'');
}
function codeLike(text){
 // 单元格中的普通说明/引用仍按正文显示；仅转换有明确代码结构的内容。
 const lines=text.trim().split('\n').filter(l=>l.trim());
 const start=lines.find(l=>!/^\s*(?:\/\/|\/\*|\*|#\s)/.test(l))||'';
 if(!lines.length)return false;
 if(/^\s*(?:#include\b|using\s+(?:System|Godot|UnityEngine)\b|U(?:CLASS|STRUCT|PROPERTY|FUNCTION|ENUM)\s*\(|GENERATED_BODY\s*\(|\[\s*(?:Export|Rpc|SerializeField)\b)/.test(start))return true;
 if(/^\s*[A-Za-z_]\w*(?:::\w+)*(?:<[^>]+>)?[*&]?\s+[A-Za-z_]\w*\s*(?:[=;(]|::)/.test(start)&&/[;{}]/.test(text))return true;
 if(/^\s*(?:(?:public|private|protected|static|virtual|override|const|constexpr|async|partial|sealed|abstract|inline|class|struct|enum|namespace|return|if|for|while|switch|void|bool|float|double|int|string|var|auto)\b|[A-Za-z_]\w*(?:::\w+)*(?:\([^;]*\))?\s*(?:=|->|\.|\())/.test(start)){
   return /[;{}]|=>/.test(text)&&!/^[^\n]*[。！？]/.test(start);
 }
 return false;
}
function languageFor(text,article){
 if(/^\s*(?:using (?:System|Godot|UnityEngine)|\[Export|\[SerializeField|public partial class)/m.test(text))return 'csharp';
 if(/#include|::|->|UCLASS\(|UPROPERTY\(|GENERATED_BODY\(/.test(text))return 'cpp';
 if(/^\s*(?:const |let |function |import .* from |export )/m.test(text))return 'javascript';
 if(/^\s*[\[{]/.test(text)&&/"[^"\n]+"\s*:/.test(text))return 'json';
 if(/Unreal Engine|UE学习笔记/.test(dom.textContent(article)))return 'cpp';
 if(/Unity|Godot|C#/.test(dom.textContent(article)))return 'csharp';
 return 'plaintext';
}
function block(text,lang){
 const names={cpp:'C++',csharp:'C#',javascript:'JavaScript',json:'JSON',plaintext:'CODE'};
 const source=text.replaceAll('\u00a0',' ').replace(/^\n+|\n+$/g,'');
 const highlighted=lang==='plaintext'?escape(source):hljs.highlight(source,{language:lang,ignoreIllegals:true}).value;
 return parseDocument(`<section class="charge-code" aria-label="${names[lang]||'代码'}代码区"><div class="charge-code-toolbar"><span class="charge-code-language"><span aria-hidden="true">&lt;/&gt;</span>${names[lang]||escape(lang)}</span><button type="button" class="charge-code-copy" aria-label="复制代码"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/></svg><span>复制</span></button></div><pre tabindex="0"><code class="language-${escape(lang)}">${highlighted}</code></pre><span class="charge-code-status" role="status" aria-live="polite"></span></section>`).children[0];
}
hexo.extend.filter.register('after_render:html',html=>{
 if(!html.includes('onenote-article'))return html;
 const doc=parseDocument(html);
 const article=dom.findOne(n=>n.attribs?.id==='article-container',doc.children,true);
 if(!article)return html;
 const containers=dom.findAll(n=>classHas(n,'onenote-article'),article.children);
 for(const container of containers){
   for(const table of dom.findAll(n=>n.name==='table'&&!classHas(n,'highlight'),container.children)){
     // 保留多列表格。OneNote 单格有时实际是代码块，也有普通提示语。
     const rows=dom.findAll(n=>n.name==='tr',table.children);
     const cells=dom.findAll(n=>n.name==='td'||n.name==='th',table.children);
     const wrapper=classHas(table.parent,'table-wrap')?table.parent:table;
     if(rows.length===1&&cells.length===1){
       const pre=dom.findOne(n=>n.name==='pre',cells[0].children,true);
       const text=pre?dom.textContent(pre):codeText(cells[0]).replace(/\n+$/,'');
       if(pre){
         // 单元格可能同时含多段代码和说明，全部保留，再逐段转换。
         const content=parseDocument('<div class="note-block-content"></div>').children[0];
         for(const child of [...cells[0].children])dom.appendChild(content,child);
         dom.replaceElement(wrapper,content);
       }else if(codeLike(text)){
         dom.replaceElement(wrapper,block(text,languageFor(text,article)));
       }else{
         const note=parseDocument('<aside class="note-callout"></aside>').children[0];
         for(const child of [...cells[0].children])dom.appendChild(note,child);
         dom.replaceElement(wrapper,note);
       }
     }else{
       table.attribs.class=((table.attribs.class||'')+' charge-table').trim();
       const firstRow=rows[0];
       const labels=firstRow?firstRow.children.filter(n=>n.name==='td').map(n=>dom.textContent(n).trim()):[];
       const headerWords=/^(?:函数|作用|调用时机|宏|用途|作用于|说明符|说明|示例|参数|类型|属性|值|名称|类名|组件|什么时候用[？?]?|典型用途|核心作用|是否可见|能否被控制|典型例子|方法|代码示例|推荐度|代码|解释|功能|特点|区别|场景|适用场景|前缀|全称|需求|首选组件|选项|行为)$/;
       if(firstRow&&labels.filter(t=>headerWords.test(t)).length>=Math.min(2,labels.length)&&labels.length>1&&!dom.findOne(n=>n.name==='th',firstRow.children,true)){
         for(const cell of firstRow.children.filter(n=>n.name==='td')){cell.name='th';cell.attribs.scope='col';}
       }
       // 函数名用等宽行内代码，避免在标识符中间硬换行。
       for(const cell of cells){
         for(const strong of dom.findAll(n=>n.name==='strong',cell.children)){
           const value=dom.textContent(strong).trim();
           if(/^[A-Za-z_]\w*(?:::\w+)*(?:\(\))?$/.test(value)&&value.length>8){strong.name='code';strong.attribs.class='note-identifier';}
         }
       }
     }
   }
   for(const heading of dom.findAll(n=>/^h[234]$/.test(n.name),container.children)){
     const first=(heading.children||[]).find(n=>n.type==='text');
     if(first)first.data=first.data.replace(/^[\s📘📚🎯💡🔧⚙️]+(?=\S)/u,'');
   }
   for(const pre of dom.findAll(n=>n.name==='pre',container.children)){
     let parent=pre.parent,skip=false;
     while(parent&&parent!==container){if(classHas(parent,'charge-code')||classHas(parent,'highlight')){skip=true;break;}parent=parent.parent;}
     if(skip)continue;
     const code=dom.findOne(n=>n.name==='code',pre.children,true);
     const explicit=code?.attribs.class?.match(/language-([\w+-]+)/)?.[1];
     const text=dom.textContent(pre);
     dom.replaceElement(pre,block(text,explicit&&hljs.getLanguage(explicit)?explicit:languageFor(text,article)));
   }
 }
 // 去掉迁移痕迹式配图编号；保留图片，并为辅助技术保留简洁描述。
 for(const caption of dom.findAll(n=>n.name==='figcaption',article.children)){
   if(/^原笔记配图\s*\d*\s*$/.test(dom.textContent(caption).trim()))dom.removeElement(caption);
 }
 for(const img of dom.findAll(n=>n.name==='img',article.children)){
   if(img.attribs.alt)img.attribs.alt=img.attribs.alt.replace(/原配图\s*(\d+)/g,'图 $1');
 }
 const cleanText=n=>{
   if(['script','style','pre','code'].includes(n.name))return;
   if(n.type==='text'){n.data=n.data.replace(/完全图解笔记/g,'图解').replace(/完全笔记/g,'笔记');return;}
   for(const child of n.children||[])cleanText(child);
 };
 cleanText(article);
 // 全宽工作台：顶部折叠目录与同系列快捷入口，正文独占主区域。
 const post=dom.findOne(n=>n.attribs?.id==='post',doc.children,true);
 if(post){
   const siteConfig=dom.findOne(n=>n.name==='script'&&n.attribs?.id==='config-diff',doc.children,true);
   for(const child of siteConfig?.children||[]){if(child.type==='text')child.data=child.data.replace(/\bisToc:\s*true\b/,'isToc: false');}
   const htmlNode=dom.findOne(n=>n.name==='html',doc.children,true);
   htmlNode.attribs.class=((htmlNode.attribs.class||'')+' charge-workbench-reader').trim();
   const ids=new Set(dom.findAll(n=>n.attribs?.id,doc.children).map(n=>n.attribs.id));
   for(const paragraph of dom.findAll(n=>n.name==='p',article.children)){
     let ancestor=paragraph.parent,blocked=false;
     while(ancestor&&ancestor!==article){if(['table','aside','nav','pre'].includes(ancestor.name)||classHas(ancestor,'charge-code')){blocked=true;break;}ancestor=ancestor.parent;}
     const text=dom.textContent(paragraph).trim();
     if(!blocked&&/^\d+[.、]\s*[^。！;；\n]{2,80}$/.test(text)){
       paragraph.name='h3';let id='section-'+text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-');while(ids.has(id))id+='-';paragraph.attribs.id=id;ids.add(id);
     }
   }
   for(const toc of dom.findAll(n=>classHas(n,'note-reading-toc'),article.children))dom.removeElement(toc);
   const headings=dom.findAll(n=>/^h[23]$/.test(n.name)&&n.attribs?.id,article.children);
   const tocItems=headings.map(n=>`<li class="${n.name==='h3'?'workbench-toc-sub':''}"><a href="#${escape(encodeURIComponent(n.attribs.id))}">${escape(dom.textContent(n).trim())}</a></li>`).join('');
   const series=dom.findOne(n=>classHas(n,'note-series'),article.children,true);
   const seriesLinks=series?dom.findAll(n=>n.name==='a',series.children):[];
   const seriesNav=seriesLinks.map(n=>{
     const text=dom.textContent(n).trim();const label=text==='系列目录'?'系列目录':text.startsWith('←')?'← 上一篇':'下一篇 →';
     return `<a href="${escape(n.attribs.href)}" aria-label="${escape(text)}" title="${escape(text)}">${label}</a>`;
   }).join('');
   const toolbar=parseDocument(`<div class="charge-workbench-toolbar">${tocItems?`<details class="workbench-toc"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16M4 12h12M4 19h16"/></svg><span>文章目录</span><span class="workbench-toc-count">${headings.length}</span><svg class="workbench-toc-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><nav aria-label="文章目录"><ol>${tocItems}</ol></nav></details>`:'<span class="workbench-label">DEVELOPMENT NOTES</span>'}<nav class="workbench-series" aria-label="系列导航">${seriesNav}</nav></div>`).children[0];
   dom.prependChild(post,toolbar);
   const aside=dom.findOne(n=>n.attribs?.id==='aside-content',doc.children,true);if(aside)dom.removeElement(aside);
   for(const id of ['hide-aside-btn','mobile-toc-button']){const toggle=dom.findOne(n=>n.attribs?.id===id,doc.children,true);if(toggle)dom.removeElement(toggle);}
 }
 // 原导入器的外层滚动容器可能再套一层，去掉重复的边框容器。
 for(const wrap of dom.findAll(n=>classHas(n,'table-wrap'),article.children)){
   const children=(wrap.children||[]).filter(n=>n.type!=='text'||n.data.trim());
   if(children.length===1&&(classHas(children[0],'table-wrap')||classHas(children[0],'charge-code')))dom.replaceElement(wrap,children[0]);
 }
 return serialize(doc,{encodeEntities:'utf8'});
},20);
hexo.extend.injector.register('head_end','<link rel="stylesheet" href="/assets/reading-polish.css">');
