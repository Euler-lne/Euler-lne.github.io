---
title: "王国之梦｜创建项目以及整理素材"
permalink: "notes/note-f089b1edb4a5/"
date: "2024-09-24T10:01:13Z"
updated: "2024-09-24T10:01:13Z"
description: "王国之梦学习笔记：创建项目以及整理素材。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 1
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：创建项目以及整理素材。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>主要的目的：创建房间脚本，房间数据，通过数据生成不同的房间</p><p><strong>设置</strong></p><p>在原始位置创建物体</p><figure class="note-figure"><img src="/images/onenote/54d8aecf595d5edbce735dc19a210c007e8e2b9087087e3c0a0f76c4cb25c212.png" alt="创建项目以及整理素材 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>导入</p><p>导入Dotween</p><p>导入必要美术资源</p><p>更改游戏的色彩空间使得图片的曝光正确 Edite -&gt; Project Settings</p><figure class="note-figure"><img src="/images/onenote/237e97f1c89fb45a94e69d826b5c59954fae56c7c6dfdd704c995c431cfb7127.png" alt="创建项目以及整理素材 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>创建代码文件</p><figure class="note-figure"><img src="/images/onenote/b18f8474bf1abe7554f0e943d7e04df02d27fa656f711b3d8ce02621dd77a624.png" alt="创建项目以及整理素材 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>RoomBehaviour 用于保存相关的代码</p><p>ScriptableObject 用于保存相关的数据</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using UnityEngine;&#10;using UnityEngine.AddressableAssets;&#10;[CreateAssetMenu(fileName = "RoomDataSO", menuName = "Map/RoomDataSO")]&#10;public class RoomDataSO : ScriptableObject&#10;{&#10;    public Sprite roomIcon;&#10;    public RoomType roomType;&#10;    public AssetReference sceneToLoad;&#10;}</code></pre></td></tr></table></div><p>Utilities 目前只有一个枚举文件</p><figure class="note-figure"><img src="/images/onenote/72ccff1328d93b89c40e2039b1d967a9df613ac7d3054224ddee75cbcae65afd.png" alt="创建项目以及整理素材 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>导入Addressable</p><p>管理游戏资产</p><p>【游戏开发探究】Unity Addressables资源管理方式用起来太爽了，资源打包、加载、热更变得如此轻松（Addressable Asset System | 简称AA）_unity aa-CSDN博客</p><p>Addressables - Unity 手册</p><figure class="note-figure"><img src="/images/onenote/414c8d0875c224259024fedea73d43558611cc6f959cb0bc2677bafb3d24f874.png" alt="创建项目以及整理素材 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>创建游戏数据，绑定数据</p><figure class="note-figure"><img src="/images/onenote/b605faaf76911b1698617325d3a176b8f4d5b67beb833a757e117e314c08b976.png" alt="创建项目以及整理素材 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using DG.Tweening;&#10;using UnityEngine;&#10;public class Room : MonoBehaviour&#10;{&#10;    public int column;&#10;    public int line;&#10;    private SpriteRenderer spriteRenderer;&#10;    public RoomDataSO roomData;&#10;    public RoomState roomState;&#10;    private void Awake()&#10;    {&#10;        spriteRenderer = GetComponentInChildren&lt;SpriteRenderer&gt;(); // 测试&#10;    }&#10;    private void Start()&#10;    {&#10;        SetupRoom(0, 0, roomData);&#10;    }&#10;    private void OnMouseDown()&#10;    {&#10;        // 也可用于触碰屏幕&#10;        Debug.Log("点击了房间：" + roomData.roomType);&#10;    }&#10;    /// &lt;summary&gt;&#10;    /// 外部创建房间的时候调用函数&#10;    /// &lt;/summary&gt;&#10;    /// &lt;param name="column"&gt;房间位置，列&lt;/param&gt;&#10;    /// &lt;param name="line"&gt;房间位置，行&lt;/param&gt;&#10;    /// &lt;param name="roomData"&gt;房间信息&lt;/param&gt;&#10;    public void SetupRoom(int column, int line, RoomDataSO roomData)&#10;    {&#10;        this.column = column;&#10;        this.line = line;&#10;        this.roomData = roomData;&#10;        spriteRenderer.sprite = roomData.roomIcon;&#10;    }&#10;}</code></pre></td></tr></table></div><p>保存房间预制体</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/games/">系列目录</a><a href="/notes/note-5d31795c38e3/">设计地图配置表 →</a></div></nav>
