---
title: "王国之梦｜实现随机地图"
permalink: "notes/note-d84fbb11aa6c/"
date: "2024-09-25T08:16:23Z"
updated: "2024-09-25T08:16:23Z"
description: "王国之梦学习笔记：实现随机地图。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 4
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：实现随机地图。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>设置Addressable的场景</p><p>注意只有Sample Scene中才有摄像机，其他场景的摄像机被删除了</p><p>Map的Addressable</p><p>首先第一步创建一个新的场景取名为Map，然后将一些游戏物体拖拽到Map场景中</p><figure class="note-figure"><img src="/images/onenote/3aa26a5a7d4c9daad5cc3c7bcb64345f5d873e71fa6bef8c8f22950a35ae453b.png" alt="实现随机地图 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>将Map设置为Addressable</p><figure class="note-figure"><img src="/images/onenote/cd94c81a485c40650b0ae1d744c8ea05df612ab548059ee7387220a9053ddaba.png" alt="实现随机地图 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>在Windows中选择</p><figure class="note-figure"><img src="/images/onenote/3431d4b442e72e1f4ab149cad03a7fc74c1770a7863ddfc81f81571243a3fee0.png" alt="实现随机地图 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>第一个重命名为Scenes，第二个简化名字</p><p>创建房间场景然后Addressable</p><p>注意世界坐标中的文字需要设置为创建一个3D的text mash pro</p><figure class="note-figure"><img src="/images/onenote/c274b420f39f054e9fe7a87f7eb68260023fe3c500d7558c409106c612fbfcd3.png" alt="实现随机地图 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>做好场景之后就可以卸载</p><figure class="note-figure"><img src="/images/onenote/9beb0c903ed557c3afc353eb007140898df388bda791377ce689798a8ee455c0.png" alt="实现随机地图 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>完成其他场景的创建</p><figure class="note-figure"><img src="/images/onenote/571c00c76a860d4af446ae966209d809405113c6ed27af06d8e7511fec2a4622.png" alt="实现随机地图 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>生成地图时候生成对应的图标</p><p>考虑如何传递SO文件，将这些全部配置文件显示的写出然后进行拖拽</p><p>由于我们的枚举类型是多选的，并且多选的实现是通过二进制的与操作来实现的，所以我们要随机一个需要自己考虑如何实现，教程中是使用字符串分割形式来写的，本人通过对数字进行与操作来实现</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>private RoomType GetRandomType(RoomType roomType)&#10;{&#10;    int[] enumNum = { 1, 2, 4, 8, 16, 32 };&#10;    List&lt;int&gt; types = new();&#10;    foreach (int t in enumNum)&#10;    {            &#10;      if (((int)roomType &amp; t) != 0)&#10;       types.Add(t);&#10;    }&#10;    int index = Random.Range(0, types.Count);&#10;    return (RoomType)types[index];&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-d7ce564008eb/">← 生成连线</a><a href="/games/">系列目录</a><a href="/notes/note-d22d718b08c5/">泛型事件框架 →</a></div></nav>
