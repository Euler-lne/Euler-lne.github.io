---
title: "unity｜Physic 2D"
permalink: "notes/note-d6cce023c034/"
date: "2024-01-27T06:58:04.204Z"
updated: "2024-01-27T06:58:04.204Z"
description: "unity学习笔记：Physic 2D。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 34
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：Physic 2D。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>&nbsp;Physics2D&nbsp; 是 Unity 引擎中用于处理2D物理的类。它提供了许多功能和方法，用于模拟和处理2D空间中的物理效果。以下是一些 &nbsp;Physics2D&nbsp; 的主要用途：</p><p><strong>碰撞检测（Collision Detection）：</strong></p><p>&nbsp;Physics2D&nbsp; 允许你检测两个2D物体是否相交，是否发生碰撞。这是游戏开发中非常常见的需求，例如检测玩家与敌人之间的碰撞，或者检测子弹是否击中目标。</p><p><strong>射线检测（Raycasting）：</strong></p><p>你可以使用射线投射来检测物体之间的碰撞，查找射线路径上的碰撞点。这在许多游戏中用于实现射击、照明效果等。</p><p><strong>物理模拟：</strong></p><p>&nbsp;Physics2D&nbsp; 提供了对刚体、碰撞体等物理对象的模拟和控制。你可以施加力、添加速度，模拟物体之间的物理关系，如重力、摩擦力等。</p><p><strong>触发器检测（Trigger Detection）：</strong></p><p>你可以设置某些碰撞体为触发器（Trigger），使其在与其他碰撞体接触时触发特定的事件，而不是物体之间的物理响应。</p><p><strong>2D约束和关节：</strong></p><p>&nbsp;Physics2D&nbsp; 允许你在2D空间中创建关节（Joint）和约束（Constraint），以模拟物体之间的连接关系，如铰链、滑轮等。</p><p><strong>梯度系统：</strong></p><p>通过梯度系统，你可以在2D环境中创建高度场或斜坡，使物体在斜坡上滑动，模拟倾斜地形的效果。</p><p>总体而言，&nbsp;Physics2D&nbsp; 提供了一套强大的工具，使开发者能够更容易地处理2D物理效果，创造出更真实和有趣的游戏体验。在创建2D游戏时，使用 &nbsp;Physics2D&nbsp; 可以帮助你轻松实现各种物理效果，而无需从头开始编写物理模拟的算法。</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-cc8c5cfc7d3f/">← Particle System（粒子系统）</a><a href="/games/">系列目录</a><a href="/notes/note-2278a118c71c/">场景切换 →</a></div></nav>
