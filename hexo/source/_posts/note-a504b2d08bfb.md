---
title: "unity｜泛型事件框架"
permalink: "notes/note-a504b2d08bfb/"
date: "2025-01-02T10:52:23Z"
updated: "2025-01-02T10:52:23Z"
description: "unity学习笔记：泛型事件框架。"
categories: ["游戏开发","Unity","引擎与架构"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 24
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：泛型事件框架。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><figure class="note-figure"><img src="/images/onenote/98db1175d6d6c7934b9299e15083f1c0b591ee436d21d448a47608b05e8bdf7a.bin" alt="泛型事件框架 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/98db1175d6d6c7934b9299e15083f1c0b591ee436d21d448a47608b05e8bdf7a.bin" alt="泛型事件框架 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/98db1175d6d6c7934b9299e15083f1c0b591ee436d21d448a47608b05e8bdf7a.bin" alt="泛型事件框架 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><figure class="note-figure"><img src="/images/onenote/98db1175d6d6c7934b9299e15083f1c0b591ee436d21d448a47608b05e8bdf7a.bin" alt="泛型事件框架 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/98db1175d6d6c7934b9299e15083f1c0b591ee436d21d448a47608b05e8bdf7a.bin" alt="泛型事件框架 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><section><p>探索 Unity 中的事件驱动编程：ScriptableObjects 与 UnityEvents</p><p>实例：﷟HYPERLINK "onenote:王国之梦.one#泛型事件框架&amp;section-id={D3C21E4A-B260-4F8F-BDB6-39A3A1866E24}&amp;page-id={B5947EF8-1556-FC40-B59D-B58F5785319C}&amp;object-id={355724EB-A8BE-1505-2944-CA5B8C4342BB}&amp;B&amp;base-path=https://d.docs.live.net/8B538A6CFD23BB5F/文档/游戏"王国之梦</p></section><section><p>ScriptableObject 事件系统 · 极简笔记（看得懂、记得住）</p><h2>核心一句话</h2><p><strong>SO = 事件通道（资源文件），发送者调用，监听者响应，完全解耦，跨场景通用。</strong></p><p>1. 事件通道（ScriptableObject）</p><p><strong>存事件，不挂物体，在 Project 里右键创建实例</strong></p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>[CreateAssetMenu(fileName = "Event", menuName = "SO/Event")]</p><p>public class VoidEvent : ScriptableObject</p><p>{</p><p>    public event Action OnEvent;</p><p>    public void Raise()</p><p>    {</p><p>        OnEvent?.Invoke();</p><p>    }</p><p>}</p></td></tr></table></div><p>2. 发送者（MonoBehaviour 挂物体）</p><p><strong>引用同一个 SO，触发事件</strong></p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>public class Attack : MonoBehaviour</p><p>{</p><p>    public VoidEvent myEvent; // 拖入同一个SO</p><p>    void Update()</p><p>    {</p><p>        if (Input.GetKeyDown(KeyCode.Space))</p><p>        {</p><p>            myEvent.Raise(); // 发送事件</p><p>        }</p><p>    }</p><p>}</p></td></tr></table></div><p>3. 监听者（MonoBehaviour 挂物体）</p><p><strong>必须用 MonoBehaviour：订阅/取消订阅 + 写逻辑</strong></p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>public class HpBar : MonoBehaviour</p><p>{</p><p>    public VoidEvent myEvent; // 同一个SO</p><p>    private void OnEnable()  =&gt; myEvent.OnEvent += OnResponse;</p><p>    private void OnDisable() =&gt; myEvent.OnEvent -= OnResponse;</p><p>    void OnResponse()</p><p>    {</p><p>        // 直接写逻辑！不需要 UnityEvent</p><p>        Debug.Log("事件收到");</p><p>    }</p><p>}</p></td></tr></table></div><p>4. 最重要规则（必记）</p><p><strong>发送者 + 监听者 必须引用同一个 SO 实例</strong></p><p><strong>ScriptableObject 必须在 Project 里手动创建</strong></p><p><strong>监听者必须是 MonoBehaviour</strong>（生命周期、订阅、操作物体）</p><p><strong>不需要 UnityEvent</strong>，直接写逻辑更干净</p><p><strong>解耦：两者互相不用找到对方</strong></p><p>5. 超简记忆图</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>发送者（Attack）→ 调用 SO.Raise()</p><p>SO（事件通道）→ 分发事件</p><p>监听者（HpBar）→ 响应执行逻辑</p></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-f2ffd315a17f/">← 事件系统设计指南</a><a href="/games/">系列目录</a><a href="/notes/note-aef64df17d8c/">按钮点击 →</a></div></nav>
