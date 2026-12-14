// 从锁定的 npm 包复制浏览器资源，部署时不依赖 CDN。
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const copy = (src, dest) => {
  const target = path.join(root, 'source/vendor', dest);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(path.join(root, 'node_modules', src), target, { recursive: true });
};
copy('@fortawesome/fontawesome-free/css/all.min.css', 'fontawesome/css/all.min.css');
copy('@fortawesome/fontawesome-free/webfonts', 'fontawesome/webfonts');
copy('@fortawesome/fontawesome-free/LICENSE.txt', 'fontawesome/LICENSE.txt');
copy('typed.js/dist/typed.umd.js', 'typed.umd.js');
copy('typed.js/LICENSE.txt', 'typed-LICENSE.txt');
copy('medium-zoom/dist/medium-zoom.min.js', 'medium-zoom.min.js');
copy('medium-zoom/LICENSE', 'medium-zoom-LICENSE.txt');
