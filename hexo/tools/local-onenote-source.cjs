// Adapter for private, read-only native backup extraction. Never runs as a Hexo plugin.
const fs=require('node:fs'),path=require('node:path');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports=function loadLocal(input){
  const dir=path.join(input,'local-extracted/sections');if(!fs.existsSync(dir))return [];
  const assetsFile=path.join(input,'assets.json');
  const assets=fs.existsSync(assetsFile)?JSON.parse(fs.readFileSync(assetsFile)):{};
  const snapshots=[];
  const imageMapFile=path.join(input,'provider-image-map.json');
  const imageMap=fs.existsSync(imageMapFile)?JSON.parse(fs.readFileSync(imageMapFile)):{};
  for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))){
    for(const page of JSON.parse(fs.readFileSync(path.join(dir,file)))){
      let figure=0,attachments=[];
      function render(n){
        if(n.type==='Title')return '';
        if(n.type==='RichText'){
          if(!n.text?.trim())return '';
          const runs=n.runs||[];
          let text=runs.length?runs.filter(r=>!r.hidden).map(r=>{
            let s=esc(r.text);if(r.bold)s='<strong>'+s+'</strong>';if(r.italic)s='<em>'+s+'</em>';
            if(/^https?:\/\//.test(r.url||''))s='<a href="'+esc(r.url)+'">'+s+'</a>';return s;
          }).join(''):esc(n.text);
          const font=runs.find(r=>r.font)?.font||n.paragraph_style?.FontName||'';
          const code=/Consolas|Courier|Menlo|Mono|Cascadia/i.test(font);
          if(!code)text=text.replace(/\r\n?|\n/g,'<br>');
          const size=Math.max(n.paragraph_style?.FontSize||0,...runs.map(r=>r.size||0));
          const tag=code?'p':size>=15?'h2':'p';
          return `<${tag}${code?' data-note-code="true"':''}>${text}</${tag}>`;
        }
        if(n.type==='Image'){
          const src=path.join(input,'local-extracted',n.file);
          if(!n.bytes||!fs.existsSync(src)){
            figure++;
            const liveImages=imageMap[page.inventory.id];
            if(liveImages?.length===page.image_count&&assets[liveImages[figure-1].resource_id]){
              const rid=liveImages[figure-1].resource_id;
              return `<img src="https://local-backup.invalid/resources/${esc(rid)}/$value" data-src-type="${esc(liveImages[figure-1].mime_type||'image/png')}">`;
            }
            return `<img src="https://local-backup.invalid/resources/local-missing-${n.source_sha1||page.inventory.id.split('!')[0]+'-'+figure}/$value" data-src-type="image/png">`;
          }
          const rid='local-'+n.sha256,filename=path.basename(n.file);
          const prior=Object.values(assets).find(a=>a.sha256===n.sha256&&a.inspected);
          fs.mkdirSync(path.join(input,'assets'),{recursive:true});
          if(!fs.existsSync(path.join(input,'assets',filename)))fs.copyFileSync(src,path.join(input,'assets',filename));
          assets[rid]={...assets[rid],file:filename,public_path:'/images/onenote/'+filename,sha256:n.sha256,bytes:n.bytes,
            source:'local_backup',local_only:true,inspected:assets[rid]?.inspected||!!prior,
            ...(prior?{inspection_notes:prior.inspection_notes}:{}),original_name:n.original_name};
          figure++;
          return `<img src="https://local-backup.invalid/resources/${rid}/$value" data-src-type="image/${filename.endsWith('.jpg')?'jpeg':filename.split('.').pop()}" alt="${esc(page.title)} · 原配图 ${figure}">`;
        }
        if(n.type==='AttachedFile'){
          attachments.push({file:n.file,name:n.original_name,bytes:n.bytes});
          return '<p>原笔记附有文件：'+esc(n.original_name||'未命名附件')+'（附件单独核查，不作为正文删去）。</p>';
        }
        const children=(n.children||[]).map(render).join('');
        const tags={Table:'table',TableRow:'tr',TableCell:'td',Outline:'section'};
        const tag=tags[n.type];return tag?`<${tag}>${children}</${tag}>`:children;
      }
      const html=render(page.tree);
      snapshots.push({inventory:page.inventory,source:{html_content:'<html><body>'+html+'</body></html>'},
        local_backup:true,backup_file:page.backup_file,attachments});
    }
  }
  fs.writeFileSync(assetsFile,JSON.stringify(assets,null,2));
  return snapshots;
};
