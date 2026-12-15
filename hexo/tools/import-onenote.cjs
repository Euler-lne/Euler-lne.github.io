/* Rebuild editorial drafts from the private, read-only OneNote snapshots. */
const fs = require('node:fs');
const path = require('node:path');
const { parseDocument } = require('htmlparser2');
const dom = require('domutils');
const serialize = require('dom-serializer').default;
const root = path.resolve(__dirname, '..');
const input = path.resolve(process.argv[2] || path.join(root, '../onenote-import'));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const titles = {
  '场景渐变TimeLine':'Timeline 过场动画与场景淡入淡出',
  '保存数据 ':'保存游戏数据', '拓展方法——敌人攻击优化':'扩展方法：优化敌人攻击判断',
  '重点——泛型单例和静态变量':'泛型单例与静态变量',
  '数据——人物基本属性':'使用 ScriptableObject 管理角色属性',
  'Free Look和追踪':'FreeLook 摄像机与敌人追踪',
  '遮挡剔除、树木遮挡鼠标':'角色遮挡轮廓与鼠标射线遮挡',
  '渲染管线、天空盒子、影子、光照和技巧':'URP 渲染管线、天空盒与光照',
  'Poly Brush和Probuilder':'Polybrush 与 ProBuilder 场景制作',
  '不拖拽鼠标点击、鼠标贴图':'使用事件解耦鼠标点击与指针贴图',
  'Mouse Manager':'MouseManager：鼠标点击与角色移动',
  '烘焙地图 AI导航系统':'NavMesh 导航烘焙与障碍物',
  '石头伤害、反击石头':'石头碰撞伤害与反击',
  '角色优化和扔石头':'角色移动优化与投掷石头',
  '敌人的守卫模式和死亡模式':'敌人的守卫状态与死亡状态',
  '接口实现观察者模式的广播和订阅':'使用接口实现观察者模式',
  '拿到任务奖励':'提交任务与领取奖励', '控制人物对话显示':'根据任务状态切换 NPC 对话',
  '二、对话系统逻辑':'对话系统的数据与流程','三、创建任务数据':'定义任务数据与目标需求',
  '创建所需要的变量':'任务界面的组件引用与绑定','实现点按任务显示信息':'点击任务名称显示详情',
  '接受任务，字体问题':'接受任务与界面字体检查','创建选项内容和一些修改':'对话选项与分支跳转',
  '对话系统UI面板设置':'对话窗口与选项布局','显示主对话窗口的内容':'打开对话窗口与显示内容',
  '实现场景装换':'实现场景切换','范型事件框架':'泛型事件框架','火炬树状':'火炬树桩',
  'LookAt与Rotaion':'LookAt 与 Rotation','PRC':'RPC',
  '柏林模糊':'使用 Perlin 噪声生成地图','read only':'readonly 字段与可变集合',
  'C# 运算符号重载':'C# 运算符重载与相等比较','[属性]':'C# 特性与 Unity PropertyDrawer',
  'Script Object':'ScriptableObject 数据资产','Vector3序列化':'Vector3 序列化与自定义存档格式',
  '类变量初始化':'C# 字段初始化与 Unity 序列化',
};
const summaries = {
  '打包重点':'记录项目打包设置与测试数据清理时需要检查的要点。',
  '场景渐变TimeLine':'通过 Timeline 编排过场动画，使用 CanvasGroup 实现场景切换时的淡入淡出。',
  '主菜单':'整理预制件解包、世界空间 UI 和主菜单按钮导航的设置。',
  '保存数据 ':'记录游戏数据保存与测试时的检查事项。',
  '传送门':'整理传送门交互、跨场景切换、事件取消订阅和相机重新绑定。',
  '升级':'以操作截图记录角色升级功能的实现过程。',
  '血条':'使用世界空间 UI 为角色显示血条，并整理预制件与 Sprite 设置。',
  '石头伤害、反击石头':'整理石头生成速度、碰撞设置和击中敌人后的粒子效果。',
  '角色优化和扔石头':'调整角色移动与攻击时的停止距离，处理投掷和受击后的移动状态。',
  '拓展方法——敌人攻击优化':'使用扩展方法组织敌人检测逻辑，让角色在有效攻击范围内出手。',
  '多个敌人':'处理多个敌人的独立属性、动画覆盖控制器和受击状态下的移动。',
  '接口实现观察者模式的广播和订阅':'通过接口组织注册与广播，在玩家死亡后向敌人发送通知。',
  '重点——泛型单例和静态变量':'整理泛型约束、单例管理器和静态成员的关系。',
  '敌人的守卫模式和死亡模式':'记录守卫位置、初始朝向、死亡动画和受伤动画的处理。',
  '攻击数值计算':'在 CharacterStats 中组织伤害计算，并通过动画事件触发命中判定。',
  '攻击属性':'连接角色攻击属性与动画，并处理目标为空时的判断。',
  '数据——人物基本属性':'通过 ScriptableObject 保存属性模板，再由角色组件读取数据。',
  'Free Look和追踪':'整理 Cinemachine FreeLook 的设置，以及敌人追踪与随机巡逻。',
  '制作敌人':'配置敌人的材质、导航代理、碰撞体和攻击动画。',
  '遮挡剔除、树木遮挡鼠标':'使用 Shader Graph 和 Render Objects 处理遮挡轮廓，排查树木对鼠标射线的影响。',
  '动画设计':'使用 Blend Tree 混合多个动作，并调整浮点参数与阈值。',
  'Mouse Manager':'从摄像机发出鼠标射线，通过事件把地面坐标传递给角色导航组件。',
  '不拖拽鼠标点击、鼠标贴图':'使用单例与 C# 事件连接鼠标输入，并整理指针贴图设置。',
  'Poly Brush和Probuilder':'记录低多边形场景的地形编辑、顶点颜色和预制件绘制。',
  '镜头跟随':'设置摄像机跟随目标，并整理雾效、全局后期处理和景深。',
  '烘焙地图 AI导航系统':'为地面烘焙导航区域，设置树木、石头和角色的导航参数。',
  '渲染管线、天空盒子、影子、光照和技巧':'整理 URP 项目配置、材质升级、阴影和场景光照。',
  '保存任务数据':'保存任务进度，并调整任务界面中的鼠标状态。',
  '拿到任务奖励':'检查任务物品数量，处理提交物品、领取奖励和任务界面更新。',
  '控制人物对话显示':'根据任务状态选择 NPC 对话，并在角色离开时关闭对话窗口。',
};
function category(section, title) {
  if(section==='unity'&&title==='事件系统设计指南')return ['游戏开发','Godot','架构与通信'];
  if(section==='unity'&&['Custom Editor','[属性]'].includes(title))return ['游戏开发','Unity','编辑器扩展'];
  if(section==='unity'&&['UI','UnityEngine.EventSystems','按钮点击'].includes(title))return ['游戏开发','Unity','界面与交互'];
  if(section==='blender') return ['游戏开发','Blender'];
  if(section==='Godot') return ['游戏开发','Godot'];
  if(section==='UE') return ['游戏开发','Unreal Engine'];
  if(section==='云南双扣') return ['游戏开发','项目设计','云南双扣'];
  if(section==='unity') return /^(C#(?:\s|$)|值类型和引用类型$|类和结构体$|Task$|数组存储$|IComparable$|命名空间$|类变量初始化$|read only$|\[属性\]$)/.test(title) ? ['编程','C#'] : ['游戏开发','Unity','引擎与架构'];
  return ['游戏开发','Unity',section==='CrossRoad小青蛙'?'CrossRoad 小青蛙':section];
}
const replacements = [
  ['范型','泛型'],['后买你','后面'],['要盘段','要判断'],['为角色太你家','为角色添加'],
  ['可以会通过','可以通过'],['选则','选择'],['通关Tool','通过 Tools'],['滑动跳','滑动条'],
  ['知否','是否'],['更随','跟随'],['那么久可以','那么就可以'],['那么久将','那么就将'],
  ['给这这事件','给这个事件'],['应为需要','因为需要'],['游戏以运行','游戏一运行'],
  ['自生有Animation','自身有 Animation'],['新的时间新','新的时间线'],['语句实在','语句是在'],
  ['游戏奔溃','游戏崩溃'],['生成一个对于的','生成一个对应的'],['小调整然','小调整，让'],
  ['负物品实现问题','物品显示问题'],['NaveMash','NavMesh'],['NavMash','NavMesh'],
  ['MonoBehavior','MonoBehaviour'],['Rigid Body','Rigidbody'],['Rigid body','Rigidbody'],
  ['Ploy Brush','Polybrush'],['Poly Brush','Polybrush'],['Probuilder','ProBuilder'],
  ['Paletee','Palette'],['Packge Manager','Package Manager'],['Unpack Complite','Unpack Completely'],
  ['Animation Overwrite Controller','Animator Override Controller'],['Animation Behavior','StateMachineBehaviour'],
  ['Frog（雾）','Fog（雾）'],['Normal Bais','Normal Bias'],['Overried Track','Override Track'],
  ['Canva Group','CanvasGroup'],['TimeLine','Timeline'],['Positon','Position'],['PlayerPrefS','PlayerPrefs'],
  ['Mash Collider','Mesh Collider'],['DonotDestroy','DontDestroyOnLoad'],['加入在第一个','假如在第一个'],
  ['表示T必须是引用类型，T继承于class','表示 T 必须是引用类型；class 是约束关键字，不是父类'],
  ['where T ： base_class','where T : BaseClass'],
];
function proof(text) { for(const [a,b] of replacements)text=text.split(a).join(b);return text; }
const inventory = JSON.parse(fs.readFileSync(path.join(input,'inventory.json')));
const reviews=fs.existsSync(path.join(input,'reviews.json'))?JSON.parse(fs.readFileSync(path.join(input,'reviews.json'))):{};
const textArticles=fs.existsSync(path.join(input,'text-articles.json'))?JSON.parse(fs.readFileSync(path.join(input,'text-articles.json'))):{};
const snapshots = fs.readdirSync(path.join(input,'raw')).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(input,'raw',f))));
const localSnapshots=require('./local-onenote-source.cjs')(input);
// Prefer complete native bodies, while retaining all provider snapshots privately for comparison.
for(const local of localSnapshots){const i=snapshots.findIndex(s=>s.inventory.id===local.inventory.id);if(i>=0)snapshots[i]=local;else snapshots.push(local);}
const assets=fs.existsSync(path.join(input,'assets.json'))?JSON.parse(fs.readFileSync(path.join(input,'assets.json'))):{};
if(fs.existsSync(path.join(input,'raw-native')))for(const f of fs.readdirSync(path.join(input,'raw-native')))if(f.endsWith('.json')){
  const native=JSON.parse(fs.readFileSync(path.join(input,'raw-native',f)));
  if(!snapshots.some(p=>p.inventory.id===native.inventory.id))snapshots.push({...native,native_images_unknown:true,source:{...native.source,html_content:'<html><body>'+native.source.text.split(/\n/).map(t=>'<p>'+esc(t)+'</p>').join('')+'</body></html>'}});
}
const all = inventory.map(p=>({...p,cleanTitle:titles[p.title]||p.title.trim(),categories:category(p.section,p.title),slug:'note-'+p.id.split('!')[0].slice(2,14)}));
const manifest=[],editReport=[];fs.mkdirSync(path.join(root,'source/_drafts'),{recursive:true});
for(const p of all) {
  const x=snapshots.find(x=>x.inventory.id===p.id);
  if(!x?.source.html_content){manifest.push({title:p.cleanTitle,section:p.section,categories:p.categories,status:'pending',id:p.id});continue;}
  const doc=parseDocument(x.source.html_content);const body=dom.findOne(e=>e.name==='body',doc.children,true);
  const resources=[];
  // Preserve only visible, safe content. Provider IDs and absolute OneNote layout never enter the blog.
  function clean(node) {
    if(node.type==='text'){node.data=proof(node.data).replace(/csharp复制代码/g,'').replace(/[\u200b\ufffc]/g,'');return;}
    if(['script','style','meta','link','object','iframe','input','button'].includes(node.name)){dom.removeElement(node);return;}
    if(node.type==='comment'){dom.removeElement(node);return;}
    if(node.attribs){
      const old={...node.attribs};node.attribs={};
      if(old['data-note-code'])node.attribs['data-note-code']='true';
      if(node.name==='a' && /^(https?:|mailto:)/i.test(old.href||'')&&!/graph\.microsoft\.com/i.test(old.href)) { node.attribs.href=old.href;node.attribs.rel='noopener noreferrer'; }
      if(node.name==='img'){
        const url=old['data-fullres-src']||old.src||'';const match=url.match(/\/resources\/([^/]+)\/\$value/);
        if(!match){dom.removeElement(node);return;}
        // Verified 1x1 blank BMP from copied note markup, not an illustration.
        if(assets[match[1]]?.sha256==='52fe9ea2545e2a029f9d173ac219441db36dca2e80be55313d5465086d7f8c4c'){dom.removeElement(node);return;}
        const number=resources.length+1;resources.push({number,resource_id:match[1],mime_type:old['data-fullres-src-type']||old['data-src-type']});
        const asset=assets[match[1]];
        if(asset&&fs.existsSync(path.join(input,'assets',asset.file))){
          node.name='figure';node.attribs={class:'note-figure'};
          node.children=parseDocument(`<img src="${esc(asset.public_path)}" alt="${esc(p.cleanTitle)} · 原配图 ${number}" loading="lazy" decoding="async"><figcaption>${esc(asset.caption||'原笔记配图 '+number)}</figcaption>`).children;
          return;
        }
        node.name='div';node.attribs={class:'note-image-pending',role:'note'};node.children=[];
        node.children=parseDocument(`<span>配图 ${number.toString().padStart(2,'0')} · 待同步原图</span>`).children;
      }
      if(node.name==='table')node.attribs.class='note-table';
      if(node.name==='span' && /font-weight:\s*bold/i.test(old.style||''))node.name='strong';
    }
    for(const child of [...(node.children||[])])clean(child);
  }
  clean(body);
  const editResult=require('./apply-note-edits.cjs')(input,p.id,body);if(editResult)editReport.push(editResult);
  // Preserve code fonts as code, including snippets without a using statement.
  function fontCode(parent){
    const children=parent.children||[];
    for(let i=0;i<children.length;i++){
      if(children[i].attribs?.['data-note-code']){
        let j=i,lines=[];
        for(;j<children.length;j++){
          const n=children[j];if(n.type==='text'&&!n.data.trim())continue;
          if(!n.attribs?.['data-note-code'])break;lines.push(dom.textContent(n));
        }
        const pre=parseDocument('<pre><code>'+esc(lines.join('\n'))+'</code></pre>').children[0];pre.parent=parent;children.splice(i,j-i,pre);
      }else if(children[i].children&&children[i].name!=='pre')fontCode(children[i]);
    }
  }
  fontCode(body);
  const headings=new Set(['泛型的约束：','单例为什么需要判断非空','接口的定义','接口的引用','接口的实现','广播','场景淡入淡出','树木遮挡鼠标','扔石头','清除游戏测试缓存','随机移动/巡逻：','鼠标贴图报错：']);
  for(const node of dom.findAll(n=>n.name==='p',body.children))if(headings.has(dom.textContent(node).trim()))node.name='h2';
  // OneNote often stores C# source as a sequence of paragraphs. Restore real code blocks.
  function groupCode(parent){
    let children=parent.children||[];
    for(let i=0;i<children.length;i++){
      const node=children[i],t=dom.textContent(node).trim();
      if(node.name==='p'&&/^using\s+[\w.]+\s*;/.test(t)){
        let j=i,depth=0,opened=false,lines=[];
        for(;j<children.length;j++){
          const n=children[j];if(n.type==='text'&&!n.data.trim())continue;if(n.name==='br'){lines.push('');continue;}if(n.name!=='p')break;
          const line=dom.textContent(n).replace(/\u00a0/g,' ').trimEnd();lines.push(line.replace(/^(\s*)\/\s+\//,'$1//'));
          for(const c of line){if(c==='{'){depth++;opened=true;}if(c==='}')depth--;}
          if(opened&&depth===0){j++;break;}
        }
        if(opened&&depth===0){const pre=parseDocument('<pre><code class="language-csharp">'+esc(lines.join('\n'))+'</code></pre>').children[0];pre.parent=parent;children.splice(i,j-i,pre);}
      } else if(node.children && node.name!=='pre')groupCode(node);
    }
  }
  groupCode(body);
  for(const table of dom.findAll(n=>n.name==='table',body.children)){
    const wrap=parseDocument('<div class="table-wrap note-table-wrap"></div>').children[0];
    dom.replaceElement(table,wrap);dom.appendChild(wrap,table);
  }
  const text=dom.textContent(body).replace(/配图 \d+ · 待同步原图/g,'').replace(/\s+/g,' ').trim();
  if(!text&&!resources.length){manifest.push({title:p.cleanTitle,section:p.section,status:'empty',id:p.id});continue;}
  const series=all.filter(a=>a.section===p.section).sort((a,b)=>(a.order??0)-(b.order??0));
  const index=series.findIndex(a=>a.id===p.id);
  const textArticle=textArticles[p.id];
  const summary=textArticle?.summary||summaries[p.title]||`${p.section}学习笔记：${p.cleanTitle}。`;
  const front={title:`${p.section}｜${p.cleanTitle}`,permalink:`notes/${p.slug}/`,date:p.created_date_time,updated:p.last_modified_date_time,description:summary,categories:p.categories,tags:[p.categories[1],p.section],cover:'/assets/pixel-world.svg',comments:false,onenote_import_status:'awaiting_images',note_series:p.section,note_series_order:index+1};
  let out='---\n'+Object.entries(front).map(([k,v])=>`${k}: ${JSON.stringify(v)}`).join('\n')+'\n---\n\n';
  out+=`<div class="note-lead"><span class="note-eyebrow">${esc(p.categories[1])} / ${esc(p.section)}</span><p>${esc(summary)}</p></div>\n\n`;
  const missingImages=resources.filter(i=>!assets[i.resource_id]).length;
  out+=`<aside class="note-editorial">${x.local_backup?`原页整理预览：保留原笔记正文、代码与全部配图位置，${resources.length-missingImages} 张原图已取得${missingImages?'，另有 '+missingImages+' 张待补齐':''}。逐篇技术审改与图片核查尚未全部完成，暂不公开发布。`:textArticle?'正文整理稿：原配图与项目复核待补，暂不发布。':'原笔记预览：配图和内容尚待核查，暂不发布。'}涉及的编辑器界面以原项目版本为准。</aside>\n\n`;
  const content=proof((body.children||[]).map(n=>serialize(n,{encodeEntities:'utf8'})).join('').replace(/<\/?span[^>]*>/g,'')).replace(/\r\n?/g,'\n').replace(/>\s+</g,'><').replace(/\n/g,'&#10;').replace(/\t/g,'    ');
  if(x.local_backup){
    if(textArticle)out+=textArticle.body+'\n\n## 完整图文与操作记录\n\n';
    out+='<div class="onenote-article">'+content+'</div>\n\n';
  }else out+=textArticle?textArticle.body+'\n\n':'<div class="onenote-article">'+content+'</div>\n\n';
  const available=series.filter(a=>snapshots.some(s=>s.inventory.id===a.id));
  const current=available.findIndex(a=>a.id===p.id),prev=available[current-1],next=available[current+1];
  out+=`<nav class="note-series" aria-label="系列导航"><strong>${esc(p.section)} · ${index+1} / ${series.length}</strong><div>${prev?`<a href="/notes/${prev.slug}/">← ${esc(prev.cleanTitle)}</a>`:''}<a href="/games/">系列目录</a>${next?`<a href="/notes/${next.slug}/">${esc(next.cleanTitle)} →</a>`:''}</div></nav>\n`;
  if(!reviews[p.id]?.published)fs.writeFileSync(path.join(root,'source/_drafts',p.slug+'.md'),out);
  manifest.push({title:p.cleanTitle,section:p.section,categories:p.categories,status:x.local_backup?'full_source_awaiting_review':textArticle?'text_draft_awaiting_images':'source_draft_awaiting_review',text_rewritten:!!textArticle,full_source:!!x.local_backup,source_type:x.local_backup?'local_backup':'provider',attachments:x.attachments||[],images_inventory_complete:!x.native_images_unknown,id:p.id,file:'source/_drafts/'+p.slug+'.md',images:resources,exported:!!x.export?.file_uri,source_url:p.web_url});
}
fs.writeFileSync(path.join(input,'manifest.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(input,'content-edits-applied.json'),JSON.stringify(editReport,null,2));
const sections=[...new Set(all.map(p=>p.section))];
const displaySection=s=>({unity:'Unity',blender:'Blender',UE:'Unreal Engine','CrossRoad小青蛙':'CrossRoad 小青蛙'}[s]||s);
let hub='---\ntitle: 游戏开发笔记\nlayout: page\npermalink: games/\ndate: 2026-12-14 12:00:00\ncomments: false\naside: false\n---\n\n';
hub+='<div class="note-lead"><span class="note-eyebrow">GAME DEVELOPMENT / LEARNING JOURNAL</span><p>从引擎基础到项目实践，记录游戏开发中的每一次尝试。</p></div>\n\n';
hub+=`<aside class="note-editorial">图文整理预览：共 ${all.length} 页笔记，${manifest.filter(p=>p.full_source).length} 页已提取原页正文和配图位置，${Object.keys(textArticles).length} 页附有重写正文。已取得的原图随文展示，缺失图片保留标记；逐篇技术审改、原图补齐和版本复核仍在进行，未公开发布。</aside>\n\n<div class="notes-grid">`;
for(const section of sections){
  const rows=all.filter(p=>p.section===section).sort((a,b)=>(a.order??0)-(b.order??0));
  const available=rows.filter(p=>manifest.some(m=>m.id===p.id&&m.file));
  const location=section==='unity'?'Unity 引擎与架构 / C# 通用知识':rows[0].categories.join(' / ');
  hub+=`<section class="notes-card"><h3>${esc(displaySection(section))}</h3><p>${esc(location)} · ${rows.length} 篇</p>`;
  hub+=available.length?'<ol>'+available.map(p=>`<li><a href="/notes/${p.slug}/">${esc(p.cleanTitle)}</a></li>`).join('')+'</ol>':'<p>笔记正在整理。</p>';
  const emptyRows=rows.filter(p=>reviews[p.id]?.excluded_empty);
  if(emptyRows.length)hub+='<p class="notes-empty-pages">原笔记空页：'+emptyRows.map(p=>esc(p.cleanTitle)).join('、')+'。已核对没有正文或附件，不生成虚构文章。</p>';
  hub+='</section>';
}
hub+='</div>\n';
fs.writeFileSync(path.join(root,'source/_drafts/game-notes-index.md'),hub);
const counts={};for(const p of manifest)counts[p.status]=(counts[p.status]||0)+1;
console.log(JSON.stringify({pages:all.length,counts,images:manifest.reduce((n,p)=>n+(p.images?.length||0),0)}));
