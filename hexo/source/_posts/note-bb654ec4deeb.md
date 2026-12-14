---
title: "王国之梦｜* 执行卡牌效果 *"
permalink: "notes/note-bb654ec4deeb/"
date: "2025-01-08T07:23:55Z"
updated: "2025-01-08T07:23:55Z"
description: "王国之梦学习笔记：* 执行卡牌效果 *。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 21
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：* 执行卡牌效果 *。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>SO文件，抽象类多台继承</p><p>抽象类基类用于保存卡牌执行的效果</p><p>卡牌执行的数值</p><p>执行对象</p><p>自己</p><p>单体人</p><p>群伤</p><p>抽象执行方法（只需要声明不需要实现）</p><p>参数1：发出游戏对象</p><p>参数2：被发生效果的游戏对象</p><p>继承抽象类的类：实现抽象方法，常见各种可能的效果，然后在Card Data SO文件中添加一个列表来逐个实现这些方法</p><p>创建一个抽象类Effect，这个类又一些基本的属性，和一些待实现的方法</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;public abstract class Effect : ScriptableObject&#10;{&#10;    public int value;&#10;    public EffectTargetType targetType;&#10;    public abstract void Execute(CharacterBase from, CharacterBase to);&#10;}</code></pre></td></tr></table></div><p>然后创建一个类Damage Effect用于实现伤害计算</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;[CreateAssetMenu(fileName = "DamageEffect", menuName = "Card Effects/Damage Effect")]&#10;public class DamageEffect : Effect&#10;{&#10;    public override void Execute(CharacterBase from, CharacterBase to)&#10;    {&#10;        switch (targetType)&#10;        {&#10;            case EffectTargetType.Self:&#10;                break;&#10;            case EffectTargetType.Target:&#10;                break;&#10;            case EffectTargetType.All:&#10;                break;&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><p>以后只要有新的功能都可以继承这个抽象类</p><p>最后在Card Data中创建一个列表用于标注当前卡牌可以实现的方法</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;[CreateAssetMenu(fileName = "CardDataSO", menuName = "Card/CardDataSO")]&#10;public class CardDataSO : ScriptableObject&#10;{&#10;    public Sprite imageIcon;&#10;    public int cost;&#10;    [TextArea] public string description;&#10;    public CardType cardType;&#10;    public List&lt;Effect&gt; effects;&#10;}</code></pre></td></tr></table></div><figure class="note-figure"><img src="/images/onenote/d7cb335858777b4406d3f764faa9c3f70448c7fab665dd2ecd2b4dfa588d2d03.png" alt="* 执行卡牌效果 * · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>注意将敌人的Layer放在可以鼠标检测的层级</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-5fd0203c07ab/">← * 任务基类代码 *</a><a href="/games/">系列目录</a><a href="/notes/note-e091034d8758/">血条 UIToolKit →</a></div></nav>
