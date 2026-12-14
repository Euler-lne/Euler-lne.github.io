---
title: "unity｜Awaitable"
permalink: "notes/note-a5e8eb51c4fe/"
date: "2025-01-02T14:12:15Z"
updated: "2025-01-02T14:12:15Z"
description: "unity学习笔记：Awaitable。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 28
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：Awaitable。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section class="note-corrections"><h2>内容核对与修正</h2><p>同一个 Awaitable 实例应只等待一次；如果工作切换到了后台线程，访问 Unity 主线程 API 前必须先回到主线程。对象销毁或退出运行时，还需要按实际 API 传入并观察取消标记。</p><p>核对依据：<a href="https://docs.unity3d.com/6000.0/Documentation/Manual/async-await-support.html" rel="noopener noreferrer">官方文档 1</a>。</p></section><figure class="note-figure"><img src="/images/onenote/1fc6b06c9842ac70a92b2abb3c5e3bead2d5cf57a7ffa39fe9373af707144c14.jpg" alt="Awaitable · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><section><p>Unity官方</p><p>Unity中的Awaitable是一种用于异步编程的特性，它允许开发者以更简洁和高效的方式编写异步代码。以下是对Awaitable在Unity中的详细介绍：</p><p>Awaitable 是 Unity 提供的异步返回类型。它通过池化减少部分分配，但不能保证整个异步方法零分配；也不意味着所有 IEnumerator 协程都应机械替换。</p><p>对标：旧版IEnumerator+StartCoroutine；</p><p>返回值：异步函数写async Awaitable（无返回）/async Awaitable&lt;T&gt;（带返回数据）</p><h2>一、Unity对Awaitable的支持</h2><p>Unity 对 async/await 的支持，与引入内置 Awaitable API 是两件事；不能把某个 Awaitable 版本当作 Unity 首次支持 C# async/await 的时间。请使用项目对应版本的 API 文档。</p><p>Awaitable 提供 NextFrameAsync、WaitForSecondsAsync、EndOfFrameAsync 和 FixedUpdateAsync 等等待接口。它们与 yield return 的协程接口属于不同用法；某个 AsyncOperation 能否直接 await，应以当前 Unity 版本支持的 awaiter 为准。</p><h2>二、Awaitable的使用</h2><p>开发者可以在自己的代码中使用可等待的类，并使用await关键字来等待异步操作的完成。</p><p>Awaitable类可以作为异步返回类型，使得代码更加直观和易于理解。</p><h2>三、Awaitable与.NET Task的区别</h2><p>Unity的Awaitable类旨在尽可能高效地用于Unity游戏或应用项目中，与.NET Task相比，它在内存分配和线程切换方面进行了优化。</p><p>Awaitable实例被池化以限制内存分配，这意味着一旦等待完成，Awaitable对象会被返回到内部的Awaitable池中，以供后续使用。这减少了垃圾收集器的压力，提高了性能。</p><p>与.NET Task不同，Awaitable对象不能多次等待。在一个Awaitable实例上等待多次可能会导致未定义的行为，如异常或死锁。</p><h2>四、Awaitable的优势</h2><p><strong>性能优化</strong>：通过减少内存分配和线程切换的开销，Awaitable提高了异步编程的性能。</p><p><strong>代码简洁性</strong>：使用async/await语法糖，开发者可以以更直观的方式编写异步代码，提高了代码的可读性和可维护性。</p><p>Unity 内置 Awaitable 与第三方 UnityAsync 框架是不同实现，原笔记混写了二者。本文以 Unity 内置 API 为准。</p><p>实例 加载场景</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-c316d3d7e6e7/">← 协程</a><a href="/games/">系列目录</a><a href="/notes/note-dd5a7633565e/">代码执行顺序 →</a></div></nav>
