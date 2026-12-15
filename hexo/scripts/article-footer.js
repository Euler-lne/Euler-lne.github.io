// 文章底部不重复展示当前文章的 URL，保留作者与许可声明。
hexo.extend.filter.register('after_render:html', html =>
  html.replace(/<div class="post-copyright__type">[\s\S]*?<\/div>/g, '')
);
