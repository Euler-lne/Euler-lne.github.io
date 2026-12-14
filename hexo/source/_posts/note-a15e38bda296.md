---
title: "Robbie｜为游戏物体添加碰撞器"
permalink: "notes/note-a15e38bda296/"
date: "2023-01-16T11:49:21.356Z"
updated: "2023-01-16T11:49:21.356Z"
description: "Robbie学习笔记：为游戏物体添加碰撞器。"
categories: ["游戏开发","Unity","Robbie"]
tags: ["Unity","Robbie"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Robbie"
note_series_order: 2
---

<div class="note-lead"><span class="note-eyebrow">Unity / Robbie</span><p>Robbie学习笔记：为游戏物体添加碰撞器。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section class="note-corrections"><h2>内容核对与修正</h2><p>连续碰撞检测、插值和物理材质分别解决不同问题，应根据实际运动速度与接触表现逐项设置。</p><p>核对依据：<a href="https://docs.unity3d.com/2022.3/Documentation/Manual/rigidbody-interpolation.html" rel="noopener noreferrer">官方文档 1</a>、<a href="https://docs.unity.cn/Documentation/Manual/Rigidbody2D-Kinematic.html" rel="noopener noreferrer">官方文档 2</a>。</p></section><section><p>把碰撞器合并</p><figure class="note-figure"><img src="/images/onenote/73e0dd2f5c0ab6714859571facee7c587abef33c2c667c905e26b7f94ac03315.png" alt="为游戏物体添加碰撞器 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/ba975d23d2b41b1424fbf2d585149b45349149b510600eddfa484ac0f007d6df.png" alt="为游戏物体添加碰撞器 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>Rigidbody 2D会自动添加</p><p>把Type改成Static</p><figure class="note-figure"><img src="/images/onenote/7a810f7b7bd72c671bfd2f7f7588810a0508b2088d0089bd4acfc088284089e4.png" alt="为游戏物体添加碰撞器 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>或者勾选</p><figure class="note-figure"><img src="/images/onenote/788ae7b806bbe77eb1c84f2d368aa56daefa8cbaa9eec2c6361548a075f81427.png" alt="为游戏物体添加碰撞器 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>角色添加碰撞体</p><figure class="note-figure"><img src="/images/onenote/4a2f07ea2cc8ee7ac7db2b637019fd92741f7c8d5cb4d41ea840dd13618e5234.png" alt="为游戏物体添加碰撞器 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>Continuous 连续碰撞检测用于减少高速运动时漏碰撞的风险，会增加物理计算成本；它不保证任何条件下都不会穿透，也不等同于画面插值。</p><p>Interpolate 用于平滑物理更新之间的显示位置，以减轻可见抖动。它不改变碰撞响应，也不能直接修复陷入地面或撞墙反弹；这些现象还需检查碰撞体、材质和移动代码。</p><figure class="note-figure"><img src="/images/onenote/241669b9e1b5515462711a028541b0f308515577d76988c6fa53be2d1b91fe27.png" alt="为游戏物体添加碰撞器 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>锁定Z轴</p><p>撞到墙上时可以滑下去，要一个Metiral在boxCollider中</p><p>添加新的Layer</p><figure class="note-figure"><img src="/images/onenote/b60e67dc9050063727676b2c916775ac9a9441e51e132c6caeebdc494a74d7a9.png" alt="为游戏物体添加碰撞器 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Robbie</strong><div><a href="/notes/note-33e6b6c9412a/">← 瓦片</a><a href="/games/">系列目录</a><a href="/notes/note-a2904cb4ff11/">代码运动 →</a></div></nav>
