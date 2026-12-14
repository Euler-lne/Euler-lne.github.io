---
title: "unity｜C# 杂项"
permalink: "notes/note-d15a5eace75b/"
date: "2024-01-26T07:37:10.834Z"
updated: "2024-01-26T07:37:10.834Z"
description: "unity学习笔记：C# 杂项。"
categories: ["编程","C#"]
tags: ["C#","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 2
---

<div class="note-lead"><span class="note-eyebrow">C# / unity</span><p>unity学习笔记：C# 杂项。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>foreach循环集合元素不变</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>// foreach 里面的内容如果修改了就会出错</p><p>// foreach (var crop in sceneCropDict[sceneName])</p><p>// {</p><p>//   CropDetails cropDetails = GetCropDetails(crop.seedID);</p><p>//   DisplayCropPlant(crop, cropDetails);</p><p>// }</p><p>for (int i = sceneCropDict[sceneName].Count - 1; i &gt;= 0; i--)</p><p>{</p><p>  SceneCrop crop = sceneCropDict[sceneName][i];</p><p>  CropDetails cropDetails = GetCropDetails(crop.seedID);</p><p>  DisplayCropPlant(crop, cropDetails);</p><p>}</p></td></tr></table></div><p>引用传递和值传递</p><p>三分钟彻底搞懂委托，事件，Action，Func的作用和区别_哔哩哔哩_bilibili</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/games/">系列目录</a><a href="/notes/note-82f720ab6738/">值类型和引用类型 →</a></div></nav>
