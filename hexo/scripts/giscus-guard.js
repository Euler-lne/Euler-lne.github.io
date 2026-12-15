// 不允许把缺少真实仓库/讨论分类 ID 的评论配置发布到正式站。
hexo.extend.filter.register('before_generate', () => {
  const theme = hexo.theme.config;
  const use = theme.comments?.use;
  const enabled = Array.isArray(use) ? use.includes('Giscus') : String(use || '').split(',').includes('Giscus');
  if (!enabled) return;
  const config = theme.giscus || {};
  for (const field of ['repo', 'repo_id', 'category_id']) {
    if (!config[field] || /\[|\]|待填写|placeholder|example/i.test(config[field])) {
      throw new Error(`Giscus ${field} 未配置。先在 GitHub 安装 Giscus、启用 Discussions，再用 tools/configure-giscus.cjs 写入真实 ID。`);
    }
  }
  if (config.repo !== 'Euler-lne/Euler-lne.github.io') throw new Error('Giscus 必须连接当前博客仓库。');
});
