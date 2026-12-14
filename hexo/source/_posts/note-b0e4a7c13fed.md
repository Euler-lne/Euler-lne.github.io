---
title: "Godot｜单例模式"
permalink: "notes/note-b0e4a7c13fed/"
date: "2026-01-10T10:01:59.087Z"
updated: "2026-01-10T10:01:59.087Z"
description: "Godot学习笔记：单例模式。"
categories: ["游戏开发","Godot"]
tags: ["Godot","Godot"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "Godot"
note_series_order: 5
---

<div class="note-lead"><span class="note-eyebrow">Godot / Godot</span><p>Godot学习笔记：单例模式。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>Godot的单例模式,不想unity,不需将单例模式的代码挂载到节点上,这样会出现巨大的问题,正确的做法是,在ProjectSetting中的Global添加这个单例脚本.</p><figure class="note-figure"><img src="/images/onenote/dccc2fafd88541e8de507e21e6b3137ba408a140539c79080c5750578558fd0d.png" alt="单例模式 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using Godot;&#10;using System;&#10;public partial class InputManager : Node&#10;{&#10;    public static InputManager Instance { get; private set; }&#10;    public Vector2 MovementInput { get; private set; }&#10;    public bool UseToolPressed { get; private set; }&#10;    public override void _Ready()&#10;    {&#10;        if (Instance == null)&#10;            Instance = this;&#10;        else&#10;            QueueFree();&#10;    }&#10;    public override void _Process(double delta)&#10;    {&#10;        MovementInput = Input.GetVector("move_left", "move_right", "move_up", "move_down");&#10;        UseToolPressed = Input.IsActionJustPressed("use_tool");&#10;    }&#10;    public Vector2 GetMovement() =&gt; MovementInput;&#10;    public bool IsUseToolPressed() =&gt; UseToolPressed;&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>Godot</strong><div><a href="/notes/note-88c4d56bb5b4/">← 生命周期</a><a href="/games/">系列目录</a><a href="/notes/note-447c790e9980/">网络基础 →</a></div></nav>
