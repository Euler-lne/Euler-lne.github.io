const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = (value, required = false) => {
  if (!value && !required) return '';
  const text = String(value || '').trim();
  if ((text.startsWith('/') && !text.startsWith('//')) || /^https:\/\//i.test(text)) return esc(text);
  throw new Error(`收藏栏目仅支持站内路径或 HTTPS 地址：${text}`);
};
const empty = {
  photos: ['fa-camera', '第一张照片，还在路上。', '相册尚未上传照片，之后会在这里分享游戏画面与生活影像。'],
  music: ['fa-headphones', '等待一首，想分享的歌。', '目前还没有音乐收藏，之后会陆续分享喜欢的旋律。'],
  movies: ['fa-film', '下一个故事，等待收录。', '目前还没有观影记录，之后会留下值得回味的故事。'],
  links: ['fa-link', '等待下一位联机的朋友。', '目前还没有收录友链，欢迎通过留言页介绍你的博客。']
};
hexo.extend.tag.register('charge_collection', ([kind]) => {
  if (!Object.hasOwn(empty, kind)) throw new Error('未知收藏栏目');
  const entries = hexo.locals.get('data').collections?.[kind] || [];
  if (!Array.isArray(entries)) throw new Error(`collections.${kind} 必须是列表`);
  if (!entries.length) {
    const [icon, title, description] = empty[kind];
    return `<div class="empty-state"><i class="fas ${icon} empty-icon" aria-hidden="true"></i><h3>${title}</h3><p>${description}</p><a class="wuyi-button secondary" href="/archives/">浏览开发日志</a></div>`;
  }
  const cards = entries.map(item => {
    if (!item.title) throw new Error(`${kind} 条目缺少 title`);
    const title = esc(item.title), url = safeUrl(item.url);
    const outbound = url ? `<a class="collection-link" href="${url}" target="_blank" rel="noopener noreferrer">${kind === 'music' ? '在官方平台播放' : kind === 'links' ? '访问网站' : '查看详情'}</a>` : '';
    if (kind === 'photos') return `<figure class="collection-photo"><img src="${safeUrl(item.image, true)}" alt="${title}" loading="lazy" decoding="async"><figcaption><strong>${title}</strong>${item.caption ? `<span>${esc(item.caption)}</span>` : ''}</figcaption></figure>`;
    if (kind === 'music') {
      const audio = safeUrl(item.audio);
      if (!audio && !url) throw new Error(`音乐 ${item.title} 缺少 audio 或官方 url`);
      return `<section class="collection-card"><i class="fas fa-music" aria-hidden="true"></i><h3>${title}</h3>${item.artist ? `<p>${esc(item.artist)}</p>` : ''}${audio ? `<audio controls preload="none" aria-label="播放 ${title}"><source src="${audio}">浏览器无法播放此音频。</audio>` : ''}${outbound}</section>`;
    }
    if (kind === 'movies') {
      if (item.status && !['想看','在看','已看'].includes(item.status)) throw new Error('影视状态仅支持想看/在看/已看');
      return `<section class="collection-card">${item.poster ? `<img class="collection-poster" src="${safeUrl(item.poster)}" alt="${title}海报" loading="lazy">` : ''}<h3>${title}</h3>${item.status ? `<span class="collection-status">${esc(item.status)}</span>` : ''}${item.note ? `<p>${esc(item.note)}</p>` : ''}${outbound}</section>`;
    }
    return `<section class="collection-card">${item.avatar ? `<img class="collection-avatar" src="${safeUrl(item.avatar)}" alt="${title}头像" loading="lazy">` : ''}<h3>${title}</h3>${item.description ? `<p>${esc(item.description)}</p>` : ''}<a class="collection-link" href="${safeUrl(item.url, true)}" target="_blank" rel="noopener noreferrer">访问网站</a></section>`;
  });
  return `<div class="collection-grid collection-${kind}">${cards.join('')}</div>`;
});
