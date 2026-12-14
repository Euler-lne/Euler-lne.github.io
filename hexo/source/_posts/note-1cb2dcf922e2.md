---
title: "3D RPG 基础｜角色移动优化与投掷石头"
permalink: "notes/note-1cb2dcf922e2/"
date: "2023-02-04T05:41:37.068Z"
updated: "2023-02-04T05:41:37.068Z"
description: "协调移动、攻击、受击与投掷，让角色状态切换更一致。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 19
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>协调移动、攻击、受击与投掷，让角色状态切换更一致。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

角色会移动、会攻击之后，接下来要处理的是动作之间的交接。原项目记录了停止距离、受击后继续移动，以及投掷石头时的组件配置。

## 区分移动与攻击的停止距离

普通移动与靠近目标攻击，对停止位置的要求不同。原项目先记录移动时的停止距离，进入攻击时按攻击范围调整，退出攻击后再恢复。

目标体积较大时，距离计算与碰撞形状也可能影响停下的位置。修改停止距离后，需要实际检查角色是否已经能命中目标，而不是只看代理是否停止。

## 受击时同时处理导航与攻击

原笔记发现受击后仍然触发攻击，以及眩晕结束后继续走向旧目标的问题。说明受击状态不只影响动画，还需要协调导航、攻击触发与状态恢复。

停止代理会保留当前路径；如果设计要求放弃旧目标，还需要明确何时清理路径。不能仅通过播放受击动画，期待其他系统自动停止。

## 投掷石头

原项目记录了石头的 Rigidbody、Mesh Collider、手部位置与伤害计算重载。这里先保留组件与数据之间的关系，具体刚体设置、碰撞模式和投掷速度，待配图与代码补齐后核查。

参考：[NavMeshAgent.isStopped](https://docs.unity.cn/ScriptReference/AI.NavMeshAgent-isStopped.html)。

## 完整图文与操作记录

<div class="onenote-article"><section><p>StoppingDistance在移动和攻击的时候设置为不一样</p><p>因为当被攻击的角色很大的时候就会导致角色停不下来，攻击的时候把StoppingDistance设置为攻击距离这样就能解决</p><p>先记录先前移动时候的StoppingDistance在攻击的时候改变StoppingDistance为攻击距离，不攻击的时候又改回去</p><p>角色或者敌人受伤，仍然可以触发攻击的效果</p><p>在受伤的时候添加Stop Agent</p><figure class="note-figure"><img src="/images/onenote/e3fd1cef3a1825fd93d0e2f0a1490832f816ada2a07bd04d3781a3c296b53a3c.png" alt="角色移动优化与投掷石头 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><h2>扔石头</h2><p>Rigidbody</p><p>和Mesh Collider//Mesh Collider 能很好的贴合物体</p><figure class="note-figure"><img src="/images/onenote/024ec8175faa5fbee76eae6bdcc50795b1b2a86b64f2a2e14da5d577b1c5bf56.png" alt="角色移动优化与投掷石头 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/8d87e9649c5c76788606478b1aa145484c795d6240ab3b0ad57b8f52fdbabe8a.png" alt="角色移动优化与投掷石头 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/eaf23d608246d486d3d2d14ca768aa054a332d3a23e6f8c8f38ca0abfc48f6c8.png" alt="角色移动优化与投掷石头 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/a0af6866330c7213c1b8152492394023623fa31b266e7070266d9c616bd6f89a.png" alt="角色移动优化与投掷石头 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/340505b94109f0d617bae1b321c386e0fe3d14d618e66dce1b56485366dc365a.png" alt="角色移动优化与投掷石头 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>手的坐标</p><figure class="note-figure"><img src="/images/onenote/08d4c17264b40ca6fec7572dd57738960336caf1ea3a85a4171180381fc9d2f3.png" alt="角色移动优化与投掷石头 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>函数重载计算伤害</p><p>角色受伤眩晕后还是会去到之前没有到达的位置</p><p>保证角色被击飞之后保持在原位置</p><figure class="note-figure"><img src="/images/onenote/56d9f8689c69e6b7cb00313c7eaa746a15f163f5b21e17313253caa6b0b1bd94.png" alt="角色移动优化与投掷石头 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-8a63f1f0073f/">← 扩展方法：优化敌人攻击判断</a><a href="/games/">系列目录</a><a href="/notes/note-073bfa8f9367/">石头碰撞伤害与反击 →</a></div></nav>
