# 系统架构说明

Yaoxi Blog 是基于 Fuwari 深度定制的静态博客与知识库平台，由 **Astro 5 静态前端** 与多个 **边缘/后端服务** 组成。

## 1. 前端静态站架构

- **框架与渲染模式**：Astro `5.7.9`（`output: "static"`，`trailingSlash: "always"`，`site: "https://blog.yaoxi.wiki"`）。
- **UI 组件栈**：Svelte 5 + React 19 + Tailwind CSS 3 + Stylus。
- **单页过渡与交互**：`@swup/astro`（容器 `main`、`#toc`，开启预加载与缓存）、OverlayScrollbars、Fancybox Lightbox。
- **代码高亮**：`astro-expressive-code`（`github-dark` 主题，集成可折叠代码段、行号与自定义复制按钮）。
- **SEO 与构建守卫**：
  - `@astrojs/sitemap`：仅收录首页 `/`、归档页 `/archive/` 与文章页 `/posts/**`。
  - `sealRenderGuard`（`src/integrations/seal-render-guard.mjs`）：官方防伪印章渲染守卫集成。
- **Markdown 处理管道**（见 `astro.config.mjs`）：
  - Remark：`remarkMath`、`remarkReadingTime`、`remarkExcerpt`、`remarkGithubAdmonitions`、`remarkDirective`、`remarkSectionize`、`parseDirectiveNode`。
  - Rehype：`rehypeKatex`、`rehypeSlug`、`rehypeImageFallback`、`rehypeComponents`（`github`、`url`、admonitions）、`rehypeExternalLinks`（白名单外链不加 `nofollow`）、`rehypeAutolinkHeadings`。

## 2. 内容集合（Content Collections）

全部集合定义于 `src/content/config.ts`：

| 集合名 | 目录 | 用途 |
| :--- | :--- | :--- |
| `posts` | `src/content/posts/` | 博客长文（支持置顶、加密、系列、关联文章） |
| `moments` | `src/content/moments/` | 动态说说（图片/视频、时间胶囊、地理位置、认证徽章） |
| `music` | `src/content/music/` | 音乐馆曲目（支持 `comics` 关联多部漫画、LRC 歌词） |
| `textbooks` | `src/content/textbooks/` | 教材与结构化教程合集 |
| `novels` | `src/content/novels/` | 小说书架索引与分卷章节 |
| `docs` | `src/content/docs/` | 面向访客的公开文档中心（对应 `/docs/` 与 `/docs/<slug>/`） |
| `assets` | `src/content/assets/` | 文章配套数据资源 |

## 3. 周边后端服务

| 目录 | 运行形态 | 核心职责 |
| :--- | :--- | :--- |
| `blog-api/` | Cloudflare Worker + D1 + KV + Durable Object (`PresenceRoom`) | 朋友圈查询、评论/弹幕、本站账号、实时共读 WebSocket、邮箱订阅与联系留言 |
| `workers/zero-knowledge-bff/` | Cloudflare Worker | 零知识 BFF 鉴权与受控发布接口 |
| `telegram-bot/` | Cloudflare Worker | 管理通知、评论审核按钮交互与定时任务 |
| `server/` | Node.js 22 本地运行时 | 使用 SQLite 适配 D1/KV，承载 Worker 本地迁移验证与隔离运行 |

## 4. 域名与边缘拓扑

| 域名 | 用途 |
| :--- | :--- |
| `https://blog.yaoxi.wiki` | 博客主站（EdgeOne 回源首尔源站，完整静态产物） |
| `https://blog-api.yaoxi.cloud` | 博客统一 API（评论、弹幕、共读、订阅、账号） |
| `https://account.yaoxi.wiki` | 统一身份认证中心（SSO / One Tap） |
| `https://png.yaoxi.wiki` | 静态图标与 OG 图片远程资源域名 |
| `https://umami.yaoxi.wiki` | Umami 访问统计服务 |
| `https://blog-s3-cf.yaoxi.wiki` | 漫画图片默认线路（Cloudflare 优选） |
| `https://blog-s3-eo.yaoxi.wiki` | 漫画图片备选线路（EdgeOne） |
| `https://blog-s3-esa.yaoxi.wiki` | 漫画图片备选线路（阿里云 ESA） |
