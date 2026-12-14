---
title: "3D RPG 基础｜NavMesh 导航烘焙与障碍物"
permalink: "notes/note-a2cbe05c2ff8/"
date: "2023-01-19T03:08:07.263Z"
updated: "2023-01-19T03:08:07.263Z"
description: "从可行走区域、角色体积与障碍物三个方面配置 NavMesh。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>从可行走区域、角色体积与障碍物三个方面配置 NavMesh。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

角色自动寻路之前，需要先把场景中可以行走的区域建立出来。这篇记录了地面烘焙、树木与石头障碍，以及角色导航参数之间的关系。

## 建立地面的可行走区域

原项目使用编辑器内置的 Navigation 窗口：选中地面、标记参与导航烘焙的对象，再执行 Bake。烘焙完成后，可以在场景视图中检查导航区域。

这套菜单属于项目当时的工作流。使用 AI Navigation 包的项目，应按对应版本配置导航表面，避免把不同版本的操作混用。

## 让导航参数符合角色体积

角色的半径、高度和可攀爬坡度，会影响哪些区域能通行。遇到窄路走不过去、斜坡上不去等问题时，要同时检查角色代理与烘焙设置，而不只修改移动速度。

## 处理树木与石头

静态障碍可以在烘焙时排除其占据的区域；需要动态处理的障碍，则要配置相应的导航障碍组件。原笔记还记录了为石头设置障碍物形状、通过切割导航区域避免角色直接穿过物体的过程。

完成配置后，应实际测试绕行、靠近障碍和返回起点等行为。视觉上有碰撞体，不等于导航系统已经理解了该物体的占地范围。

## 完整图文与操作记录

<div class="onenote-article"><section><p>Window-&gt;AI-&gt;Navigation</p><figure class="note-figure"><img src="/images/onenote/88659ccd8b19b3fec14bdea5303db06c4b81c96db08f291b81d6953ffdbf189a.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>地面选为Navigation Static这样才可以烘焙</p><figure class="note-figure"><img src="/images/onenote/951266eb4c175974ff3512fdaa0a08a4bc18ce18bbbc817a3c75ea4829b36895.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>这样才可以选择（选中地面</p><figure class="note-figure"><img src="/images/onenote/bb5459b3f654b0dee1de8bd6d49511e9b73b856798708855aeb92ec215272c59.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>点Bake</p><figure class="note-figure"><img src="/images/onenote/aa8066308845d1bbbad661859d0668c9953a5638197520d38c271acef26a9bea.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>场景变蓝</p><figure class="note-figure"><img src="/images/onenote/3c220b8b48a629d43eb6d08a66ed82581127c388dd7e2551ebcaba00369da210.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>坡度太大上不去</p><figure class="note-figure"><img src="/images/onenote/1fb5c1aa6e3648cf22515e7feb1b5bd35137e40d945dcaf9d5743487cd31418f.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>让树木下方不可以走</p><p>搜索Tree全选</p><figure class="note-figure"><img src="/images/onenote/6c2df7b9cd1adff22bcdde358e80d0c33491cf3810d152ffd85aed34653e98f4.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>标记为Static 不可以走</p><figure class="note-figure"><img src="/images/onenote/97df4de486a94460c7f2c6c10c1d535a4b70dd73014810722e436c2d27c30a7f.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/bdbb82ead1d9bcb0984479ddc60e8142904b6c41f16843270044c07c374e089e.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>为角色添加Nav改变半径和高度</p><figure class="note-figure"><img src="/images/onenote/42107328c94dcbe9c2a30c3dbdd613454f834509b91eeefbc33d1a818b69b2d6.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>在Navigation中也要改变</p><figure class="note-figure"><img src="/images/onenote/3e30bfbaf70d6466127ae8dedd4f69c235ecc4f2c9637799ecea02bb87b173bb.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>然后Bake</p><p>为石头添加障碍物</p><figure class="note-figure"><img src="/images/onenote/1b7ce3e85eb49742b2848d2835cd95baa234e0a064b8270657026a4021fcbc24.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure><p>将导航路线以障碍的大小切开，防止角色移动过去造成穿模</p><figure class="note-figure"><img src="/images/onenote/f5901bd6ec218a7a812224444ffaf7eaababf30b1a9dc39614a82fbf80b432d9.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><figure class="note-figure"><img src="/images/onenote/59590c42aef64ea463f24995d3ff42f5b7e3b6653a61b7529ac02d24bcac78d6.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure><p>Capsule</p><figure class="note-figure"><img src="/images/onenote/a4b7144577c5bf4d458de1ad6018ebccb1fadb71901f0d09273a6c62d3364e2f.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 15" loading="lazy" decoding="async"><figcaption>原笔记配图 15</figcaption></figure><p>两种方法：</p><p>设置Static-&gt;Not Walk-&gt;Bake 或者 添加障碍物组件</p><p>这个是跳跃</p><figure class="note-figure"><img src="/images/onenote/8fb81546048ba2ab30cb65d33a18a6b64b20ec9553eef02790ec8f18ded6ca0a.png" alt="NavMesh 导航烘焙与障碍物 · 原配图 16" loading="lazy" decoding="async"><figcaption>原笔记配图 16</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-58fe09d2d143/">← Polybrush 与 ProBuilder 场景制作</a><a href="/games/">系列目录</a><a href="/notes/note-9bf97af3e1a5/">MouseManager：鼠标点击与角色移动 →</a></div></nav>
