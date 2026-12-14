---
title: "王国之梦｜增加力量"
permalink: "notes/note-6e1ff23a6e43/"
date: "2025-01-21T07:52:35Z"
updated: "2025-01-21T07:52:35Z"
description: "王国之梦学习笔记：增加力量。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 31
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：增加力量。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>创建Strength Effect</p><p>游戏设计，增加力量这个卡牌希望的是重复打出的时候增加回合数，而不是累加力量增效比例，所以在Effect中创建一个int变量用于表示当前这张卡牌会持续的回合数</p><figure class="note-figure"><img src="/images/onenote/060615dd9cfcaee5312b16dd710aa83fc55b9edcb1d5d42f61e8df0042adea30.png" alt="增加力量 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>为了记录这个回合数，在Int Variable中创建了两个Player Strength Round和Enemy Strength Round用来保存当前角色的力量牌要重复的回合数</p><p>ScriptableObject.CreateInstance&lt;IntVariable&gt;()</p><p>设置Buff显示，注意设置每个元素的最小最大显示，这样才可以保证左居中对齐</p><figure class="note-figure"><img src="/images/onenote/e3436cbe85e6dbdeb787c7e11181ef31951658df004ed8a416feae6f6d4d8d9c.png" alt="增加力量 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/f3e7317da6183a04f6ea19c82e6899a82f2319875c892e011d8e2378830ebb2e.png" alt="增加力量 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>否则就会出现宽度默认为Buff Container 除以个数的大小</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-6f81a08a2ed4/">← 回血</a><a href="/games/">系列目录</a><a href="/notes/note-72375c0be429/">抽卡牌 →</a></div></nav>
