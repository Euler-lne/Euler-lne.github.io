---
title: "Godot｜TCS"
permalink: "notes/note-bd55bc1c3bb1/"
date: "2026-03-03T13:40:54.126Z"
updated: "2026-03-03T13:40:54.126Z"
description: "Godot学习笔记：TCS。"
categories: ["游戏开发","Godot"]
tags: ["Godot","Godot"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Godot"
note_series_order: 14
---

<div class="note-lead"><span class="note-eyebrow">Godot / Godot</span><p>Godot学习笔记：TCS。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>好的，我给你写一个 <strong>详细、易懂的 TaskCompletionSource（TCS）笔记</strong>，加上简单示例，让你理解它的作用和用法。</p><h2><strong>TaskCompletionSource 笔记</strong></h2><h2><strong>1️⃣</strong><strong> 什么是 TaskCompletionSource？</strong></h2><p>TaskCompletionSource&lt;T&gt;（简称 <strong>TCS</strong>）是 C# 提供的一种工具，用于 <strong>手动控制异步任务的完成</strong>。</p><p>普通的 async/await 是方法内部自动完成的，而 TCS 允许你在外部或特定时刻告诉 await 任务“完成”或者“失败”。</p><p><strong>核心概念</strong>：</p><p>TCS.Task → 返回一个 Task&lt;T&gt; 对象，可以用 await 等待。</p><p>TCS.SetResult(value) → 手动设置任务完成，并传递返回值给 await。</p><p>TCS.SetException(exception) → 手动设置任务失败。</p><p>TCS.SetCanceled() → 手动取消任务。</p><h2><strong>2️⃣</strong><strong> 为什么需要 TCS？</strong></h2><p>常见场景：</p><p>等待 <strong>用户输入</strong>（比如点击按钮）。</p><p>等待 <strong>网络事件</strong>（比如收到服务器消息）。</p><p>等待 <strong>异步事件</strong> 完成，但事件源在外部，不能直接 await。</p><p>它的作用就是让你 <strong>在异步方法里暂停，等待外部事件完成再继续</strong>。</p><h2><strong>3️⃣</strong><strong> 简单示例：等待用户输入</strong></h2><pre><code class="language-csharp">using System;using System.Threading.Tasks;&#10;class Program{    static TaskCompletionSource&lt;string&gt; inputTcs;&#10;static async Task Main()    {        Console.WriteLine("请在3秒内输入名字：");&#10;// 创建 TaskCompletionSource        inputTcs = new TaskCompletionSource&lt;string&gt;();&#10;// 启动等待输入的任务        Task.Run(() =&gt;        {            string input = Console.ReadLine();            inputTcs.SetResult(input); // 通知主线程输入完成        });&#10;// 主线程等待 TCS 完成        string name = await inputTcs.Task;&#10;Console.WriteLine($"你好, {name}!");    }}</code></pre><p><strong>解释</strong>：</p><p>创建 inputTcs → 用来等待用户输入。</p><p>启动一个线程读取控制台输入。</p><p>用户输入完成后调用 SetResult → await inputTcs.Task 解除等待。</p><p>主线程继续执行，打印结果。</p><h2><strong>4️⃣</strong><strong> 示例：模拟叫主逻辑（类似你的发牌场景）</strong></h2><pre><code class="language-csharp">using System;using System.Threading.Tasks;&#10;class Program{    static TaskCompletionSource&lt;string&gt; declareTcs;&#10;static async Task Main()    {        Console.WriteLine("发牌中...");&#10;// 假设玩家可以叫主        declareTcs = new TaskCompletionSource&lt;string&gt;();&#10;Console.WriteLine("玩家可以叫主，等待确认...");        // 异步等待玩家点击确认        var trump = await declareTcs.Task;&#10;Console.WriteLine($"玩家确认叫主：{trump}");        Console.WriteLine("发牌继续...");    }&#10;// 玩家点击 Confirm 按钮    static void PlayerClickedConfirm(string trumpSuit)    {        // 设置 TaskCompletionSource 完成        declareTcs.SetResult(trumpSuit);    }}</code></pre><p><strong>逻辑说明</strong>：</p><p>发牌流程中检测到玩家可叫主 → 创建 declareTcs。</p><p>await declareTcs.Task → 暂停发牌。</p><p>玩家点击 Confirm → 调用 SetResult → await 解除等待。</p><p>发牌流程继续。</p><h2><strong>5️⃣</strong><strong> 总结</strong></h2><p><strong>TCS 用途</strong>：手动控制异步任务完成，常用于等待外部事件。</p><p><strong>优点</strong>：</p><p>不阻塞主线程（用 async/await）。</p><p>可以等待用户操作、网络事件、外部信号。</p><p><strong>使用步骤</strong>：</p><p>创建 TaskCompletionSource&lt;T&gt;。</p><p>在异步方法中 await tcs.Task。</p><p>外部事件发生时调用 tcs.SetResult(value) 或 SetException。</p><p>如果你想，我可以画一个 <strong>发牌叫主流程+TCS等待图</strong>，把“什么时候暂停、什么时候触发 SetResult、什么时候继续发牌”画出来，一看就懂。</p><p>你希望我画吗？</p><p>来自 &lt;https://chatgpt.com/c/69a3ed0d-da34-8323-8973-b969537ebdf6&gt; </p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Godot</strong><div><a href="/notes/note-f43a479af235/">← Multiplayer事件函数</a><a href="/games/">系列目录</a><a href="/notes/note-b9f1cf3acdca/">常见组件 →</a></div></nav>
