---
title: "3D RPG 进阶｜创建背包数据库"
permalink: "notes/note-a10d96cf7e3f/"
date: "2023-02-07T09:19:00.261Z"
updated: "2023-02-07T09:19:00.261Z"
description: "3D RPG 进阶学习笔记：创建背包数据库。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 4
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：创建背包数据库。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/61d49b52595279c17ffe4166b6ad785cfc3330bb6f56efbf7e8639ca95ed049e.png" alt="创建背包数据库 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>数据库</p><figure class="note-figure"><img src="/images/onenote/f4bfc30a7e6cadbe04e6d2ecc432c9e47fef0fd14ec2dc2d137695a3ede226eb.png" alt="创建背包数据库 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>使用数据库代码</p><figure class="note-figure"><img src="/images/onenote/dfb163e8d8b089733cf57919794fff81752d8a11dd5af0e5ac1539b957f1914a.png" alt="创建背包数据库 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c67a7afe8acf0cbe2c3546ba06ea929a44ae2c0e110a91c2ff260ca0e37ebe8d.png" alt="创建背包数据库 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/9c043b43c0323b22bc972cd9dc5e83c3cc3c8d46092ba1cd48415469c0f67574.png" alt="创建背包数据库 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>目前的上述操作只是把武器添加到数据库当中，还没有在UI中显示</p><p>Inventory Data是一个序列化对象</p><figure class="note-figure"><img src="/images/onenote/1c5d95159c78ab8c039ba931e67acd0a9a9cd884c2dd469c7d20e66490cfc4e8.png" alt="创建背包数据库 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>Item Data</p><figure class="note-figure"><img src="/images/onenote/f167862dcd1e2363bd76648d51e8cee3c3147211dd9c91e3f198ea3b178b70cb.png" alt="创建背包数据库 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>Inventory Data中包含Item Data</p><p>Inventory Data和Container一 一对应</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-d773ddbe6bb5/">← 装备武器</a><a href="/games/">系列目录</a><a href="/notes/note-3e1fe9ebb134/">重点——让数据库中的物品在UI中显示 →</a></div></nav>
