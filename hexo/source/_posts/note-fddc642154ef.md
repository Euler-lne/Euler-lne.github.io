---
title: "小狐狸｜瓦片、角色移动"
permalink: "notes/note-fddc642154ef/"
date: "2023-01-14T09:16:55.018Z"
updated: "2023-01-14T09:16:55.018Z"
description: "小狐狸学习笔记：瓦片、角色移动。"
categories: ["游戏开发","Unity","小狐狸"]
tags: ["Unity","小狐狸"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "小狐狸"
note_series_order: 1
---

<div class="note-lead"><span class="note-eyebrow">Unity / 小狐狸</span><p>小狐狸学习笔记：瓦片、角色移动。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>图片改为合适的像素（16</p><p>建立瓦片</p><p>hierarchy中右键-&gt;2DProject-&gt;tilemap</p><p>建立瓦片文件</p><p>Window-&gt;2D-&gt;Tile Palette</p><p>画出瓦片</p><figure class="note-figure"><img src="/images/onenote/e128f5e333dcb2bd6e5eac518e734e9d93c957751280587e48e3e7652949ff93.png" alt="瓦片、角色移动 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><pre><code>float horizontalmove = Input.GetAxis("Horizontal");//获得-1到1之间的数字&#10;float facedirection = Input.GetAxisRaw("Horizontal");//获得-1 0 1这三个数字</code></pre><p>角色移动：</p><p>原理：</p><figure class="note-figure"><img src="/images/onenote/28d2c021500d42e4e72332c67a129ee951ddae3b5b2113ff92a382edea772362.png" alt="瓦片、角色移动 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>所以代码中要写</p><pre><code>horizontalmove = Input.GetAxis("Horizontal");</code></pre><p>代码：</p><figure class="note-figure"><img src="/images/onenote/83a5374435b3b3f5f2da9fa73825bd518de24ad2a58d999c738d88571be12dbd.png" alt="瓦片、角色移动 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>把z轴旋转锁定</p><figure class="note-figure"><img src="/images/onenote/5c1c291de2e4aab8c306d3232f17bc66004bd4c7cfce46a35a4e3d43eac4e112.png" alt="瓦片、角色移动 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>注意：</p><p>在游戏试玩的过程中改变游戏数据是不会被保存的</p><p>在游戏运行中点击</p><figure class="note-figure"><img src="/images/onenote/7e4942ae6e79104cde8f0bc201637e1ca7787aafe5bd350ede48dcc043902cc9.png" alt="瓦片、角色移动 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>先Copy</p><p>结束后点Paste</p><p>角色朝向：</p><p>改变Transform中Scale中X的值就可以改变朝向，改为-1朝向左</p><figure class="note-figure"><img src="/images/onenote/e911b4d1e6bf8ac425b44b6fa41c9c58321ac302925c866df2e820bd76def37e.png" alt="瓦片、角色移动 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/1a3f7464e8460c69d62b19ab16298d3a1332c595d6c90128741acfd090feb275.png" alt="瓦片、角色移动 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e225bcaa94c729eb6cba0b3adfbb03bcba8cfce475e0ee506dfda6bb8fb464c3.png" alt="瓦片、角色移动 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/91e53009020a29f45402f38a6072deecad5c8e8d0e1a8665b51a2221a427dd8a.png" alt="瓦片、角色移动 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>两个地方都要改</p><figure class="note-figure"><img src="/images/onenote/1d45e9d6a972e1056dc6779d07e07f0bae8e29898c66831f597ef463e9bedfc7.png" alt="瓦片、角色移动 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>小狐狸</strong><div><a href="/games/">系列目录</a><a href="/notes/note-a7ec25e5bebe/">动画 →</a></div></nav>
