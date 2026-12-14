---
title: "3D RPG 进阶｜奖励物品的显示"
permalink: "notes/note-74bc5abf63f6/"
date: "2023-02-26T06:18:50.672Z"
updated: "2023-02-26T06:18:50.672Z"
description: "生成奖励预览、连接提示框，并在切换任务时清理旧界面条目。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 23
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>生成奖励预览、连接提示框，并在切换任务时清理旧界面条目。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务奖励在真正领取之前，需要先让玩家看清楚会得到什么。原项目使用 SetupRewardList 生成奖励列表，再补充鼠标经过时的物品说明。

## 按当前任务生成预览

先取得当前任务的奖励数据，再创建对应的物品显示条目。切换任务时，应该清理上一轮生成的界面对象，避免同一奖励被重复显示。

这里清理的是界面条目，不能误解为删除玩家背包中已经获得的物品。

## 为奖励条目连接提示框

原来的物品提示依赖背包格子，而奖励预览不一定具备相同结构，因此需要把提示所需的数据明确传过去，不能只复制组件就默认它能取得物品。

鼠标离开、窗口关闭或切换任务时，也应关闭旧提示，避免界面已经变化，提示框仍显示上一项物品。

## 用多个任务验证复用

原笔记用多项任务排查奖励重复显示的问题。应连续切换不同任务，检查条目数量、图标、说明与提示内容是否始终对应当前任务。

## 完整图文与操作记录

<div class="onenote-article"><section><p>第一：SetupRewardList方法实现</p><p>第二：创建Show Tooltip实现鼠标滑入显示信息，之前的是Slot上挂载的，所以不可以直接运用</p><figure class="note-figure"><img src="/images/onenote/e10a6844d4d5e72a00600d71bfe68414e346c5277c3672eedf18c24807e0febf.png" alt="奖励物品的显示 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>传输数据，传输Item</p><figure class="note-figure"><img src="/images/onenote/f23d37f5422973297624c597ed9b565f6f2d2ca0b03532b6f0d147e42e773d17.png" alt="奖励物品的显示 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c2bf1adaab287a9f413b6070c24d8d6bfd5bc0474c577cd2fcc025e5cd8a95cb.png" alt="奖励物品的显示 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>关闭tooltip</p><figure class="note-figure"><img src="/images/onenote/918d64971ea9257e3086d57f0524c23ceea26f589534e89d5f3b58a68129b6fb.png" alt="奖励物品的显示 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>第三：创建多个任务并修复创富显示任务奖励的问题</p><p>给出奖励前消除所有奖励</p><figure class="note-figure"><img src="/images/onenote/3c8fa78a0094eb290c0a63ddb141dbb4d0997a0a148bfa3f606ca8411706a0a6.png" alt="奖励物品的显示 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-d2581c39edf5/">← 点击任务名称显示详情</a><a href="/games/">系列目录</a><a href="/notes/note-e3ebb878b38b/">更新任务进度 →</a></div></nav>
