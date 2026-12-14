---
title: "王国之梦｜能量判断"
permalink: "notes/note-d7d61bd1d138/"
date: "2025-01-20T03:54:41Z"
updated: "2025-01-20T03:54:41Z"
description: "王国之梦学习笔记：能量判断。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 27
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：能量判断。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>创建一个int Variable的变量来表示当前的能量</p><figure class="note-figure"><img src="/images/onenote/d37954d2a00595fedbd063628f595952b3304a15b9ad1783afc09ddba8d5ec5e.png" alt="能量判断 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>在player代码中添加这个属性</p><figure class="note-figure"><img src="/images/onenote/b9eb6112df552cf97f6ef0044323cb4ba2ebc551793eefa091c90e692e515721.png" alt="能量判断 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>Cost Mana Event 激发起Player中的Mana Update事件，然后Mana Update由于更改了Mana的值，激发起了Game Panel中的Energy然后修改这个值的显示</p><p>在能打出卡牌的时候调用Cost Mana Event</p><figure class="note-figure"><img src="/images/onenote/2f6d4b1cf5e8513ec85d9eb59e6337b3ee188e18fe35783a660a71c7275db899.png" alt="能量判断 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>在Card Deck中每次更新了一下卡牌布局都调用一个Update Cost方法，用于判断这张卡牌可不可以执行</p><figure class="note-figure"><img src="/images/onenote/3b3be5da09c5ae1fd6f157e5fd5bd62ff41f4e8ceba02c7807c13ecf285a5e3a.png" alt="能量判断 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>特别注意，需要一个新的事件来告诉Player Mana的值被改变了，Player Mana Changed Event只是用于激发那些由于这个值改变了产生的变化，player Mana的变化是需要另外一个事件来激发的；要么直接改变Current Mana的值然后，就直接激发了Player Mana Changed Event，但是这样是不好的，耦合性太高了，所以由新家了一个事件来告诉player Mana的值改变了</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>public class Player : CharacterBase&#10;{&#10;    public IntVariable mana;&#10;    public int maxMana;&#10;    public int CurrentMana&#10;    {&#10;        get =&gt; mana.currentValue;&#10;        private set =&gt; mana.SetValue(value);&#10;    }&#10;    private void OnEnable()&#10;    {&#10;        mana.maxValue = maxMana;&#10;        CurrentMana = maxMana;&#10;    }&#10;    public void OnPlayerTurnBegin()&#10;    {&#10;        CurrentMana = maxMana;&#10;    }&#10;    public void UpdateMana(int cost)&#10;    {&#10;        CurrentMana -= cost;&#10;        if (CurrentMana &lt;= 0)&#10;            CurrentMana = 0;&#10;    }&#10;}</code></pre></td></tr></table></div><p>BUG：在箭头拖拽执行后卡牌的运动效果很迅速。原因是，当要生成箭头的时候之前默认直接跳过了On Drag函数，但是在On Drag函数中通过事件的方法把Card Select取消激活，但是在箭头执行也就是攻击牌的时候没有取消激活，导致当松手的时候Card Select认为这个是一个鼠标划出事件，鼠标划出会更新一遍Layout，然后打出卡牌又要更新一遍，导致动画效果很迅速</p><figure class="note-figure"><img src="/images/onenote/607beed49c1c51c7db0e35182c0caea4ff65451964a0d9509a657133bad63f43.png" alt="能量判断 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-639519584aaf/">← 回合转换</a><a href="/games/">系列目录</a><a href="/notes/note-81389ab82e7a/">防御 →</a></div></nav>
