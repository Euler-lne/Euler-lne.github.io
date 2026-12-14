---
title: "3D RPG 基础｜MouseManager：鼠标点击与角色移动"
permalink: "notes/note-9bf97af3e1a5/"
date: "2023-01-19T03:36:36.776Z"
updated: "2023-01-19T03:36:36.776Z"
description: "通过屏幕射线取得地面坐标，再把点击事件传递给角色。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 4
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>通过屏幕射线取得地面坐标，再把点击事件传递给角色。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

鼠标点击屏幕得到的是屏幕位置，角色移动需要的是场景中的目标点。MouseManager 的作用，就是把这两者连接起来。

## 从鼠标位置取得场景坐标

项目从主摄像机调用 ScreenPointToRay，将鼠标位置转换为射线，再通过 Physics.Raycast 检测命中的物体。只有命中有效地面时，才把碰撞点传递给移动逻辑。

原笔记使用带 Vector3 参数的 UnityEvent，把事件暴露到 Inspector。这样可以在编辑器中绑定角色或移动组件，完成“点击地面—传递坐标—设置目标”的流程。

## 事件与移动组件各自负责什么

MouseManager 负责输入与命中信息，角色的导航组件负责执行移动。事件接收方需要将地面坐标交给 NavMeshAgent，而不必再次计算鼠标射线。

原始示例把事件类型命名为 EventVecter3。文章中统一使用 Vector3 的正确拼写；自定义类型如果需要重命名，也必须同步修改声明与引用。

## 检查移动效果

确认点击目标能够传递之后，再调整转向速度、移动速度和停止距离。停止距离是项目参数，不是固定不变的默认答案。靠近目标时是否减速，还与 Auto Braking 设置有关。

原页的完整事件脚本会在下方保留，属于项目学习示例，尚未在原 Unity 工程中重新运行。

## 原项目代码对照

