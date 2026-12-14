---
title: "3D RPG 进阶｜更新任务进度"
permalink: "notes/note-e3ebb878b38b/"
date: "2023-02-26T07:37:45.369Z"
updated: "2023-02-26T07:37:45.369Z"
description: "在击杀、拾取与消耗事件发生时，更新对应任务需求。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 24
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>在击杀、拾取与消耗事件发生时，更新对应任务需求。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务进度需要随着玩家行为变化。原项目将敌人死亡、拾取物品和消耗任务物品作为几个主要更新入口。

## 用事件提供变化信息

发生击杀或拾取时，向任务系统传递目标标识与相关数量，再查找匹配的需求。这样不必让任务面板每次自行扫描整个场景。

## 筛选匹配需求后再更新

原笔记使用 LINQ 的 Where 筛选需求。更新前需要确认匹配条件正确，并检查同一种目标是否可能关联多个正在进行的任务。

界面刷新应反映更新后的数据，而不是自己维护一份彼此独立的进度。

## 明确物品消耗对进度的影响

当前持有数量与累计收集数量代表不同规则。若任务要求当前背包里仍然拥有物品，消耗后就需要重新计算；若要求的是累计收集，则不能直接套用同一处理。

原项目记录了消耗后更新这一特殊情况，具体判断分支和计数方式需要结合原代码进一步确认。

## 完整图文与操作记录

<div class="onenote-article"><section><p>一、创建函数在敌人死亡和拾取物品时更新任务进度</p><figure class="note-figure"><img src="/images/onenote/e920dc39f3c88e6238fbf9e510f621e3fed7d9087bf60be072f3aa4dbe53d6f3.png" alt="更新任务进度 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/9f4ff7b913c61c1e96044c0f956a2c4f8995a0927f50e1a293d995feccb31b7a.png" alt="更新任务进度 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/873f5910e70bbf2f15a6bfaacc7139ec2d2abb4f6269f35e870eb5c1e98c7ccb.png" alt="更新任务进度 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/2f206244273c025d264bf54872668941b9719f88c796d9cb2b67261c72228456.png" alt="更新任务进度 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>二、使用Linq语句中的Where找到匹配的任务需求并检查是否满足</p><p>三、修改特殊情况使用任务物品消耗后更新进度</p><figure class="note-figure"><img src="/images/onenote/c1efe5f95cab89e1c55ab58a5525852fd2432c544eb7656e60506d3d0a144d4f.png" alt="更新任务进度 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-74bc5abf63f6/">← 奖励物品的显示</a><a href="/games/">系列目录</a><a href="/notes/note-cd65f6417c88/">接受任务时检查任务物品 →</a></div></nav>
