---
title: "3D RPG 进阶｜根据任务状态切换 NPC 对话"
permalink: "notes/note-d7d17f1778cb/"
date: "2023-02-26T08:28:35.377Z"
updated: "2023-02-26T08:28:35.377Z"
description: "由任务状态决定 NPC 对话，并在角色离开时关闭界面。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 26
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>由任务状态决定 NPC 对话，并在角色离开时关闭界面。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务进行到不同阶段，NPC 需要说不同的话。原项目通过任务状态、对话数据和场景交互组件共同决定当前显示内容。

## 用 QuestGiver 连接 NPC 与任务

原笔记创建 QuestGiver 并挂载到 NPC 上。它根据任务进展选择对话入口，让任务相关判断有明确的归属，而不是散落在每个 UI 按钮中。

## 为流程准备对话数据

项目使用多份 Dialogue Data 表达任务流程中的不同对话，并在 DialogueData_SO 中判断当前对话是否关联任务。

整理数据时，应让未接受、进行中、可完成与已完成等实际项目状态有对应内容。原文没有列出全部枚举和条件，因此这里不补造字段与状态值。

## 关闭已失效的对话界面

角色离开交互范围时，原项目通过 OnTriggerExit 通知 DialogueController 关闭界面。关闭后也要检查当前对话引用，避免角色已经离开，旧界面仍然允许执行任务操作。

奖励领取属于后续提交逻辑，需要与对话显示分开验证。

## 完整图文与操作记录

<div class="onenote-article"><section><p>第一、创建QuestGiver实现根据任务状态切换NPC对话信息。挂载到NPC上</p><p>第二、创建多个Dialogue Data编写整个任务流程对话</p><p>在Dialogue Data_SO 中检测这次对话有没有任务</p><figure class="note-figure"><img src="/images/onenote/d5971c0ccd46e4efd25fec62f03a00737e9e34247eb092943926af996db8b392.png" alt="根据任务状态切换 NPC 对话 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>第三、Dialogue Controller中添加OnTriggerExit人物脱离对话的时候关闭</p><figure class="note-figure"><img src="/images/onenote/2034bac8f498d1931200d918dbc1fc72aed81dd598a4a7edfa7c7c9b88b19750.png" alt="根据任务状态切换 NPC 对话 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>接受奖励</p><figure class="note-figure"><img src="/images/onenote/9471dab2ca7f58ac21fe0931ef14f576f724636674df083fcbad3aac99ac5965.png" alt="根据任务状态切换 NPC 对话 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-cd65f6417c88/">← 接受任务时检查任务物品</a><a href="/games/">系列目录</a><a href="/notes/note-abb3759cf0a0/">提交任务与领取奖励 →</a></div></nav>
