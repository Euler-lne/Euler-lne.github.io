---
title: "3D RPG 进阶｜点击任务名称显示详情"
permalink: "notes/note-d2581c39edf5/"
date: "2023-02-26T05:28:29.57Z"
updated: "2023-02-26T05:28:29.57Z"
description: "让任务名称按钮选中数据，再由 QuestUI 刷新详情与需求。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 22
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>让任务名称按钮选中数据，再由 QuestUI 刷新详情与需求。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务列表与详情区域需要通过当前选中的任务连接起来。原项目按“按钮发出选择—窗口接收数据—各个区域刷新”的顺序组织流程。

## 生成正确的任务名称按钮

列表中的每个按钮显示对应任务的名称，并保存它所代表的任务。绑定时要确认按钮与数据一一对应，避免多个按钮都引用循环中的同一个结果。

## 从统一入口更新详情

点击按钮后，把选中的任务交给 QuestUI，再更新描述、需求和奖励。这样可以把选择行为与具体显示组件分开，减少各区域之间直接相互调用。

## 最后检查布局尺寸

原笔记遇到了内容布局冲突，并调整 Quest Content 对子项高度的控制。此类选项需要结合子项的布局组件与文本尺寸判断，不能把某一个勾选当作所有重叠问题的通用修复。

测试时连续切换长描述、短描述和不同需求数量的任务，确认旧内容没有残留，新内容也没有被裁切。

## 完整图文与操作记录

<div class="onenote-article"><section><p>第一、按照逻辑去写每一个需要的函数方法</p><p>第二、设置任务按钮显示对应任务名字</p><p>第三、实现点击名字按钮能和显示任务详情以及任务需求</p><p>第四、调整UI布局</p><p>按钮的加入方法</p><figure class="note-figure"><img src="/images/onenote/82830bc6109317a0728d50c1393f929ea837022222ced2138790533dd87d5d23.png" alt="点击任务名称显示详情 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>逐层调用</p><p>Quest UI-&gt; 每一个小的部件</p><figure class="note-figure"><img src="/images/onenote/2c768e0552dc8912f6b8991dfcb0b1d3b716ddbe90773e7613e102d4410f53f4.png" alt="点击任务名称显示详情 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>冲突，强制布局</p><figure class="note-figure"><img src="/images/onenote/5d9134be01d88ce11b4dc7752d8a6f803a1b248c856d067d3d53e0d457607444.png" alt="点击任务名称显示详情 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>在Quest Content 中 Control Child Size 勾选 Height</p><figure class="note-figure"><img src="/images/onenote/4c9c8268e776db4b8b66585b0f28a767b479235aaa8d30f926ac0a51dace6166.png" alt="点击任务名称显示详情 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c97f6f61e3686ea9fbabec37ba2e4a01e5dcbe90c68e3b9351f95b0f2c171143.png" alt="点击任务名称显示详情 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/1a9b3d4583d1e5bfe6dc932cb7f635baf923135f9ed7f3a9acba67041471b4c9.png" alt="点击任务名称显示详情 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-c6b628390ea9/">← 任务界面的组件引用与绑定</a><a href="/games/">系列目录</a><a href="/notes/note-74bc5abf63f6/">奖励物品的显示 →</a></div></nav>
