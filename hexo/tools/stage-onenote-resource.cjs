// Consume a fresh connector file reference immediately, before its signed URL expires.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../../onenote-import');
const row=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
if(!row.resource_id||!row.page_id||!row.file_uri?.download_url)throw new Error('Missing observed resource ID, page ID or connector file reference');
const url=new URL(row.file_uri.download_url);
if(url.protocol!=='https:'||!url.hostname.endsWith('.oaiusercontent.com'))throw new Error('Only a connector-staged download is accepted');
const dir=path.join(root,'assets');fs.mkdirSync(dir,{recursive:true});
const key=crypto.createHash('sha256').update(row.resource_id).digest('hex').slice(0,24);
const temporary=path.join(dir,key+'.download');
let response=cp.spawnSync('curl',['-fsSL','--connect-timeout','15','--max-time','45',url.href,'-o',temporary],{encoding:'utf8'});
if(response.status!==0&&!/403|404/.test(response.stderr||''))response=cp.spawnSync('curl',['-fsSL','--connect-timeout','15','--max-time','45',url.href,'-o',temporary],{encoding:'utf8'});
if(response.status!==0&&!/403|404/.test(response.stderr||''))response=cp.spawnSync('curl',['--noproxy','*','-fsSL','--connect-timeout','15','--max-time','45',url.href,'-o',temporary],{encoding:'utf8'});
if(response.status!==0)throw new Error('Download failed: '+response.stderr);
let bytes=fs.readFileSync(temporary),ext;
if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))ext='png';
else if(bytes[0]===255&&bytes[1]===216)ext='jpg';
else if(bytes.subarray(0,3).toString()==='GIF')ext='gif';
else if(bytes.subarray(0,2).toString()==='BM'){
  const png=path.join(dir,key+'.png');const conversion=cp.spawnSync('sips',['-s','format','png',temporary,'--out',png],{encoding:'utf8'});
  if(conversion.status!==0)throw new Error('BMP conversion failed');fs.unlinkSync(temporary);bytes=fs.readFileSync(png);ext='png';
}else throw new Error('Unsupported image data: do not publish until inspected');
const name=key+'.'+ext,dest=path.join(dir,name);
if(fs.existsSync(temporary))fs.renameSync(temporary,dest);
const manifestPath=path.join(root,'assets.json');
const manifest=fs.existsSync(manifestPath)?JSON.parse(fs.readFileSync(manifestPath,'utf8')):{};
manifest[row.resource_id]={page_id:row.page_id,file:name,public_path:'/images/onenote/'+name,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length,inspected:false};
fs.writeFileSync(manifestPath+'.tmp',JSON.stringify(manifest,null,2));fs.renameSync(manifestPath+'.tmp',manifestPath);
console.log(JSON.stringify({resource_id:row.resource_id,file:dest,bytes:bytes.length}));
