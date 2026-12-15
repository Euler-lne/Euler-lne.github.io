(() => {
  'use strict';
  const main = document.querySelector('main');
  if (main) {
    main.id ||= 'main-content';
    const skip = document.createElement('a');
    skip.className = 'wuyi-skip';
    skip.href = `#${main.id}`;
    skip.textContent = '跳到正文';
    document.body.prepend(skip);
  }
  const posts = document.querySelector('#recent-posts');
  if (posts && document.querySelector('#page-header.full_page')) {
    const intro = document.createElement('div');
    intro.className = 'journal-intro';
    intro.innerHTML = '<div><span class="journal-eyebrow">LATEST SAVE POINTS</span><h2>最近的存档</h2></div><a href="/archives/">全部日志</a>';
    posts.prepend(intro);
    const note = document.createElement('div');
    note.className = 'journal-note';
    note.textContent = '记录踩过的坑、写过的代码，和那些终于跑起来的小世界。';
    const portals = document.createElement('div');
    portals.className = 'journal-portals';
    portals.innerHTML = '<a class="journal-portal" href="/categories/"><i class="fas fa-code" aria-hidden="true"></i><strong>开发笔记</strong><span>按主题探索代码</span></a><a class="journal-portal" href="/shuoshuo/"><i class="fas fa-gamepad" aria-hidden="true"></i><strong>灵感碎片</strong><span>收集好玩的想法</span></a><a class="journal-portal" href="/about/"><i class="fas fa-terminal" aria-hidden="true"></i><strong>关于玩家</strong><span>认识屏幕后的小尾巴</span></a>';
    posts.append(portals);
    posts.append(note);
  }
  const hero = document.querySelector('#page-header.full_page');
  if (hero) {
    const info = hero.querySelector('#site-info');
    const copy = document.createElement('div');
    copy.innerHTML = '<p class="hero-description">游戏开发、编程实践，<br>与那些值得存档的灵感。</p><div class="hero-actions"><a href="/archives/"><i class="fas fa-book-open" aria-hidden="true"></i>进入开发笔记</a><a href="https://github.com/Euler-lne" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a></div><div class="hero-topics"><span>GAME DEV</span><span>CODE NOTES</span><span>SIDE QUESTS</span></div>';
    info.append(copy);
    info.querySelector('#site-title').textContent = '把想法，\n编译成世界。';
    const scene = document.createElement('div');
    scene.className = 'fox-portrait';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = '<span class="fox-orbit orbit-one"></span><span class="fox-orbit orbit-two"></span><img class="fox-brand-avatar" src="/assets/fox-avatar-dark.svg" alt=""><span class="fox-caption">NEGATIVE CHARGE / CREATIVE MIND</span><span class="fox-coordinate">TAIL.01 / ONLINE</span>';
    hero.append(scene);
  }
  document.querySelectorAll('button[title]').forEach(button => {
    if (!button.getAttribute('aria-label')) button.setAttribute('aria-label', button.title);
  });
  for (const [selector, label] of [['#toggle-menu', '打开导航菜单'], ['#search-button', '搜索文章与页面']]) {
    const control = document.querySelector(selector);
    if (!control) continue;
    control.setAttribute('role', 'button');
    control.setAttribute('tabindex', '0');
    control.setAttribute('aria-label', label);
    control.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        control.click();
      }
    });
  }
  const closeSearch = document.querySelector('.search-close-button');
  if (closeSearch) closeSearch.setAttribute('aria-label', '关闭搜索');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduceMotion = () => {
    if (!motionPreference.matches) return;
    if (window.typed) window.typed.destroy();
    const subtitle = document.querySelector('#subtitle');
    if (subtitle) subtitle.textContent = '把想法写进代码，把世界做成游戏。';
  };
  if (document.readyState === 'complete') reduceMotion();
  else window.addEventListener('load', reduceMotion, { once: true });
  motionPreference.addEventListener('change', reduceMotion);
  const status = document.querySelector('.copy-status');
  document.querySelectorAll('[data-copy-feed]').forEach(button => {
    button.addEventListener('click', async () => {
      const url = 'https://euler-lne.github.io/atom.xml';
      try {
        await navigator.clipboard.writeText(url);
        if (status) status.textContent = '订阅地址已复制。';
      } catch {
        if (status) status.textContent = `请复制订阅地址：${url}`;
      }
    });
  });
})();

