---
title: "3D RPG 基础｜敌人的守卫状态与死亡状态"
permalink: "notes/note-2edda2acdff3/"
date: "2023-01-20T09:51:06.864Z"
updated: "2023-01-20T09:51:06.864Z"
description: "记录守卫位置与朝向，让死亡和受击状态与移动逻辑一致。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 14
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>记录守卫位置与朝向，让死亡和受击状态与移动逻辑一致。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

敌人离开守卫点后，需要能够返回原来的位置和朝向；进入死亡状态后，则需要停止原来的行为。这两类状态都依赖初始化信息与状态切换是否清晰。

## 记录可靠的守卫点

原笔记提醒：编辑时放置的角色可能高于地面，运行后的实际高度与编辑时不同。记录守卫点之前，要确认角色已经处于有效位置，否则返回时可能出现高度误差。

除了位置，还要保存初始朝向。只回到坐标、不恢复朝向，就会出现“回到了原地，但脸的方向不对”的问题。

## 组织死亡与受击动画

原项目通过 Animator 层和状态处理死亡、受击等动作，并把共有的受击逻辑放入 CharacterStats。共享前提是玩家和敌人的动画约定一致，不能只因状态名称相同就忽略各自动作需求。

## 分清重复过渡与动画循环

原笔记提到死亡状态不要重复触发，但对应的界面选项只保留在截图中。动画自身的循环设置、Any State 的过渡与状态的再次进入，是不同的问题，不能把某个过渡选项直接写成 Loop 的同义词。

具体勾选项待图片核查；正文先明确目标：死亡后不重复进入死亡流程，也不继续执行巡逻和攻击。

## 完整图文与操作记录

<div class="onenote-article"><section><p>要注意一个问题：</p><p>在获取原始位置的时候</p><figure class="note-figure"><img src="/images/onenote/db573334bd8eba1c53cc9de5ac015e2eb6a986680cc7a15f76ccc6414cd477c1.png" alt="敌人的守卫状态与死亡状态 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>要先执行一次游戏，看了角色的y轴的值之后再去更改原来的y值，因为原来放置的角色可能在空中</p><figure class="note-figure"><img src="/images/onenote/7d487580217f84a3cf0b74015b514492054ab8d66b58990603206bec00570d5c.png" alt="敌人的守卫状态与死亡状态 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>从而导致不相等</p><p>回去的时候脸的方向反了</p><figure class="note-figure"><img src="/images/onenote/224d5362c28d77465cd5ff9edfea3d7afe18fb4e4ae678f9b18eb91af196c93a.png" alt="敌人的守卫状态与死亡状态 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/034eacfcbf9c753977fe846b8cbc04b54b139d93c11db42f781b0c80d96e8173.png" alt="敌人的守卫状态与死亡状态 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>设计一个变量记录原来的朝向</p><figure class="note-figure"><img src="/images/onenote/b60b5423a44d45e5aa800b1ab7ad138ea034dd03eda737a009f293ad921c933b.png" alt="敌人的守卫状态与死亡状态 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>死亡：</p><p>新建一个图层</p><figure class="note-figure"><img src="/images/onenote/d95ed3453cea563b06fc8fcb0105b15771c5a691ec2d5cead40b579f91e1c428.png" alt="敌人的守卫状态与死亡状态 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>权重设置为1</p><figure class="note-figure"><img src="/images/onenote/36c6968c48a6bcac87d247df029ef275d9a1b6ea050e2fe0bda5a0d28652b241.png" alt="敌人的守卫状态与死亡状态 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>一般只有Any State的时候才会有这个选项</p><p>这个选项相当于Loop</p><p>死亡的时候不要勾选</p><figure class="note-figure"><img src="/images/onenote/af4d1abf0ff30df6816b8c051cdeaf9d0318e3792283f1f86604dbfc6afd157f.png" alt="敌人的守卫状态与死亡状态 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/be9bf82c27b16fb14ba06a29aadfb0f9ba7e769bad8e1c0b59a5c11192abff88.png" alt="敌人的守卫状态与死亡状态 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>受伤动画在CharacterStats中播放</p><p>因为敌人和玩家都有Hit而且名字都一样，所以可以放在CharacterStats中</p><figure class="note-figure"><img src="/images/onenote/2e9eff2b403e7c9649ae9d44de2eb04bcddf07f39fab2a05ecafcd4154201093.png" alt="敌人的守卫状态与死亡状态 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e0b030954c332f69264972f4a72a31f0881cb6ffd88c350277aa0f64d25b0a6e.png" alt="敌人的守卫状态与死亡状态 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-540fd2541431/">← 攻击数值计算</a><a href="/games/">系列目录</a><a href="/notes/note-1d279efc025b/">泛型单例与静态变量 →</a></div></nav>
