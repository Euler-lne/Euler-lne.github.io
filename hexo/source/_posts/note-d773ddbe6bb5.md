---
title: "3D RPG 进阶｜装备武器"
permalink: "notes/note-d773ddbe6bb5/"
date: "2023-02-07T08:18:08.318Z"
updated: "2023-02-07T08:18:08.318Z"
description: "3D RPG 进阶学习笔记：装备武器。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：装备武器。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>生成武器和更改玩家攻击属性</p><p>再为武器添加碰撞体</p><p>一个碰撞体用于检测碰撞，因为希望掉落物与地面产生碰撞</p><p>一个用于玩家的拾取范围</p><figure class="note-figure"><img src="/images/onenote/9dc01fb01c741b1cb5f50453807ae1e345c2b84ce271d8fadb670e540068da8a.png" alt="装备武器 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>要参数一样才可以装备的合理</p><figure class="note-figure"><img src="/images/onenote/15dd0d934bdf897babefe2cd057b496e7362b7c2e8948e4df44449be814acc34.png" alt="装备武器 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>直接修改预制件的参数</p><figure class="note-figure"><img src="/images/onenote/21c4869aac019ce259c8d45d75a03473c2e16baa9a28a17eac3397c63c1a0ee1.png" alt="装备武器 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>再玩家信息这个脚本获取武器的Transfrom</p><figure class="note-figure"><img src="/images/onenote/cadd39e110c6f34c8e7b4dc13826978ff1dabc942d0b1979f370da24f64dab15.png" alt="装备武器 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4610d2aa74c3e7b85c37a9e492aa40ad3cf09d88a3ae8ff6070042033bd98266.png" alt="装备武器 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>注意判断是否为空</p><figure class="note-figure"><img src="/images/onenote/f07cbf43730216fa23cf83fde0b73a9bcf583a7b099f8215f55890ced060ce07.png" alt="装备武器 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>更改属性代码</p><p>在AttackData_SO 中来修改</p><figure class="note-figure"><img src="/images/onenote/e06a45ac8fea927e25d192826d872dbd82225d6ca237e74a2421d8d208648cd9.png" alt="装备武器 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>将生成武器和更改武器代码卸载CharacterStats中</p><p>可以获取原本的attackdata的属性比较方便</p><figure class="note-figure"><img src="/images/onenote/7be9eaf0bbaafff7fd019f1fdea9a93fa3bdd633b265ff97ef3f2bdaffedfe78.png" alt="装备武器 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-de671792c7df/">← 创建世界地图上的物品</a><a href="/games/">系列目录</a><a href="/notes/note-a10d96cf7e3f/">创建背包数据库 →</a></div></nav>
