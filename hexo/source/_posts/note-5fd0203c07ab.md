---
title: "王国之梦｜* 任务基类代码 *"
permalink: "notes/note-5fd0203c07ab/"
date: "2025-01-08T07:02:13Z"
updated: "2025-01-08T07:02:13Z"
description: "王国之梦学习笔记：* 任务基类代码 *。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 20
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：* 任务基类代码 *。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>多思考实现的方法以及为什么这样做</p><p>保存血量SO</p><p>血量变化事件</p><p>人物基类</p><p>创建一个文件夹Character，其中创建一个脚本Character Base，这个为人物的最基本的类，玩家和敌人都要继承这个类</p><p>人物血量</p><p>获得动画组件</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;public class CharacterBase : MonoBehaviour&#10;{&#10;    public int maxHp;&#10;    protected Animator animator;&#10;    protected virtual void Awake()&#10;    {&#10;        animator = GetComponent&lt;Animator&gt;();&#10;    }&#10;}</code></pre></td></tr></table></div><p>创建一个Variable文件夹，其中保存各种SO文件，例如Int Variable 脚本，这个脚本生成的文件可以保存各种int数值的变量，这样可以方便实现各种消息的传递；这里在设置当前值的时候启用了事件，一个应用场景是，角色受伤了，调用这个了Set Value，然后会激发事件，之后可以进行UI的调整……</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;[CreateAssetMenu(fileName = "IntVariable", menuName = "Variable/IntVariable")]&#10;public class IntVariable : ScriptableObject&#10;{&#10;    public int maxValue;&#10;    public int currentValue;&#10;    public IntEventSO ValueChangedEvent;&#10;    public void SetValue(int value)&#10;    {&#10;        currentValue = value;&#10;        ValueChangedEvent.RaiseEvent(value, this);&#10;    }&#10;}</code></pre></td></tr></table></div><figure class="note-figure"><img src="/images/onenote/6bb27d5c6397bab05649fce75918eaa1b77859ccbbcc6eb41c284a310065a489.png" alt="* 任务基类代码 * · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>为了专门监听血量变化，在Event中创建一个int专门的事件以及监听 IntEventSO，IntEventListener</p><figure class="note-figure"><img src="/images/onenote/c4a1d235c4047933d820b265e523f11ace8200e5c61612b66d08bce57728d11f.png" alt="* 任务基类代码 * · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>创建监听的SO文件</p><figure class="note-figure"><img src="/images/onenote/86be232873f9f99df9f8e32c407d26737d950c516451c0124716654b2a83e238.png" alt="* 任务基类代码 * · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>给上述 SO文件添加对应的Event SO，这样就可以直接在血量变换的时候激发事件</p><figure class="note-figure"><img src="/images/onenote/1599ccf407bea50675e122cf6186c8e53f4375ce2b1cb17602f23c3d5a32efe5.png" alt="* 任务基类代码 * · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>所以一旦血量变化了，就直接开启事件</p><p>为什么在下面还有一个maxHp呢？因为需要通过这个maxHp给hp的max赋值，这样就直接修改挂载的的脚本而不是修改SO文件</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using UnityEngine;&#10;public class CharacterBase : MonoBehaviour&#10;{&#10;    public int maxHp;&#10;    public IntVariable hp;&#10;    public int CurHP { get =&gt; hp.currentValue; set =&gt; hp.SetValue(value); }&#10;    protected Animator animator;&#10;    private bool isDead;&#10;    protected virtual void Awake()&#10;    {&#10;        animator = GetComponent&lt;Animator&gt;();&#10;    }&#10;    void Start()&#10;    {&#10;        hp.maxValue = maxHp;&#10;        CurHP = maxHp;&#10;    }&#10;    public void TakeDamage(int damage)&#10;    {&#10;        // FIXME:防御值&#10;        if (CurHP &gt; damage)&#10;        {&#10;            CurHP -= damage; // 只要一设置就会调用事件&#10;        }&#10;        else&#10;        {&#10;            CurHP = 0;&#10;            // 当前玩家死亡&#10;            isDead = true;&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><p>上述代码操控的是SO文件作为血量的数据库，操作血量通过Cur HP从而间接的操控hp 也就是Int Variable</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-cc79562bb68a/">← 人物制作 导入Spine</a><a href="/games/">系列目录</a><a href="/notes/note-bb654ec4deeb/">* 执行卡牌效果 * →</a></div></nav>
