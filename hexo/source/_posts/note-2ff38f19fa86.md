---
title: "迷失岛｜背包的UI"
permalink: "notes/note-2ff38f19fa86/"
date: "2023-09-09T09:31:15.169Z"
updated: "2023-09-09T09:31:15.169Z"
description: "迷失岛学习笔记：背包的UI。"
categories: ["游戏开发","Unity","迷失岛"]
tags: ["Unity","迷失岛"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "迷失岛"
note_series_order: 3
---

<div class="note-lead"><span class="note-eyebrow">Unity / 迷失岛</span><p>迷失岛学习笔记：背包的UI。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>创建Canvas</p><p>Best Fit调整大小</p><figure class="note-figure"><img src="/images/onenote/d1cf43e58aac3e5743ea0511bba368b488899e684e2d248fd225000b539291be.png" alt="背包的UI · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>通过事件方法传递信息</p><p>创建事件的方法，这个类包含了各种事件订阅方法和呼叫方法，为了在任何地方都可以呼叫和订阅，那么就把他改为static</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System;&#10;using UnityEngine;&#10;public static class EventHandler&#10;{&#10;    public static event Action&lt;ItemDetails, int&gt; UpdateUIEvent;&#10;    public static void CallUpdateUIEvent(ItemDetails itemDetails,int index)&#10;    {&#10;        UpdateUIEvent?.Invoke(itemDetails, index);&#10;    }&#10;}</code></pre></td></tr></table></div><p>在Inventory UI 中进行事件的注册，订阅方式推荐命名在前方加一个On</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.UI;&#10;public class InventoryUI : MonoBehaviour&#10;{&#10;    public Button leftButton, rightButton;&#10;    public int currentIndex;        //显示当前UI物品的信息&#10;    public SlotUI slotUI;&#10;    private void OnEnable() {&#10;        EventHandler.UpdateUIEvent += OnUpdateUIEvent;&#10;    }&#10;  private void OnDisable() {&#10;    EventHandler.UpdateUIEvent -= OnUpdateUIEvent;&#10;  }&#10;    private void OnUpdateUIEvent(ItemDetails itemDetails, int index)&#10;    {&#10;        if(itemDetails == null)&#10;        {&#10;            slotUI.SetEmpty();&#10;            currentIndex = -1;&#10;            leftButton.interactable = false;&#10;            rightButton.interactable = false;&#10;        }&#10;        else&#10;        {&#10;            currentIndex = index;&#10;            slotUI.SetItem(itemDetails);&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><p>当背包添加物品的时候就呼叫方法</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class InventoryManager : Singleton&lt;InventoryManager&gt;&#10;{&#10;    public ItemDataList_SO itemData;&#10;    [SerializeField]private List&lt;ItemName&gt; itemList = new List&lt;ItemName&gt;();&#10;    public void AddItem(ItemName itemName)&#10;    {&#10;        //保证唯一&#10;        if(!itemList.Contains(itemName))&#10;        {&#10;            itemList.Add(itemName);&#10;            EventHandler.CallUpdateUIEvent(itemData.GetItemDetails(itemName), itemList.Count - 1);&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><p>Slot UI</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using Unity.VisualScripting;&#10;using UnityEngine;&#10;using UnityEngine.UI;&#10;public class SlotUI : MonoBehaviour&#10;{&#10;    public Image itemImage;&#10;    public ItemDetails currentItem;&#10;    public void SetItem(ItemDetails itemDetails)&#10;    {&#10;        currentItem = itemDetails;&#10;        this.gameObject.SetActive(true);&#10;        itemImage.sprite = itemDetails.itemSprite;&#10;        itemImage.SetNativeSize();//图片为默认大小&#10;    }&#10;    public void SetEmpty()&#10;    {&#10;        this.gameObject.SetActive(false);&#10;    }&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>迷失岛</strong><div><a href="/notes/note-e0164bf90177/">← 背包基本逻辑</a><a href="/games/">系列目录</a><a href="/notes/note-fe32e70794ab/">保存场景中的物品 →</a></div></nav>
