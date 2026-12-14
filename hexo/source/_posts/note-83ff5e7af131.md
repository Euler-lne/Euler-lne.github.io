---
title: "勇士传说｜受伤动画/死亡"
permalink: "notes/note-83ff5e7af131/"
date: "2023-07-09T04:21:38.568Z"
updated: "2023-07-09T04:21:38.568Z"
description: "勇士传说学习笔记：受伤动画/死亡。"
categories: ["游戏开发","Unity","勇士传说"]
tags: ["Unity","勇士传说"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "勇士传说"
note_series_order: 10
---

<div class="note-lead"><span class="note-eyebrow">Unity / 勇士传说</span><p>勇士传说学习笔记：受伤动画/死亡。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>闪烁或者使用本身的图片</p><figure class="note-figure"><img src="/images/onenote/d3c9a05e160c24322d0f15066d5b76c7e982dff4d5fd782a55a88927ef2a7c26.png" alt="受伤动画/死亡 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>下方的线是权重</p><figure class="note-figure"><img src="/images/onenote/55e4c5b5f26c81c368044f00261b96ce9b19bf28be733b35c21ec0e9de5a4fde.png" alt="受伤动画/死亡 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/21ca6fd3bc4a1c720e79b5e542a94393b64f2003fa0dcbd4da4d279f865f5bc8.png" alt="受伤动画/死亡 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/f3f4055cc519bd04b61cb2e557a7815846908b9de14e6b8bb5758a93518bf3a7.png" alt="受伤动画/死亡 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e7e0156dbac50c50bfd998bf1a667f9d295456f87937ff739eb2a8c3677eddcf.png" alt="受伤动画/死亡 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/513a1b36b36c205a727b80c8e0c8646dd65539b4d5223b52f26238ad6470b25e.png" alt="受伤动画/死亡 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/f2e4b2d1b8fb924571eaa8c757b4a627b816bff3bdcf72734176d48ba3d19dbc.png" alt="受伤动画/死亡 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/2db9bb0aab4b6935c972b8b18fe13406114c3a98c37c10ff69e09e59f768bbec.png" alt="受伤动画/死亡 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>用事件来进行受伤代码的处理，因为受伤后有很多东西需要改变</p><figure class="note-figure"><img src="/images/onenote/94a4cd2794f3c0d1278d3f09df90b2853c1ac911ab8d361d915c2a709503adf2.png" alt="受伤动画/死亡 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e3b2562d149bf5795f1c07b74e5fb2f0e8610222a902009087c87109758438b1.png" alt="受伤动画/死亡 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>添加动画事件将isHurt置为false</p><figure class="note-figure"><img src="/images/onenote/064ca2fd788541dd4f5cd7a96b2f00ba895981035e401c62ced01822307bbb37.png" alt="受伤动画/死亡 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><figure class="note-figure"><img src="/images/onenote/5719ce7cb288e31eebbfb555111c065b5812c9589b5a4a69a833bfb62ae3777d.png" alt="受伤动画/死亡 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure><figure class="note-figure"><img src="/images/onenote/f1eedec13d7e6f529391dcbb001147da5fc51c1eda757ef0498228c94000d652.png" alt="受伤动画/死亡 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><p>死亡</p><figure class="note-figure"><img src="/images/onenote/f4c826523724cda864a380fac1682d13b6e33488b0fa253f1b176edee0cf85c4.png" alt="受伤动画/死亡 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4b4bc0c7c6a05c211314239c58d75606a0ec8d4f91c92092094742a9d0bcc6df.png" alt="受伤动画/死亡 · 原配图 15" loading="lazy" decoding="async"><figcaption>原笔记配图 15</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>勇士传说</strong><div><a href="/notes/note-d42982303b0d/">← 人物属性及伤害计算</a><a href="/games/">系列目录</a><a href="/notes/note-36c35929896d/">三段攻击 →</a></div></nav>
