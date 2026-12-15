const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
hexo.extend.tag.register('wuyi_taxonomy', args => {
  const type = args[0] === 'categories' ? 'categories' : 'tags';
  const items = hexo.locals.get(type).sort('name', 1).toArray().filter(item => type !== 'categories' || !item.parent);
  if (!items.length) {
    const label = type === 'categories' ? '分类' : '标签';
    const icon = type === 'categories' ? 'folder-open' : 'tags';
    return `<div class="empty-state"><i class="fas fa-${icon} empty-icon" aria-hidden="true"></i><h3>这里还没有${label}存档。</h3><p>新的笔记正在整理。你可以先按时间翻阅已有文章。</p><a class="wuyi-button secondary" href="/archives/">浏览文章归档</a></div>`;
  }
  return '<div class="topic-grid">' + items.map(item => `<a class="topic-card" href="/${escape(item.path)}"><strong>${escape(item.name)}</strong><span>${item.length} 篇文章</span></a>`).join('') + '</div>';
});
