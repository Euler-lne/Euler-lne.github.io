---
title: "小狐狸｜动画"
permalink: "notes/note-a7ec25e5bebe/"
date: "2023-01-14T10:06:15.921Z"
updated: "2023-01-14T10:06:15.921Z"
description: "小狐狸学习笔记：动画。"
categories: ["游戏开发","Unity","小狐狸"]
tags: ["Unity","小狐狸"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "小狐狸"
note_series_order: 2
---

<div class="note-lead"><span class="note-eyebrow">Unity / 小狐狸</span><p>小狐狸学习笔记：动画。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>代码：</p><p>检测跳跃到地面</p><p>1.将瓦片的图层改为Ground</p><figure class="note-figure"><img src="/images/onenote/240fcfe8cb781e04b96c2451c99a1b257343e0301757ce3760f8a1cf00763879.png" alt="动画 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>2.在代码中设置一个公开变量</p><pre><code>public LayerMask ground;//获取地面信息</code></pre><p>3.将Ground作为参数传递给代码</p><figure class="note-figure"><img src="/images/onenote/a74b3ed6c4bacf53b69d4a7143c5af0db2ea4a3102c39c14c1fa41cf3957e4dc.png" alt="动画 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><pre><code>using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class PlayerController : MonoBehaviour&#10;{&#10;  private Rigidbody2D rb;&#10;  public float speed;&#10;  public float jumpforce;&#10;  private Animator anim;&#10;&nbsp; &nbsp; public LayerMask ground;//获取地面信息&#10;  private Collider2D coll;&#10;  // Start is called before the first frame update&#10;  void Start()&#10;  {&#10;    rb = GetComponent&lt;Rigidbody2D&gt;();&#10;    anim = GetComponent&lt;Animator&gt;();&#10;    coll = GetComponent&lt;Collider2D&gt;();&#10;  }&#10;  // Update is called once per frame&#10;&nbsp; &nbsp; void FixedUpdate()//使得每个电脑都根据相应的帧数来改变，Update有电脑差异&#10;  {&#10;    Movement();&#10;    SwitchAnim();&#10;  }&#10;  void Movement()&#10;  {&#10;&nbsp; &nbsp; &nbsp; &nbsp; float horizontalmove = Input.GetAxis("Horizontal");//获得-1到1之间的数字&#10;    if (!Mathf.Approximately(horizontalmove, 0f))&#10;    {&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //改变速度，注意y的速度不变而不是0&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; rb.velocity = new Vector2(horizontalmove * speed * Time.deltaTime, rb.velocity.y);//再乘上Time.deltaTime，使得不跳帧比较平滑&#10;      anim.SetFloat("running", Mathf.Abs(horizontalmove));&#10;      anim.SetBool("idel", false);&#10;      if (horizontalmove &lt; 0)&#10;        transform.localScale = new Vector3(-1, 1, 1);&#10;      else&#10;        transform.localScale = new Vector3(1, 1, 1);&#10;    }&#10;&nbsp; &nbsp; &nbsp; &nbsp; //角色跳跃&#10;&nbsp; &nbsp; &nbsp; &nbsp; if (Input.GetButtonDown("Jump"))//当这个按键被按下，Jump是看unity中的input设置来的&#10;    {&#10;      rb.velocity = new Vector2(rb.velocity.x, jumpforce * Time.deltaTime);&#10;      anim.SetBool("jumping", true);&#10;      anim.SetBool("idel", false);&#10;    }&#10;  }&#10;  void SwitchAnim()&#10;  {&#10;    if (anim.GetBool("jumping"))&#10;    {&#10;      if (rb.velocity.y &lt; 0)&#10;      {&#10;        anim.SetBool("jumping", false);&#10;        anim.SetBool("falling", true);&#10;      }&#10;    }&#10;    else if (coll.IsTouchingLayers(ground))&#10;    {&#10;      anim.SetBool("falling", false);&#10;      anim.SetBool("idel", true);&#10;    }&#10;  }&#10;}</code></pre></section></div>

<nav class="note-series" aria-label="系列导航"><strong>小狐狸</strong><div><a href="/notes/note-fddc642154ef/">← 瓦片、角色移动</a><a href="/games/">系列目录</a><a href="/notes/note-74f9e1df8a38/">移动BUG和镜头和瓦片条状 →</a></div></nav>
