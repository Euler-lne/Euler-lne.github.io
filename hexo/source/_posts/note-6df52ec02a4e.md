---
title: "unity｜IComparable"
permalink: "notes/note-6df52ec02a4e/"
date: "2024-01-27T07:30:23.377Z"
updated: "2024-01-27T07:30:23.377Z"
description: "unity学习笔记：IComparable。"
categories: ["编程","C#"]
tags: ["C#","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 6
---

<div class="note-lead"><span class="note-eyebrow">C# / unity</span><p>unity学习笔记：IComparable。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section class="note-corrections"><h2>内容核对与修正</h2><p>CompareTo 返回值只需满足负数、零、正数的约定，不应假定一定是 -1、0、1。对于这里的 Node 引用类型，增加了 null 处理，避免直接读取 other.Weight 导致空引用异常。</p><p>核对依据：<a href="https://learn.microsoft.com/dotnet/api/system.icomparable-1.compareto" rel="noopener noreferrer">官方文档 1</a>。</p></section><section><p>&nbsp;IComparable&lt;T&gt;&nbsp; 是 C# 中的一个接口，用于实现对象的比较。当类实现了 &nbsp;IComparable&lt;T&gt;&nbsp; 接口时，它表示该类的对象可以与同一类型的其他对象进行比较。using System;</p><p>在路径搜索和排序等算法中，通常需要比较节点（Node）的权重或优先级。&nbsp;IComparable&lt;T&gt;&nbsp; 接口提供了一个用于定义对象比较规则的方法。当你的类实现了这个接口时，你需要提供一个 &nbsp;CompareTo&nbsp; 方法，该方法决定了对象之间的比较规则。</p><p>下面是一个简单的例子，假设你有一个表示节点的类 &nbsp;Node&nbsp;，该类需要根据权重进行比较：</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>public class Node : IComparable&lt;Node&gt;</p><p>{</p><p>    public int Weight { get; set; }</p><p>    public Node(int weight)</p><p>    {</p><p>        Weight = weight;</p><p>    }</p><p>    public int CompareTo(Node other)</p><p>    {</p><p>        // 比较节点的权重</p><p>if (other is null) return 1;&#10;        return Weight.CompareTo(other.Weight);</p><p>    }</p><p>}</p></td></tr></table></div><p>在这个例子中，&nbsp;Node&nbsp; 类实现了 &nbsp;IComparable&lt;Node&gt;&nbsp; 接口，并提供了一个 &nbsp;CompareTo&nbsp; 方法，该方法通过比较节点的权重来确定它们的顺序。&nbsp;CompareTo&nbsp; 方法返回一个整数值，表示当前节点与其他节点的比较结果：</p><p>如果返回负数，表示当前节点小于其他节点。</p><p>如果返回零，表示当前节点等于其他节点。</p><p>如果返回正数，表示当前节点大于其他节点。</p><p>这使得可以使用排序算法（例如 &nbsp;Array.Sort&nbsp; 或 &nbsp;List.Sort&nbsp;）对包含 &nbsp;Node&nbsp; 对象的集合进行排序。例如：</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>List&lt;Node&gt; nodeList = new List&lt;Node&gt;</p><p>{</p><p>    new Node(5),</p><p>    new Node(2),</p><p>    new Node(8)</p><p>};</p><p>nodeList.Sort();</p><p>foreach (var node in nodeList)</p><p>{</p><p>    Console.WriteLine(node.Weight);</p><p>}</p></td></tr></table></div><p>以上代码将按照节点的权重升序排序，并输出：</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>2</p><p>5</p><p>8</p></td></tr></table></div><p>这种实现使得节点可以方便地参与排序和比较操作。</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-3261f1df391e/">← C# 运算符重载与相等比较</a><a href="/games/">系列目录</a><a href="/notes/note-739d4bb25325/">readonly 字段与可变集合 →</a></div></nav>
