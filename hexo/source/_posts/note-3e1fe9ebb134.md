---
title: "3D RPG 进阶｜重点——让数据库中的物品在UI中显示"
permalink: "notes/note-3e1fe9ebb134/"
date: "2023-02-07T09:27:12.574Z"
updated: "2023-02-07T09:27:12.574Z"
description: "3D RPG 进阶学习笔记：重点——让数据库中的物品在UI中显示。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 5
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>3D RPG 进阶学习笔记：重点——让数据库中的物品在UI中显示。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><figure class="note-figure"><img src="/images/onenote/98bbcebe332ec1685751eae8ca996e919fb02762807175c462a1a2c578fcebf8.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure></section><figure class="note-figure"><img src="/images/onenote/b2bd866e5fc6f0ccb4fc7d25b88c963765bc93879b8b53445798d83571166b5f.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><section><p>Item UI</p><p>先设计一个空物体来容纳Image，这个空物体上挂载脚本Item UI</p><figure class="note-figure"><img src="/images/onenote/8a0e90c92c6f40b3739b6f4a86c9887e05198da14ea4d8ba520072ab40b42f0a.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>由于进行这一步操作后续的字体的位置可以会出错</p><figure class="note-figure"><img src="/images/onenote/8c6705e4712ce0b055bfa92509004c08db55210a689a17cc4c67ba14d1f51945.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/fcf85efea3935bb479776eb58222fa62fd23c2aff1f33104f7c1d9440d650dc8.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>Slot Holder</p><figure class="note-figure"><img src="/images/onenote/a79a2dffbd029ba3e4e515f215de518a9c293cd79e8229650feb8a503b5d9b3c.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><figure class="note-figure"><img src="/images/onenote/9446330c799dd1f039f87da0c23fd05e9b1e937d00f6004547abd72acbe01452.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>Container</p><figure class="note-figure"><img src="/images/onenote/8ce360ba772e9f31105491a04571b241176eb2f784fbe7d32393b7bed8ca9529.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>复制，直接全选所有的SlotHolder然后拖拽上去，之后可以自动排序</p><figure class="note-figure"><img src="/images/onenote/6daf659fa0d30f8582a09cb25c19cbb04436cf03a4d3cf7687d1e03fe1541265.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><figure class="note-figure"><img src="/images/onenote/e4e5423167916179e97bcec82f3736b912a05f4a19f4b3b9be1ed326efc20eb4.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>Manager</p><figure class="note-figure"><img src="/images/onenote/bd7099ac116b7e4a79df826d745ef1ee1e0cfa0644169269a23a1fae6685ea03.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>这四个个脚本是层层嵌套相互影响</p></section><section><p>Item UI 中有 Inventory Data和下标</p><p>Slot Holder中含有不同的信息，比如Weapon、Bag等等，这样用于区分数据</p><p>Container中包含所有的Slot Holder</p><figure class="note-figure"><img src="/images/onenote/b2bd866e5fc6f0ccb4fc7d25b88c963765bc93879b8b53445798d83571166b5f.png" alt="重点——让数据库中的物品在UI中显示 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure></section><section></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-a10d96cf7e3f/">← 创建背包数据库</a><a href="/games/">系列目录</a><a href="/notes/note-d5fac3d13d03/">实现拖拽 →</a></div></nav>
