// 构建期优化；原始图片和源码保留，浏览器无需额外运行库。
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const CleanCSS = require('clean-css');
const { minify } = require('terser');
const sharp = require('sharp');
const subsetFont = require('subset-font');
const { parseDocument } = require('htmlparser2');
const dom = require('domutils');
const serialize = require('dom-serializer').default;
const root = path.resolve(__dirname, '../public');
const files = fs.readdirSync(root, {recursive:true}).filter(f => fs.statSync(path.join(root,f)).isFile());
const read = f => fs.readFileSync(path.join(root,f),'utf8');
const write = (f,s) => {fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),s);};
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
const report = {fonts:{},images:{count:0,before:0,after:0},css:{},javascript:{}};
(async () => {
  const htmlFiles = files.filter(f => f.endsWith('.html'));
  const text = htmlFiles.map(read).join('\n') + files.filter(f => /\.(js|css)$/.test(f)&&!f.startsWith('vendor/')).map(read).join('\n');
  const used = new Set(text.match(/fa-[a-z0-9-]+/g));
  const chars = new Set();
  for (const c of text) if(c.codePointAt(0)>=0xe000&&c.codePointAt(0)<=0xf8ff) chars.add(c);
  for(const m of text.matchAll(/\\([ef][0-9a-f]{3,5})\b/gi)) chars.add(String.fromCodePoint(parseInt(m[1],16)));
  const originalFontCSSBytes=Buffer.byteLength(read('vendor/fontawesome/css/all.min.css'));
  let fontCSS = read('vendor/fontawesome/css/all.min.css').replace(/([^{}]+)\{--fa:([^}]+)\}/g,(rule,selectors,value) => {
    if(![...selectors.matchAll(/fa-[a-z0-9-]+/g)].some(m=>used.has(m[0]))) return '';
    for(const m of value.matchAll(/\\([0-9a-f]+)\s?/gi)) chars.add(String.fromCodePoint(parseInt(m[1],16)));
    return rule;
  }).replaceAll('font-display:block','font-display:swap');
  write('vendor/fontawesome/css/all.min.css',fontCSS);
  for (const name of ['fa-solid-900','fa-brands-400','fa-regular-400','fa-v4compatibility']) {
    const f=`vendor/fontawesome/webfonts/${name}.woff2`;
    const input=fs.readFileSync(path.join(root,f));
    const output=await subsetFont(input,[...chars].join(''),{targetFormat:'woff2'});
    fs.writeFileSync(path.join(root,f),output);
    report.fonts[name]={before:input.length,after:output.length};
  }
  // 各页面保留相同核心缓存，仅首页分类/笔记样式按需载入。
  const styles = ['css/index.css','vendor/fontawesome/css/all.min.css','assets/charge.css','assets/integrations.css','assets/fox-theme.css','assets/reading-polish.css','assets/topic-library.css'];
  const core=styles.map(f=> read(f).replace(/url\((['"]?)([^)'"\s]+)\1\)/g,(m,q,url)=> /^(?:data:|https?:|\/|#)/.test(url)?m:`url("${path.posix.resolve('/',path.posix.dirname(f),url)}")`)).join('\n');
  const result = new CleanCSS({level:1,rebase:false,format:false}).minify(core);
  if(result.errors.length)throw new Error(result.errors.join('\n'));
  const bundle=`assets/bundles/site-${hash(result.styles)}.css`;write(bundle,result.styles);
  report.css.core={before:Buffer.byteLength(core)+originalFontCSSBytes-Buffer.byteLength(fontCSS),after:Buffer.byteLength(result.styles)};
  for(const f of files.filter(f=>f.endsWith('.css')&&!styles.includes(f))) {
    const r=new CleanCSS({level:1,rebase:false}).minify(read(f));if(r.errors.length)throw new Error(r.errors.join('\n'));write(f,r.styles);
  }
  for(const f of files.filter(f=>f.endsWith('.js')&&!f.startsWith('vendor/'))) {
    let input=read(f);if(f==='assets/charge.js'){const icons=Object.fromEntries(fs.readdirSync(path.join(root,'assets/icons')).filter(n=>n.endsWith('.svg')).map(n=>[path.parse(n).name,'data:image/svg+xml,'+encodeURIComponent(read('assets/icons/'+n))]));input=input.replace('const bundledIcons = null;', 'const bundledIcons = '+JSON.stringify(icons)+';');}const r=await minify(input,{compress:true,mangle:true,format:{comments:/^!/}});write(f,r.code);report.javascript[f]={before:Buffer.byteLength(input),after:Buffer.byteLength(r.code)};
  }
  const imageRefs=new Set();
  for(const f of htmlFiles)for(const m of read(f).matchAll(/<img\b[^>]*\bsrc="(\/images\/[^"?]+)"/g))imageRefs.add(m[1]);
  const imageMap=new Map();const queue=[...imageRefs];
  async function worker(){while(queue.length){const url=queue.shift();const f=url.slice(1);const source=path.join(root,f);if(!fs.existsSync(source))throw new Error('Missing image '+url);
    let metadata;
    try {metadata=await sharp(source,{animated:true}).metadata();}
    catch(error){if(/unsupported image format/.test(error.message)){continue;}throw error;}
    if(metadata.pages>1||!metadata.width||!metadata.height)continue;
    const size=fs.statSync(source).size;const record={width:metadata.width,height:metadata.height};
    if(size>8192){
      const cache=path.resolve(__dirname,'../node_modules/.cache/charge-images-v1',path.parse(f).name+'.webp');
      const buffer=fs.existsSync(cache)?fs.readFileSync(cache):await sharp(source).webp({lossless:true,effort:4}).toBuffer();
      if(!fs.existsSync(cache)){fs.mkdirSync(path.dirname(cache),{recursive:true});fs.writeFileSync(cache,buffer);}
      if(buffer.length<size*.9){const name=`images/optimized/${path.parse(f).name}.webp`;write(name,buffer);Object.assign(record,{url:'/'+name});report.images.count++;report.images.before+=size;report.images.after+=buffer.length;}
    }
    imageMap.set(url,record);
  }}
  const outcomes=await Promise.allSettled(Array.from({length:4},worker));
  const failed=outcomes.find(r=>r.status==='rejected');if(failed)throw failed.reason;
  for(const f of htmlFiles){
    const document=parseDocument(read(f));
    const all=dom.findAll(n=>!!n.name,document.children);
    const classes=all.map(n=>n.attribs?.class||'').join(' ');
    for(const n of all){
      if(n.name==='link'&&['dns-prefetch','preconnect'].includes(n.attribs.rel)&&/jsdelivr/.test(n.attribs.href||''))dom.removeElement(n);
      if(n.name==='link'&&n.attribs.rel==='stylesheet'){
        const href=n.attribs.href.split('?')[0].replace(/^\//,'');
        if(styles.includes(href)){
          if(href===styles[0]) n.attribs.href='/'+bundle; else dom.removeElement(n);
        }
        if(href==='assets/notes.css'&&!/\bnotes-reader\b/.test(classes))dom.removeElement(n);
        if(href==='assets/home-categories.css'&&!/\b(?:home-category|project-category|category-breadcrumb)/.test(classes))dom.removeElement(n);
      }
      if(n.name==='script'&&n.attribs.src?.includes('medium-zoom')&&!all.some(el=>el.attribs.id==='article-container'))dom.removeElement(n);
      if(n.name==='img'){
        const image=imageMap.get(n.attribs.src);
        if(image){
          n.attribs.width=String(image.width);n.attribs.height=String(image.height);n.attribs.loading='lazy';n.attribs.decoding='async';
          if(image.url){n.attribs['data-zoom-src']=n.attribs.src;n.attribs.src=image.url;}
        }
      }
    }
    write(f,serialize(document,{encodeEntities:'utf8'}));
  }
  write('assets/performance-report.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
