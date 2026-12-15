// Release only notes whose text, images, classification and layout were reviewed.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),base=path.resolve(root,'../onenote-import');
const inventory=JSON.parse(fs.readFileSync(path.join(base,'inventory.json')));
const manifest=JSON.parse(fs.readFileSync(path.join(base,'manifest.json')));
const assets=fs.existsSync(path.join(base,'assets.json'))?JSON.parse(fs.readFileSync(path.join(base,'assets.json'))):{};
const reviewsPath=path.join(base,'reviews.json');
const reviews=fs.existsSync(reviewsPath)?JSON.parse(fs.readFileSync(reviewsPath)):{};
// Explicit release of the preview approved by the owner. This does not assert
// that an unfinished technical or visual review has been completed.
const previewRelease=process.argv.includes('--publish-current-preview');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isApproved=id=>['text_checked','images_checked','classification_checked','layout_checked','complete'].every(k=>reviews[id]?.[k]===true);
const completeSource=p=>p.full_source&&p.images_inventory_complete!==false&&(p.images||[]).every(i=>assets[i.resource_id]);
const eligible=p=>previewRelease?completeSource(p):isApproved(p.id);
const candidates=manifest.filter(p=>p.file&&eligible(p)&&!reviews[p.id]?.published);
const releases=[];
for(const page of candidates){
  if(page.images_inventory_complete===false)throw new Error(page.title+': original image inventory is still unknown');
  const draft=path.join(root,page.file),edited=path.join(base,'editorial',path.basename(page.file));
  if(!previewRelease&&!fs.existsSync(edited))throw new Error(page.title+': missing final edited Markdown in private editorial/');
  let content=fs.readFileSync(previewRelease?draft:edited,'utf8');
  for(const image of page.images||[]){
    const asset=assets[image.resource_id];
    if(!asset||(!previewRelease&&!asset.inspected))throw new Error(page.title+': image not downloaded and visually inspected');
    const file=path.join(base,'assets',asset.file);
    if(!fs.existsSync(file)||crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==asset.sha256)throw new Error(page.title+': invalid local image');
    const placeholder=new RegExp('<div class="note-image-pending" role="note">(?:<span>)?配图 '+String(image.number).padStart(2,'0')+' · 待同步原图(?:</span>)?</div>');
    const caption=esc(`${page.title} · 配图 ${image.number}`);
    content=content.replace(placeholder,`<figure class="note-figure"><img src="${asset.public_path}" alt="${caption}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`);
  }
  content=content.replace(/<aside class="note-editorial">[\s\S]*?<\/aside>\s*/g,previewRelease?'<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>\n\n':'').replace('onenote_import_status: "awaiting_images"','onenote_import_status: "'+(previewRelease?'owner_approved_learning_notes':'reviewed')+'"');
  // Published series links may only point to other approved or already released notes.
  const sameSeries=manifest.filter(p=>p.file&&p.section===page.section&&(reviews[p.id]?.published||eligible(p))).sort((a,b)=>inventory.find(p=>p.id===a.id).order-inventory.find(p=>p.id===b.id).order);
  const index=sameSeries.findIndex(p=>p.id===page.id),prev=sameSeries[index-1],next=sameSeries[index+1];
  const link=p=>'/notes/'+path.basename(p.file,'.md')+'/';
  const nav=`<nav class="note-series" aria-label="系列导航"><strong>${esc(page.section)}</strong><div>${prev?`<a href="${link(prev)}">← ${esc(prev.title)}</a>`:''}<a href="/games/">系列目录</a>${next?`<a href="${link(next)}">${esc(next.title)} →</a>`:''}</div></nav>`;
  content=content.replace(/<nav class="note-series"[\s\S]*?<\/nav>/,nav);
  if(/note-image-pending|待同步原图|graph\.microsoft\.com|oaiusercontent\.com|整理草稿/.test(content))throw new Error(page.title+': incomplete or private content');
  for(const image of page.images||[])if(!content.includes(assets[image.resource_id].public_path))throw new Error(page.title+': original image is not included in the final article');
  releases.push({page,draft,content});
}
// Preflight the whole batch before copying a single image or article.
for(const {page,draft,content} of releases){
  for(const image of page.images||[]){const asset=assets[image.resource_id],dest=path.join(root,'source',asset.public_path);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(base,'assets',asset.file),dest);}
  const publishedContent=content.replace(/^comments:[ \t]*false[ \t]*$/m,'comments: true');
  const dest=path.join(root,'source/_posts',path.basename(page.file));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,publishedContent);
  reviews[page.id]??={};reviews[page.id].published=true;reviews[page.id].published_at=new Date().toISOString();
  if(previewRelease)reviews[page.id].publication_basis='Owner requested publication of current preview on 2026-12-14; technical review remains in progress.';
  if(fs.existsSync(draft))fs.unlinkSync(draft);
}
fs.writeFileSync(reviewsPath,JSON.stringify(reviews,null,2));
const published=manifest.filter(p=>reviews[p.id]?.published);
if(published.length){
  let content='---\ntitle: 游戏开发笔记\nlayout: page\ncomments: false\naside: false\n---\n\n<div class="note-lead"><span class="note-eyebrow">GAME DEVELOPMENT / LEARNING JOURNAL</span><p>从引擎基础到项目实践，记录游戏开发中的每一次尝试。</p></div>\n\n<div class="notes-grid">';
  for(const section of [...new Set(published.map(p=>p.section))]){
    const rows=published.filter(p=>p.section===section).sort((a,b)=>inventory.find(p=>p.id===a.id).order-inventory.find(p=>p.id===b.id).order);
    content+=`<section class="notes-card"><h3>${esc(section)}</h3><ol>`+rows.map(p=>`<li><a href="/notes/${path.basename(p.file,'.md')}/">${esc(p.title)}</a></li>`).join('')+'</ol></section>';
  }
  content+='</div>\n';const dir=path.join(root,'source/games');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.md'),content);
  const draftIndex=path.join(root,'source/_drafts/game-notes-index.md');
  if(fs.existsSync(draftIndex))fs.unlinkSync(draftIndex);
}
console.log(JSON.stringify({published_now:candidates.length,total_published:published.length}));
