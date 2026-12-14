---
title: "CrossRoad小青蛙｜渐入渐出效果"
permalink: "notes/note-10da4b924f4b/"
date: "2024-05-30T09:51:32.225Z"
updated: "2024-05-30T09:51:32.225Z"
description: "CrossRoad小青蛙学习笔记：渐入渐出效果。"
categories: ["游戏开发","Unity","CrossRoad 小青蛙"]
tags: ["Unity","CrossRoad小青蛙"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "CrossRoad小青蛙"
note_series_order: 10
---

<div class="note-lead"><span class="note-eyebrow">Unity / CrossRoad小青蛙</span><p>CrossRoad小青蛙学习笔记：渐入渐出效果。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><h2>&nbsp;Canvas Group&nbsp;</h2><p>可以统一设置整个Canvas的透明度，所以添加这个组件；同时还是设置Blocks Raycasts，用于选择是否遮挡鼠标</p><figure class="note-figure"><img src="/images/onenote/cd125e487863cc509b341ea11f00054503a7d6dd34a5d5d5b931fd43a3be2030.png" alt="渐入渐出效果 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.Rendering;&#10;using UnityEngine.SceneManagement;&#10;public class TransitionManager : Singleton&lt;TransitionManager&gt;&#10;{&#10;    private CanvasGroup canvasGroup;&#10;    public float scaler;&#10;    protected override void Awake()&#10;    {&#10;        base.Awake();&#10;        canvasGroup = GetComponent&lt;CanvasGroup&gt;();&#10;        DontDestroyOnLoad(this);&#10;    }&#10;    public void Transition(string sceneName)&#10;    {&#10;        StartCoroutine(TransitionToScene(sceneName));&#10;    }&#10;    private IEnumerator TransitionToScene(string sceneName)&#10;    {&#10;        yield return Fade(1);&#10;        yield return SceneManager.LoadSceneAsync(sceneName);&#10;        yield return Fade(0);&#10;    }&#10;    private IEnumerator Fade(int target)&#10;    {&#10;        canvasGroup.blocksRaycasts = true;&#10;        while (canvasGroup.alpha != target)&#10;        {&#10;            switch (target)&#10;            {&#10;                case 0:&#10;                    canvasGroup.alpha -= Time.deltaTime * scaler;&#10;                    break;&#10;                case 1:&#10;                    canvasGroup.alpha += Time.deltaTime * scaler;&#10;                    break;&#10;            }&#10;            yield return null;&#10;        }&#10;        canvasGroup.blocksRaycasts = false;&#10;    }&#10;}</code></pre></td></tr></table></div><p>重新加载当前场景的时候有渐入渐出效果</p><p>只需要重新加载一下当前场景即可，重新开始游戏可以直接重新加载当前场景</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>CrossRoad小青蛙</strong><div><a href="/notes/note-3b311674d062/">← 跟随木板移动</a><a href="/games/">系列目录</a><a href="/notes/note-18c47516545a/">持久化保存数据 →</a></div></nav>
