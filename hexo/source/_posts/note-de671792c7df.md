---
title: "3D RPG 进阶｜创建世界地图上的物品"
permalink: "notes/note-de671792c7df/"
date: "2023-02-07T06:42:23.687Z"
updated: "2023-02-07T06:42:23.687Z"
description: "3D RPG 进阶学习笔记：创建世界地图上的物品。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 2
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：创建世界地图上的物品。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>角色捡起物体</p><figure class="note-figure"><img src="/images/onenote/330d4b482faf0683039ae79b458890a42b05a265530051e7ac18b0604cfd99de.png" alt="创建世界地图上的物品 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>为地图上的🗡添加刚体和碰撞体</p><figure class="note-figure"><img src="/images/onenote/4e1b54593988676f6f5b92eb267e0d7eb448f8875d680720978a7a6c86a784f5.png" alt="创建世界地图上的物品 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>写一个物品信息脚本，在对物品本身写一个脚本来执行一些操作</p><figure class="note-figure"><img src="/images/onenote/ae7a7e4a7ad4bec3cffe2c9f36fe8bc3fd82381faddedf9f9af65418b1897d6f.png" alt="创建世界地图上的物品 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/0a506832cfc656c42f4646a03edc066d4167d293d533d02dafc5fadfe6642061.png" alt="创建世界地图上的物品 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/ca7b36c95c8f619f196861be52b7f984356fd810a073b35a22abd8c162d44249.png" alt="创建世界地图上的物品 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>由于这个剑有rigid属性不能直接出现在玩家手上</p><p>所以需要其他的预制件来让玩家获取</p><figure class="note-figure"><img src="/images/onenote/e1a8c5df94e8c6c6b73ad7e88d0ba1dcf0955aa6cdbb9c3f9963389cd9a3e5c0.png" alt="创建世界地图上的物品 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/f1f5a5931fc75ff90deecbdaf0acb67ca4b26493591a44416ad984349c5dbaa7.png" alt="创建世界地图上的物品 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c0d6d7731675abbdd5878b01eccd99f5634aae9f8c170dc126abf012652a41a7.png" alt="创建世界地图上的物品 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c095f74d903c19297b02f9b50cc2f389b1b6936f9602c29bb9a60c7ab23858f9.png" alt="创建世界地图上的物品 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-09b21c68c27f/">← 一、背包的基本UI</a><a href="/games/">系列目录</a><a href="/notes/note-d773ddbe6bb5/">装备武器 →</a></div></nav>
