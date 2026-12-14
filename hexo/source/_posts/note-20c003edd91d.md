---
title: "3D RPG 基础｜动画设计"
permalink: "notes/note-20c003edd91d/"
date: "2023-01-19T09:00:58.883Z"
updated: "2023-01-19T09:00:58.883Z"
description: "使用 Blend Tree 混合三个动作，通过浮点参数控制过渡。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 7
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>使用 Blend Tree 混合三个动作，通过浮点参数控制过渡。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

这篇记录角色动作混合的基础设置。项目使用 Blend Tree，把多个动作放在同一个混合结构里，由参数决定当前动作的权重。

## 建立混合树

在 Animator 中创建 Blend Tree，进入后选择控制混合的浮点参数。原笔记记录了重新整理参数、添加三个 Motion 的过程。

三个动作应该围绕同一种控制量组织。例如，只有明确参数表示什么，后续的阈值才有意义。原文没有保留这三个动作的名称，因此这里不推定具体动作内容。

## 手动调整阈值

原项目关闭自动阈值计算，再手动调整各个动作对应的位置。调整后应缓慢改变参数，观察过渡是否平滑，以及动作是否在预期区间出现。

阈值不是越接近越好。它需要与参数范围、动作本身的节奏以及角色实际运动相匹配；具体数值待原图补齐后复核。

## 完整图文与操作记录

<div class="onenote-article"><section><p>右键创建Blend Tree</p><figure class="note-figure"><img src="/images/onenote/747382840cfd3d7e84485470e7a29f1d0e04cc18cc692b54b89fb8da0335fd63.png" alt="动画设计 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>删除原有的参数</p><figure class="note-figure"><img src="/images/onenote/b2f48f67c5a0b62cfc3be019544529b934a594b34087f5ba7309e492973954b7.png" alt="动画设计 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>创建一个float参数</p><figure class="note-figure"><img src="/images/onenote/71413996ac28d01c2518a26853f2810269aac599fa84fa597747d7b64e6a377d.png" alt="动画设计 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>添加Motion三个</p><figure class="note-figure"><img src="/images/onenote/e59980189a89fdca52fdcb3bf424807efabb34120d3200b7536ab644102429b8.png" alt="动画设计 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>取消勾选可以自己调节阈值</p><figure class="note-figure"><img src="/images/onenote/03d211fcada78702187c11a3532b3732893847872090d55dc387e3bd8701e5b1.png" alt="动画设计 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/6c2fb65b0cf4ee5d14def587d02f3476fd5d842859bb64f2ed0e41dcbf48eb4d.png" alt="动画设计 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/a810b785f3a896423a8007c72c5e6886caff0df7eaa1d49db5dc0ef6e6f73cd4.png" alt="动画设计 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-95819c4e6251/">← 镜头跟随</a><a href="/games/">系列目录</a><a href="/notes/note-6ee7e21155d9/">角色遮挡轮廓与鼠标射线遮挡 →</a></div></nav>
