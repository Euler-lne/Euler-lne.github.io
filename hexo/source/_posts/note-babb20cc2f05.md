---
title: "王国之梦｜洗牌逻辑"
permalink: "notes/note-babb20cc2f05/"
date: "2025-01-05T15:28:18.471Z"
updated: "2025-01-05T15:28:18.471Z"
description: "王国之梦学习笔记：洗牌逻辑。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 18
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：洗牌逻辑。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>循环一遍所有手牌，然后随机找找到除去自己以外的牌的下标然后交换；这里采用比如当前下标为index，那么需要从 index 到 Count-1 之间的所有牌中随便挑选一张牌于index交换</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>private void Shuffle()&#10;{&#10;    for (int i = 0; i &lt; drawDeck.Count - 1; i++)&#10;    {&#10;        int index = Random.Range(i + 1, drawDeck.Count);&#10;        var temp = drawDeck[i];&#10;        drawDeck[i] = drawDeck[index];&#10;        drawDeck[index] = temp;&#10;    }&#10;}&#10;private int FindCardIndex(Card card)&#10;{&#10;    bool hasSame = false;&#10;    for (int i = 0; i &lt; handCardObject.Count; i++)&#10;    {&#10;        if (card.cardData == handCardObject[i].cardData)&#10;        {&#10;            hasSame = true;&#10;        }&#10;        if (hasSame &amp;&amp; card.cardData != handCardObject[i].cardData)&#10;            return i;&#10;    }&#10;    return -1;&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-094c54823110/">← 攻击牌的拖拽指针</a><a href="/games/">系列目录</a><a href="/notes/note-cc79562bb68a/">人物制作 导入Spine →</a></div></nav>
