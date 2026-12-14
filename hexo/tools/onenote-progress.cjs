const fs=require('node:fs'),path=require('node:path'),{parseDocument}=require('htmlparser2'),dom=require('domutils');
const base=path.resolve(__dirname,'../../onenote-import');
const inventory=JSON.parse(fs.readFileSync(path.join(base,'inventory.json')));
const resources=fs.existsSync(path.join(base,'assets.json'))?JSON.parse(fs.readFileSync(path.join(base,'assets.json'))):{};
const reviews=fs.existsSync(path.join(base,'reviews.json'))?JSON.parse(fs.readFileSync(path.join(base,'reviews.json'))):{};
const textArticles=fs.existsSync(path.join(base,'text-articles.json'))?JSON.parse(fs.readFileSync(path.join(base,'text-articles.json'))):{};
const pages=[];const queue=new Map();
const localManifestFile=path.join(base,'manifest.json');
const localManifest=fs.existsSync(localManifestFile)?JSON.parse(fs.readFileSync(localManifestFile)):[];
for(const page of inventory){
  const local=localManifest.find(p=>p.id===page.id&&p.full_source);
  if(local){
    const images=(local.images||[]).map(i=>({...i,page_id:page.id}));
    for(const image of images)if(!resources[image.resource_id])queue.set(image.resource_id,{...image,needs_provider_id:image.resource_id.startsWith('local-')});
    const missing=images.filter(i=>!resources[i.resource_id]).length;
    const uninspected=images.filter(i=>resources[i.resource_id]&&!resources[i.resource_id].inspected).length;
    pages.push({id:page.id,title:page.title,section:page.section,status:reviews[page.id]?.published?'published':missing?'pending_images':uninspected?'pending_image_review':'pending_editorial',text_rewritten:!!textArticles[page.id],source_type:'local_backup',images:images.length,missing_images:missing,uninspected_images:uninspected});
    continue;
  }
  if(reviews[page.id]?.excluded_empty){pages.push({id:page.id,title:page.title,section:page.section,status:'excluded_empty',images:0,missing_images:0,uninspected_images:0});continue;}
  const file=path.join(base,'raw','page-'+page.id.split('!')[0]+'.json');
  const snapshot=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):null;
  const nativeFile=path.join(base,'raw-native','native-page-'+page.id.split('!')[0]+'.json');
  if(!snapshot?.source?.html_content && fs.existsSync(nativeFile)){
    pages.push({id:page.id,title:page.title,section:page.section,status:'pending_image_inventory',text_rewritten:!!textArticles[page.id]});continue;
  }
  if(!snapshot?.source?.html_content){pages.push({id:page.id,title:page.title,section:page.section,status:'pending_text'});continue;}
  const document=parseDocument(snapshot.source.html_content);
  const images=dom.findAll(n=>n.name==='img',document.children).map(node=>{
    const a=node.attribs,url=a['data-fullres-src']||a.src||'',match=url.match(/\/resources\/([^/]+)\/\$value/);
    if(!match)return {unsupported:true};
    return {page_id:page.id,resource_id:match[1],mime_type:a['data-fullres-src-type']||a['data-src-type']||null};
  });
  for(const r of images){if(r.resource_id&&!resources[r.resource_id])queue.set(r.resource_id,r);}
  const missing=images.filter(r=>r.unsupported||!resources[r.resource_id]).length;
  const uninspected=images.filter(r=>resources[r.resource_id]&&!resources[r.resource_id].inspected).length;
  const review=reviews[page.id];
  pages.push({id:page.id,title:page.title,section:page.section,status:review?.published?'published':review?.excluded_empty?'excluded_empty':review?.hold_reason?'held':missing?'pending_images':uninspected?'pending_image_review':'pending_editorial',hold_reason:review?.hold_reason,images:images.length,missing_images:missing,uninspected_images:uninspected});
}
const counts={};for(const p of pages)counts[p.status]=(counts[p.status]||0)+1;
const output={updated_at:new Date().toISOString(),total:inventory.length,counts,text_articles:Object.keys(textArticles).length,source_pages:localManifest.filter(p=>p.full_source||p.status==='empty').length,draft_articles:localManifest.filter(p=>p.file).length,image_occurrences:pages.reduce((s,p)=>s+(p.images||0),0),downloaded_image_occurrences:pages.reduce((s,p)=>s+(p.images||0)-(p.missing_images||0),0),pages,resource_queue:[...queue.values()]};
fs.writeFileSync(path.join(base,'progress.json'),JSON.stringify(output,null,2));
console.log(JSON.stringify({total:inventory.length,counts,text_articles:Object.keys(textArticles).length,downloaded_images:Object.keys(resources).length,missing_unique_images:queue.size}));
if(process.argv.includes('--queue'))console.log(JSON.stringify(output.resource_queue.slice(0,60)));
if(process.argv.includes('--pages'))console.log(JSON.stringify(pages.filter(p=>p.status==='pending_text').slice(0,20)));
