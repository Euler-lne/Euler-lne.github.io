const fs=require('node:fs'),path=require('node:path');
const {parseDocument}=require('htmlparser2'),dom=require('domutils');
const norm=s=>String(s).replace(/csharp复制代码/g,'').replace(/[`\u200b\ufffc]/g,'').replace(/\s+/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports=(input,id,body)=>{
 const file=path.join(input,'content-edits.json');if(!fs.existsSync(file))return null;
 const edit=JSON.parse(fs.readFileSync(file))[id];if(!edit)return null;
 const applied=[],unmatched=[];
 for(const [before,after] of edit.replace){
  const matches=dom.findAll(n=>['p','h1','h2','h3','h4'].includes(n.name)&&norm(dom.textContent(n))===norm(before),body.children);
  if(!matches.length){unmatched.push(before);continue;}
  for(const n of matches){n.children=parseDocument(esc(after)).children;for(const c of n.children)c.parent=n;}
  applied.push(before);
 }
 for(const text of edit.remove||[]){
  const matches=dom.findAll(n=>['p','h1','h2','h3','h4'].includes(n.name)&&norm(dom.textContent(n))===norm(text),body.children);
  for(const n of matches)dom.removeElement(n);
  if(matches.length)applied.push(text);else unmatched.push(text);
 }
 const note=parseDocument('<section class="note-corrections"><h2>内容核对与修正</h2><p>'+esc(edit.notes)+'</p><p>核对依据：'+edit.sources.map((s,i)=>'<a href="'+esc(s)+'" rel="noopener noreferrer">官方文档 '+(i+1)+'</a>').join('、')+'。</p></section>').children[0];
 dom.prependChild(body,note);
 return {title:edit.title,applied,unmatched,scope:edit.review_scope};
};
