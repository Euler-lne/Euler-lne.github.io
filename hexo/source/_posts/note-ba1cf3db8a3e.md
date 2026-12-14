---
title: "unity｜UnityEngine.EventSystems"
permalink: "notes/note-ba1cf3db8a3e/"
date: "2024-01-18T13:59:47.859Z"
updated: "2024-01-18T13:59:47.859Z"
description: "unity学习笔记：UnityEngine.EventSystems。"
categories: ["游戏开发","Unity","界面与交互"]
tags: ["Unity","unity"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "unity"
note_series_order: 21
---

<div class="note-lead"><span class="note-eyebrow">Unity / unity</span><p>unity学习笔记：UnityEngine.EventSystems。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

<div class="onenote-article"><section><p>&nbsp;UnityEngine.EventSystems&nbsp; 命名空间提供了一些与事件系统相关的接口，这些接口通常用于处理用户输入、UI事件、射线检测等。以下是一些常用接口的简要说明：</p><p><strong>IPointerEnterHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针进入一个对象时调用。</p><p><strong>方法： </strong>&nbsp;OnPointerEnter(PointerEventData eventData)&nbsp;</p><p><strong>IPointerExitHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针离开一个对象时调用。</p><p><strong>方法： </strong>&nbsp;OnPointerExit(PointerEventData eventData)&nbsp;</p><p><strong>IPointerDownHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针按下在一个对象上时调用。</p><p><strong>方法： </strong>&nbsp;OnPointerDown(PointerEventData eventData)&nbsp;</p><p><strong>IPointerUpHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针抬起在一个对象上时调用。</p><p><strong>方法： </strong>&nbsp;OnPointerUp(PointerEventData eventData)&nbsp;</p><p><strong>IPointerClickHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针点击一个对象时调用。</p><p><strong>方法： </strong>&nbsp;OnPointerClick(PointerEventData eventData)&nbsp;</p><p><strong>IDragHandler:</strong></p><p><strong>描述：</strong> 当鼠标指针在对象上拖动时调用。</p><p><strong>方法： </strong>&nbsp;OnDrag(PointerEventData eventData)&nbsp;</p><p><strong>IBeginDragHandler:</strong></p><p><strong>描述：</strong> 当开始拖拽对象时调用。</p><p><strong>方法： </strong>&nbsp;OnBeginDrag(PointerEventData eventData)&nbsp;</p><p><strong>IEndDragHandler:</strong></p><p><strong>描述：</strong> 当结束拖拽对象时调用。</p><p><strong>方法： </strong>&nbsp;OnEndDrag(PointerEventData eventData)&nbsp;</p><p><strong>IDropHandler:</strong></p><p><strong>描述：</strong> 当一个对象被拖拽到另一个对象上时调用。</p><p><strong>方法： </strong>&nbsp;OnDrop(PointerEventData eventData)&nbsp;</p><p><strong>ISelectHandler:</strong></p><p><strong>描述：</strong> 当一个对象被选中时调用。</p><p><strong>方法： </strong>&nbsp;OnSelect(BaseEventData eventData)&nbsp;</p><p><strong>IDeselectHandler:</strong></p><p><strong>描述：</strong> 当一个对象被取消选中时调用。</p><p><strong>方法： </strong>&nbsp;OnDeselect(BaseEventData eventData)&nbsp;</p><p><strong>IScrollHandler:</strong></p><p><strong>描述：</strong> 当鼠标滚轮滚动时调用。</p><p><strong>方法： </strong>&nbsp;OnScroll(PointerEventData eventData)&nbsp;</p><p>这些接口通常与 &nbsp;EventTrigger&nbsp; 组件一起使用，该组件允许你通过Inspector面板为对象添加事件。通过实现这些接口，你可以在代码中处理相应的事件，例如处理按钮点击、拖拽、滚轮滚动等。</p><p>假设你有一个 &nbsp;Button&nbsp; 对象，并希望在点击按钮时执行一些逻辑。你可以使用 &nbsp;IPointerClickHandler&nbsp; 接口来实现这个功能。</p><p>首先，确保你的类实现了 &nbsp;IPointerClickHandler&nbsp; 接口：</p><div class="table-wrap note-table-wrap"><table class="note-table"><tr><td><pre><code class="language-csharp">using UnityEngine;&#10;using UnityEngine.EventSystems;&#10;public class ClickHandler : MonoBehaviour, IPointerClickHandler&#10;{&#10;    // 实现 IPointerClickHandler 接口的方法&#10;    public void OnPointerClick(PointerEventData eventData)&#10;    {&#10;        Debug.Log("Button Clicked!");&#10;    }&#10;}</code></pre></td></tr></table></div><p>然后，将这个脚本附加到你的 &nbsp;Button&nbsp; 对象上。当你点击按钮时，&nbsp;OnPointerClick&nbsp; 方法将被调用，输出 "Button Clicked!" 到控制台。</p><p>这只是一个简单的例子，实际上你可以实现其他的接口来处理拖拽、进入、退出等事件。这种方式可以使得你的 UI 代码更加灵活，因为它允许你在响应用户输入时编写自定义逻辑，而不必依赖于硬编码的按键检测等方式。</p><p>EventSystems.PointerEventData - Unity 脚本 API</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>unity</strong><div><a href="/notes/note-720055066cc8/">← UI</a><a href="/games/">系列目录</a><a href="/notes/note-59987ff7c833/">事件中心 →</a></div></nav>
