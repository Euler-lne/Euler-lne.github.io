---
title: "3D RPG 进阶｜提交任务与领取奖励"
permalink: "notes/note-abb3759cf0a0/"
date: "2023-02-27T10:50:33.727Z"
updated: "2023-02-27T10:50:33.727Z"
description: "先检查任务条件，再扣除物品、结算奖励并刷新界面。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 27
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>先检查任务条件，再扣除物品、结算奖励并刷新界面。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务奖励涉及背包数据与任务状态，只有界面显示“完成”还不够。原笔记将提交物品、完成任务和界面变化放在同一个流程中排查。

## 检查实际物品数量

InventoryManager 先确认背包中是否满足任务要求，再决定是否允许提交。需要检查的情况包括数量不足、刚好满足和存在多余物品，而不只测试一次成功案例。

## 让提交与奖励保持一致

任务条件满足后，再按规则扣除物品、更新状态并发放奖励。需要避免同一任务被重复结算，或出现已扣物品却没有进入正确状态的问题。

原笔记明确写到其中仍有未解决问题，因此本文只整理操作顺序，不把该版本描述成已经验证完整的奖励系统。

## 最后更新任务界面

任务完成后，需求文字、物品图标与按钮状态需要一起刷新。界面应该反映结算后的数据，而不是先显示成功，再等待其他逻辑追上。

ItemUI 的具体修改和原文中不明确的“负物品”表述，需要取得代码截图后再判断，不能只根据错字推定真实问题。

## 完整图文与操作记录

<div class="onenote-article"><section><p>提交任务减少物品</p><figure class="note-figure"><img src="/images/onenote/c0b7c8b3cc36bf191d5d27830ee1bdc35e500d345fe4ebac0ff06f91ffe58c93.png" alt="提交任务与领取奖励 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>第一、Inventory Manager中添加检查任务物品数量</p><figure class="note-figure"><img src="/images/onenote/4d7563aa14d15c55d1897bf6ccdc6ee659c0df75182aa0166fcf02a4042cb505.png" alt="提交任务与领取奖励 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/0ea6966a920befa622de48eaa96b3631f8aa979ff075110f96576db5590eca04.png" alt="提交任务与领取奖励 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/b2ff6ecefeb0a5d5e52432a8da10f6220fd3fc3bbdc9c8d3a5f009e0eb34866d.png" alt="提交任务与领取奖励 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>这个还是会有问题，懒得更改</p><p>第二、考虑可能出现的所有情况实现上交任务物品完成任务</p><p>第三、ItemUI 调整对任务面板的物品显示问题</p><figure class="note-figure"><img src="/images/onenote/714b381fe28ad4fa3512195a064c6c496553c7eb0f5382b3e1baa79aedf07cbb.png" alt="提交任务与领取奖励 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>第四、实现任务FInish之后任务面板需求的文字改变</p><figure class="note-figure"><img src="/images/onenote/5643826510917ad8b64edddfe0322fed0360d3985c2ca6efa81b48c9de763155.png" alt="提交任务与领取奖励 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/c341d8743dfe868b5abfcf57c514cf4e1272903bee737c5311a14a19e3e4d54e.png" alt="提交任务与领取奖励 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-d7d17f1778cb/">← 根据任务状态切换 NPC 对话</a><a href="/games/">系列目录</a><a href="/notes/note-29de24673e8a/">保存任务数据 →</a></div></nav>
