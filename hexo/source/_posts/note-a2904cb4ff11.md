---
title: "Robbie｜代码运动"
permalink: "notes/note-a2904cb4ff11/"
date: "2023-01-16T12:14:40.188Z"
updated: "2023-01-16T12:14:40.188Z"
description: "Robbie学习笔记：代码运动。"
categories: ["游戏开发","Unity","Robbie"]
tags: ["Unity","Robbie"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Robbie"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / Robbie</span><p>Robbie学习笔记：代码运动。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/a7e2ae562acee0f29c993dd5c4677ffe7eeb53080014c25356505f50fe658406.png" alt="代码运动 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><h2>为何摩擦为0但是不按键盘的时候不滑动，因为xVelocity在不按键盘的时候会归0</h2><p>添加下蹲：</p><figure class="note-figure"><img src="/images/onenote/9668fc45e6835dcc73f5e0bd28fe6cb50b1e3d8665a5d9d956c1cf30dd1fa074.png" alt="代码运动 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>下蹲的处理：</p><p>记录原始的碰撞体高度，记录原始的速度</p><figure class="note-figure"><img src="/images/onenote/6f904f7fd6c6dc1c57c5ac65733fe168d242d27dcad8a43ed53a30649d46accb.png" alt="代码运动 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>这样防止改变的时候 找不到原始速度</p><p>还要记录站立时候的坐标，因为碰撞体是从上向下减小，如果不记录，那么是从中心收缩</p><figure class="note-figure"><img src="/images/onenote/3caa095bc60ef6da0e0ea2e367d01f5d53899cf717642e37d0be86064165d27e.png" alt="代码运动 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/8c3db4944c9155f702dbc5ee479d745bcb35877d12cb93fd5c21913a5418055c.png" alt="代码运动 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>注意原本设计的碰撞体大小要合适，不然人物会出现抖动的情况</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Robbie</strong><div><a href="/notes/note-a15e38bda296/">← 为游戏物体添加碰撞器</a><a href="/games/">系列目录</a><a href="/notes/note-e580463159ca/">下蹲优化和跳跃 →</a></div></nav>
