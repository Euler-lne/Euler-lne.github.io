---
title: "3D RPG 基础｜使用事件解耦鼠标点击与指针贴图"
permalink: "notes/note-7c3e1e5e03f4/"
date: "2023-01-19T07:50:52.409Z"
updated: "2023-01-19T07:50:52.409Z"
description: "把 Inspector 绑定改为 C# 事件，并整理鼠标指针的显示逻辑。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 5
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>把 Inspector 绑定改为 C# 事件，并整理鼠标指针的显示逻辑。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

上一篇通过 Inspector 绑定点击事件，这篇继续整理代码层面的连接方式：MouseManager 发布点击坐标，角色订阅事件，减少手工拖拽依赖。

## 通过事件传递坐标

原示例使用 Action<Vector3> 声明 OnMouseClicked。射线命中地面并满足输入条件后，通过事件把命中点交给订阅者。

这里要区分“按住鼠标”和“按下鼠标的那一帧”。原代码使用 GetMouseButton(0)，会在按住时持续触发；若项目只希望一次点击触发一次，需要另外调整输入判断，不能把两种行为混为一谈。

## 单例与订阅生命周期

项目用单例访问 MouseManager，但访问方便不代表可以忽略订阅清理。角色离开场景或销毁后，应取消之前的订阅，避免旧角色继续接收坐标，或者再次进入场景时重复执行回调。

## 设置鼠标贴图

指针显示由鼠标命中的目标决定。原笔记记录了图片导入、压缩与尺寸检查，再由 MouseManager 保存指针贴图引用，根据交互对象切换显示。

输入分发与指针外观可以放在同一个管理器里，但排错时要分别检查：先确认坐标事件正确，再检查贴图导入与指针切换。这样更容易找到问题属于哪一部分。

## 原项目代码对照

以下代码来自原笔记，保留供后续对照。已修正明显的注释与拼写问题，尚未在原 Unity 工程中重新运行。

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;
// [System.Serializable]
// //由于这个类不是继承MonoBehaviour的要被系统序列化才可以被显示
// //设置Event，创建事件，这个事件使用的是Vector3这个变量，继承UnityEvent
// public class Vector3ClickEvent : UnityEvent<Vector3>//尖括号里面是引用的类型，Vector3的一个类型
// {
// }
```

## 完整图文与操作记录

<div class="onenote-article"><figure class="note-figure"><img src="/images/onenote/3199f29fb55fba5d1d3355d15e34c20c6ec9e3745df4ab0a584835e51940b50f.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><section><p>改进：使用单例</p><pre><code>using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using System;&#10;// [System.Serializable]&#10;// //由于这个类不是继承MonoBehaviour的要被系统序列化才可以被显示&#10;// //设置Event，创建事件，这个事件使用的是Vecter3这个变量，继承UnityEvent&#10;// public class EventVecter3 : UnityEvent&lt;Vector3&gt;//尖括号里面是引用的类型，Vecter3的一个类型&#10;// {&#10;// }&#10;// 不使用拖拽的方法所以可以注释掉&#10;public class MouseManager : MonoBehaviour&#10;{&#10;  public static MouseManager instance;&#10;&nbsp; &nbsp; public event Action&lt;Vector3&gt; OnMouseClicked;//创建一个event Action&lt;&gt;尖括号里面放参数，只用event需要using System&#10;&nbsp; &nbsp; RaycastHit hitInfo;//射线碰撞的信息&#10;  private void Awake()&#10;  {&#10;    if (instance != null)&#10;      Destroy(gameObject);&#10;    else&#10;      instance = this;&#10;  }&#10;  private void Update()&#10;  {&#10;    SetCursorTexture();&#10;    MouseControl();&#10;  }&#10;&nbsp; &nbsp; //设置指针的贴图&#10;&nbsp; &nbsp; //这个是一直发射射线&#10;  void SetCursorTexture()&#10;  {&#10;&nbsp; &nbsp; &nbsp; &nbsp; //把鼠标点击的点转换为一条从主摄像机发出的射线&#10;    Ray ray = Camera.main.ScreenPointToRay(Input.mousePosition);&#10;&nbsp; &nbsp; &nbsp; &nbsp; //Physics.Raycast(ray,out hitInfo)射线碰撞并返回hitInfo，hitInfo就是鼠标点击的物体&#10;    if (Physics.Raycast(ray, out hitInfo))&#10;    {&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //切换鼠标贴图&#10;    }&#10;  }&#10;&nbsp; &nbsp; //点击鼠标且在Ground上才移动角色&#10;  void MouseControl()&#10;  {&#10;&nbsp; &nbsp; &nbsp; &nbsp; //Input.GetMouseButton(0)获取鼠标点击事件0是鼠标左键，hitInfo.collider != null点击到的物体不为空&#10;    if (Input.GetMouseButton(0) &amp;&amp; hitInfo.collider != null)&#10;    {&#10;      if (hitInfo.collider.gameObject.CompareTag("Ground"))&#10;      {&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //?代表当前的这个事件是否为空，如果不为空将执行Invoke将其启动&#10;        OnMouseClicked?.Invoke(hitInfo.point);&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //每次点击鼠标，点击到地面上，那么就将点击到地面的这个点的坐标传回来给这个事件&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //然后就可以把角色的Agent的distination设置到那个点，这样就可以移动了&#10;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; / /只要满足if条件那么就会执行所有加入到OnMouseClicked里面的函数方法&#10;      }&#10;    }&#10;  }&#10;}</code></pre><figure class="note-figure"><img src="/images/onenote/88c78a16d0e6726f422ff7fda94404b812824eb33050f84a8fb8add339da9964.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>把图片设置为Cursor</p><figure class="note-figure"><img src="/images/onenote/863fc7e4263b955f9981cd69723adb8b13363cfd4767dcee0cd9653a7edef5d5.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>没有压缩</p><figure class="note-figure"><img src="/images/onenote/66f5c694ecf43412055071dae01afab30183570a429e6f44762a3657eea11e0c.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>调整大小</p><figure class="note-figure"><img src="/images/onenote/c33bf09bddbf9c1f3b9c9c0a166f08d0a8fbaaa7f142f12ab405e3313ebbf2f3.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>在Mouse Manager中声明图片变量</p><p>以便更改鼠标指针效果</p><figure class="note-figure"><img src="/images/onenote/ed725bb39852807f0e5b433accdf42c33e96db52d34071a2cef46baae8e9c35d.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><h2>鼠标贴图报错：</h2><figure class="note-figure"><img src="/images/onenote/10705332ba3b72d1f476804ce375d2851f17230415e0152555d03af640540d0a.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/8b8545e26f0acc7936e9a3a563bfedc36d6e749985572d56120ea63e6bc8fe3d.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><figure class="note-figure"><img src="/images/onenote/8f36114ab8eaa5f6968c5e1518754954091e2cdb071c193f519d4bf95b53d532.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><figure class="note-figure"><img src="/images/onenote/9777daa8fcd9b93cb04d8c3d67177440c5a048d95c33553e194a959cad9e8594.png" alt="使用事件解耦鼠标点击与指针贴图 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-9bf97af3e1a5/">← MouseManager：鼠标点击与角色移动</a><a href="/games/">系列目录</a><a href="/notes/note-95819c4e6251/">镜头跟随 →</a></div></nav>
