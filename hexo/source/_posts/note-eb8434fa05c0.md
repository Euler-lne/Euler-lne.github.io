---
title: "3D RPG 进阶｜完成背包"
permalink: "notes/note-eb8434fa05c0/"
date: "2023-02-17T13:50:01.672Z"
updated: "2023-02-17T13:50:01.672Z"
description: "以数据为中心连接物品、格子、容器与拖拽界面。"
categories: ["游戏开发","Unity","3D RPG 进阶"]
tags: ["Unity","3D RPG 进阶"]
cover: "/assets/pixel-world.svg"
comments: false
onenote_import_status: "owner_approved_learning_notes"
note_series: "3D RPG 进阶"
note_series_order: 13
---

<div class="note-lead"><span class="note-eyebrow">Unity / 3D RPG 进阶</span><p>以数据为中心连接物品、格子、容器与拖拽界面。</p></div>

<aside class="note-editorial">项目学习记录：保留原笔记的操作过程与配图，技术内容仍在持续校订。编辑器界面与 API 以原项目版本为准，代码片段需结合项目上下文使用。</aside>

原笔记在背包阶段的收尾中，回顾了数据结构，并整理跨场景界面、拖拽偏移和层级显示问题。

## 把数据与界面分开

InventoryData_SO 组织背包内容，ItemData_SO 提供物品信息；ItemUI 显示物品，SlotHolder 表示格子，ContainerUI 组织一组格子。

交换物品时，先更新对应的数据，再刷新显示。若只交换图片位置，界面可能看起来正确，实际背包内容却没有改变。

## 在新场景中补齐交互组件

界面预制件放入第二个场景后，还要检查 Canvas 与 EventSystem。旧场景中存在这些组件，不代表新场景自动具备同样的交互环境。

## 处理拖拽坐标与绘制顺序

原项目将鼠标与画布的偏移问题关联到分辨率、Canvas 设置及坐标换算。拖拽前后还要检查对象的父级与同级顺序，确保被拖动物品显示在合适层级。

不要把某个固定子项序号写成通用答案；它依赖当前层级中有哪些对象。拖回原格子后物品消失，也需要同时检查数据、父级和显示状态。

## 常用 UI 检查入口

原笔记使用 IsPointerOverGameObject 判断指针是否位于 UI 上，并用 RectTransformUtility 与 GetWorldCorners 辅助检查矩形范围和坐标。

下面的片段保留了原记录中调整内边距的意思，使用时需要放在 UI 对象的上下文中：

```csharp
if (transform is RectTransform rect)
{
    rect.offsetMin = Vector2.one * 5;
    rect.offsetMax = -Vector2.one * 5;
}
```

完整拖拽与保存代码尚未重新运行，原图补齐后还需要继续检查边界情况。

## 完整图文与操作记录

