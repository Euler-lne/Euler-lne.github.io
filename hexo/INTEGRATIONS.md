# 评论与生活栏目接入

## Giscus 评论

文章评论和留言板使用 Giscus，对应仓库 `Euler-lne/Euler-lne.github.io`。密码和令牌不写入项目。

当前已连接博客仓库的 Announcements 分类。若以后更换仓库，仓库所有者可按以下步骤重新接入：

1. 登录 GitHub，在 https://github.com/apps/giscus 安装 Giscus，仅选择博客仓库。
2. 在博客仓库 Settings → General → Features 开启 Discussions。
3. 打开 https://giscus.app/zh-CN，输入 `Euler-lne/Euler-lne.github.io`，选择 Announcements（公告）类型的分类。
4. 从生成配置中取得真实的 `data-repo-id` 和 `data-category-id`，运行：

```sh
node tools/configure-giscus.cjs --repo-id 实际仓库ID --category-id 实际讨论分类ID
npm run build
npm run check
```

工具会启用 Giscus，并为已发布文章开启评论。不会改动笔记正文或发布草稿。留言页单独开启；其他生活栏目无需评论时仍可保持关闭。

配置包含简体中文、按 pathname 对应文章、严格匹配、表情回应、评论输入框置顶，以及延迟加载。深浅色随博客切换。`scripts/giscus-guard.js` 会阻止空配置或示例 ID 被当作完成配置发布。

当前主题已写入真实的仓库 ID 和讨论分类 ID，并启用 Giscus。283 篇已发布文章及留言页开启评论；没有为此发布任何草稿。

## 相册、音乐、影视和友链

编辑 `source/_data/collections.yml`，四个栏目会自动渲染对应内容。文件内已经列出各字段，当前为空，不包含虚假收藏。

- 相册：添加 `title`、`image`，可选 `caption`；图片可放到 `source/images/`，填写 `/images/文件名`。原生延迟加载，支持主题图片放大。
- 音乐：添加 `title`，填写 `audio`（拥有播放授权的音频文件）或 `url`（官方播放页）。可选 `artist`。音频不自动播放，播放时再加载。
- 影视：添加 `title`，可选 `url`、`poster`、`note`；`status` 仅使用“想看”“在看”“已看”。不下载或内嵌影视正片。
- 友链：添加 `title`、`url`，可选 `description`、`avatar`。

条目填写为 YAML 列表；图片和音频仅接受本站路径或 HTTPS 地址。正文与标题会进行 HTML 转义；非法地址会使构建失败。构建后运行 `npm run check` 检查站内图片及音频文件是否存在。

这些是静态博客内容管理功能，不是公开上传接口；新增收藏通过本地文件和 Git 发布流程完成。
