---
title: "勇士传说｜实现移动和翻转"
permalink: "notes/note-caf9b768521f/"
date: "2023-07-05T07:52:25.062Z"
updated: "2023-07-05T07:52:25.062Z"
description: "勇士传说学习笔记：实现移动和翻转。"
categories: ["游戏开发","Unity","勇士传说"]
tags: ["Unity","勇士传说"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "勇士传说"
note_series_order: 5
---

<div class="note-lead"><span class="note-eyebrow">Unity / 勇士传说</span><p>勇士传说学习笔记：实现移动和翻转。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>Rigidbody 2D</p><p>移动</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.InputSystem;  //引用库&#10;public class PlayerController : MonoBehaviour&#10;{&#10;    public float speed;&#10;    private PlayerInputControl inputControl;         //名字是脚本的名字&#10;    private Vector2 inputDirection;&#10;    private Rigidbody2D rb2D;&#10;    private void Awake() {&#10;        //Awake主要是用于变量初始化&#10;        inputControl = new PlayerInputControl();    //实例化这个变量&#10;        rb2D = GetComponent&lt;Rigidbody2D&gt;();&#10;    }&#10;    private void OnEnable() {&#10;        inputControl.Enable();&#10;    }&#10;    private void OnDisable() {&#10;        inputControl.Disable();&#10;    }&#10;    private void Update() {&#10;        inputDirection = inputControl.Gameplay.Move.ReadValue&lt;Vector2&gt;();&#10;    }&#10;    private void FixedUpdate() {&#10;        //刚体主要放到FixedUpdate中&#10;        Move();&#10;    }&#10;    private void Move() {&#10;        rb2D.velocity = new Vector2(inputDirection.x * speed * Time.deltaTime, rb2D.velocity.y);&#10;    }&#10;}</code></pre></td></tr></table></div><p>翻转</p><p>两种方法</p><figure class="note-figure"><img src="/images/onenote/646eb988b9ab0958de9989e83c3d97a7750a6952d8d0836673aa420510895856.png" alt="实现移动和翻转 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>Transfrom是每一个游戏物体必须自带的不需要获取组件</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void Move()</p><p>{</p><p>    //需要乘上Time.deltaTime，这样才准确</p><p>  rb2D.velocity = new Vector2(inputDirection.x * speed * Time.deltaTime, rb2D.velocity.y);</p><p>  int faceDirection = (int)transform.localScale.x;</p><p>  if (inputDirection.x &gt; 0)</p><p>    faceDirection = 1;</p><p>  if (inputDirection.x &lt; 0)</p><p>    faceDirection = -1;</p><p>&nbsp; &nbsp; //人物翻转</p><p>  transform.localScale = new Vector3(faceDirection, 1, 1);</p><p>}</p></td></tr></table></div><p>用local Scale的条件，锚点位于中线，原本的缩放比例为1</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>勇士传说</strong><div><a href="/notes/note-b22eb9c4aec5/">← 创建及配置新的输入系统</a><a href="/games/">系列目录</a><a href="/notes/note-2b45ca12d39e/">跳跃 →</a></div></nav>