<div class="onenote-article"><section><p>保存数据</p><figure class="note-figure"><img src="/images/onenote/9abcc756c632ac3255c0530b4297cc11b2dffed2c6d1b0ba70aef093dbbcb0ee.png" alt="完成背包 · 原配图 1" loading="lazy" decoding="async"><figcaption>原笔记配图 1</figcaption></figure><figure class="note-figure"><img src="/images/onenote/64e7363016a907d6ddb9ba418202ae4a05cc67b52778ef118bd0b5c01c779072.png" alt="完成背包 · 原配图 2" loading="lazy" decoding="async"><figcaption>原笔记配图 2</figcaption></figure><p>对第二个场景添加UI组件，直接将</p><figure class="note-figure"><img src="/images/onenote/33e6e51b90976c5e4362f523c0be0167d0e8b25750ecb8bf389598ed0a8fef2e.png" alt="完成背包 · 原配图 3" loading="lazy" decoding="async"><figcaption>原笔记配图 3</figcaption></figure><p>拖拽到场景中，注意要添加EventSystem</p><figure class="note-figure"><img src="/images/onenote/a3709a240710170d6b11fd587d9ce3539eb68feccbdb456e4655ca90375db512.png" alt="完成背包 · 原配图 4" loading="lazy" decoding="async"><figcaption>原笔记配图 4</figcaption></figure><p>拖拽面板</p><figure class="note-figure"><img src="/images/onenote/f7c8ea522ea5f108f69f88bd9320d0ab9b87aa913856f5fea6b46518bd891f40.png" alt="完成背包 · 原配图 5" loading="lazy" decoding="async"><figcaption>原笔记配图 5</figcaption></figure><p>问题：鼠标和Canvas偏移过大</p><p>原因是Canvas的大小、分辨率</p><figure class="note-figure"><img src="/images/onenote/d2afb9c62de1f72d6e79756ffcbfb170c64b53ff24a61239b1b086a44ef20769.png" alt="完成背包 · 原配图 6" loading="lazy" decoding="async"><figcaption>原笔记配图 6</figcaption></figure><p>匹配当前的分辨率和位移差</p><figure class="note-figure"><img src="/images/onenote/f78f802cc31d847390b5f84e9cd926667ef6ba087d29aa847a95959e1bd6f3ef.png" alt="完成背包 · 原配图 7" loading="lazy" decoding="async"><figcaption>原笔记配图 7</figcaption></figure><p>被选中的Panel显示在上方</p><p>越在下面越先显示</p><p>每次拖拽都显示在下方，但是要在Drag Canvas的上方</p><p>从0开始</p><figure class="note-figure"><img src="/images/onenote/b7497d6bcfdeabf41e0d4b853730c8ede65e1b2f1eb628b880a021432e7f910f.png" alt="完成背包 · 原配图 8" loading="lazy" decoding="async"><figcaption>原笔记配图 8</figcaption></figure><p>保证待拖拽的物体的序号为2就可以，不会冲突，如果是1设置为2之后，后面的元素会自动的向上移动</p><figure class="note-figure"><img src="/images/onenote/5657539e517416678ca9aeb7257a543f7e6e2a7a231eddd1f69990924e1dd991.png" alt="完成背包 · 原配图 9" loading="lazy" decoding="async"><figcaption>原笔记配图 9</figcaption></figure><p>拖拽物体到自己原来的位置的时候可能消失</p><figure class="note-figure"><img src="/images/onenote/ba8f35fe05d46981493eeeaefb981ec64580ee463af76ad11c9b9d0066ce138c.png" alt="完成背包 · 原配图 10" loading="lazy" decoding="async"><figcaption>原笔记配图 10</figcaption></figure><p>总结：</p><p>第一、背包的三个主要代码</p><p>创建了一个InventoryData_SO来生成一个于背包内容有关的文件</p><figure class="note-figure"><img src="/images/onenote/3e87733e8a966790a33459ce450247c14852ab7b148b22f7379670e062699bcc.png" alt="完成背包 · 原配图 11" loading="lazy" decoding="async"><figcaption>原笔记配图 11</figcaption></figure><p>创建了一个ItemData_SO来生成一个包含信息的文件</p><figure class="note-figure"><img src="/images/onenote/3407fcf8247aa610c192da980672febca654f315f8060be849df4c68b22bd16b.png" alt="完成背包 · 原配图 12" loading="lazy" decoding="async"><figcaption>原笔记配图 12</figcaption></figure><figure class="note-figure"><img src="/images/onenote/b2bd866e5fc6f0ccb4fc7d25b88c963765bc93879b8b53445798d83571166b5f.png" alt="完成背包 · 原配图 13" loading="lazy" decoding="async"><figcaption>原笔记配图 13</figcaption></figure><p>ItemUI就是每一个Item，Index可以用来记录下标，也可以知道是否被初始化</p><p>SlotHolder是每一个格子，其中有一些特定的格子</p><p>ContainerUI是每一个包含特定格子的容器</p><p>数据交换的时候交换的是InventoryData_SO里面的数据，之后进行刷新即可</p><p>第二、一些新的方法</p><p>是否指向UI物体EventSystem.current.IsPointerOverGameObject()</p><pre><code>//解决图片位置不对的问题&#10;//解决方法：改偏移量&#10;RectTransform t = transform as RectTransform;&#10;//左下角就是left和down&#10;//左下角相对于锚点的偏移，是正数&#10;t.offsetMin = Vector2.one * 5;&#10;//右上角相对于锚点的偏移，&#10;t.offsetMax = -Vector2.one * 5;&#10;//屏幕上的点position 是否在t这个范围内&#10;RectTransformUtility.RectangleContainsScreenPoint(t, position) //返回bool&#10;//获取Corners&#10;Vector3[] corners = new Vector3[4];&#10;rectTransform.GetWorldCorners(corners);//使得corners的4个元素为左下角逆时针到右下角&#10;float width = corners[3].x - corners[0].x;&#10;float height = corners[1].y - corners[0].y;</code></pre><figure class="note-figure"><img src="/images/onenote/b69f24eb93d8d3c0f04c3b1a1c236dded05a7fba84d318aae85cf08f9afc88dc.png" alt="完成背包 · 原配图 14" loading="lazy" decoding="async"><figcaption>原笔记配图 14</figcaption></figure><p>第三、注意判空</p></section></div>

<nav class="note-series" aria-label="系列导航"><strong>3D RPG 进阶</strong><div><a href="/notes/note-f4e4fdfca530/">← 显示物品信息 掉落物品</a><a href="/games/">系列目录</a><a href="/notes/note-9f209939a790/">对话系统的数据与流程 →</a></div></nav>
