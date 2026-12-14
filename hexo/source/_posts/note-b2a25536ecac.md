---
title: "王国之梦｜渐入渐出及打包游戏"
permalink: "notes/note-b2a25536ecac/"
date: "2025-01-26T13:20:21Z"
updated: "2025-01-26T13:20:21Z"
description: "王国之梦学习笔记：渐入渐出及打包游戏。"
categories: ["游戏开发","Unity","王国之梦"]
tags: ["Unity","王国之梦"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "王国之梦"
note_series_order: 42
---

<div class="note-lead"><span class="note-eyebrow">Unity / 王国之梦</span><p>王国之梦学习笔记：渐入渐出及打包游戏。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>创建 Fade Panel</p><p>使用DOTween</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using DG.Tweening;&#10;using UnityEngine;&#10;using UnityEngine.UIElements;&#10;public class FadePanel : MonoBehaviour&#10;{&#10;    private VisualElement fade;&#10;    private void Awake()&#10;    {&#10;        fade = GetComponent&lt;UIDocument&gt;().rootVisualElement.Q&lt;VisualElement&gt;("fade");&#10;    }&#10;    public void FadeIn(float duration)&#10;    {&#10;        // 变黑&#10;        DOVirtual.Float(0, 1, duration, value =&gt; { fade.style.opacity = value; }).SetEase(Ease.InQuad);&#10;    }&#10;    public void FadeOut(float duration)&#10;    {&#10;        // 变透明&#10;        DOVirtual.Float(1, 0, duration, value =&gt; { fade.style.opacity = value; }).SetEase(Ease.InQuad);&#10;    }&#10;}</code></pre></td></tr></table></div><p>肯恩出现的问题：由于加载的事件不一致所以可能会FadeIn 和FadeOut可能会冲突，解决办法，异步等待</p><figure class="note-figure"><img src="/images/onenote/157fbe6a57384c3333de6a049e7384e82839dabd8efe1de604dcfcebf6f17fe9.png" alt="渐入渐出及打包游戏 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>等待0.45f才卸载场景</p><p>打包：选择Existing Build</p><figure class="note-figure"><img src="/images/onenote/3ffd77ed3a1345cd1da2b8519c119abfd8825af5044a0e37275c65c11c0a7a0f.png" alt="渐入渐出及打包游戏 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/b25dc3bf8f89f7b0537b2d37fd553c0ff88add98a1f35c4e0f55f403bc7c53db.png" alt="渐入渐出及打包游戏 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>需要一个启动代码来执行，这个代码的作用是启动场景Persistnet</p><figure class="note-figure"><img src="/images/onenote/5a20d92b829155b367a8bd7b289477d84ac7b8e39f6bb8dc621157cf948d4d0e.png" alt="渐入渐出及打包游戏 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code>using System;&#10;using UnityEngine;&#10;using UnityEngine.AddressableAssets;&#10;public class InitLoad : MonoBehaviour&#10;{&#10;    public AssetReference persistent;&#10;    private void Awake()&#10;    {&#10;        Addressables.LoadSceneAsync(persistent);&#10;    }&#10;}</code></pre></td></tr></table></div></section></div>

<nav class="note-series" aria-label="系列导航"><strong>王国之梦</strong><div><a href="/notes/note-c405bb992872/">← 胜利面板和抽卡面板</a><a href="/games/">系列目录</a></div></nav>
