---
title: "Robbie｜音效"
permalink: "notes/note-86d0adafd99d/"
date: "2023-01-17T06:45:24.813Z"
updated: "2023-01-17T06:45:24.813Z"
description: "Robbie学习笔记：音效。"
categories: ["游戏开发","Unity","Robbie"]
tags: ["Unity","Robbie"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Robbie"
note_series_order: 10
---

<div class="note-lead"><span class="note-eyebrow">Unity / Robbie</span><p>Robbie学习笔记：音效。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section class="note-corrections"><h2>内容核对与修正</h2><p>背景音乐和交互音效可以分配不同 AudioSource，便于分别调节音量与停止播放；不要仅凭 static 判断数据不可变。</p><p>核对依据：<a href="https://docs.unity3d.com/2022.3/Documentation/ScriptReference/AudioSource.PlayOneShot.html" rel="noopener noreferrer">官方文档 1</a>、<a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/static" rel="noopener noreferrer">官方文档 2</a>。</p></section><section><p>Audio Clip通过AudioSource播放</p><p>AudioSource 的 clip 配合 Play 管理当前片段；PlayOneShot 可以叠加播放短音效，不会因为同一 AudioSource 已在播放就自动取消原声音。</p><p>用了一个单例</p><p>这样其他脚本就可以直接通过类名来访问公有的方法和变量</p><figure class="note-figure"><img src="/images/onenote/b79c3da654c3cb040376117ea2525e89779df09997577bcda2c93e38420affc2.png" alt="音效 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/58aba4f13e2a1ec8bd49ac1d140f63327db0dfd0f5fc420312c8e5645b4c5efa.png" alt="音效 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>static 表示成员属于类型并由实例共享，不表示只读，也不能防止外部修改。是否可访问由访问修饰符决定；是否允许重新赋值还要结合 readonly 等约束。</p><figure class="note-figure"><img src="/images/onenote/38f4d8979b629cf82297471a54a439a91ccdb39db67f9107da452562dbe61386.png" alt="音效 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/6079095ed8bd27a29178fcb2de063b8eae73b43efebe97e0e8262669a97dcb7b.png" alt="音效 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/3ee55b32aa56e4c3280653e8a11c1048e225e00557edacf73c1ff3447246c04d.png" alt="音效 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>背景音乐</p><figure class="note-figure"><img src="/images/onenote/da3b90c334b2326d3279103b2f179334fa51f6573e19804de974444419fd15b2.png" alt="音效 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Robbie</strong><div><a href="/notes/note-6534bf80ad43/">← 动画</a><a href="/games/">系列目录</a><a href="/notes/note-33aecd1e1660/">尖刺 →</a></div></nav>
