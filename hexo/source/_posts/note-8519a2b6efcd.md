---
title: "麦田物语｜实现人物跨场景移动及场景加载前后事件"
permalink: "notes/note-8519a2b6efcd/"
date: "2024-01-20T11:08:53.422Z"
updated: "2024-01-20T11:08:53.422Z"
description: "麦田物语学习笔记：实现人物跨场景移动及场景加载前后事件。"
categories: ["游戏开发","Unity","麦田物语"]
tags: ["Unity","麦田物语"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "麦田物语"
note_series_order: 28
---

<div class="note-lead"><span class="note-eyebrow">Unity / 麦田物语</span><p>麦田物语学习笔记：实现人物跨场景移动及场景加载前后事件。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>之前报错问题：触发器触发两次，原因是由于没有关闭所有场景然后启动游戏，这样导致有两个场景，Palyer同时触发了两个触发器，调用两次OnTriggerEnter 2D</p><figure class="note-figure"><img src="/images/onenote/8532661e6b88d6e8f60dfd3f010b2264f9847319197676fc76ecdceddf95ce22.png" alt="实现人物跨场景移动及场景加载前后事件 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>代码</p><p>主要需要添加的是Event Handler</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>public static event Action BeforSceneUnloadEvent;</p><p>public static void CallBeforSceneUnloadEvent()</p><p>{</p><p>  BeforSceneUnloadEvent?.Invoke();</p><p>}</p><p>public static event Action AfterScenceLoadEvent;</p><p>public static void CallAfterSceneLoadEvent()</p><p>{</p><p>  AfterScenceLoadEvent?.Invoke();</p><p>}</p><p>public static event Action&lt;Vector3&gt; MoveToPosition;</p><p>public static void CallMoveToPosition(Vector3 pos)</p><p>{</p><p>  MoveToPosition?.Invoke(pos);</p><p>}</p></td></tr></table></div><p>分别在合适的位置Call和在合适的位置注册事件</p><p>Call统一在Transition Manager 中</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private IEnumerator Transition(string sceneName, Vector3 targetPosition)</p><p>{</p><p>    EventHandler.CallBeforSceneUnloadEvent(); // 保存数据</p><p>    // 卸载当前场景</p><p>    yield return SceneManager.UnloadSceneAsync(SceneManager.GetActiveScene());</p><p>    // 加载场景</p><p>    yield return LoadSceneSetActive(sceneName);</p><p>    EventHandler.CallMoveToPosition(targetPosition); // 移动玩家</p><p>    EventHandler.CallAfterSceneLoadEvent(); // 加载数据</p><p>}</p></td></tr></table></div><p>需要注册的位置</p><p>Player中</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void OnBeforSceneUnloadEvent()</p><p>{</p><p>    inputDisable = true;</p><p>}</p><p>private void OnAfterScenceLoadEvent()</p><p>{</p><p>    inputDisable = false;</p><p>}</p><p>private void OnMoveToPosition(Vector3 pos)</p><p>{</p><p>    transform.position = pos;</p><p>}</p></td></tr></table></div><p>Animator Overried中</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void OnBeforSceneUnloadEvent()</p><p>{</p><p>  holdItem.enabled = false;</p><p>  SwitchAnimator(PartType.None);</p><p>}</p></td></tr></table></div><p>Item Manager 中</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void OnAfterScenceLoadEvent()</p><p>{</p><p>  itemParent = GameObject.FindWithTag("ItemParent").transform;</p><p>}</p></td></tr></table></div><p>Iventory UI 中</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><p>private void OnBeforSceneUnloadEvent()</p><p>{</p><p>  if (preSelected != null)</p><p>    preSelected.UnSelected();</p><p>}</p></td></tr></table></div><p>卸载场景之前</p><p>玩家不可以移动</p><p>取消物品选择</p><p>更改动画</p><p>加载场景之后</p><p>玩家可以移动</p><p>设置Item Parent</p><p>添加相机边界</p><figure class="note-figure"><img src="/images/onenote/e6a9ed782a1fb652add6755122342f39454258c53c4b476af91142e957f8c7ba.png" alt="实现人物跨场景移动及场景加载前后事件 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>移动玩家</p><p>移动玩家</p><p>实现从主场景移动到屋内</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>麦田物语</strong><div><a href="/notes/note-3152dfa01553/">← 六、场景切换</a><a href="/games/">系列目录</a><a href="/notes/note-f2880f1d3cb6/">切换场景淡入淡出和动态UI显示 →</a></div></nav>
