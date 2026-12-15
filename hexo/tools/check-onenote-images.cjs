// Detect tiny placeholder images that exist on disk but contain no illustration.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');let checked=0;const failures=[];
for(const file of fs.readdirSync(path.join(root,'source/_posts')).filter(f=>f.endsWith('.md'))){
 const text=fs.readFileSync(path.join(root,'source/_posts',file),'utf8');
 for(const [,src] of text.matchAll(/<img\b[^>]*src="(\/images\/onenote\/[^"?#]+)"/g)){
  const data=fs.readFileSync(path.join(root,'source',src));let width,height;
  if(data.subarray(0,2).toString()==='BM'&&data.length>=26){width=Math.abs(data.readInt32LE(18));height=Math.abs(data.readInt32LE(22));}
  else if(data.subarray(1,4).toString()==='PNG'&&data.length>=24){width=data.readUInt32BE(16);height=data.readUInt32BE(20);}
  checked++;if(width!==undefined&&(width<=2||height<=2))failures.push(`${file}: tiny placeholder ${width}x${height}: ${src}`);
 }
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log(`Passed: ${checked} image references, no tiny PNG/BMP placeholders.`);
