---
title: "3D RPG 进阶｜拖拽到其他地方"
permalink: "notes/note-e53581fce6b3/"
date: "2023-02-08T04:41:57.618Z"
updated: "2023-02-08T04:41:57.618Z"
description: "3D RPG 进阶学习笔记：拖拽到其他地方。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 8
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：拖拽到其他地方。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/10a0593f7f3444e15fcfaea3d4649f987eb4d9aa8ed5370d656d602de3568288.png" alt="拖拽到其他地方 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>装备武器：</p><figure class="note-figure"><img src="/images/onenote/62a19453dbc674af76f99b77c9565a4358a7832271bc4e5b05e60316d4afeae9.png" alt="拖拽到其他地方 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4af57be27e01e0b70653f67a5206e80b52031adaa2f12b3959259869604282cc.png" alt="拖拽到其他地方 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>大BUG</p><figure class="note-figure"><img src="/images/onenote/29b68540ed288c03c179788590ce966d6ab3e4a5db64ae9d4cc0f75d5574c3c7.png" alt="拖拽到其他地方 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>原因是因为玩家在一开始的时候是被取消的，所以PlayerStates这个变量为null，从而加载的时候会出现BUG</p><p>如果熊主菜单进入游戏就不会出现这个问题</p><figure class="note-figure"><img src="/images/onenote/f6d826375529b001e099ff43d94a94d9b42e9f3bb832fcaef37efef2fd06498f.png" alt="拖拽到其他地方 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-b973a8337a5c/">← 重点—拖拽—物品交换</a><a href="/games/">系列目录</a><a href="/notes/note-a940bedca422/">可使用的物品 →</a></div></nav>
