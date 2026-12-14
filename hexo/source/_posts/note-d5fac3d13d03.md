---
title: "3D RPG 进阶｜实现拖拽"
permalink: "notes/note-d5fac3d13d03/"
date: "2023-02-07T11:25:09.664Z"
updated: "2023-02-07T11:25:09.664Z"
description: "3D RPG 进阶学习笔记：实现拖拽。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 6
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：实现拖拽。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>设置快捷栏和信息板的UI</p><figure class="note-figure"><img src="/images/onenote/c09154660c199ee54d00fa719d521ad7b4fc1b61c8f55fc19c7d6aa0c1fdedde.png" alt="实现拖拽 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/bc5eb168ce42850598fbdd04f0ff26523bc9fdefde0d0306867b831ff806dd4f.png" alt="实现拖拽 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>接口实现</p><p>解决遮挡问题，用一个图层来解决</p><figure class="note-figure"><img src="/images/onenote/5e7096ab60714768b949a96ca51f26a88dce2f61d3f33974657cad63f98a3f4d.png" alt="实现拖拽 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/31342efa316aff923b759eabe2916efa904779dc812e9a83d7c066e8a81a7c82.png" alt="实现拖拽 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>Manager中设置一个Drag Canvas方便其他脚本使用</p><figure class="note-figure"><img src="/images/onenote/fa759653e071984851ad60b941d7b27854ddf290c58cab01bbb270ef15efe808.png" alt="实现拖拽 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>将拖拽的物体的父级设置为Drag Canvas这样就不会出现遮挡</p><figure class="note-figure"><img src="/images/onenote/efbb340664417d24331f943d8507e73ddf260ad347b6e4b44e7dffec13d83f06.png" alt="实现拖拽 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-3e1fe9ebb134/">← 重点——让数据库中的物品在UI中显示</a><a href="/games/">系列目录</a><a href="/notes/note-b973a8337a5c/">重点—拖拽—物品交换 →</a></div></nav>
