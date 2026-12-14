---
title: "3D RPG 基础｜泛型单例与静态变量"
permalink: "notes/note-1d279efc025b/"
date: "2023-01-20T13:32:02.413Z"
updated: "2023-01-20T13:32:02.413Z"
description: "梳理泛型约束、静态成员与单例对象的生命周期。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 15
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>梳理泛型约束、静态成员与单例对象的生命周期。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

项目里多个管理器需要统一的访问方式，因此原笔记抽出一个泛型单例基类。理解这段实现时，需要分清泛型约束、静态成员和场景对象是三个层面的概念。

## 泛型约束表达什么

约束限制类型参数具备哪些能力。原笔记中的几种约束可以整理为：

| 约束示意 | 含义 |
| --- | --- |
| where T : BaseClass | T 是指定基类或其派生类型 |
| where T : IExample | T 实现指定接口 |
| where T : class | T 是引用类型 |
| where T : struct | T 是不可空的值类型 |
| where T : new() | T 具有公共无参构造函数 |
| where U : T | U 满足由 T 指定的类型约束 |

其中 class 是约束关键字，不是一个叫 class 的父类；基础类和接口名称则需要替换成真实类型。

## 静态字段与场景对象

静态成员通过类型访问，实例成员属于具体对象。静态方法没有隐含的实例，因此访问实例成员时仍然需要相应对象的引用。

泛型单例基类通常为具体的管理器类型保存实例引用。持有这个引用，不会自动让场景对象跨场景保留；对象是否持久存在，需要另外处理。

## 为什么需要处理重复实例

原项目会在场景切换后保留管理器。如果返回一个本来就放有同类管理器的场景，便可能同时存在两个对象。因此 Awake 中检查重复实例，OnDestroy 中清理当前实例引用，是需要配套考虑的步骤。

原代码作为学习示例保留在下方。继承类覆盖生命周期方法时，还要确保基类逻辑没有被意外绕开。

参考：[C# 类型参数约束](https://learn.microsoft.com/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters)。

## 原项目代码对照

以下代码来自原笔记，保留供后续对照。已修正明显的注释与拼写问题，尚未在原 Unity 工程中重新运行。

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Singleton<T> : MonoBehaviour where T : Singleton<T>
{
    private static T instance;

    public static T Instance
    {
        get { return instance; }
    }

    protected virtual void Awake()
    {
        if (instance != null)
            Destroy(gameObject);
        else
            instance = (T)this;
    }

    public static bool IsInitialized
    {
        get{ return instance != null; }
    }
    protected virtual void OnDestroy()
    {
        if(instance == this)
        {
            instance = null;
        }
    }

}
```

## 完整图文与操作记录

<div class="onenote-article"><section><p>将所有Manager都继承于这一个泛型单例</p><figure class="note-figure"><img src="/images/onenote/af2cdedf0032860c8030d9bb1038041dc714e8fc7a57704269ba36b8eca505db.png" alt="泛型单例与静态变量 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><h2>泛型的约束：</h2><p>where T : BaseClass //表示T必须是某个父类的子类</p><p>where T : interface //表示T必须是实现的某个接口</p><p>where T : class  //表示 T 必须是引用类型；class 是约束关键字，不是父类</p><p>where T : struct //表示T必须是值类型，但是不包括可空的值类型</p><p>where T : new() //表示T必须有一个无参数的构造函数</p><p>where U : T //要求U继承于T</p><figure class="note-figure"><img src="/images/onenote/86826dbb62d72d9d4d900f096c7a05cff4df9af8a095aa285751dd37468768bb.png" alt="泛型单例与静态变量 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class Singleton&lt;T&gt; : MonoBehaviour where T : Singleton&lt;T&gt;&#10;{&#10;    private static T instance;&#10;    public static T Instance&#10;    {&#10;        get { return instance; }&#10;    }&#10;    protected virtual void Awake()&#10;    {&#10;        if (instance != null)&#10;            Destroy(gameObject);&#10;        else&#10;            instance = (T)this;&#10;    }&#10;    public static bool IsInitialized&#10;    {&#10;        get{ return instance != null; }&#10;    }&#10;    protected virtual void OnDestroy()&#10;    {&#10;        if(instance == this)&#10;        {&#10;            instance = null;&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><figure class="note-figure"><img src="/images/onenote/d45716e542ed7f8edc85b75517cf17896602bee096da748c1933ccb898a7cae6.png" alt="泛型单例与静态变量 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>静态变量属于类本身，不属于类实例化出来的对象</p><p>非静态属于类的实例</p><p>不需要实例化这个类的对象就可以访问</p><p>不可以在静态方法内部使用非静态的类成员变量</p><h2>单例为什么需要判断非空</h2><p>因为一般都是用了DontDestroyOnLoad，假如在第一个场景中原本就有含有单例的物体，那么进入到第二个场景中这些物体被保留，之后如果又回到第一个场景加上没有被销毁的和自己本身的相同的单例就有2个</p><figure class="note-figure"><img src="/images/onenote/82e05b139f7fe0f8ec8a29c4d319828cca3e7d5d4015c39c5254f3463ecb7ffd.png" alt="泛型单例与静态变量 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure></section><section><p></p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-2edda2acdff3/">← 敌人的守卫状态与死亡状态</a><a href="/games/">系列目录</a><a href="/notes/note-fe6df722768c/">使用接口实现观察者模式 →</a></div></nav>
