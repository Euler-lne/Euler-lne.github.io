---
title: "麦田物语｜创建Player"
permalink: "notes/note-3c83add9aa1c/"
date: "2024-01-14T12:58:14.151Z"
updated: "2024-01-14T12:58:14.151Z"
description: "麦田物语学习笔记：创建Player。"
categories: ["游戏开发","Unity","麦田物语"]
tags: ["Unity","麦田物语"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "麦田物语"
note_series_order: 2
---

<div class="note-lead"><span class="note-eyebrow">Unity / 麦田物语</span><p>麦田物语学习笔记：创建Player。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>创建</p><p>更改渲染设置,将整个项目按照Y轴渲染</p><p>总结</p><p>注意</p></td></tr></table></div><p>创建</p><p>创建空物体</p><figure class="note-figure"><img src="/images/onenote/a3b89f22c721f949d1ca4219be85380c142ffc4609683b469c12d1a551971d3c.png" alt="创建Player · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>添加图片组件,更改图片渲染顺序的参考点(Sprite Sort Point),为锚点(Pivot)</p><figure class="note-figure"><img src="/images/onenote/ab67f6d7aadc7786e3272024d25e1953d5823bde23acbda9485a5c171a8787ec.png" alt="创建Player · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>注意Player中各个图片的遮罩关系,更改Order in Layer</p><figure class="note-figure"><img src="/images/onenote/66ef25fda2b359e8b1c14b2ef8bb5a1a075fdd89290038212fea6f29d1575a19.png" alt="创建Player · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>为Player添加一个Sorting Layer方便Player和其他物体的渲染关系,这个图层用于存放和角色有关的所有图层</p><figure class="note-figure"><img src="/images/onenote/e5e9b0bc781762bf651b02e89d99f181d36cec69e95793286f9debb4d585d5a8.png" alt="创建Player · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>为父物体Player添加组件Sorting Group这样全部其子物体包括父物体合并为一个整体一起渲染</p><figure class="note-figure"><img src="/images/onenote/a5311a1a7c730bdf91be3e855a7cfee4d2f5197c77e53e379007c875f08c8110.png" alt="创建Player · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>排序组 - Unity 手册</p><figure class="note-figure"><img src="/images/onenote/422abe3ae289fcf6cca68248625125845ce79538721537190b1b7f27e9f5ffd8.png" alt="创建Player · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/3ffc27a04ce1348ff28f805ded9f9f68307af3f1012c83db193c6cda41bd4398.png" alt="创建Player · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>将所有的子物体的图层也设置为Instance</p><figure class="note-figure"><img src="/images/onenote/15fe04363143b82d535c54edbd8c242ccddb562563f9259cef845a0e6340409b.png" alt="创建Player · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>更改渲染设置,将整个项目按照Y轴渲染</p><figure class="note-figure"><img src="/images/onenote/9c9e77ff624af1321871855b426a133048b0873446e93c383731d25428a91afa.png" alt="创建Player · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>目前的渲染模式是default,也就是z轴方向;需要将z轴改为0,y轴改为1,这样会按照y轴渲染(也就是纵向);同时需要将Mode改为Custom Axis;因为这个游戏是一个俯视图的游戏</p><figure class="note-figure"><img src="/images/onenote/218fc4422aceed2cab0ac6f3598e3f10a6f4150d8501c5488127250c2bdc50b6.png" alt="创建Player · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><figure class="note-figure"><img src="/images/onenote/93a9ac49bd3b6f50bd2bf21b47a2da38646a76a643eb16517f7e87727e218119.png" alt="创建Player · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>Graphics - Unity 手册</p><p>总结</p><p>创建空物体,按照身体的各个部分进行创建</p><p>添加组件</p><p>锚点渲染</p><p>更改图层顺序,添加新的图层</p><p>设置渲染</p><p>注意</p><p>组件Sorting Group</p><p>设置全局渲染顺序</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>麦田物语</strong><div><a href="/notes/note-63dc32b71421/">← 一、素材导入/绘制地图</a><a href="/games/">系列目录</a><a href="/notes/note-c054b62c3fb0/">实现角色基本移动 →</a></div></nav>
