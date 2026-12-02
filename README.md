# 证券科技周刊

[![Website](https://img.shields.io/badge/site-secweekly.zhihai.me-1f6feb)](https://secweekly.zhihai.me/)
[![RSS](https://img.shields.io/badge/RSS-feed.xml-f26522)](https://secweekly.zhihai.me/feed.xml)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

每周记录值得分享的全球证券科技动态，涵盖交易所与基础设施、监管科技、代币化、AI 与券商、基金科技、IT 厂商、证券软件。

写法参照阮一峰的《科技爱好者周刊》：每期先写一篇本周话题短评，再列约 40 条动态。每条附原文链接，配一两句白话点评。

前身是《互联网证券周刊》（2019–2021，共 76 期），旧刊全文都保留在本仓库和站点归档里。

## 阅读与订阅

- 网站：<https://secweekly.zhihai.me/>
- 往期归档：<https://secweekly.zhihai.me/archive/>
- 站内搜索：<https://secweekly.zhihai.me/search/>
- RSS / Atom：<https://secweekly.zhihai.me/feed.xml>

## 栏目

| 栏目 | 内容 |
|---|---|
| 本周话题 | 开篇短评 |
| 交易所与基础设施 | 交易所、清算结算、行情与交易时段 |
| 监管科技 | 监管规则、科技监管、合规系统 |
| 代币化与链上证券 | 代币化股票与基金、链上结算 |
| AI 与券商 | 券商 AI 应用、智能投顾、大模型落地 |
| 基金科技 | 基金公司与代销平台的数字化、投顾、TA 与估值系统 |
| IT 厂商动态 | 国内外证券 IT 厂商与数据商 |
| 证券软件 | 行情、交易软件与券商 App 的版本和功能 |
| 数字 / 言论 | 值得记住的数字和观点 |

## 投稿与纠错

欢迎推荐文章、项目或线索，也欢迎指出错误：

- 投稿或纠错请[提交 Issue](https://github.com/hillerliao/secweekly/issues/new)，附上原文链接，并写一句推荐理由。
- 也可以直接提交 Pull Request，修改 `docs/` 下对应那期的 Markdown 文件。

收录原则：有一手来源、和证券科技相关、对从业者有信息量。纯营销稿不收。

## 仓库结构

```
docs/          每期正文（Markdown + front matter），文件名即标题
build.mjs      静态站点生成脚本
static/        样式、图标、Cloudflare Pages 响应头
package.json   依赖与构建命令
LICENSE        GPL-3.0
```

## 写一期

在 `docs/` 新建 `证券科技周刊 Vol.N (YYYY.M.D).md`：

```markdown
---
title: '证券科技周刊 Vol.N (YYYY.M.D)'
date: 'YYYY-MM-DD HH:MM:SS +0800'
---

## 本周话题：标题

正文……
```

- `title` 以「证券科技周刊 Vol.N」开头时，页面地址是 `/issues/vol-N/`。
- `## 本周话题：……` 这一行的标题会显示在首页和归档列表里。
- 加上 `draft: true` 就不会发布。

## 本地构建

需要 Node.js 20 或更高版本。

```bash
npm ci
npm run build        # 生成 dist/：HTML、归档、Atom feed、sitemap、Pagefind 搜索索引
npx serve dist       # 本地预览
```

站点地址默认是 `https://secweekly.zhihai.me`，可以用环境变量 `SITE_URL` 覆盖。

## 部署

站点托管在 Cloudflare Pages，已经连接本仓库。推送到 `master` 后会自动构建并发布，大约一分钟生效。构建命令是 `npm ci && npm run build`，输出目录是 `dist`。

## 许可

本仓库以 [GPL-3.0](LICENSE) 发布。周刊引用的外部文章，版权归原作者所有。
