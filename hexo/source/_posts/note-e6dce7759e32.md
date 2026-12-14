---
title: "3D RPG 基础｜保存游戏数据"
permalink: "notes/note-e6dce7759e32/"
date: "2023-02-05T06:38:41.335Z"
updated: "2023-02-05T06:38:41.335Z"
description: "区分本地偏好设置、平台存储位置与游戏进度存档。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 24
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>区分本地偏好设置、平台存储位置与游戏进度存档。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

原页的文字只记录了“保存的数据在注册表中”。这条观察需要限定使用方式和运行平台，不能扩展为 Unity 的所有存档都保存在注册表中。

## 注册表对应什么场景

如果项目使用 PlayerPrefs，在 Windows 平台上可以在注册表中找到对应数据。macOS、Android 和 WebGL 等平台使用不同的底层存储方式。

因此排查“存档在哪里”时，应先确认项目使用哪个保存接口，再确认当前运行平台，最后查找对应位置。

## 区分少量设置与完整存档

PlayerPrefs 提供字符串、整数和浮点数的存取。角色属性、背包、任务和世界状态是否使用它保存，需要查看实际项目代码，不能根据“有数据落盘”就认定完整存档流程已经实现。

原图尚未取得，所以这一篇先整理平台相关概念；原项目的键名、保存入口、加载流程和异常处理，仍待补齐。

参考：[Unity PlayerPrefs 文档](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/PlayerPrefs.html)。

## 完整图文与操作记录

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/1d4452a9e3e2ab9a541eba8533a03aead6d79e4fd4c59300d142748a3fee74b3.png" alt="保存游戏数据 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/3c7cccec5e18ad6328ed474cc7a04c53647f8c1226c63680769f663526aeed13.png" alt="保存游戏数据 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure></section><section><p></p></section><section><p></p></section><section><p></p></section><figure class="note-figure"><img src="/images/onenote/fe48271c3477b35c5df5715f99b342d75687bb2543893f921068a18dfab8b4aa.png" alt="保存游戏数据 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><section><p>保存的数据在注册表中</p><figure class="note-figure"><img src="/images/onenote/819c27bb29ed834932f4455baafc214dc3e2186fc067d2fea0f0b97d609ccd62.png" alt="保存游戏数据 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-f798bfcd68b6/">← 传送门</a><a href="/games/">系列目录</a><a href="/notes/note-8a024710e8d9/">主菜单 →</a></div></nav>
