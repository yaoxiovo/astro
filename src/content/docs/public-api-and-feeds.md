---
title: "开放接口与订阅源"
description: "整理本站公开的 RSS/XML 订阅源、静态 JSON 数据以及公开只读 API 使用说明。"
category: "开放接口与订阅"
order: 4
icon: "material-symbols:rss-feed-rounded"
published: 2026-12-12
tags: ["RSS", "API", "JSON"]
---

如果你希望使用阅读器订阅本站更新，或读取公开的只读数据，可以参考以下入口。

## 订阅源（RSS / XML）

| 用途 | 地址 |
| :--- | :--- |
| 博客文章 RSS | `https://blog.yaoxi.wiki/rss.xml` |
| 朋友圈动态 RSS | `https://blog.yaoxi.wiki/moments/rss.xml` |
| Wiki 最近更改 | `https://blog.yaoxi.wiki/wiki/recent-changes.xml` |

## 静态只读 JSON

以下数据随站点静态生成，适合轻量级读取与个人工具集成：

| 数据内容 | 路径 |
| :--- | :--- |
| 朋友圈动态列表 | `/api/moments.json` |
| 朋友圈统计摘要 | `/api/moments/stats.json` |
| 朋友圈归档索引 | `/api/moments/archive.json` |
| 单个文章详情 | `/api/posts/<slug>.json` |

## 公开互动 API

动态接口统一托管于 `https://blog-api.yaoxi.cloud`，常用公开只读端点包括：

- `GET /api/moments`：支持参数化查询朋友圈动态。
- `GET /api/comments?post=<slug>`：获取指定文章已公开的评论或弹幕。
- `GET /api/presence`：获取实时共读快照（在线人数与段落热度）。

## 使用建议

- 请合理控制请求频率：公开接口启用了单 IP 与全局限流保护（常规窗口单 IP 每分钟 60 次），触发限流时会返回 `429` 状态码与 `Retry-After` 提示。
- 若用于客户端缓存，建议优先使用静态 JSON 与 RSS 订阅源。
