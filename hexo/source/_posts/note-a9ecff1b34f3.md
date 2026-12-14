---
title: "植物大战僵尸｜地图设置使能种植植物"
permalink: "notes/note-a9ecff1b34f3/"
date: "2022-12-30T04:10:20.455Z"
updated: "2022-12-30T04:10:20.455Z"
description: "植物大战僵尸学习笔记：地图设置使能种植植物。"
categories: ["游戏开发","Unity","植物大战僵尸"]
tags: ["Unity","植物大战僵尸"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "植物大战僵尸"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / 植物大战僵尸</span><p>植物大战僵尸学习笔记：地图设置使能种植植物。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>让地图中的每一个方块都添加一个Box，这样程序就可以识别可以种植的地方。</p><p>添加方法：</p><figure class="note-figure"><img src="/images/onenote/45f5422a2ed5d2f69909c429513d0f035771e488d8f7cbaa7e80d22556d265ed.png" alt="地图设置使能种植植物 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>1.在背景图片下创建一个空的游戏对象，命名为lines，来保存每一行</p><figure class="note-figure"><img src="/images/onenote/683302a1cbc12cba1cef0b26aa69c13b778e3434af6d077d7a44c6e9d24ec389.png" alt="地图设置使能种植植物 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>2.添加组件Grid Layout Group</p><p>改变每一行的单元格大小（下一个物体的大小也就是每一行的大小</p><p>改变本生位置</p><p>3.创建第一行，line0，添加组件Grid Layout Group，改变单元格大小（每一个带操作方块的大小），本身位置不用改变</p><figure class="note-figure"><img src="/images/onenote/58ad0a6e3dce6178215ee4f7e03966a7bcf0c86dba6ded858fa433660c7fb619.png" alt="地图设置使能种植植物 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>4.创建一个Box0，添加Box组件</p><figure class="note-figure"><img src="/images/onenote/92b190619a6ff7d2ab309f09fee7b08332ec285dfe7360d73a1c88b971cbf7e2.png" alt="地图设置使能种植植物 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>新建图层，Land，把box0放到Land上，这样复制之后的每一个box都在Land上</p><p>5.复制Box使得line0被填满</p><p>6.复制line0使得lines被填满</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>植物大战僵尸</strong><div><a href="/notes/note-0aa0104186d2/">← UI</a><a href="/games/">系列目录</a><a href="/notes/note-5b8005f4ad92/">种植植物 →</a></div></nav>
