const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../public');
const files = fs.readdirSync(root, { recursive: true }).filter(f => f.endsWith('.html'));
const failures = [];
const exists = name => fs.existsSync(path.join(root, name)) || fs.existsSync(path.join(root, name, 'index.html'));
for (const name of files) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  if (/https?:\/\/example\.com|github\.com\/xxxxxx|{%\s*wuyi_/.test(html)) failures.push(`${name}: 默认占位配置或未渲染模板`);
  if (!html.includes('https://euler-lne.github.io/')) failures.push(`${name}: 缺少正式站点地址`);
  for (const match of html.matchAll(/<a\b[^>]*\bhref=["'](\/\/[^"']+)["']/g)) {
    failures.push(`${name}: 导航链接以双斜杠开头，会跳向其他域名 ${match[1]}`);
  }
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const ref = match[1].replaceAll('&amp;', '&');
    if (/^(https?:|\/\/|data:|mailto:|javascript:|#)/.test(ref)) continue;
    const url = new URL(ref, `https://euler-lne.github.io/${name}`);
    const pathname = decodeURIComponent(url.pathname).replace(/^\//, '');
    if (!exists(pathname)) failures.push(`${name}: 本地链接不存在 ${ref}`);
  }
}
for (const route of ['index.html','about/index.html','categories/index.html','tags/index.html','shuoshuo/index.html','photos/index.html','music/index.html','movies/index.html','links/index.html','comment/index.html','archives/index.html','2024/03/02/hello-world/index.html','404.html','search.xml','sitemap.xml','atom.xml','robots.txt']) {
  if (!exists(route)) failures.push(`必需页面缺失 ${route}`);
}
assert.match(fs.readFileSync(path.join(root, 'search.xml'),'utf8'), /Hello World/);
const feed = fs.readFileSync(path.join(root, 'atom.xml'),'utf8');
assert.match(feed, /<feed\b/);
const entries = [...feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
assert.ok(entries.length > 0, 'RSS 缺少文章');
for (const [, entry] of entries) {
  const link = entry.match(/<link href="(https:\/\/euler-lne\.github\.io\/[^\"]+)"/);
  assert.ok(link, 'RSS 文章链接缺失');
  assert.ok(exists(decodeURIComponent(new URL(link[1]).pathname).replace(/^\//, '')), 'RSS 文章路由不存在');
}
assert.match(fs.readFileSync(path.join(root, 'categories/index.html'),'utf8'), /empty-state|topic-card|category-list/);
// 带明确 permalink 的未完成草稿不能进入公开路由或订阅／搜索索引。
const draftsDir = path.resolve(__dirname, '../source/_drafts');
let draftChecks = 0;
if (fs.existsSync(draftsDir)) {
  const indexes = ['search.xml', 'sitemap.xml', 'atom.xml'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
  for (const name of fs.readdirSync(draftsDir)) {
    if (!name.endsWith('.md')) continue;
    const text = fs.readFileSync(path.join(draftsDir, name), 'utf8');
    const match = text.match(/^permalink:\s*["']?([^"'\r\n]+)/m);
    if (!match) continue;
    const route = match[1].trim().replace(/^\//, '');
    draftChecks++;
    if (exists(route) || indexes.includes('/' + route)) failures.push(`未完成草稿进入正式构建：${name}`);
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else console.log(`通过：${files.length} 个 HTML 页面，本地页面／资源链接、搜索、RSS、必需路由；${draftChecks} 个草稿路由未进入正式构建。`);
