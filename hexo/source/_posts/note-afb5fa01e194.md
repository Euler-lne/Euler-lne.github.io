---
title: "勇士传说｜人物"
permalink: "notes/note-afb5fa01e194/"
date: "2023-07-03T03:48:13.207Z"
updated: "2023-07-03T03:48:13.207Z"
description: "勇士传说学习笔记：人物。"
categories: ["游戏开发","Unity","勇士传说"]
tags: ["Unity","勇士传说"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "勇士传说"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / 勇士传说</span><p>勇士传说学习笔记：人物。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>组件</p><p>1.Rigidbody 2D</p><figure class="note-figure"><img src="/images/onenote/10d91fc4acb3aed408dc2399a8e451af34d9b5f99367da073be145105dc8ef53.png" alt="人物 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>·信息（Edit-&gt;Project Settings</p><figure class="note-figure"><img src="/images/onenote/8fd53bc21ace6f4f8b6e54023258cfc68d259fdf66c4e8888eae01ca1136232b.png" alt="人物 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>2.Collider 2D</p><p>Unity - Manual: Rigidbody 2D（点击问号就可以转跳）</p><figure class="note-figure"><img src="/images/onenote/f1491031868419e4945a427f66e04696fa64e738237cab5eefd74b3d09b16012.png" alt="人物 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>·Edit：按住alt可以对称调整（两个编辑：视觉上（alt）的和数值上的）</p><figure class="note-figure"><img src="/images/onenote/8ab8095aa537cb9f5928c8bf4e1c2cedbbfd24bee6e8448bcc3ab926c2c8ff03.png" alt="人物 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>·为瓦片也添加碰撞体（只有Platfrom才添加</p><figure class="note-figure"><img src="/images/onenote/86d09faeec49ae72f50c24ca780187945afbcfec401204616a49fe8b565f37a7.png" alt="人物 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c3815b3d30028b7b81d5954791ec2cb64988959517d2346714488112cd1984d3.png" alt="人物 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>瓦片地图碰撞体合并为整体（添加和勾选</p><figure class="note-figure"><img src="/images/onenote/5cc0938d1129d191da0f940a0dbedbb8271a0cb0fa5fa598a20b05bcd161d2f7.png" alt="人物 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/2007348b47ebc65c290151d79891387a096e3c965b7fc00f58849cf002b016f6.png" alt="人物 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>由于添加了Composite Collider 2D组件，自动添加了Rigidbody 2D。刚体默认是有重力的，游戏开始后就会下落。把类型改为Static</p><figure class="note-figure"><img src="/images/onenote/3429b84bd0f8ffbb0df31cef545873b550519aa7d64e97a3a5c55d0adaba1795.png" alt="人物 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>·检测设置为持续（代码手册</p><figure class="note-figure"><img src="/images/onenote/103dbffced52eed2584a452aa884c81b5332437c9fcc5ccc6c24a8c0b1d09e0f.png" alt="人物 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>3.锁定旋转防止摔倒</p><figure class="note-figure"><img src="/images/onenote/b81615c58ec9414b9a69adb555436126f804a5f672ce1b1e8a6aa6313744119b.png" alt="人物 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>勇士传说</strong><div><a href="/notes/note-dc1115f28ed4/">← 高级瓦片TileMap</a><a href="/games/">系列目录</a><a href="/notes/note-b22eb9c4aec5/">创建及配置新的输入系统 →</a></div></nav>
