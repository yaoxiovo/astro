# 工程文档索引

本目录存放 **Yaoxi Blog**（`/root/astro`）面向开发与运维的内部工程文档。

> [!NOTE]
> 本目录与站点公开文档中心的职责边界：
> - **`docs/`（本目录）**：面向仓库维护者与运维人员的架构、接口、部署、迁移与多媒体工程文档。
> - **`src/content/docs/`（站点 `/docs/` 路由）**：面向访客的公开使用指南、功能说明、账号互动与订阅/开放接口文档，构建后发布至 `https://blog.yaoxi.wiki/docs/`。

## 架构与开发

- [系统架构说明](./architecture.md)：前端静态站技术栈、Content Collections、Remark/Rehype 插件链、后端周边服务与边缘域名拓扑。
- [本地开发、脚本与质量门禁](./development.md)：环境要求、常用命令、CI/CD 分工、自动化脚本以及“禁止本地构建”协作约束。

## 后端与接口

- [Blog API 接口参考](./blog-api.md)：`blog-api` Worker 的公开端点、登录态用户端点、管理员端点、限流与 CORS 策略。
- [本站账号管理](./site-accounts.md)：统一身份认证接入、后台账号管理入口、提交规则及存储结构。
- [腾讯天御文本审核（TMS）](./tencent-tms.md)：评论/弹幕内容审核接入与策略说明。

## 部署与迁移

- [完整博客部署到首尔源站](./full-blog-deployment.md)：GitHub Actions 远端构建、增量原子发布与证书续期说明。
- [Worker 本地迁移进度](./worker-migration.md)：Worker 迁至本地 Node.js 22 运行时的隔离部署与待办记录。

## 多媒体功能

- [漫画图片线路](./comic-cdn.md)：多 CDN 线路、回源架构、缓存诊断头与仓库资源管理。
- [漫画附属歌曲](./comic-songs.md)：`music` 集合关联漫画、歌词同步与媒体目录说明。
