// Produce a private, portable reading copy; no output goes into Hexo source.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),base=path.resolve(process.argv[2]||path.join(root,'../onenote-import'));
const inventory=JSON.parse(fs.readFileSync(path.join(base,'inventory.json'))),manifest=JSON.parse(fs.readFileSync(path.join(base,'manifest.json'))),assets=JSON.parse(fs.readFileSync(path.join(base,'assets.json')));
const source=JSON.parse(fs.readFileSync(path.join(base,'all-source-text.json')));
let files=0,pictures=0;
for(const page of inventory){
 const m=manifest.find(p=>p.id===page.id),slug='note-'+page.id.split('!')[0].slice(2,14),safe=s=>s.replace(/[\\/:*?"<>|]/g,'－').trim();
 const dir=path.join(base,'organized-notes',safe(page.section),safe(m.title)+'-'+slug);
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'原笔记.txt'),source.find(p=>p.id===page.id)?.text||'');files++;
 let article=m.file?fs.readFileSync(path.join(root,m.file),'utf8'):null;
 const images=[];
 for(const im of m.images||[]){
  const asset=assets[im.resource_id];
  if(!asset){images.push({number:im.number,status:'missing_original'});continue;}
  const name=String(im.number).padStart(2,'0')+path.extname(asset.file),dest=path.join(dir,'images',name);
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(base,'assets',asset.file),dest);
  if(article)article=article.replace('src="'+asset.public_path+'"','src="./images/'+name+'"');
  images.push({number:im.number,status:asset.inspected?'downloaded_and_inspected':'downloaded_pending_review',file:'images/'+name,sha256:asset.sha256});pictures++;
 }
 if(article){fs.writeFileSync(path.join(dir,'文章整理稿.md'),article);files++;}
 fs.writeFileSync(path.join(dir,'整理状态.json'),JSON.stringify({title:m.title,source_title:page.title,section:page.section,categories:m.categories||[],status:m.status==='empty'?'verified_empty_page':'draft_not_fully_reviewed',images},null,2));files++;
}
console.log(JSON.stringify({pages:inventory.length,documents:files,original_image_occurrences:pictures,destination:path.join(base,'organized-notes')}));