// 电荷光环、短拖尾与点击电弧；不隐藏原生指针，不拦截交互。
(() => {
  'use strict';
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reduced.matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'charge-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  const toggle = document.createElement('button');
  toggle.className = 'fx-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', '切换鼠标电荷特效');
  document.body.append(toggle);
  let enabled = true;
  try { enabled = localStorage.getItem('negative-charge-fx') !== 'off'; } catch {}
  let frame = 0, lastTime = 0, visible = false, lastSpawn = 0;
  let pointerX = 0, pointerY = 0, ringX = 0, ringY = 0, hoverLink = false;
  let width = innerWidth, height = innerHeight;
  const particles = [];
  const canRun = () => enabled && !reduced.matches && finePointer.matches && !document.hidden;
  const stop = () => {
    cancelAnimationFrame(frame); frame = 0; lastTime = 0;
    particles.length = 0;
    ctx.clearRect(0, 0, width, height);
  };
  const syncButton = () => {
    toggle.innerHTML = `<i class="fas fa-bolt" aria-hidden="true"></i> FX ${enabled ? 'ON' : 'OFF'}`;
    toggle.setAttribute('aria-pressed', String(enabled));
  };
  const resize = () => {
    width = innerWidth; height = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const render = now => {
    frame = 0;
    if (!canRun()) { stop(); return; }
    const dt = Math.min(now - (lastTime || now - 16), 32);
    lastTime = now;
    ctx.clearRect(0, 0, width, height);
    const dark = document.documentElement.dataset.theme === 'dark';
    const color = dark ? '#35e7c4' : '#087f70';
    ringX += (pointerX - ringX) * .24;
    ringY += (pointerY - ringY) * .24;
    if (visible) {
      ctx.globalAlpha = .7; ctx.strokeStyle = color; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(ringX, ringY, hoverLink ? 23 : 14, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = .9;
      ctx.fillStyle = color; ctx.fillRect(ringX - 3, ringY - .6, 6, 1.2);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt / 16; p.y += p.vy * dt / 16;
      p.vx *= .97; p.vy *= .97;
      ctx.globalAlpha = p.life / p.max;
      ctx.fillStyle = p.purple ? (dark ? '#b39aff' : '#7850b6') : color;
      ctx.strokeStyle = ctx.fillStyle;
      if (p.arc) {
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 3 + p.jitter, p.y - p.vy * 2);
        ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5); ctx.stroke();
      } else ctx.fillRect(p.x, p.y, 2, 2);
    }
    ctx.globalAlpha = 1;
    if (particles.length || (visible && Math.abs(pointerX - ringX) + Math.abs(pointerY - ringY) > .2)) frame = requestAnimationFrame(render);
    else lastTime = 0;
  };
  const start = () => { if (!frame && canRun()) frame = requestAnimationFrame(render); };
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !canRun()) return;
    if (!visible) { ringX = event.clientX; ringY = event.clientY; }
    visible = true; pointerX = event.clientX; pointerY = event.clientY;
    hoverLink = !!event.target.closest('a,button,input,[role="button"]');
    if (event.timeStamp - lastSpawn > 22 && particles.length < 48) {
      lastSpawn = event.timeStamp;
      particles.push({x:pointerX,y:pointerY,vx:(Math.random()-.5)*.5,vy:-.3,life:340,max:340,purple:Math.random()>.6});
    }
    start();
  }, {passive:true});
  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || !canRun()) return;
    for (let i = 0; i < 8 && particles.length < 56; i++) {
      const a = i * Math.PI / 4;
      particles.push({x:event.clientX,y:event.clientY,vx:Math.cos(a)*2.5,vy:Math.sin(a)*2.5,life:420,max:420,arc:true,purple:i%2===0,jitter:(Math.random()-.5)*7});
    }
    start();
  }, {passive:true});
  document.addEventListener('pointerleave', () => { visible = false; start(); });
  window.addEventListener('blur', () => { visible = false; stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('resize', resize, {passive:true});
  const preferenceChanged = () => {
    toggle.hidden = reduced.matches || !finePointer.matches;
    if (!canRun()) stop();
  };
  reduced.addEventListener('change', preferenceChanged);
  finePointer.addEventListener('change', preferenceChanged);
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem('negative-charge-fx', enabled ? 'on' : 'off'); } catch {}
    syncButton(); if (!enabled) stop();
  });
  resize(); syncButton();
})();

