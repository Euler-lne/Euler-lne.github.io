---
title: "小狐狸｜灯光和视觉差"
permalink: "notes/note-f7da53e2e043/"
date: "2023-01-16T05:40:30.96Z"
updated: "2023-01-16T05:40:30.96Z"
description: "小狐狸学习笔记：灯光和视觉差。"
categories: ["游戏开发","Unity","小狐狸"]
tags: ["Unity","小狐狸"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "小狐狸"
note_series_order: 10
---

<div class="note-lead"><span class="note-eyebrow">Unity / 小狐狸</span><p>小狐狸学习笔记：灯光和视觉差。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>要用灯光首先要把场景变暗</p><figure class="note-figure"><img src="/images/onenote/a491e9b2ee1d3e5173ea3003a2f149d24cbee1e4fb3fe158e18c63b76efb15bb.png" alt="灯光和视觉差 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>这个可以让场景变暗这个一般用于角色上</p><p>场景可以用原始的</p><figure class="note-figure"><img src="/images/onenote/9a807ac4fde09993de0293264cf2f894aa57853f3d791d61ec16b04f874cbb19.png" alt="灯光和视觉差 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>之后就添加光</p><p>注意光的Z轴</p><p>视觉差：</p><p>背景&gt;近景</p><p>让背景、近景随着照相机移动</p><figure class="note-figure"><img src="/images/onenote/b5324d8ae3ac791f5b118504f39f2cf593cdabf39b45f608efdd0906716f94fb.png" alt="灯光和视觉差 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/64f2fa7fedd70a0a004b3b46d9d9e4d75ae6a19d2ba651d1c1cab49c66a3a217.png" alt="灯光和视觉差 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>rate为1相当于没有动,rate&gt;0</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>小狐狸</strong><div><a href="/notes/note-15afe79a66d3/">← 场景管理</a><a href="/games/">系列目录</a><a href="/notes/note-85fbefdab75b/">Menu和游戏暂停 →</a></div></nav>
