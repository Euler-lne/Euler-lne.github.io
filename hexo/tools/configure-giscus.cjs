// ID 是公开配置，不是密码；此工具不接收令牌，也不替用户授权应用。
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const value = name => args[args.indexOf(name) + 1];
if (!args.includes('--repo-id') || !args.includes('--category-id')) {
  console.error('用法：node tools/configure-giscus.cjs --repo-id <真实仓库ID> --category-id <真实讨论分类ID>');
  process.exit(1);
}
const repoId = value('--repo-id'), categoryId = value('--category-id');
if (!/^[A-Za-z0-9_=-]{8,}$/.test(repoId) || !/^DIC_[A-Za-z0-9_-]+$/.test(categoryId)) {
  console.error('请从 giscus.app 复制真实的 data-repo-id 和 data-category-id。');
  process.exit(1);
}
const file = path.join(root, '_config.butterfly.yml');
const config = yaml.load(fs.readFileSync(file, 'utf8'));
config.comments = { ...config.comments, use: 'Giscus', lazyload: true };
config.giscus = {
  repo: 'Euler-lne/Euler-lne.github.io', repo_id: repoId, category_id: categoryId,
  light_theme: 'light', dark_theme: 'transparent_dark',
  option: { 'data-mapping': 'pathname', 'data-strict': '1', 'data-lang': 'zh-CN',
    'data-reactions-enabled': '1', 'data-emit-metadata': '0', 'data-input-position': 'top', 'data-loading': 'lazy' }
};
const pending = file + '.tmp';
fs.writeFileSync(pending, yaml.dump(config, { lineWidth: -1, noRefs: true }));
fs.renameSync(pending, file);
let count = 0;
const posts = path.join(root, 'source/_posts');
for (const name of fs.readdirSync(posts)) {
  if (!name.endsWith('.md')) continue;
  const file = path.join(posts, name), text = fs.readFileSync(file, 'utf8');
  const changed = text.replace(/^(---\r?\n)([\s\S]*?)(\r?\n---)/, (_, start, front, end) => {
    const next = /^comments:/m.test(front) ? front.replace(/^comments:[ \t]*false[ \t]*$/m, 'comments: true') : front + '\ncomments: true';
    return start + next + end;
  });
  if (changed !== text) { fs.writeFileSync(file, changed); count++; }
}
console.log(`Giscus 配置已写入，已为 ${count} 篇文章开启评论。请构建并验证后再发布。`);
