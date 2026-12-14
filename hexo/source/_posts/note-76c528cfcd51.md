---
title: "Robbie｜Game Manager"
permalink: "notes/note-76c528cfcd51/"
date: "2023-01-17T11:00:42.221Z"
updated: "2023-01-17T11:00:42.221Z"
description: "Robbie学习笔记：Game Manager。"
categories: ["游戏开发","Unity","Robbie"]
tags: ["Unity","Robbie"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Robbie"
note_series_order: 13
---

<div class="note-lead"><span class="note-eyebrow">Unity / Robbie</span><p>Robbie学习笔记：Game Manager。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>更改Audio Manager：</p><p>重点：</p><p>由于死亡之后会重复添加项目，导致声音越来越大；</p><p>更改：</p><figure class="note-figure"><img src="/images/onenote/da9d41bcd48fbbb1a4a5410197d7f521cafe7fe20ef4c2f6903abbfbabe20771.png" alt="Game Manager · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>建立脚本Game Manager</p><p>建立游戏物体Game Manager</p><p>脚本拖拽到物体上</p><p>代码：</p><p>1.玩家死亡：</p><figure class="note-figure"><img src="/images/onenote/3aad7cf681d828fc8a9b508f0ef29644400b55e69e955ac70dc1f946f2809f1c.png" alt="Game Manager · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>加载场景效果：</p><p>代码：</p><figure class="note-figure"><img src="/images/onenote/fb9b9b12d85638a3e54b64225a80d60e7d006c0c19b2185f5225b547f387ecca.png" alt="Game Manager · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>Game Manager</p><figure class="note-figure"><img src="/images/onenote/3d942da1bb18f2d6db6af428e19e3f6cc2b16d291dbb3f7eda2c6ee0a7c9ea8f.png" alt="Game Manager · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>SceneFader</p><figure class="note-figure"><img src="/images/onenote/4214201826a920a8be9d73971b8cfe24bc299f31dcb4cab27be3c5eb7c63dbc4.png" alt="Game Manager · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>下一步：统计收集的宝珠：</p><p>使用链表</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Robbie</strong><div><a href="/notes/note-741357254fd9/">← 视觉效果</a><a href="/games/">系列目录</a><a href="/notes/note-61ad84326f4c/">UI Manager →</a></div></nav>
