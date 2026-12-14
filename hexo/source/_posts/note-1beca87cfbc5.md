---
title: "王国之梦｜保存地图场景"
permalink: "notes/note-1beca87cfbc5/"
date: "2025-01-02T15:10:54.568Z"
updated: "2025-01-02T15:10:54.568Z"
description: "王国之梦学习笔记：保存地图场景。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 7
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：保存地图场景。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>背景：返回地图的时候会重新生成连线，导致地图数据被改变了</p><p>解决办法：保存地图数据，房间以及连线，用Script Object来保存数据</p><p>房间</p><p>房间的坐标</p><p>行和列</p><p>房间状态</p><p>房间类型</p><p>连线</p><p>3维坐标（注意需要序列化）</p><p>第一步创建地图布局SO，然后在地图生成中写保存地图和加载地图的方法</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using System;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;[CreateAssetMenu(fileName = "MapLayoutSO", menuName = "Map/MapLayoutSO", order = 0)]&#10;public class MapLayoutSO : ScriptableObject&#10;{&#10;    public List&lt;RoomData&gt; roomDatas;&#10;    public List&lt;LineData&gt; lineDatas;&#10;    public bool IsSaved() { return roomDatas != null &amp;&amp; roomDatas.Count &gt; 0; }&#10;}&#10;[Serializable]&#10;public class RoomData&#10;{&#10;    public float posx, posy;&#10;    public int colunm, line;&#10;    public RoomDataSO roomData;&#10;    public RoomState roomState;&#10;}&#10;[Serializable]&#10;public class LineData&#10;{&#10;    public SerializeVector3 start, end;&#10;    public int colunm;&#10;}</code></pre></td></tr></table></div><p>在合适的地方保存地图信息，注意由于代码中的地图信息采用的是二维List来存放的，所以需要将二维List转换为一维的List这样才可以保存到SO文件中</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-59d44c167ae7/">← 场景加载</a><a href="/games/">系列目录</a><a href="/notes/note-5a3878cc23b3/">房间进出逻辑 →</a></div></nav>
