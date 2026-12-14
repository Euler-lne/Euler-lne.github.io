---
title: "3D RPG 基础｜多个敌人"
permalink: "notes/note-3476a6dac8c4/"
date: "2023-01-31T06:22:02.645Z"
updated: "2023-01-31T06:22:02.645Z"
description: "处理共享属性、动画替换与受击状态下的导航行为。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 17
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>处理共享属性、动画替换与受击状态下的导航行为。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

场景中只有一个敌人时不明显的问题，放入多个敌人后往往会暴露出来。原笔记集中记录了共享生命值、动作切换和导航停止三个方面。

## 避免共享当前生命值

如果多个敌人引用并修改同一份运行数据，就可能出现一个受伤、其他敌人生命值也变化的情况。需要检查共享的是只读配置，还是会被战斗修改的当前状态。

原项目采用复制数据模板的方式，让每个敌人持有自己的数据。具体复制范围与字段类型仍应结合实现核查，避免只复制外层对象却继续共享内部可变数据。

## 检查动画覆盖与过渡条件

使用 Animator Override Controller 可以复用控制结构并替换动作。替换后要逐个检查攻击与技能的过渡条件，避免条件包含关系使状态一直优先进入同一个分支。

## 在受击和死亡时协调移动

原项目要求敌人攻击、玩家受击或眩晕期间停止移动。导航组件若已禁用，就不能仍按正常移动流程调用它；停止移动与清除旧路径，也需要按状态恢复规则区分。

Auto Braking 只控制接近目标时的自动减速，不会自动修复所有滑动或状态切换问题。应该同时检查路径、动画位移与组件启用状态。

参考：[NavMeshAgent.autoBraking](https://docs.unity.cn/ScriptReference/AI.NavMeshAgent-autoBraking.html)。

## 完整图文与操作记录

<div class="onenote-article"><section><p>解决共享生命</p><p>原因数据相同</p><p>将数据模板复制出来给自己</p><figure class="note-figure"><img src="/images/onenote/ccdbeac0a261a299363df10d0a8025751a56b8710987c06492ae0fee9d989f10.png" alt="多个敌人 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure></section><section><p>Animator Override Controller</p><figure class="note-figure"><img src="/images/onenote/bdeae435677de7c7b2fd6cc3e4ad0cc811ec545cc730de002949d14bf83335ea.png" alt="多个敌人 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/72b51d6ad996813636c224716481719e177be063acb38282fc580c537d314f41.png" alt="多个敌人 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4bc48f4f27272f130fc93bca3778d1b77992db663e79719adf5c022905dceb34.png" alt="多个敌人 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/7c56c071772a0c0cb8c233a2d4ada7c3431806f764cf256fa2289100a6575193.png" alt="多个敌人 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><section><p>注意两个Attack要更改</p></section><figure class="note-figure"><img src="/images/onenote/facaa7f00d08f32475b2cb05ea3c2a5c9651f9cdabf9b4df100c5f4d548f730b.png" alt="多个敌人 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><section><p>这两个判断条件有问题</p></section><section><p>左边Attack</p><p>右边Attack和Skill</p><p>导致一直在左边</p><figure class="note-figure"><img src="/images/onenote/456b21378573bf30bf6f8a718d372c9a18c6557232b057d0d6373aa46cab941f.png" alt="多个敌人 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/e716b75943c7a8120e9647f957a9ba3366dc60dc6e9785cf6548a14856be2b5d.png" alt="多个敌人 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/7665a197b3db4104e5a58b49af7188ba562dfc331d3be01e8fb2ace8e9a4fe41.png" alt="多个敌人 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><section><p>眩晕速度</p></section><section><p>触发某个动画不可以移动</p><p>通过代码（有限状态自动机来实现</p><figure class="note-figure"><img src="/images/onenote/7975e32b2aa791c700d186b5c8216579a663fdadee27dd8022b8494e5afa753d.png" alt="多个敌人 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><figure class="note-figure"><img src="/images/onenote/afb6d0f78c65129f1f25d9ec7e5a8d902bc034a66d7ff03d34efd2055ca71174.png" alt="多个敌人 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>StateMachineBehaviour</p><figure class="note-figure"><img src="/images/onenote/fd78064c72be5ea9a9dd8b7a70c299e0ddba8a24fbde210e4081738d9171db4a.png" alt="多个敌人 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/33e4bfbf2ca32fd7ce503a3aab1374e669764e932f3be6c667c9192fa21f5ea6.png" alt="多个敌人 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><figure class="note-figure"><img src="/images/onenote/012794b444665d8275f651d6b7ce8f21fc2d65c817f9943f812d65d872a45551.png" alt="多个敌人 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure><section><h2>玩家眩晕受伤，敌人攻击都不可以移动</h2></section><section><p>在敌人攻击的时候禁止移动，敌人死亡的时候会报错</p><p>原因角色死亡的时候把agent关闭了</p><p>解决：</p><figure class="note-figure"><img src="/images/onenote/49f67b4930d819185701389a9361bef87d93c8cabfba63039222994a5890babf.png" alt="多个敌人 · 原配图 15" loading="lazy" decoding="async"><figcaption>原笔记配图 15</figcaption></figure></section><section><p>解决滑动bug</p><p>没有Auto Braking一定会走到那里</p><figure class="note-figure"><img src="/images/onenote/3d3df3395888fa56b2a0eb24d71791109f907d7da42e3b8947b235531cf4e719.png" alt="多个敌人 · 原配图 16" loading="lazy" decoding="async"><figcaption>原笔记配图 16</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-fe6df722768c/">← 使用接口实现观察者模式</a><a href="/games/">系列目录</a><a href="/notes/note-8a63f1f0073f/">扩展方法：优化敌人攻击判断 →</a></div></nav>
