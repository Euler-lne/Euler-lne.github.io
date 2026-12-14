---
title: "王国之梦｜回血"
permalink: "notes/note-6f81a08a2ed4/"
date: "2025-01-21T07:52:22Z"
updated: "2025-01-21T07:52:22Z"
description: "王国之梦学习笔记：回血。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 30
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：回血。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>创建一个新的Effect，Heal Effect</p><figure class="note-figure"><img src="/images/onenote/0b4a44721dbdeb3c2d48c8d51ff55ec47de611a732fa518a7330760c65f332df.png" alt="回血 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>特效，将buff和debuff拖拽到场景中的时候直接使用</p><figure class="note-figure"><img src="/images/onenote/486a164964d23a89c0c49dd5eb766fb5f33ba807f977733a8812441c67338920.png" alt="回血 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>在Player中添加一个VFX 然后将Buff拖拽到其下方，之后选择默认动画，然后设置为loop</p><figure class="note-figure"><img src="/images/onenote/a7c8d2f61fa69df07cac22e2a5bdb6badac2b49388b0ff0b97625a50f6dff367.png" alt="回血 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>创建一个代码来管理buff 和 debuff</p><p>起名为VFX Controller</p><p>activeInHierarchy</p><figure class="note-figure"><img src="/images/onenote/e19844b53a5ee142d094952c291a7979dbf0cc7d8d0543d9648022b57082e077.png" alt="回血 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/ebe6fbd12d33dfe9161b06040d59c05de4940b8a0bf861939dd1f123c9b94f02.png" alt="回血 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-81389ab82e7a/">← 防御</a><a href="/games/">系列目录</a><a href="/notes/note-6e1ff23a6e43/">增加力量 →</a></div></nav>
