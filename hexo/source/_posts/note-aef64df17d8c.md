---
title: "unity｜按钮点击"
permalink: "notes/note-aef64df17d8c/"
date: "2024-01-18T13:48:14.556Z"
updated: "2024-01-18T13:48:14.556Z"
description: "unity学习笔记：按钮点击。"
categories: ["游戏开发","Unity","界面与交互"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 25
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：按钮点击。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>错误提示 "运算符“-=”无法应用于“Button.ButtonClickedEvent”和“Button.ButtonClickedEvent”类型的操作数" 表明你尝试使用 &nbsp;-=&nbsp; 操作符取消订阅事件时出现了问题。在C#中，&nbsp;-=&nbsp; 用于取消事件的订阅。</p><p>在Unity中，Button的点击事件是 &nbsp;ButtonClickedEvent&nbsp; 类型的事件，你需要使用 &nbsp;AddListener&nbsp; 和 &nbsp;RemoveListener&nbsp; 方法来订阅和取消订阅事件，而不是直接使用 &nbsp;+=&nbsp; 和 &nbsp;-=&nbsp; 操作符。以下是一个正确的例子：</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using UnityEngine;&#10;using UnityEngine.UI;&#10;public class MyButtonHandler : MonoBehaviour&#10;{&#10;    private Button myButton;&#10;    private void Start()&#10;    {&#10;        myButton = GetComponent&lt;Button&gt;();&#10;        // 订阅事件&#10;        myButton.onClick.AddListener(HandleButtonClick);&#10;    }&#10;    private void OnDestroy()&#10;    {&#10;        // 取消订阅事件，避免潜在的内存泄漏&#10;        myButton.onClick.RemoveListener(HandleButtonClick);&#10;    }&#10;    private void HandleButtonClick()&#10;    {&#10;        // 处理按钮点击事件的逻辑&#10;        Debug.Log("Button Clicked!");&#10;    }&#10;}</code></pre></td></tr></table></div><p>上述代码中，&nbsp;AddListener&nbsp; 用于订阅按钮的点击事件，&nbsp;RemoveListener&nbsp; 用于取消订阅。在对象销毁时，通常在 &nbsp;OnDestroy&nbsp; 方法中取消订阅，以避免潜在的内存泄漏。</p><p>如果你的代码中仍然存在问题，请提供更多的代码，我将尽力帮助你找出问题。</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-a504b2d08bfb/">← 泛型事件框架</a><a href="/games/">系列目录</a><a href="/notes/note-f0bbce2c0b2c/">图片导入和图片设置 →</a></div></nav>
