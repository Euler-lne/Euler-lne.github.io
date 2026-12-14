---
title: "3D RPG 基础｜使用接口实现观察者模式"
permalink: "notes/note-fe6df722768c/"
date: "2023-01-31T05:31:15.62Z"
updated: "2023-01-31T05:31:15.62Z"
description: "让敌人响应玩家死亡通知，并处理注册与取消注册。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 16
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>让敌人响应玩家死亡通知，并处理注册与取消注册。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

玩家死亡后，多个敌人可能需要停止追踪或攻击。如果由玩家逐一调用具体敌人类，系统会越来越依赖场景里有哪些敌人。原项目用接口统一通知方式。

## 用接口约定响应行为

接口声明接收者需要实现的方法，具体敌人自行决定接到通知后如何处理。原笔记中的 EndNotify，承担的是这种统一的通知入口。

接口本身不会自动广播。项目还需要维护接收者集合，在敌人生成后注册，在不再需要接收时移除。

## 在状态变化时发送通知

PlayerController 检测玩家进入死亡状态后，触发一次通知，管理器再遍历接收者调用对应方法。

“进入死亡状态”与“每帧仍然处于死亡状态”需要区分。若通知逻辑放在逐帧更新中，应避免在整个死亡期间持续重复广播。

## 清理订阅与接收者

原项目通过生命周期回调配合注册和清理。场景切换、对象禁用与退出游戏的顺序都可能影响管理器是否仍然存在，因此清理时需要检查有效引用。

编辑器停止运行时出现的生命周期问题，也应实际定位原因，不能仅凭原笔记中的结论认定打包后一定不会发生。

## 完整图文与操作记录

<div class="onenote-article"><section><h2>接口的定义</h2><figure class="note-figure"><img src="/images/onenote/55619a0b87d4f16b47691ae2f55cda5383e8e781d4a9833c13a0a804b0b799ae.png" alt="使用接口实现观察者模式 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><h2>接口的引用</h2><p>写了之后有波浪线直接点快速修复</p><figure class="note-figure"><img src="/images/onenote/bfb75914220d1e71984fca1ae0f99d836e37a1e63ccb7e540d58718f0545676e.png" alt="使用接口实现观察者模式 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><h2>接口的实现</h2><figure class="note-figure"><img src="/images/onenote/85f3a0bbd7f31e1d62642a156611b67e86300061e54ea8369b6773ada7ecd1f7.png" alt="使用接口实现观察者模式 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><h2>广播</h2><p>为每一个敌人注册</p><figure class="note-figure"><img src="/images/onenote/fa1438e4f6dc3d7fffed591b9a44093e92d27bfb1571deb5512a6ea62b9ba90a.png" alt="使用接口实现观察者模式 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><figure class="note-figure"><img src="/images/onenote/b91ac9a34d8229f2c79a6f13114b88bc76ea81be9fd5111b4b885b9c6d04b6a8.png" alt="使用接口实现观察者模式 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>让接口执行EndNotify这个函数</p><figure class="note-figure"><img src="/images/onenote/b3ceb6e4379e2f3bd27344080d17b8134a3219547d9e2f0d2ca4cf293c0fa4d8.png" alt="使用接口实现观察者模式 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>在PlayerContoller中执行判断是否玩家死亡，死亡则广播</p><figure class="note-figure"><img src="/images/onenote/58954bb8c438a1643c663224654694f03a65033ab04bc5de8b7f6b182b22e4d0.png" alt="使用接口实现观察者模式 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><figure class="note-figure"><img src="/images/onenote/013f46f56973ae15ceead305583d58a370495b059005261a205e8e5f2401ca00.png" alt="使用接口实现观察者模式 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>解决BUG</p><figure class="note-figure"><img src="/images/onenote/42989247561bb4875c1349e35e34940ca44b0a739df8bb76b0e04107aff429f9.png" alt="使用接口实现观察者模式 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>由于要场景加载敌人不是一开始就在场景上的，所以OnEnable在后续是没有问题的，对于OnDisable游戏停止也会加载，但是对于打包后的游戏是完全没有问题的</p><figure class="note-figure"><img src="/images/onenote/d5bb1d529463fcce9fa4684ece058ece3edfbeb9f2be84eb84ca4531ded0c729.png" alt="使用接口实现观察者模式 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-1d279efc025b/">← 泛型单例与静态变量</a><a href="/games/">系列目录</a><a href="/notes/note-3476a6dac8c4/">多个敌人 →</a></div></nav>
