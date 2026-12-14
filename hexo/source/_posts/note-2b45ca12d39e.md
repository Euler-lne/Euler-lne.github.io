---
title: "勇士传说｜跳跃"
permalink: "notes/note-2b45ca12d39e/"
date: "2023-07-05T08:22:11.782Z"
updated: "2023-07-05T08:22:11.782Z"
description: "勇士传说学习笔记：跳跃。"
categories: ["游戏开发","Unity","勇士传说"]
tags: ["Unity","勇士传说"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "勇士传说"
note_series_order: 6
---

<div class="note-lead"><span class="note-eyebrow">Unity / 勇士传说</span><p>勇士传说学习笔记：跳跃。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>编辑按键</p><figure class="note-figure"><img src="/images/onenote/8a8937663c99ff4c24bab21b5afd011ec2ea42f3675adef5c7980a48e0056bdd.png" alt="跳跃 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>事件函数</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System;&#10;using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.InputSystem;  //引用库&#10;public class PlayerController : MonoBehaviour&#10;{&#10;    [Header("基本参数")]&#10;    public float speed = 260f;&#10;    public float jumpForce = 16.5f;&#10;    private PlayerInputControl inputControl;         //名字是脚本的名字&#10;    private Vector2 inputDirection;&#10;    private Rigidbody2D rb2D;&#10;    private void Awake()&#10;    {&#10;        //Awake主要是用于变量初始化&#10;        rb2D = GetComponent&lt;Rigidbody2D&gt;();&#10;        inputControl = new PlayerInputControl();    //实例化这个变量&#10;        inputControl.Gameplay.Jump.started += Jump;//小闪电代表事件&#10;        //+= 就是注册事件，把Jump这个函数注册到按下向跳跃键的时候&#10;        //也就是按下跳跃键的那一刻就执行这个函数，可以通过快速修复来生成函数&#10;    }&#10;    private void OnEnable()&#10;    {&#10;        inputControl.Enable();&#10;    }&#10;    private void OnDisable()&#10;    {&#10;        inputControl.Disable();&#10;    }&#10;    private void Update()&#10;    {&#10;        inputDirection = inputControl.Gameplay.Move.ReadValue&lt;Vector2&gt;();&#10;    }&#10;    private void FixedUpdate()&#10;    {&#10;        //刚体主要放到FixedUpdate中&#10;        Move();&#10;    }&#10;    private void Move()&#10;    {&#10;        rb2D.velocity = new Vector2(inputDirection.x * speed * Time.deltaTime, rb2D.velocity.y);&#10;        int faceDirection = (int)transform.localScale.x;&#10;        if (inputDirection.x &gt; 0)&#10;            faceDirection = 1;&#10;        if (inputDirection.x &lt; 0)&#10;            faceDirection = -1;&#10;        //人物翻转&#10;        transform.localScale = new Vector3(faceDirection, 1, 1);&#10;    }&#10;    private void Jump(InputAction.CallbackContext context)&#10;    {&#10;        // throw new NotImplementedException();//删除这一行&#10;        rb2D.AddForce(transform.up * jumpForce, ForceMode2D.Impulse);&#10;    }&#10;}</code></pre></td></tr></table></div><p>更改跳跃力的大小，也可以更改重力加速度的比值</p><figure class="note-figure"><img src="/images/onenote/9292b867f8fd9ad24849c0388dc169af031915e743428d17ad951e3acba35448.png" alt="跳跃 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>已知问题</p><p>1.空中无限跳跃</p><p>2.跳完后松开方向键没有惯性移动</p><p>3.空中方向键卡墙</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>勇士传说</strong><div><a href="/notes/note-caf9b768521f/">← 实现移动和翻转</a><a href="/games/">系列目录</a><a href="/notes/note-8513d4cf60d8/">物理环境检测及绘制 →</a></div></nav>
