---
title: "3D RPG 基础｜传送门"
permalink: "notes/note-f798bfcd68b6/"
date: "2023-02-04T14:00:55Z"
updated: "2023-02-04T14:00:55Z"
description: "从碰撞选择、场景管理、事件清理与摄像机绑定排查传送问题。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 23
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>从碰撞选择、场景管理、事件清理与摄像机绑定排查传送问题。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

传送门不仅是切换场景的按钮。进入新场景后，输入、角色和摄像机仍要重新连接，原笔记正是围绕这些衔接问题展开。

## 不让传送门挡住地面点击

原项目通过射线选择地面，但传送门的碰撞体可能先被命中，导致角色无法靠近。排查时应检查碰撞体大小与射线过滤规则，而不是只调整传送门的视觉效果。

## 确认场景与管理器准备就绪

目标场景需要进入构建所用的场景配置。切换后，还要确认 SceneController 等必要管理器存在，并明确哪些对象被保留、哪些对象会重新生成。

原笔记中一次传送失败与缺少 SceneController 有关，这属于该项目的依赖关系，不应扩展成引擎强制要求所有项目都使用同名类。

## 清理旧订阅，绑定新对象

旧角色消失前，应取消之前注册的事件。否则再次进入场景时，旧回调可能仍被保留，或者同一行为被重复订阅。

摄像机也需要重新取得当前角色的跟随目标。返回旧场景后失去跟随时，应检查相机引用，而不是默认场景切换会自动恢复绑定。

最后检查单例数量，确保场景中没有重复的管理器实例。

## 完整图文与操作记录

<div class="onenote-article"><section><p>创建Shader Graph，见剔除遮挡</p><figure class="note-figure"><img src="/images/onenote/01ff55b6eb451c67616c81e132699881324e7925cebc895e9f13c0a47f21ddfe.png" alt="传送门 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/3962a2730a03e165ef376d690eeabdf5991a88b28c2f55aea0427565fdb8a553.png" alt="传送门 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/9475fddabfad6ed33fc04e88fd915c450ad3bc946f89b36405d8b27c01758837.png" alt="传送门 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><section><p>传送门的碰撞体遮挡了地面的碰撞体，导致玩家不可以接近</p><p>改变鼠标，碰撞体的大小</p><p>不同场景传送</p><p>不同场景的游戏对象不互通、场景放到Build Setting中</p><figure class="note-figure"><img src="/images/onenote/b7f3a36092dc2582e353a7dca5f39a7ea1c61b0259012469bf0c150ffd61bb9a.png" alt="传送门 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/3f5d7e8443f2ec6e12db37ba4d62001d946d16b1240baa96d3cbcd06674e4c3e.png" alt="传送门 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/ea1cb4445130e48065ecd04f1dd1b423363af632694573ef2f72f5480eaf50c1.png" alt="传送门 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/56e8c82b079a1f69a2e41e53f1211810031d37c9219774d449649e127f5211be.png" alt="传送门 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><section><p>失败</p><p>原因没有manager，最主要的是没有Scene Controller</p><figure class="note-figure"><img src="/images/onenote/1e7421edbdaf71aa045c49eebe4afdb78e75e8f6e9c98ebc7ddbff98dab7304d.png" alt="传送门 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>去到新的场景中点击报错，订阅方法重复+=订阅会一直记住这个订阅，上一个角色消失的时候要取消订阅</p><p>订阅的方法人物消失之后要取消订阅</p><figure class="note-figure"><img src="/images/onenote/0be6edb9a18f627c25c261fc6d86c50cffd0fd8123e1c82e41cffc04c7262771.png" alt="传送门 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/1e45d710ccf11a77b4c47dac288e5d24bcbe69f944fc5f4805580e7abd8c7bd0.png" alt="传送门 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><section><p>返回第一个场景摄像机跟随就没有了</p><p>解决</p><p>用代码来告诉谁相机要跟随谁</p><p>在GameManager中生成一个对应的摄像机类型</p><figure class="note-figure"><img src="/images/onenote/3ff6e73dc870ce79799ca02964b0be0a20f2da7dfb8adbb0ca1218c06f6a343d.png" alt="传送门 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/b1e90765dd54a1a24593e860ff696e5c0589055074b7d82a7fb2d59f83482ebf.png" alt="传送门 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure><figure class="note-figure"><img src="/images/onenote/b3315d7ff8215db32339c25c06af5515055ef80bd84f0b67c530ed155d5d1d32.png" alt="传送门 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p><p></p></section><section></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p></p></section><section><p>之前一直报错的原因，单例生成了多个</p><figure class="note-figure"><img src="/images/onenote/86826dbb62d72d9d4d900f096c7a05cff4df9af8a095aa285751dd37468768bb.png" alt="传送门 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-67085c58220a/">← 升级</a><a href="/games/">系列目录</a><a href="/notes/note-e6dce7759e32/">保存游戏数据 →</a></div></nav>
