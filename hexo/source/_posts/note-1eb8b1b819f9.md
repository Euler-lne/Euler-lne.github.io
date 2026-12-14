---
title: "王国之梦｜制作卡牌库用于抽卡"
permalink: "notes/note-1eb8b1b819f9/"
date: "2025-01-04T15:33:52Z"
updated: "2025-01-04T15:33:52Z"
description: "王国之梦学习笔记：制作卡牌库用于抽卡。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 12
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：制作卡牌库用于抽卡。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>卡牌库：</p><p>初始卡牌</p><p>当前游戏进度卡牌库</p><p>制作卡牌库SO文件，其中主要包括List，List中为卡牌SO类型，以及他的张数</p><p>Card Library</p><figure class="note-figure"><img src="/images/onenote/0b08e2da5d0d8d5c7aa0853fd114efdf223e9b15b2ba0563ac1bd79a7bee3291.png" alt="制作卡牌库用于抽卡 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>需要在Card Manager 保存当前的牌，初始化当前牌，为了创建卡牌在Card Manager中公开了方法使得可以借助Card Manager来调用Pool Tool从而生成卡牌</p><figure class="note-figure"><img src="/images/onenote/722a2af206cd2daff54fa005cea72c622bc179624c95ff50b34d636f47081f22.png" alt="制作卡牌库用于抽卡 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>创建一个Card Deck用于实现洗牌 抽牌 弃牌</p><p>需要调用Card Manager中的方法来实现这些方法，因为Card Manager中保存了卡牌库的各种信息</p><figure class="note-figure"><img src="/images/onenote/84797804e6bb3b36af37d7f4484299ec970aa1416d89cac8181a61f8081171e1.png" alt="制作卡牌库用于抽卡 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using System;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class CardDeck : MonoBehaviour&#10;{&#10;    public CardManager cardManager;&#10;    public List&lt;CardDataSO&gt; drawDeck = new(); //抽牌推&#10;  public List&lt;CardDataSO&gt; discardDeck = new(); // 弃牌堆&#10;  [SerializeField]&#10;    private List&lt;Card&gt; handCardObject = new(); // 当前手牌（每回合）&#10;    //FIXME：测试用需要删除&#10;    private void Start()&#10;    {&#10;        InitializeDeck();&#10;    }&#10;    public void InitializeDeck()&#10;    {&#10;        drawDeck.Clear();&#10;        foreach (var entry in cardManager.currentLibrary.cardLibraryList)&#10;        {&#10;            for (int i = 0; i &lt; entry.amount; i++)&#10;            {&#10;                drawDeck.Add(entry.cardData);&#10;            }&#10;        }&#10;        //TODO:洗牌/更新抽牌堆or弃牌堆数字&#10;    }&#10;    [ContextMenu("测试抽牌")]&#10;    public void TestDrewCard()&#10;    {&#10;        DrawCard(1);&#10;    }&#10;    private void DrawCard(int amount)&#10;    {&#10;        for (int i = 0; i &lt; amount; i++)&#10;        {&#10;            if (drawDeck.Count == 0)&#10;            {&#10;                //TODO:洗牌/更新抽牌堆or弃牌堆数字&#10;            }&#10;            var cardData = drawDeck[^1];&#10;            drawDeck.RemoveAt(drawDeck.Count - 1);&#10;            var card = cardManager.GetCardObject().GetComponent&lt;Card&gt;();&#10;            card.Init(cardData);&#10;            handCardObject.Add(card);&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-27f44dc01708/">← 对象池</a><a href="/games/">系列目录</a><a href="/notes/note-03485e163aa0/">创建卡牌布局 →</a></div></nav>