// 共用 Butterfly 的原生切换，保留持久化和 Giscus 主题同步。
(() => {
  const bundledIcons = null; // 构建时内联小图标，开发预览保留文件路径。
  const iconUrl = name => bundledIcons?.[name] || `/assets/icons/${name}.svg`;
  const nav = document.querySelector('#nav');
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'fox-theme-toggle';
  toggle.addEventListener('click', () => document.querySelector('#darkmode')?.click());
  nav?.append(toggle);
  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    toggle.innerHTML = `<span class="fox-icon" style="--fox-icon:url('${iconUrl(dark ? 'sun' : 'moon')}')"></span><span>${dark ? '亮色' : '暗色'}</span>`;
    toggle.setAttribute('aria-label', dark ? '切换到亮色主题' : '切换到暗色主题');
    document.querySelectorAll('img').forEach(img => {
      if (/\/(avatar|logo|pixel-world|fox-avatar-(dark|light))\.svg(?:$|\?)/.test(img.getAttribute('src') || '')) {
        img.src = `/assets/fox-avatar-${dark ? 'dark' : 'light'}.svg`;
      }
    });
  };
  sync();
  new MutationObserver(sync).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  const map = {'gamepad':'cube','code':'chip','terminal':'chip','feather-pointed':'spark','lightbulb':'spark','house':'home','home':'home','box-archive':'archive','archive':'archive','book-open':'archive','folder-open':'folder','folder':'folder','tags':'tag','tag':'tag','comment-dots':'message','comments':'message','user':'user','camera':'camera','music':'music','film':'film','link':'link','search':'search','magnifying-glass':'search','bars':'menu','chevron-up':'up','arrow-up':'up','bolt':'bolt'};
  document.querySelectorAll('i[class*="fa-"]').forEach(icon => {
    const name = [...icon.classList].map(c => map[c.replace(/^fa-/, '')]).find(Boolean);
    if (name) {icon.classList.add('fox-icon');icon.style.setProperty('--fox-icon', `url('${iconUrl(name)}')`);}
  });
})();

// 复制正文代码区；权限不可用时提供手动选中，不虚报复制成功。
(() => {
  document.querySelectorAll('.charge-code-copy').forEach(button => {
    button.addEventListener('click', async () => {
      const block=button.closest('.charge-code');
      const code=block.querySelector('pre code');
      const status=block.querySelector('.charge-code-status');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.dataset.copied='true';button.querySelector('span').textContent='已复制';status.textContent='代码已复制';
        setTimeout(()=>{delete button.dataset.copied;button.querySelector('span').textContent='复制';},1800);
      } catch {
        const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
        button.querySelector('span').textContent='已选中';status.textContent='请按 Command+C 或 Ctrl+C 复制代码';
      }
    });
  });
})();

// 折叠目录选中后收起；支持 Escape 关闭并返回触发器。
(() => {
  const toc=document.querySelector('.workbench-toc');
  if(!toc)return;
  toc.querySelectorAll('nav a').forEach(link=>link.addEventListener('click',()=>{toc.open=false;}));
  toc.addEventListener('keydown',event=>{if(event.key==='Escape'&&toc.open){toc.open=false;toc.querySelector('summary').focus();}});
  document.addEventListener('click',event=>{if(toc.open&&!toc.contains(event.target))toc.open=false;});
})();
