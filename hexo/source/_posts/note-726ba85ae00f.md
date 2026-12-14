---
title: "unity｜单例"
permalink: "notes/note-726ba85ae00f/"
date: "2024-01-18T05:08:00.644Z"
updated: "2024-01-18T05:08:00.644Z"
description: "unity学习笔记：单例。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 17
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：单例。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;public class Singleton&lt;T&gt; : MonoBehaviour where T : Singleton&lt;T&gt;&#10;{&#10;    private static T instance;&#10;    public static T Instance&#10;    {&#10;        get { return instance; }&#10;    }&#10;    protected virtual void Awake()&#10;    {&#10;        if (instance != null)&#10;            Destroy(gameObject);&#10;        else&#10;            instance = (T)this;&#10;    }&#10;    public static bool IsInitialized&#10;    {&#10;        get{ return instance != null; }&#10;    }&#10;    protected virtual void OnDestroy()&#10;    {&#10;        if(instance == this)&#10;        {&#10;            instance = null;&#10;        }&#10;    }&#10;}</code></pre></td></tr></table></div><p>这是一个使用泛型和继承的单例模式实现，主要用于Unity游戏开发中。让我解释一下代码的各个部分：</p><p>&nbsp;public class Singleton&lt;T&gt; : MonoBehaviour&nbsp;: 这是一个泛型类，被命名为 &nbsp;Singleton&nbsp;，并继承自 &nbsp;MonoBehaviour&nbsp;。&nbsp;MonoBehaviour&nbsp; 是Unity中用于创建脚本的基类。通过继承自 &nbsp;MonoBehaviour&nbsp;，这个单例模式可以与Unity的场景管理系统一起使用。</p><p>&nbsp;where T : Singleton&lt;T&gt;&nbsp;: 这是一个泛型约束，它指定了类型参数 &nbsp;T&nbsp; 必须是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类。这是为了确保任何使用这个泛型单例模式的类都遵循单例模式的实现方式。这样一来，每个派生类都会保证只有一个实例存在。</p><p>整体而言，这个泛型类的目的是为了创建一个 Unity MonoBehaviour 的单例模式。任何使用这个泛型单例模式的类 &nbsp;T&nbsp; 都将继承自 &nbsp;Singleton&lt;T&gt;&nbsp;，并因此遵循单例模式的实现。在 Unity 中，这种单例模式通常用于管理全局的游戏状态、资源、或其他需要全局访问的对象，以确保只有一个实例存在。</p><p>&nbsp;where T : Singleton&lt;T&gt;&nbsp; 是一个泛型约束（generic constraint）语法，它在 C# 中用于对泛型类型参数 &nbsp;T&nbsp; 引入一些限制。在这个特定的情况下，&nbsp;where T : Singleton&lt;T&gt;&nbsp; 的约束要求类型 &nbsp;T&nbsp; 必须是 &nbsp;Singleton&lt;T&gt;&nbsp; 类的子类。</p><p>这个约束的目的是确保只有继承自 &nbsp;Singleton&lt;T&gt;&nbsp; 的类型可以作为类型参数传递给 &nbsp;Singleton&lt;T&gt;&nbsp; 泛型类。这对于实现单例模式是很重要的，因为单例模式要求一个类只能有一个实例。</p><p>让我解释一下这个约束的含义：</p><p>&nbsp;T&nbsp; 是一个泛型类型参数，表示将在运行时指定的实际类型。</p><p>&nbsp;where T : Singleton&lt;T&gt;&nbsp; 意味着泛型类型 &nbsp;T&nbsp; 必须是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类。这就确保了 &nbsp;T&nbsp; 类型在继承 &nbsp;Singleton&lt;T&gt;&nbsp; 的同时，也继承了单例模式的实现。</p><p>这种约束确保了在使用 &nbsp;Singleton&lt;T&gt;&nbsp; 类时，只有符合特定继承结构的类才能被用作 &nbsp;T&nbsp;，从而保证单例的实现方式在继承树中得到了正确的应用。</p><p>在泛型约束 &nbsp;where T : Singleton&lt;T&gt;&nbsp; 中，&nbsp;T&nbsp; 被要求是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类，这是为了确保单例模式的正确实现。让我解释一下为什么这个约束是有必要的：</p><p><strong>继承单例行为：</strong> 单例模式的核心思想是确保一个类只有一个实例，并提供全局访问点。通过要求 &nbsp;T&nbsp; 是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类，我们可以确保继承了单例模式的实现。这是因为只有继承了 &nbsp;Singleton&lt;T&gt;&nbsp; 的类才能够使用或重写 &nbsp;Singleton&lt;T&gt;&nbsp; 中的实例管理逻辑。</p><p><strong>访问静态成员：</strong> 通常，单例模式中会有一个静态成员用于存储类的唯一实例。这个静态成员需要在整个应用程序中是唯一的。通过要求 &nbsp;T&nbsp; 是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类，我们可以确保在 &nbsp;T&nbsp; 中可以正确访问和操作这个静态成员。</p><p>考虑一个例子，如果我们不使用约束，而是允许 &nbsp;T&nbsp; 是任意类型，那么编写 &nbsp;Singleton&lt;T&gt;&nbsp; 类的实例管理逻辑会变得非常困难。通过要求 &nbsp;T&nbsp; 是 &nbsp;Singleton&lt;T&gt;&nbsp; 的子类，我们在编译时就能够获得一些关于 &nbsp;T&nbsp; 类型的信息，这有助于确保单例模式的正确实现。</p><p>使用单例的时候可以添加命名空间防止代码的耦合</p><p>在各自的&nbsp;Awake&nbsp;中选择是否需要在加载的时候删除物体</p><figure class="note-figure"><img src="/images/onenote/86826dbb62d72d9d4d900f096c7a05cff4df9af8a095aa285751dd37468768bb.png" alt="单例 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/82e05b139f7fe0f8ec8a29c4d319828cca3e7d5d4015c39c5254f3463ecb7ffd.png" alt="单例 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-73ebee44a868/">← 安卓分辨率</a><a href="/games/">系列目录</a><a href="/notes/note-e5ff767738ca/">找物体 标签/tag →</a></div></nav>
