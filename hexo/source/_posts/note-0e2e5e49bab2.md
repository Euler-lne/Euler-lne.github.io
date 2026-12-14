---
title: "麦田物语｜二、背包数据初始化"
permalink: "notes/note-0e2e5e49bab2/"
date: "2024-01-16T15:03:12.695Z"
updated: "2024-01-16T15:03:12.695Z"
description: "麦田物语学习笔记：二、背包数据初始化。"
categories: ["游戏开发","Unity","麦田物语"]
tags: ["Unity","麦田物语"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "麦田物语"
note_series_order: 8
---

<div class="note-lead"><span class="note-eyebrow">Unity / 麦田物语</span><p>麦田物语学习笔记：二、背包数据初始化。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>ItemDetails 详情变量信息</p><p>生成ItemDetailsList_SO 文件作为整个游戏的物品管理数据库</p></td></tr></table></div><p>ItemDetails 详情变量信息</p><p>创建一个脚本DataCollection用于保存游戏中所有物品的信息</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using UnityEngine;&#10;[System.Serializable] // 为了让Unity 识别这个类&#10;public class ItemDetails&#10;{&#10;  public int itemID;&#10;  public string itemName;&#10;  public ItemType itemType;&#10;  public Sprite itemIcon;&#10;  public Sprite itemOnWorldSprite;&#10;  public string itemDescription;&#10;  public int itemUseRadius;&#10;  public bool canPickedup;&#10;  public bool canDropped;&#10;  public bool canCarried;&#10;  public int itemPrice;&#10;    [Range(0, 1)] // 对sellPercentage的范围进行修饰限制&#10;  public float sellPercentage;&#10;}</code></pre></td></tr></table></div><p>注意</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>[System.Serializable] // 为了让Unity 识别这个类</p><p>[Range(0, 1)] // 对sellPercentage的范围进行修饰限制</p></td></tr></table></div><p>Enums 创建 Item Type 物品类型</p><p>Enums保存所有枚举的变量</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>public enum ItemType</p><p>{</p><p>  Seed, Commodity, Furniture,</p><p>&nbsp; &nbsp; // 种子 商品 家具</p><p>  HoeTool, ChopTool, BreakTool, ReapTool, WaterTool, CollectTool,</p><p>&nbsp; &nbsp; // 锄地 砍树 砸石头 割草 浇水 收割的工具</p><p>  ReapableScenery</p><p>&nbsp; &nbsp; // 可以被割的杂草</p><p>}</p></td></tr></table></div><p>生成ItemDetailsList_SO 文件作为整个游戏的物品管理数据库</p><p>考虑MVC模式编写游戏整体逻辑</p><p>Unity with MVC: 如何提升你的游戏开发水平 - 知乎 (zhihu.com)</p><p>MVC就是把数据控制和显示逐一分开，单独写一个和数据有关的，也会有InventoryManager通过InventoryManager去管理数据，并且呼叫UI去显示内容，这样逻辑更清晰也避免更多的耦合。</p><figure class="note-figure"><img src="/images/onenote/c88409630d999174b60ba0ec6106f2f6776fb11a3d8a6bac02d257a2364309bb.png" alt="二、背包数据初始化 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>在VS code中直接输入Srp回车就可以得到模板，因为安装了组件</p><figure class="note-figure"><img src="/images/onenote/da1128136e7c9bc308b8c38ab79bb44078b8f2f8ad37b0c9650cf8f63f3aa4db.png" alt="二、背包数据初始化 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>在模板中更改一下菜单，删除order</p><figure class="note-figure"><img src="/images/onenote/2ff48a94a29e1dd084cb332456a4da4fe27cd6b5706424fa8828fd2b41d687c7.png" alt="二、背包数据初始化 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;[CreateAssetMenu(fileName = "ItemDataList_SO", menuName = "Inventory/ItemDataList")]&#10;public class ItemDataList_SO : ScriptableObject&#10;{&#10;  public List&lt;ItemDetails&gt; itemDetailsList;&#10;}</code></pre></td></tr></table></div><p>在Unity中右键创建数据库</p><figure class="note-figure"><img src="/images/onenote/3053f70f2c743b16a739cf97c39caee3d4dab7f90cc71a3532e9038448b5292d.png" alt="二、背包数据初始化 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>为了避免和其他数据有冲突，采用10XX的方式来进行item ID的编号</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>麦田物语</strong><div><a href="/notes/note-4dee607e771c/">← * 碰撞层和景观树</a><a href="/games/">系列目录</a><a href="/notes/note-5bbbc3908fd5/">使用UI Toolkit和UI Builder制作物品编辑器 →</a></div></nav>
