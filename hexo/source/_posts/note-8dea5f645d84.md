---
title: "3D RPG 基础｜打包重点"
permalink: "notes/note-8dea5f645d84/"
date: "2023-02-05T15:53:12.383Z"
updated: "2023-02-05T15:53:12.383Z"
description: "区分后端选择、实际性能验证与测试数据清理。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 27
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>区分后端选择、实际性能验证与测试数据清理。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

原笔记记录了项目打包时的设置，以及测试前清理本地数据的操作。截图尚未取得，因此不能仅凭“选择这个”确定当时选择的是哪一项。

## 不把后端选择写成固定结论

脚本后端、目标平台、优化配置与资源内容，都可能影响构建体积和运行表现。原文中“性能更好、体积更小”的判断，需要结合实际选择与测量条件，不能直接写成普遍结论。

代码保护同样需要限定语境。后端差异不能等同于绝对防止反编译；本文先保留待核查问题，等原图恢复后再补充项目当时的具体选择。

## 清理测试数据后重走流程

已有测试数据可能让首次运行流程看起来正常，也可能遮住初始化问题。原项目记录了清除 PlayerPrefs 的操作，测试时应明确自己清理的是哪一份开发数据。

清理之后再检查新游戏、继续游戏和退出重进，才能确认打包结果没有依赖编辑器里残留的设置。本文只记录检查流程，没有实际执行任何数据删除。

参考：[PlayerPrefs 文档](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/PlayerPrefs.html)。

## 完整图文与操作记录

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/d692ce09310006a4b677495b467a2c7b3609388166a7a6b00283b63b8f3ea063.png" alt="打包重点 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/7bbc268ecdc8af7c3a0a71b1b315b6bbf5d68b4c10f5a0c11d136a9419e990a9.png" alt="打包重点 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>选择这个打包有更好的性能，减小游戏尺寸，Mono可以通过反编译来获取代码</p><p>保护性比较高</p><figure class="note-figure"><img src="/images/onenote/33a207b2f98af22d87d62762098ac03c1d854eb72447bc5ef59db396e8307508.png" alt="打包重点 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><h2>清除游戏测试缓存</h2><p>Edit-&gt;Clear All PlayerPrefs</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-7900af5cfe6f/">← Timeline 过场动画与场景淡入淡出</a><a href="/games/">系列目录</a></div></nav>
