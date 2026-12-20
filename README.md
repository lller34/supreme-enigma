# 济南市技师学院表白墙

单机/局域网匿名与非匿名交流小站。4 个 HTML 页面共用一个 localStorage 键 `jnsjxs_bq_v4`。

## 文件

| 文件 | 用途 |
| --- | --- |
| index.html | 主页：表白墙、投稿（匿名/非匿名+头像）、回复、点赞、后台登录入口 |
| profile.html | 个人中心：头像、昵称/ID/链接/性别/内容偏好（仅自己可见）、好友、私聊 |
| admin-login.html | 后台登录（密码 admin） |
| admin.html | 后台管理：帖子置顶/删除、用户管理员权限/拉黑/踢出/删除TA所有帖子 |

## 运行

双击 index.html 即可使用（无需服务器）。所有数据保存在浏览器 localStorage，换浏览器/换电脑会丢失。

## 目录

- assets/blueprint_jinan_live.webp：主页背景与顶部主图
- assets/emblem_clean.png：校徽素材

数据（localStorage）不进仓库，每台浏览器自存。

## 正式访问域名

**https://jnjscfw.pages.dev/**（主站）；旧域名 `jinanshijishibiaobaiqiang.pages.dev` 与 GitHub Pages 仍可用，数据因共用同一个 KV 命名空间而完全共享。

## 快速部署（本机无 Git，推荐）

1. 打开 https://github.com/new ，创建仓库（如 campus-wall），不要自动生成 README，点 Create repository。
2. 仓库页面点 "uploading an existing file"。
3. 拖入以下文件/文件夹（路径会保留）：
   - index.html
   - profile.html
   - admin-login.html
   - admin.html
   - README.md
   - .gitignore
   - assets/ 文件夹（含 blueprint_jinan_live.webp 与 emblem_clean.png）
4. 提交信息写 "site v1"，点 Commit changes。
5. Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save。
6. 等 1-2 分钟，访问 https://USERNAME.github.io/REPO/ 即可。

也可以把仓库外的 `campus-wall.zip`（9 个条目，CRC 已校验）下载后解压，再按第 3 步上传。

## 用 Git 推送（安装 Git 后）

在 github-site 目录执行：

```bash
git init
git add .
git commit -m "site v1"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## 备注

- 后台密码：admin（账号 u1）——仅本地演示，请勿用于公网开放。
- 本地存储仅存于当前浏览器 profile；不同浏览器互不共享。
