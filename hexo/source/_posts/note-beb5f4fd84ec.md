---
title: "unity｜C# 类"
permalink: "notes/note-beb5f4fd84ec/"
date: "2024-01-17T15:43:59.455Z"
updated: "2024-01-17T15:43:59.455Z"
description: "unity学习笔记：C# 类。"
categories: ["编程","C#"]
tags: ["C#","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 4
---

<div class="note-lead"><span class="note-eyebrow">C# / unity</span><p>unity学习笔记：C# 类。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section class="note-corrections"><h2>内容核对与修正</h2><p>Type.IsClass 用于判断反射类型是否属于类，并不能覆盖所有引用类型，例如接口。对于一个已经封闭的具体类型，分析值类型通常查看 Type.IsValueType；不要把 IsClass 当作所有引用类型的完整判定。</p><p>核对依据：<a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/reference-types" rel="noopener noreferrer">官方文档 1</a>。</p></section><section><p>C# 的 class 是引用类型；struct 是值类型。赋值时，类变量复制对象引用，结构体变量复制它的值。两者的区别应从类型语义理解，而不是从变量名称推断。</p><p>可以通过以下方式来检查一个类型是否为引用类型：</p><p><strong>查看文档或源代码：</strong> 通常，查看文档或类型的源代码可以告诉你它是值类型还是引用类型。</p><p><strong>使用 </strong><strong>&nbsp;</strong><strong></strong><strong>typeof</strong><strong></strong><strong>&nbsp;</strong><strong> 操作符：</strong> 使用 &nbsp;typeof&nbsp; 操作符可以获得一个类型的 &nbsp;Type&nbsp; 对象。然后，可以检查 &nbsp;Type&nbsp; 对象的 &nbsp;IsClass&nbsp; 属性，如果为 &nbsp;true&nbsp; 则表示该类型是一个类（引用类型）。</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>Type type = typeof(MyClass);</p><p>bool isReferenceType = type.IsClass;</p></td></tr></table></div><p><strong>使用 </strong><strong>&nbsp;</strong><strong></strong><strong>GetType()</strong><strong></strong><strong>&nbsp;</strong><strong> 方法：</strong> 对象实例可以使用 &nbsp;GetType()&nbsp; 方法获取其类型信息，然后使用 &nbsp;IsClass&nbsp; 属性来检查是否是引用类型。</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>object obj = new MyClass();</p><p>Type type = obj.GetType();</p><p>bool isReferenceType = type.IsClass;</p></td></tr></table></div><p>请注意，以上方法中的 &nbsp;MyClass&nbsp; 是一个示例类名，你需要替换成你实际使用的类名。在 C# 中，类（class）、接口（interface）、委托（delegate）等通常都是引用类型，而结构体（struct）和基本数据类型（int、double、bool 等）等则是值类型。</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-82f720ab6738/">← 值类型和引用类型</a><a href="/games/">系列目录</a><a href="/notes/note-3261f1df391e/">C# 运算符重载与相等比较 →</a></div></nav>
