---
title: "unity｜安卓分辨率"
permalink: "notes/note-73ebee44a868/"
date: "2023-04-06T12:38:57.593Z"
updated: "2023-04-06T12:38:57.593Z"
description: "unity学习笔记：安卓分辨率。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 16
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：安卓分辨率。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>Unity2D无数踩坑得到的安卓手机屏幕自适应完美解决方案，这一篇就够了 | 码农家园 (codenong.com)</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.UI;&#10;public class CameraAdapter : MonoBehaviour&#10;{&#10;  public float PhoneWidth;&#10;  public float PhoneHeight=Screen.height;&#10;  public float RateOfPhone ;&#10;  public float MyWidth = 1080;&#10;  public float MyHeight = 1920;&#10;  public float RateOfDesine;&#10;  public float TSize = 23.65f;&#10;  public void FitCamera(Camera camera)&#10;  {&#10;  PhoneWidth = Screen.width;&#10;  PhoneHeight = Screen.height;&#10;  RateOfDesine = MyHeight / MyWidth;&#10;    RateOfPhone = PhoneHeight / PhoneWidth;&#10;    if (RateOfPhone == RateOfDesine)&#10;      camera.orthographicSize = TSize;&#10;    else if (RateOfPhone &gt; RateOfDesine)&#10;      camera.orthographicSize = PhoneHeight * TSize/ MyHeight;&#10;       else if(RateOfPhone &gt; RateOfDesine)&#10;      camera.orthographicSize = PhoneWidth * TSize / MyWidth;&#10;  }&#10;  private void Awake()&#10;  {&#10;   // Screen.SetResolution(1080, 1920, true);&#10;    FitCamera(transform.GetComponent&lt;Camera&gt;());&#10;  }&#10;}</code></pre></td></tr></table></div><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using UnityEngine;&#10;public class CameraControl : MonoBehaviour&#10;{&#10;#if UNITY_ANDROID || UNITY_IOS&#10;    [Tooltip("设计分辨率（横屏模式）")]&#10;    public Vector2 designResolution = new Vector2(1920, 1080);&#10;    [Tooltip("设计分辨率下的正交相机尺寸")]&#10;    public float designOrthographicSize = 5f;&#10;    private void Start()&#10;    {&#10;        // 设置为横屏模式（根据需求调整）&#10;        Screen.orientation = ScreenOrientation.LandscapeLeft;&#10;        // 计算设计宽高比和当前宽高比&#10;        float designAspect = designResolution.x / designResolution.y;&#10;        float currentAspect = (float)Screen.width / Screen.height;&#10;        // 根据宽高比调整相机尺寸&#10;        Camera.main.orthographicSize = currentAspect &gt; designAspect&#10;            ? designOrthographicSize&#10;            : designOrthographicSize * (designAspect / currentAspect);&#10;    }&#10;#endif&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-49755c946bdd/">← 坐标转换</a><a href="/games/">系列目录</a><a href="/notes/note-726ba85ae00f/">单例 →</a></div></nav>
