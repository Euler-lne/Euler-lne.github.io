---
title: "Robbie｜悬挂"
permalink: "notes/note-ea62aa5b9ee1/"
date: "2023-01-17T03:51:45.726Z"
updated: "2023-01-17T03:51:45.726Z"
description: "Robbie学习笔记：悬挂。"
categories: ["游戏开发","Unity","Robbie"]
tags: ["Unity","Robbie"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Robbie"
note_series_order: 6
---

<div class="note-lead"><span class="note-eyebrow">Unity / Robbie</span><p>Robbie学习笔记：悬挂。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>黄色没有撞到，红色撞到</p><figure class="note-figure"><img src="/images/onenote/d4d5916e72e832d7bef34a93c959fc40021869bb0a3ebf8201da76c9663638e4.png" alt="悬挂 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>注意2</p><p>射线碰撞的条件是，只有在射线起点以外的图层射线碰撞到才返回</p><figure class="note-figure"><img src="/images/onenote/95db766c474a46340982c90705e8cba675830107b310ad38271cee0f3622da3b.png" alt="悬挂 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e982dd41c6d2da783be3fa45d6a665b0a88aecb47c5ecf005f94bac3045f7c70.png" alt="悬挂 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>由于下蹲时GetButton所以增加一个参数来获取单次按下下蹲，这样可以防止出现意外</p><figure class="note-figure"><img src="/images/onenote/0a0c690ae6e27abf047e080ae35cd44eec3fde1e554f79612680c342fa383e21.png" alt="悬挂 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4b205f281288a5d70674c789280fa18c4c601cf92414dfb783f27341a2f7f803.png" alt="悬挂 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>注意设置为假的条件</p><p>下蹲跳跃有BUG</p><p>改：</p><figure class="note-figure"><img src="/images/onenote/f49ff1c787b476aa236bbfd963904d407c4ddc0efd537441d52e45fa68b8f7f7.png" alt="悬挂 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Robbie</strong><div><a href="/notes/note-647b9594ed27/">← 射线</a><a href="/games/">系列目录</a><a href="/notes/note-4aec7bb73996/">摄像机 →</a></div></nav>
