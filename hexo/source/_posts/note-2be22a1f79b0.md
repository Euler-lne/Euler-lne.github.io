---
title: "王国之梦｜抽卡动画"
permalink: "notes/note-2be22a1f79b0/"
date: "2025-01-04T15:34:26.676Z"
updated: "2025-01-04T15:34:26.676Z"
description: "王国之梦学习笔记：抽卡动画。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 14
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：抽卡动画。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>DO Tween</p><p>设置位置，从游戏中心向到发牌位置</p><p>设置缩放，从0到1</p><p>设置旋转，从没有选旋转到设置的旋转</p><p>注意delay的设置，了解就好了</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.Rendering;&#10;using DG.Tweening;&#10;public class CardDeck : MonoBehaviour&#10;{&#10;    public CardManager cardManager;&#10;    public CardLayoutManager cardLayoutManager;&#10;    public List&lt;CardDataSO&gt; drawDeck = new(); //抽牌推&#10;    public List&lt;CardDataSO&gt; discardDeck = new(); // 弃牌堆&#10;    [SerializeField]&#10;    private List&lt;Card&gt; handCardObject = new(); // 当前手牌（每回合）&#10;    //FIXME：测试用需要删除&#10;    private void Start()&#10;    {&#10;        InitializeDeck();&#10;        DrawCard(3);&#10;    }&#10;    public void InitializeDeck()&#10;    {&#10;        drawDeck.Clear();&#10;        foreach (var entry in cardManager.currentLibrary.cardLibraryList)&#10;        {&#10;            for (int i = 0; i &lt; entry.amount; i++)&#10;            {&#10;                drawDeck.Add(entry.cardData);&#10;            }&#10;        }&#10;        //TODO:洗牌/更新抽牌堆or弃牌堆数字&#10;    }&#10;    [ContextMenu("测试抽牌")]&#10;    public void TestDrewCard()&#10;    {&#10;        DrawCard(1);&#10;    }&#10;    private void DrawCard(int amount)&#10;    {&#10;        for (int i = 0; i &lt; amount; i++)&#10;        {&#10;            if (drawDeck.Count == 0)&#10;            {&#10;                //TODO:洗牌/更新抽牌堆or弃牌堆数字&#10;            }&#10;            var cardData = drawDeck[^1];&#10;            drawDeck.RemoveAt(drawDeck.Count - 1);&#10;            var card = cardManager.GetCardObject().GetComponent&lt;Card&gt;();&#10;            card.Init(cardData);&#10;            handCardObject.Add(card);&#10;            var delay = i * 0.2f;&#10;            SetCardLayout(delay);&#10;        }&#10;    }&#10;    private void SetCardLayout(float delay)&#10;    {&#10;        for (var i = 0; i &lt; handCardObject.Count; i++)&#10;        {&#10;            Card card = handCardObject[i];&#10;            CardTransform cardTransform = cardLayoutManager.GetCardTransform(i, handCardObject.Count);&#10;            // SetDelay 保证所有牌不同时移动，保证每次抽牌移动移动的时间是一样的&#10;            card.transform.DOScale(Vector3.one, 0.2f).SetDelay(delay).onComplete = () =&gt;&#10;            {&#10;                // 先放大然后移动&#10;                card.transform.DOMove(cardTransform.pos, 0.5f);&#10;                card.transform.DORotateQuaternion(cardTransform.rotation, 0.5f);&#10;            };&#10;            // 设置卡牌的排序&#10;            card.GetComponent&lt;SortingGroup&gt;().sortingOrder = i;&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-03485e163aa0/">← 创建卡牌布局</a><a href="/games/">系列目录</a><a href="/notes/note-5130d0853eda/">卡牌扇形布局 →</a></div></nav>
