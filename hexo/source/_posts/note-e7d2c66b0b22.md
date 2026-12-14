---
title: "迷失岛｜互动功能的实现以及保存"
permalink: "notes/note-e7d2c66b0b22/"
date: "2023-09-17T13:47:40.232Z"
updated: "2023-09-17T13:47:40.232Z"
description: "迷失岛学习笔记：互动功能的实现以及保存。"
categories: ["游戏开发","Unity","迷失岛"]
tags: ["Unity","迷失岛"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "迷失岛"
note_series_order: 6
---

<div class="note-lead"><span class="note-eyebrow">Unity / 迷失岛</span><p>迷失岛学习笔记：互动功能的实现以及保存。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>在场景中添加信箱，注意更改标签和添加碰撞体</p><p>创建Mail Box脚本</p><p>其需要钥匙</p><figure class="note-figure"><img src="/images/onenote/0c9affba30c7fbb15eb917821fbcbd67687d28a299e7bf4c13ee9a45ac129b96.png" alt="互动功能的实现以及保存 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class MailBox : Interactive&#10;{&#10;    private SpriteRenderer spriteRenderer;//用于切换图片显示&#10;    private BoxCollider2D coll;//检测成功后关闭碰撞体，防止多次检测&#10;    public Sprite openSprite;//保存打开邮箱的图片&#10;    private void Awake()&#10;    {&#10;        spriteRenderer = GetComponent&lt;SpriteRenderer&gt;();&#10;        coll = GetComponent&lt;BoxCollider2D&gt;();&#10;    }&#10;    protected override void OnClickedAction()&#10;    {&#10;        spriteRenderer.sprite = openSprite;&#10;    }&#10;}</code></pre></td></tr></table></div><p>添加信（注意标签和碰撞体）</p><figure class="note-figure"><img src="/images/onenote/17a894920fe49c05c86dca95e2a35e4ad2314d0d6451bec16b62211d0d067a61.png" alt="互动功能的实现以及保存 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class MailBox : Interactive&#10;{&#10;    private SpriteRenderer spriteRenderer;//用于切换图片显示&#10;    private BoxCollider2D coll;//检测成功后关闭碰撞体，防止多次检测&#10;    public Sprite openSprite;//保存打开邮箱的图片&#10;    private void Awake()&#10;    {&#10;        spriteRenderer = GetComponent&lt;SpriteRenderer&gt;();&#10;        coll = GetComponent&lt;BoxCollider2D&gt;();&#10;    }&#10;    private void OnEnable() {&#10;        EventHandler.AfterScensUnloadEvent += OnAfterScensUnloadEvent;&#10;    }&#10;    private void OnDisable() {&#10;        EventHandler.AfterScensUnloadEvent -= OnAfterScensUnloadEvent;&#10;    }&#10;    /// &lt;summary&gt;&#10;    /// 在场景加载之后检测物品是否已经被用&#10;    /// &lt;/summary&gt;&#10;    private void OnAfterScensUnloadEvent()&#10;    {&#10;        if(!isDone)&#10;        {&#10;            transform.GetChild(0).gameObject.SetActive(false);&#10;        }&#10;        else&#10;        {&#10;            spriteRenderer.sprite = openSprite;&#10;            coll.enabled = false;&#10;            transform.GetChild(0).gameObject.SetActive(true);&#10;        }&#10;    }&#10;    protected override void OnClickedAction()&#10;    {&#10;        spriteRenderer.sprite = openSprite;&#10;        transform.GetChild(0).gameObject.SetActive(true);&#10;    }&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>迷失岛</strong><div><a href="/notes/note-b58125f6ebfc/">← 可互动逻辑</a><a href="/games/">系列目录</a></div></nav>
