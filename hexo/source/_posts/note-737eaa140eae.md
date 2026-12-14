---
title: "3D RPG 基础｜使用 ScriptableObject 管理角色属性"
permalink: "notes/note-737eaa140eae/"
date: "2023-01-20T07:24:31.913Z"
updated: "2023-01-20T07:24:31.913Z"
description: "将角色属性模板与场景中的角色组件分开管理。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 11
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>将角色属性模板与场景中的角色组件分开管理。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

角色的基础属性可以保存在独立的数据资源中，场景里的角色再通过组件读取这些数据。原项目使用 ScriptableObject 完成这层分离。

## 用资源保存属性模板

属性数据类继承 ScriptableObject，保存为项目资源。它不需要作为组件挂到场景物体上，适合集中编辑角色或敌人的基础配置。

## 用角色组件读取数据

场景物体上的脚本继承 MonoBehaviour，持有属性资源引用，并在需要时读取配置。使用前要检查引用是否为空，避免资源没有绑定时直接访问成员。

## 区分模板与运行状态

原笔记中“数据资源”和“读取组件”的分工，是后续角色系统的基础。继续加入战斗功能时，还要区分基础配置与当前生命值等运行状态，避免多个角色修改同一份数据。

ScriptableObject 资源也不能直接等同于玩家存档。它可以为构建后的游戏提供配置，但发布版本中的运行状态持久化仍需要另外设计。

参考：[ScriptableObject 手册](https://docs.unity3d.com/2022.3/Documentation/Manual/class-ScriptableObject.html)。

## 完整图文与操作记录

<div class="onenote-article"><section><p>用Assets文件</p><p>要继承ScriptableObject</p><figure class="note-figure"><img src="/images/onenote/4cfaa8306f70d3d6041af4e9d01fbdf94e1b225b868740bd049d468a89f45f57.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>注意写成public</p><figure class="note-figure"><img src="/images/onenote/6edf17d1cddbea22a621f0a47e8e93d6ddd934c9fadb85732c612e36afca9fb7.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/5de691937dbea3d383da23886e879c15382d97f15ab5654db46a93bbf785f65d.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>Assets文件不能挂载到物体上</p><p>所以需要一个继承于MonoBehaviour的类来挂载到物体上，进行数据读取</p><figure class="note-figure"><img src="/images/onenote/3e51edad2fe7e985f2a7d499ecdbe20c165573fd7742f45f16148d71538e700c.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>要判断是否为空</p><figure class="note-figure"><img src="/images/onenote/91301e5392fbd60209bfeef8b9e9623959d93f8361752d659cc326a0dabe8173.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>在游戏物体上获取读取文件的组件</p><figure class="note-figure"><img src="/images/onenote/c5cf4285c59246aa86898fc535cbeaa8719dbe840e0678762d9d2c19959ebf53.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/d0113bb10d80cb462d575c22b4fcd60b709396c429fe4a9ec8fc054200656fc7.png" alt="使用 ScriptableObject 管理角色属性 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><section></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-5a99d937005e/">← FreeLook 摄像机与敌人追踪</a><a href="/games/">系列目录</a><a href="/notes/note-352ca5500c46/">攻击属性 →</a></div></nav>
