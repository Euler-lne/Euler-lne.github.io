---
title: "unity｜使用 Perlin 噪声生成地图"
permalink: "notes/note-ebf48ad566dd/"
date: "2024-01-31T10:16:04.868Z"
updated: "2024-01-31T10:16:04.868Z"
description: "unity学习笔记：使用 Perlin 噪声生成地图。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 13
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：使用 Perlin 噪声生成地图。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void GenerateMapData()</p><p>{</p><p>    if (!isUseSeed) seed = Time.time.GetHashCode();</p><p>    Random.InitState(seed);</p><p>    mapData = new int[width, height];</p><p>    float randomOffset = Random.Range(-10000, 10000); //随机偏移</p><p>    for (int x = 0; x &lt; width; x++)</p><p>    {</p><p>        for (int y = 0; y &lt; height; y++)</p><p>        {</p><p>            float noise = Mathf.PerlinNoise(x * lacunarity + randomOffset, y * lacunarity + randomOffset);</p><p>            noise = Mathf.Clamp(noise, 0, 1f);</p><p>            // 此处需要考虑3种高度</p><p>            if (noise &gt; 1 - top_P)</p><p>                mapData[x, y] = 5;</p><p>            else if (noise &gt; bottom_P)</p><p>                mapData[x, y] = 3;</p><p>            else</p><p>                mapData[x, y] = 1;</p><p>        }</p><p>    }</p><p>    CheckMapData(5);</p><p>    CheckMapData(3);</p><p>    CheckMapData(1);</p><p>    // 得到后的数据相对合理</p><p>}</p></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-da40572fa567/">← Task</a><a href="/games/">系列目录</a><a href="/notes/note-d80618bf646d/">Vector3 序列化与自定义存档格式 →</a></div></nav>
