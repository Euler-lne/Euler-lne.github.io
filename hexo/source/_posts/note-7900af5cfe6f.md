---
title: "3D RPG 基础｜Timeline 过场动画与场景淡入淡出"
permalink: "notes/note-7900af5cfe6f/"
date: "2023-02-05T13:20:01.815Z"
updated: "2023-02-05T13:20:01.815Z"
description: "使用 Timeline 编排过场，并用 CanvasGroup 组织场景淡入淡出。"
categories: ["游戏开发","Unity","3D RPG 基础"]
tags: ["Unity","3D RPG 基础"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 基础"
note_series_order: 26
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 基础</span><p>使用 Timeline 编排过场，并用 CanvasGroup 组织场景淡入淡出。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

原项目将开始游戏的演出和场景切换结合起来：Timeline 负责按时间编排动作，淡入淡出则用于衔接场景变化。

## 编排过场动画

创建时间轴后，把角色、摄像机等对象绑定到相应轨道。原笔记记录了动画、激活、音频与信号轨道，以及通过录制 Position、Rotation 建立镜头运动。

已有动画与位置动画同时存在时，需要检查轨道叠加和偏移，避免角色突然跳到另一个位置。过场是否自动播放，也要与 New Game 按钮的触发流程一致。

## 演出期间管理输入

过场播放时，项目希望暂时限制角色移动和菜单输入。原笔记曾通过调整 EventSystem 的激活区间处理按回车干扰画面的问题；实际实现还应检查过场结束后输入是否恢复。

## 通过 CanvasGroup 改变透明度

全屏遮罩的透明度可以由 CanvasGroup.alpha 控制。原代码使用协程逐帧改变透明度，但透明度本身与是否拦截交互是不同设置，需要分别检查。

原始循环使用 alpha != 0 判断结束，这种写法依赖数值变化和组件行为。更稳妥的实现应明确结束条件、时长为零时的处理，并在结束时将值设置到目标范围。

## 避免重复启动切换流程

若每帧检测到死亡都重新启动协程，会产生重复切换。应让死亡进入、过场播放和切换完成形成明确状态，并检查跨场景保留的遮罩对象是否重复生成。

下方保留原始协程示例作为对照；它尚未在原项目中重新运行，发布前仍需结合切换入口复核。

参考：[CanvasGroup 文档](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/CanvasGroup.html)。

## 原项目代码对照

以下代码来自原笔记，保留供后续对照。已修正明显的注释与拼写问题，尚未在原 Unity 工程中重新运行。

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
public class SceneFader : MonoBehaviour
{
    CanvasGroup canvasGroup;
    public float fadeInDuration;
    public float fadeOutDuration;
    private void Awake()
    {
        canvasGroup = GetComponent<CanvasGroup>();
        //因为其他场景也需要这个
//这里是为了转换场景的之后保证能播放完全，因为上一个场景的物体不能出现在下一个场景
        //注意这个游戏物体只可以出现在一个场景中不然就会出现多个该游戏物体，见单例
        DontDestroyOnLoad(this);
    }
    //伴随着另外一些事件同时进行的，通常使用协程的方法
    //这个协程希望在SceneController中进行，因为其中有很多的场景切换很多的协程
    //协程调用协程
    public IEnumerator FadeOutIn()
    {
        yield return FadeOut(fadeOutDuration);
        yield return Fadein(fadeInDuration);
    }
    public IEnumerator FadeOut(float time)
    {
        while(canvasGroup.alpha < 1)
        {
            canvasGroup.alpha += Time.deltaTime / time;
            yield return null;
        }
    }
    public IEnumerator Fadein(float time)
    {
        //因为alpha的值不可能小于0
        while (canvasGroup.alpha != 0)
        {
            canvasGroup.alpha -= Time.deltaTime / time;
            yield return null;
        }
    }
}
```

## 完整图文与操作记录

<div class="onenote-article"><section><p>Timeline</p><p>某个东西触发之后，播放动画之后玩家不可以移动</p><p>Window-&gt;Sequencing-&gt;Timeline</p><figure class="note-figure"><img src="/images/onenote/ccf5186fa41a450034e5f0122a700c67c85e1c0154d674dd12ddf636dd1e377d.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><p>先创建一个空物体，然后选中之后Create</p><p>将其保存到Animation-&gt;Timeline中</p><figure class="note-figure"><img src="/images/onenote/e86082b4ddbada53facd46eeaeb24fc0e9fd3bbec6cc2723989b8dca04695a5a.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><figure class="note-figure"><img src="/images/onenote/17a5f0a0446bf14a5e89a3c09b63a1647612124f5453ce550bbec52b2c8be381.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>将需要移动的物体拖拽到左边</p><figure class="note-figure"><img src="/images/onenote/9fd041275ce581d4bb175c2604258f7f21fdd7fdaa6fc285ac09cda84cfc52af.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>Add Animation动画</p><p>Add Activation是否启用</p><p>Add Audio声音</p><p>Add Signal</p><figure class="note-figure"><img src="/images/onenote/4411bb23fa8c8a298fd390e3b460fd7fb2c61ecca2db25a633dbe3799b52db27.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><figure class="note-figure"><img src="/images/onenote/86a63356bf857508674b69772052a585194b29b091afebe1bd29fac46b31fc5f.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>设置以什么播放——帧、时间……</p><p>一般以时间播放</p><figure class="note-figure"><img src="/images/onenote/06721bdc055c11828313f469f591236cebe914d3ba572612d5a735ff60f375b0.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>先选中录制，之后选中摄像机的Position-&gt;右键-&gt;Add Key就可以录制了</p><p>可以对多个不同的量进行录制比如Position和Rotation</p><p>对于自身有 Animation的把对应的Animation拖拽到时间轴上</p><figure class="note-figure"><img src="/images/onenote/2c5f9a90e6315546da143c6770051c174d224e76a1b74f955d3886894c598f88.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>时间太短：</p><p>选中Timeline上的Animation</p><figure class="note-figure"><img src="/images/onenote/86f6d9b030ee2bde81ff9ff519f7d011627648c11c4b88031136d56f156afef7.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>之后拖拽到3秒钟的位置</p><figure class="note-figure"><img src="/images/onenote/174869a7a03977aa7a59018482d6b791a65675b85134ed243e6271d8be395046.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>注意拖拽过来之后，角色已经不处于初始位置</p><figure class="note-figure"><img src="/images/onenote/9829bcb29725f281766aff788d3a8f61c6f8d9dc7304f71a08df11f9954143cd.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>由于Play已经有一个时间线了</p><p>所以选中三个点</p><figure class="note-figure"><img src="/images/onenote/d9e7f95d59147cd97498e4efa9b3856f7d432a8ed061f2fb19a3acf5ae1fa6ed.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure><p>选择Override Track</p><figure class="note-figure"><img src="/images/onenote/f30583d0895a23e6257d1eeea5fa97297b4f664b315306c29c18a4ddbb76b596.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><p>这样就可以来记录位置</p><p>之后对这个新的时间线进行录制位置变化</p><p>代码：</p><p>点击New Game才进行这个动画</p><p>取消勾选，不然就会游戏一运行就开始播放</p><figure class="note-figure"><img src="/images/onenote/597a4e6d5dc671dcb22ef229be35e83bf855a5a8fda93ad296671033668b6126.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure><p>需要新的命名空间</p><figure class="note-figure"><img src="/images/onenote/5d44de16291c7afda8db3524337ff869db7003d4dbfa736e23179908af32296e.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 15" loading="lazy" decoding="async"><figcaption>原笔记配图 15</figcaption></figure><p>使用了自带的事件方法来启动加载</p><p>注意必要的参数</p><figure class="note-figure"><img src="/images/onenote/9aa0f2d0bdad03e611f6142c8691516e6fadb0f81444567678bd675ef2a9d914.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 16" loading="lazy" decoding="async"><figcaption>原笔记配图 16</figcaption></figure><p>在播放动画的时候按回车有时候会导致画面出现问题</p><p>在Timeline中添加一个Activation </p><figure class="note-figure"><img src="/images/onenote/16756b84a9d70407b583cd72bddaed61a3ce8c11f07425af8edbb15619f40b79.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 17" loading="lazy" decoding="async"><figcaption>原笔记配图 17</figcaption></figure><p>将Event System加入其中</p><figure class="note-figure"><img src="/images/onenote/c7c6b5621679f1d85a362f93933bafbf880847ad12437c19488c3d8681679608.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 18" loading="lazy" decoding="async"><figcaption>原笔记配图 18</figcaption></figure><p>把Active删除</p><figure class="note-figure"><img src="/images/onenote/8195e021be15473e2ec61022b4d0a60bf0ffaaab853057a804d21a4d8a13a1bc.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 19" loading="lazy" decoding="async"><figcaption>原笔记配图 19</figcaption></figure><p>这样就可以把Event System删除</p><h2>场景淡入淡出</h2><p>新建一个Canvas</p><figure class="note-figure"><img src="/images/onenote/02e95149fc178bac184ff8687b82f02cc64f5162bda6f4b622b2cc7d77000883.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 20" loading="lazy" decoding="async"><figcaption>原笔记配图 20</figcaption></figure><p>之后在其中添加一个图片的组件</p><figure class="note-figure"><img src="/images/onenote/9e843e870e59330079bef613d1b8ee461dfc58deb5fa748ce548f9328633f4fd.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 21" loading="lazy" decoding="async"><figcaption>原笔记配图 21</figcaption></figure><p>之后把图片全屏化</p><figure class="note-figure"><img src="/images/onenote/a0f9b488247d54865058c1c248a56795fa44f0fd04c42bf11dd09f62d609a10c.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 22" loading="lazy" decoding="async"><figcaption>原笔记配图 22</figcaption></figure><p>添加Canvas Group</p><figure class="note-figure"><img src="/images/onenote/2206528b483bc045811b5e43e227e5ed3a6401c8e751fba559a4b6979c011029.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 23" loading="lazy" decoding="async"><figcaption>原笔记配图 23</figcaption></figure><p>思路：</p><p>将Fade Canvas做成预制件</p><p>然后需要场景转换的时候调节CanvasGroup中Alpha的值来实现渐入渐出的效果</p><pre><code>using System.Collections;&#10;using System.Collections.Generic;&#10;using UnityEngine;&#10;using UnityEngine.UI;&#10;public class SceneFader : MonoBehaviour&#10;{&#10;  CanvasGroup canvasGroup;&#10;  public float fadeInDuration;&#10;  public float fadeOutDuration;&#10;  private void Awake()&#10;  {&#10;    canvasGroup = GetComponent&lt;CanvasGroup&gt;();&#10;&nbsp; &nbsp; &nbsp; &nbsp; //因为其他场景也需要这个</code></pre><p>//这里是为了转换场景的之后保证能播放完全，因为上一个场景的物体不能出现在下一个场景</p><pre><code>&nbsp; &nbsp; &nbsp; &nbsp; //注意这个游戏物体只可以出现在一个场景中不然就会出现多个该游戏物体，见单例&#10;    DontDestroyOnLoad(this);&#10;  }&#10;&nbsp; &nbsp; //伴随着另外一些事件同时进行的，通常使用协程的方法&#10;&nbsp; &nbsp; //这个协程希望在SceneController中进行，因为其中有很多的场景切换很多的协程&#10;&nbsp; &nbsp; //协程调用协程&#10;  public IEnumerator FadeOutIn()&#10;  {&#10;    yield return FadeOut(fadeOutDuration);&#10;    yield return Fadein(fadeInDuration);&#10;  }&#10;  public IEnumerator FadeOut(float time)&#10;  {&#10;    while(canvasGroup.alpha &lt; 1)&#10;    {&#10;      canvasGroup.alpha += Time.deltaTime / time;&#10;      yield return null;&#10;    }&#10;  }&#10;  public IEnumerator Fadein(float time)&#10;  {&#10;&nbsp; &nbsp; &nbsp; &nbsp; //因为alpha的值不可能小于0&#10;    while (canvasGroup.alpha != 0)&#10;    {&#10;      canvasGroup.alpha -= Time.deltaTime / time;&#10;      yield return null;&#10;    }&#10;  }&#10;}</code></pre><figure class="note-figure"><img src="/images/onenote/aab375ea1fa57b7d53a783a272bf022f8c898d73eaa3e03346991ef028d97ae5.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 24" loading="lazy" decoding="async"><figcaption>原笔记配图 24</figcaption></figure><p>在玩家死亡的时候回到主菜单然后，渐入渐出</p><figure class="note-figure"><img src="/images/onenote/ea28865991bd87809e6e5a24d0d225d45300c32057983a54225ae5a70efa3655.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 25" loading="lazy" decoding="async"><figcaption>原笔记配图 25</figcaption></figure><p>致命的一个问题</p><p>由于玩家死亡是一个状态，如果不能改变死亡这个状态那么将一直执行死亡后产生的语句，这些语句是在Update中运行的，可能会导致游戏崩溃，因为一直协程</p><p>创建一个变量来改变这一切</p><figure class="note-figure"><img src="/images/onenote/23a957e96c2e2c7273aaaca1f9c5117b4d899a1ff2527199b413ca3e05c86da5.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 26" loading="lazy" decoding="async"><figcaption>原笔记配图 26</figcaption></figure><p>问题：</p><p>fader有很多个，要及时删除</p><figure class="note-figure"><img src="/images/onenote/33d844f664af99bbd5db07dde5554dab1b30455c42b5a9f88d55c070f0095c08.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 27" loading="lazy" decoding="async"><figcaption>原笔记配图 27</figcaption></figure><p>指针图标</p><p>关闭传送门的collider，然后</p><figure class="note-figure"><img src="/images/onenote/e52b216b082df1bed6879c90bac1f1cd77d30ed3d07051e92c2d58482b6e4e57.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 28" loading="lazy" decoding="async"><figcaption>原笔记配图 28</figcaption></figure><figure class="note-figure"><img src="/images/onenote/4b17134ca7b6f5671d12a8dd2b8bebee34dcea5f5b75152299598884d075ad86.png" alt="Timeline 过场动画与场景淡入淡出 · 原配图 29" loading="lazy" decoding="async"><figcaption>原笔记配图 29</figcaption></figure></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 基础</strong><div><a href="/notes/note-8a024710e8d9/">← 主菜单</a><a href="/games/">系列目录</a><a href="/notes/note-8dea5f645d84/">打包重点 →</a></div></nav>
