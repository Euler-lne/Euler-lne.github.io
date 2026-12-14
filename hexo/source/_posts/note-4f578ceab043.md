---
title: "3D RPG 进阶｜接受任务与界面字体检查"
permalink: "notes/note-4f578ceab043/"
date: "2023-02-21T10:45:26.863Z"
updated: "2023-02-21T10:45:26.863Z"
description: "通过 QuestManager 管理已接受任务，再检查跨场景对象与文字清晰度。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 19
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>通过 QuestManager 管理已接受任务，再检查跨场景对象与文字清晰度。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

任务数据定义好后，还需要保存玩家已经接受了哪些任务。原项目用 QuestManager 维护集合，用 QuestTask 表示接到的一项任务。

## 配置与运行任务分开

QuestTask 保存当前任务所需的运行状态，再由管理器统一查找和更新。是否允许其他脚本直接修改这些状态，应由接口设计决定，不能因为字段是 bool 就默认适合公开任意写入。

## 查找对应任务

原文写成了 System.Link，正确命名空间为 System.Linq。使用查询时，要确认筛选条件、是否可能找不到，以及结果对应单个任务还是一组任务。

在对话中选择接受任务后，再创建并加入运行任务，避免同一操作重复添加相同任务。

## 检查持久对象与字体

原项目还记录了跨场景管理器的层级问题。需要保留的对象应按所用接口的要求设置，并检查场景里是否重复生成。

字体模糊属于界面缩放与布局问题，不应靠反复修改任务数据解决。原页没有保留完整修复参数，这部分会结合后续任务界面截图继续核查。

## 完整图文与操作记录

<div class="onenote-article"><section><p>第一、创建QuestManager管理Player接到的任务</p><figure class="note-figure"><img src="/images/onenote/36da290740bcd5276895ac12904e2962614c4d8c24ae6be8534ae3d6d3bc18c6.png" alt="接受任务与界面字体检查 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>第二、创建class QuestTask保管接到的新任务，设置bool值是为了使得所有对象或者脚本都可以得到这些值，也可以更改</p><figure class="note-figure"><img src="/images/onenote/3a8afc26e20a0ab762db76e26912eec93a3578b0c9de27b772674af8246f939b.png" alt="接受任务与界面字体检查 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>添加新的任务</p><figure class="note-figure"><img src="/images/onenote/5036c26729db464ea3956ec955915b93c17f0facfd6a5bfef8726ceadb0ecbe2.png" alt="接受任务与界面字体检查 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>第三、使用System.Link来查找返回tasks列表里面我们指定条件的数据，就是用来查找数据</p><figure class="note-figure"><img src="/images/onenote/33883a770a6d006646310259ba70c7477b840515139b84f296fdf73c3cfb0c91.png" alt="接受任务与界面字体检查 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>返回带找的Task，用于设置变量</p><figure class="note-figure"><img src="/images/onenote/1d7394ead53175741fcb7ac9fdecd3a2677ff805e07913b62a1fc8b504f1e59a.png" alt="接受任务与界面字体检查 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>第四、实现对话选择指定的选项后接受任务</p><figure class="note-figure"><img src="/images/onenote/d6de754d738104126655ec969b64289095a3fb012481852cc52a2f9de680394f.png" alt="接受任务与界面字体检查 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>初始化类，其余变量不用赋值</p><figure class="note-figure"><img src="/images/onenote/7fd1146430f3235f1fb15dabadab3701f19d4d56552ae5810b73eed87231297c.png" alt="接受任务与界面字体检查 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>或者</p><figure class="note-figure"><img src="/images/onenote/fef673cf12009f4c1f47ce1b2d2cc5a59cec92b42d09e285c442b96ec3c4fe8a.png" alt="接受任务与界面字体检查 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>注意：如果需要是Don’t  Destroy 那再Hierarchy窗口中不能是子物体，必须是根物体</p><p>字体会糊，问题见下一节</p><figure class="note-figure"><img src="/images/onenote/5f55a8ff4be26f1dcc8769bdd238e37754b60c4216acfd5ce5ad9183664e0910.png" alt="接受任务与界面字体检查 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>解决办法：</p><figure class="note-figure"><img src="/images/onenote/c959f0b6342636bd019092c7ffff89eb6065ef821bfacc8c96b9cffc1ab22e1e.png" alt="接受任务与界面字体检查 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><figure class="note-figure"><img src="/images/onenote/3db5230aca0bc7294d65ffb4eb4f5a3c09c35a43ecd70cbcc4288c696c387489.png" alt="接受任务与界面字体检查 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e31bf08c6d3df831e870779a07e85711d314e7d2f8ea9ca82d8f926c8fbd4867.png" alt="接受任务与界面字体检查 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-beb9961e6d6e/">← 定义任务数据与目标需求</a><a href="/games/">系列目录</a><a href="/notes/note-2ee0531beb11/">创建任务UI面板 →</a></div></nav>
