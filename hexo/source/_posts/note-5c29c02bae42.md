---
title: "3D RPG 基础｜制作敌人"
permalink: "notes/note-5c29c02bae42/"
date: "2023-01-19T10:28:15.56Z"
updated: "2023-01-19T10:28:15.56Z"
description: "先补齐敌人的材质、导航与碰撞组件，再连接攻击动画。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 9
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>先补齐敌人的材质、导航与碰撞组件，再连接攻击动画。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

制作敌人时，可以把视觉资源与行为组件分开检查。模型能显示，说明资源导入基本成功；能被射线命中、能沿导航移动，则需要另外配置碰撞与导航。

## 统一材质与渲染管线

原项目将导入资源的材质转换到 URP。材质转换工具的菜单位置与版本有关，但检查目标一致：角色使用的 Shader 要与项目渲染管线匹配。

## 补齐导航和碰撞组件

脚本通过 RequireComponent 声明对 NavMeshAgent 的依赖，减少手动漏加组件的情况。碰撞体仍然需要按交互方式检查；项目通过物理射线选择目标，因此目标必须具备可被对应射线命中的碰撞体。

Tag 和 Layer 也要与检测逻辑对应。组件存在，但层级过滤或标签不匹配，同样可能导致目标无法识别。

## 连接攻击动画

原笔记关注攻击后的退出时机。若动作需要完整播放再切换，应检查动画过渡的退出时间、条件和打断设置；如果角色需要即时响应，则要按项目规则设计其他过渡。

这里的重点是把动画配置与游戏状态对应起来，而不是让 Animator 独自决定全部攻击行为。

## 完整图文与操作记录

<div class="onenote-article"><section><p>导入-&gt;升级材质升级为URP</p><p>Window-&gt;render-&gt;render pipe</p><figure class="note-figure"><img src="/images/onenote/1f9c954ec811f7431e016da96397c0dbbbcc42597849eb5cb406155ed1bc4f3d.png" alt="制作敌人 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>选择build in</p><figure class="note-figure"><img src="/images/onenote/f8ff8b0d86aeeb38689025be5fca81bbb8843119bb1f5567c32db9f4f87f56f4.png" alt="制作敌人 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>选择前两个</p><figure class="note-figure"><img src="/images/onenote/6bf9c676192b37856737f484e9c9585db55bcdd15aaf34f721bb9ee935bdde8c.png" alt="制作敌人 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>选择Initialize Upgrade 和 Convert Assets（有顺序</p><figure class="note-figure"><img src="/images/onenote/c6bb9cceebbb863376615d30ef08f8cc7d65fb0852bc50a243b07877356b1a30.png" alt="制作敌人 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>之后就可以了</p><figure class="note-figure"><img src="/images/onenote/1d8182e0bf7b89bc672e5a618657a84568c5c0bb7aa16d96c279544fdab248e1.png" alt="制作敌人 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>自动添加脚本：</p><pre><code>[RequireComponent(typeof(NavMeshAgent))]//这里可以自动判断有没有这个脚本，如果没有这个脚本就会自动添加给挂载了这个脚本的物体上</code></pre><figure class="note-figure"><img src="/images/onenote/641885b0c411ef17af9047ac96d220f9c138ffd03c715a71fd00b3cd8c5ddbc9.png" alt="制作敌人 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>由于射线检测用了Collider所以需要添加一个Collider，否则不会被实现检测到</p><p>添加Tag和Layer</p><p>遮挡剔除</p><figure class="note-figure"><img src="/images/onenote/418dda42cf648c0d8f3ac2c1e8446be8c94ae54b6dd05f462c5357d86a9b255a.png" alt="制作敌人 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>注意角色没有攻击到没有攻击时需要退出时间的，要把攻击动画播放结束，才可以切换，也就是后摇</p><p>这样设置就是单纯的切换两个动画</p><figure class="note-figure"><img src="/images/onenote/ffd787e84dc8fc70de437ca1f11aae3745e9663deb58543634e9bd0453ef8537.png" alt="制作敌人 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-6ee7e21155d9/">← 角色遮挡轮廓与鼠标射线遮挡</a><a href="/games/">系列目录</a><a href="/notes/note-5a99d937005e/">FreeLook 摄像机与敌人追踪 →</a></div></nav>
