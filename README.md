# 小尾巴负电荷 · 游戏开发与编程博客

以 Butterfly 为基础重建可持续写作的 Hexo 工程，使用深色霓虹、电荷主题、像素场景与鼠标粒子效果。

## 目录

- `hexo/`：**新的博客源码工程，写文章与修改配置在这里进行**。
- `hexo/source/_posts/`：文章 Markdown。
- `hexo/source/<栏目>/index.md`：独立页面及栏目内容。
- `hexo/source/assets/`：原创像素场景、头像、样式与鼠标电荷交互。
- `hexo/_config.yml`：站点地址、作者、生成插件等。
- `hexo/_config.butterfly.yml`：主题、导航、搜索、侧栏、评论等。
- `.github/workflows/deploy-blog.yml`：自动构建、验证和发布。
- 根目录原有 HTML/CSS/JS：2024 年的发布产物，暂时保留作为旧站参照。新工作流只发布 `hexo/public`，不会把源码和依赖发布到网站。

## 本地运行

使用 Node.js 22.12 或以上版本：

```sh
cd hexo
npm ci
npm run build
npm run check
npm run server
```

打开终端显示的本地地址，默认为 `http://127.0.0.1:4000`。`public/` 是自动生成的，不要手动修改。

## 写一篇文章

```sh
cd hexo
npm run new -- "我的第一篇文章"
```

编辑 `source/_posts/我的第一篇文章.md`：

```yaml
---
title: 我的第一篇文章
date: 2026-12-14 12:00:00
tags:
  - 随笔
categories:
  - 生活
description: 一句简短的内容介绍。
cover: /assets/arena.svg
---

从这里开始写正文。
```

`date` 填写实际发表时间。分类和标签根据文章自动生成；没有内容时显示友好的空状态。图片可以放在 `source/images/`，文章内使用 `/images/文件名.jpg`。

## 填充生活栏目

直接编辑 `source/shuoshuo/index.md`、`source/photos/index.md`、`source/music/index.md`、`source/movies/index.md`，用真实内容替换其中的 `empty-state` 区块即可。相册图片支持点击放大；不要提交没有授权的音乐或影片文件。

关于页中的介绍是保守的初始文案，可按本人意愿修改。友链页提供了申请说明，但不会伪造友链。

## 评论与留言

目前留言页跳转到仓库 Issues，需要访问者登录 GitHub；请在仓库 Settings → General → Features 确认 Issues 已开启。

站内评论未启用。若使用 Giscus：先在 GitHub 为此仓库启用 Discussions，并通过 https://giscus.app/ 安装应用、选择仓库和讨论分类；然后在 `_config.butterfly.yml` 设置 `comments.use: Giscus`，根据主题原配置的 `giscus` 字段填写实际 `repo_id`、`category_id` 等。不要使用虚假的配置，也不要在仓库内提交访问令牌。Giscus 是可选外部服务，未配置时不加载评论脚本。

不再显示无法可靠读取的访问量；如以后需要统计，再接入选定服务。

## 发布到原来的 GitHub Pages

本次改动保存在本地分支，尚未推送或改变线上网站。

首次启用：

1. 将确认过的源码变更合入 GitHub 仓库的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**（不再从根目录旧 HTML 发布）。
3. 在 Actions 中运行 **Build and deploy Charge blog**，或推送一次 `hexo/` 中的变更。
4. 等待 build、check、deploy 全部成功，访问 https://euler-lne.github.io/。

以后修改文章、提交并推送到 `main` 就会自动发布。工作流只请求构建和 Pages 部署所需权限。

## 已完善

- 原始 Hello World 内容、日期与路径保留。
- 主页、文章、归档，以及原导航中的九个独立栏目。
- 本地搜索、RSS（`/atom.xml`）、站点地图、robots、自定义 404。
- 正确的站点地址、版权链接、GitHub 个人链接。
- 本地头像、图标、副标题动画与图片预览，无核心 CDN 依赖。
- 游戏开发主题、响应式布局、深浅色模式、键盘焦点与减少动画偏好。

## 维护与许可

依赖精确锁定在 `package-lock.json`。通过 npm 正式包使用 Hexo 和 Butterfly；主题与依赖遵守各自许可证，保留页脚主题署名。本地资源构建时由 `tools/vendor.cjs` 复制，并包含相应许可文件。


## 鼠标特效

`source/assets/charge.js` 提供电荷光环、短粒子拖尾和点击电弧，不隐藏原生鼠标指针。桌面左下角的 `FX ON/OFF` 可关闭特效，选择保存在浏览器本地；触屏或减少动态效果模式不启用。粒子数量受限，页面进入后台时停止动画。

## 双窗口内容协作

公共界面由界面窗口维护；OneNote 正文、图片、导入工具及 `notes.css` 由内容窗口维护。当前导入笔记保存在 `source/_drafts/`，尚未完整同步配图，禁止使用 `--draft` 发布。正式构建保持 `render_drafts: false`。私有原始资料 `onenote-import/` 不进入公开仓库；导入工具在迁移目录后须显式指定原始资料目录。

## 首页与文章完整性

首页只展示“游戏开发、编程、灵感生活”三个大分类入口，具体引擎、项目与文章在分类页面浏览；归档、搜索与RSS继续保留。首页路由由 `hexo/scripts/category-home.js` 生成，独立样式在 `hexo/source/assets/home-categories.css`，不依赖浏览器隐藏文章列表。

OneNote 原图先存放在网站 source 之外的私有目录。只有正文、图片、分类、排版和完整性全部审核通过的终稿，才通过 `hexo/tools/publish-onenote.cjs` 加入 `_posts`；其余内容继续保留为草稿。


### OneNote 全文整理预览

游戏笔记已逐页匹配294页，283篇有内容的原页已经转为完整正文草稿，11个空页有线上核查记录。当前765次配图引用已对应真实原图，1190次待补齐；尚未公开发布。草稿预览使用独立临时目录和端口4001，入口 `/games/`；预览首页大分类可进入这些草稿。正式构建保持 `render_drafts: false`，不会显示尚未完成的笔记或私有原图。

`onenote-import/` 是忽略的私有原文、原图和审改资料；不要纳入版本控制或复制到 `source/`。重新生成草稿需要该私有目录：`node hexo/tools/import-onenote.cjs /absolute/path/to/onenote-import`。`local-onenote-source.cjs` 和 `apply-note-edits.cjs` 是导入工具依赖，不属于 Hexo 自动执行插件。

## OneNote 游戏笔记发布（2026-12-14）

按当前预览上线 282 篇正文与配图齐全的学习记录，原配图引用共 1944 处。技术内容继续校订，不将图片下载或排版检查标记为逐篇技术审校完成。勇士传说《攻击判定》缺 8 张原图，保留本机草稿；11 个原始空页不生成文章。原始备份、整理过程文件和未完成草稿不提交到公开仓库。首页只显示游戏开发、编程、灵感生活三个大分类。