以下代码来自原笔记，保留供后续对照。已修正明显的注释与拼写问题，尚未在原 Unity 工程中重新运行。

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Events;
[System.Serializable]
//由于这个类不是继承MonoBehaviour的要被系统序列化才可以被显示
//设置Event，创建事件，这个事件使用的是Vector3这个变量，继承UnityEvent
public class Vector3ClickEvent : UnityEvent<Vector3>//尖括号里面是引用的类型，Vector3的一个类型
{
}
```

## 完整图文与操作记录

<div class="onenote-article"><section><p>鼠标点击事件-&gt;挂载物体（序列化）-&gt;获取鼠标点击的数值</p><p>点击人物移动：</p><p>需要Event功能</p><p>空项目挂载Mous Manager</p><figure class="note-figure"><img src="/images/onenote/4d96f8f791500fe59ed680d234f5a0011b875bb21e63cb7ed89b1337adf5782b.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><h2>需要鼠标点击事件：</h2><p>Event功能要一个命名空间</p><figure class="note-figure"><img src="/images/onenote/9a430b83dc452ca9c3df3cbcd42e7d2efe53bc8121943d7c428fb7737c071739.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/94cfddf8293dd55b50e369e3836373bf211fb0f02220fb5f4a20b264e6fc0605.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/df781802071857dabd05572aaf43a672b9bc00019536458538851fe320667aa2.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>全部</p><figure class="note-figure"><img src="/images/onenote/302ac4f494c163d2efdc32033caa31b2e23a8c6763e1216ccd25d50d67eae21d.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>回到Unity可以看到类被显示，如果没有</p><pre><code>[System.Serializable]</code></pre><p>也就是序列化就不可以被显示</p><p>这样就有了一个事件，类似于UI中Buttom的事件一样，这里直接就可以添加事件，然后绑定物体的方法，和Buttom类似</p><figure class="note-figure"><img src="/images/onenote/7ccd351d263eb018829b4a267e203052a9efca88cace9c532ef560f3df2e6e99.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>点击加号</p><figure class="note-figure"><img src="/images/onenote/efdf0c20d3cd1e6e90be0460ccae55e7c1d03f53ea3ce6013159f875da789fc5.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>游戏角色添加进去</p><figure class="note-figure"><img src="/images/onenote/3199f29fb55fba5d1d3355d15e34c20c6ec9e3745df4ab0a584835e51940b50f.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>由于游戏角色加入了Nav所以可以直接就用NavMeshAgent.destination</p><p>但是目前还不可以移动，因为还没有获取鼠标点击屏幕上的数值，之前只是有了鼠标点击事件</p><p>把屏幕上的点转换为射线，屏幕以为就是摄像机</p><figure class="note-figure"><img src="/images/onenote/05687523b1b119bcabbc0c9d81222150e6482e5d36340a471929ec578331f8b5.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.Events;&#10;[System.Serializable]&#10;//由于这个类不是继承MonoBehaviour的要被系统序列化才可以被显示&#10;//设置Event，创建事件，这个事件使用的是Vecter3这个变量，继承UnityEvent&#10;public class EventVecter3 : UnityEvent&lt;Vector3&gt;//尖括号里面是引用的类型，Vecter3的一个类型&#10;{&#10;}</code></pre><p>public class MouseManager : MonoBehaviour</p><p>{</p><p>&nbsp; &nbsp; public EventVecter3 OnMouseClicked;//在MonoBehaviour中声明类</p><p>&nbsp; &nbsp; RaycastHit hitInfo;//射线碰撞的信息</p><p>  private void Update()</p><p>  {</p><p>    SetCursorTexture();</p><p>    MouseControl();</p><p>  }</p><p>&nbsp; &nbsp; //设置指针的贴图</p><p>&nbsp; &nbsp; //这个是一直发射射线</p><p>  void SetCursorTexture()</p><p>  {</p><p>&nbsp; &nbsp; &nbsp; &nbsp; //把鼠标点击的点转换为一条从主摄像机发出的射线</p><p>    Ray ray = Camera.main.ScreenPointToRay(Input.mousePosition);</p><p>&nbsp; &nbsp; &nbsp; &nbsp; //Physics.Raycast(ray,out hitInfo)射线碰撞并返回hitInfo，hitInfo就是鼠标点击的物体</p><p>    if(Physics.Raycast(ray,out hitInfo))</p><p>    {</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //切换鼠标贴图</p><p>    }</p><p>  }</p><p>&nbsp; &nbsp; //点击鼠标且在Ground上才移动角色</p><p>  void MouseControl()</p><p>  {</p><p>&nbsp; &nbsp; &nbsp; &nbsp; //Input.GetMouseButton(0)获取鼠标点击事件0是鼠标左键，hitInfo.collider != null点击到的物体不为空</p><p>    if(Input.GetMouseButton(0) &amp;&amp; hitInfo.collider != null)</p><p>    {</p><p>      if(hitInfo.collider.gameObject.CompareTag("Ground"))</p><p>      {</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //?代表当前的这个事件是否为空，如果不为空将执行Invoke将其启动</p><p>        OnMouseClicked?.Invoke(hitInfo.point);</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //每次点击鼠标，点击到地面上，那么就将点击到地面的这个点的坐标传回来给这个事件</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; //然后就可以把角色的Agent的distination设置到那个点，这样就可以移动了</p><p>      }</p><p>    }</p><p>  }</p><p>}</p></td></tr></table></div><p>这样角色就可以移动了</p><p>新写一个类的原因是因为要得到Vector3</p><p>调整角色的角速度和移动速度</p><figure class="note-figure"><img src="/images/onenote/86afabe63f930127ce0b16fe2e603073b45dd568483ec6ecb921fc8b2699d505.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>Stopping Distance是距离目标点多远的距离停下，默认设置为1</p><p>Auto Braking自动刹车，让其缓慢停止</p><figure class="note-figure"><img src="/images/onenote/e826677e59add47e1b1bfaa6154b7365de0f03378c5dc0ee1b90950484ac858f.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>这是一个拖拽的方式来实现移动，因为需要把人物拖拽到Mouse Manager</p><figure class="note-figure"><img src="/images/onenote/3199f29fb55fba5d1d3355d15e34c20c6ec9e3745df4ab0a584835e51940b50f.png" alt="MouseManager：鼠标点击与角色移动 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-a2cbe05c2ff8/">← NavMesh 导航烘焙与障碍物</a><a href="/games/">系列目录</a><a href="/notes/note-7c3e1e5e03f4/">使用事件解耦鼠标点击与指针贴图 →</a></div></nav>
