---
title: "3D RPG 进阶｜定义任务数据与目标需求"
permalink: "notes/note-beb9961e6d6e/"
date: "2023-02-21T02:23:08.117Z"
updated: "2023-02-21T02:23:08.117Z"
description: "将任务配置、目标需求与对话中的接受入口连接起来。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 18
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>将任务配置、目标需求与对话中的接受入口连接起来。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务系统首先需要一种能够描述目标的数据。原项目从击杀怪物和收集物品两类任务开始，再把接受任务的入口接到对话中。

## 统一目标标识

目标的名称或标识必须与游戏中产生事件的数据一致。若任务里记录的名字与怪物、物品事件使用的名字不同，系统便无法把一次行为对应到正确需求。

原文使用名称建立对应关系，具体字段与是否存在独立 ID，需要等原代码补齐后核查。

## 用需求对象描述完成条件

QuestRequire 用来表示需要追踪的目标。它需要能在项目的数据结构中被正确保存和编辑，再由任务逻辑判断当前进展。

任务的基础配置与玩家当前完成了多少，应明确区分，避免把同一份模板状态直接共享给多个运行任务。

## 在对话中提供接受入口

原笔记在 DialoguePiece 中关联任务，让特定对话可以触发接受行为。对话负责提供入口，任务系统负责维护接受后的状态，两者通过明确的数据引用连接。

## 完整图文与操作记录

<div class="onenote-article"><section><p>第一、创建任务基本变量，任务可以分为两种：击杀杀怪物/收集了多少物品</p><figure class="note-figure"><img src="/images/onenote/41c7f2d8ecb2356cab9cafa52fe8580521546daa0b9ca4bbd14bccdca3628c05.png" alt="定义任务数据与目标需求 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>让怪物的名字保持一致</p><figure class="note-figure"><img src="/images/onenote/9963f08f6f406842a6484f9097dd23741b594f6aaa9b97f673924c8b1ad816a5.png" alt="定义任务数据与目标需求 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>简单的任务</p><figure class="note-figure"><img src="/images/onenote/d16c8a5c12e0b32d556a4c2aeb271ca5d75ac23e85e466372bf48662cdddbee8.png" alt="定义任务数据与目标需求 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>第二、QuestRequire用来追踪我们要完成的任务目标，将其可序列化</p><p>第三、DialoguePiece中加入Quest并设置一个新的对话可以接受任务</p><figure class="note-figure"><img src="/images/onenote/2e1f9561ed32d34519a0c47c04754ec85823b64a1560f070f9d6af0c0363e982.png" alt="定义任务数据与目标需求 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/0795344f6dfae69b184fa8889fd282ab01b65b52c58e0570d0aff93a6835cde2.png" alt="定义任务数据与目标需求 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-75c601a3094f/">← 对话选项与分支跳转</a><a href="/games/">系列目录</a><a href="/notes/note-4f578ceab043/">接受任务与界面字体检查 →</a></div></nav>
