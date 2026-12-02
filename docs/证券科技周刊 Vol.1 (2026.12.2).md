---
title: 证券科技周刊 Vol.1 (2026.12.2)
urlname: sectech-vol-1
date: '2026-12-02 23:20:00 +0800'
tags: []
categories: []
---

这里记录每周值得分享的全球证券科技内容。本期覆盖 2026 年 11 月 22 日至 12 月 1 日。

## 本周话题：股市开始不打烊

12 月 6 日（周日）晚上 9 点（美东时间），纳斯达克、NYSE Arca、Cboe EDGX 和 MEMX 将开启夜盘，美股进入"每天 23 小时、每周 5 天"的时代。夜盘是美东 21:00 到次日 4:00，换成北京时间正好是白天 10:00 到 17:00。说白了，这是为亚洲投资者准备的交易时段。

规则比想象的保守。夜盘只接受限价单，市价单直接拒绝；价格偏离参考价 20% 以上的订单不收；夜里停牌的股票要等夜盘结束才能复牌；晚 9 点到午夜的成交，交易日算作第二天。收盘价仍然来自下午 4 点的竞价，夜盘成交不更新"最新价"。纽交所还建议上市公司不要改变财报发布时间。

更有意思的是后台。Broadridge、SIFMA 的调查显示，40% 的机构打算年底前提供近 23 小时交易，但 42% 还没想好夜里谁来盯异常。开盘前一周，Robinhood、嘉信、盈透、富达都还没公布路由方案。SEC 也临时豁免了盘后时段卖空的"借券确认"要求，因为半夜根本找不到人确认。

我的看法是：交易时间变长是技术上最容易的一步，难的是清算、风控、客服跟着一起不睡觉。另一边，代币化股票已经在链上 7×24 交易。传统交易所延长到 23 小时，很大程度上是在跟链上市场抢时间。

## 交易所与基础设施

1. [23 小时交易规则汇总](https://ceoeconomy.com/article/23-hour-trading-rules-limit-orders-trade-dates-earnings) （11.29）夜盘的订单类型、价格带、停牌、交易日归属都在这篇，另有内幕交易窗口期等上市公司注意事项。
2. [Broadridge 与 SIFMA 调查：后台准备好 23 小时交易了吗](https://www.broadridge.com/press-release/2026/wall-street-wants-a-23-hour-trading-day-is-the-back-office-ready) （11.24）40% 的机构年底前要上夜盘，42% 还没想好夜里的运营怎么覆盖。
3. [纳斯达克清算启动平台现代化](https://view.news.eu.nasdaq.com/view?id=b7ebc0281147bd3bedb7f3e049a15735c&lang=en&src=rss) （11.25）北欧清算所将用 Eqlipse Clearing 和 Calypso 替换老的 Genium INET，并全面改用 VaR 保证金模型。
4. 纳斯达克在欧洲推出 Trajectory Trading（11.30）。把大单拆成时间轨迹执行的交易所原生功能，和券商的算法交易正面竞争。
5. [LSEG 与 Tradeweb 推出 RepoAgent](https://www.lseg.com/en/media-centre/press-releases/lch/2026/lseg-and-tradeweb-announce-launch-of-repoagent) （11.25）非中央清算回购从成交到结算指令全自动，摩根大通、花旗首批参与。背景是欧洲 2027 年 10 月转 T+1。
6. [香港金管局上线 CMU 数字资产平台](https://www.theblock.co/news/regulation/2026-11-25-hong-kong-debt-securities-tokenization-446132) （11.25）债券发行、清算、结算全部上链，用现金代币做原子化券款对付，24 小时多币种结算。
7. 港交所确定 T+1 路线图。目标 2028 年下半年，分三层推进，待监管批准。
8. 沪深北交易所融资保证金比例下限降至 80%（11.30 实施）。官方测算理论上带来近 4000 亿元增量资金。对券商 IT 来说，又是一轮两融参数与风控规则改造。
9. [证券基金行业信创联盟太原会议](http://finance.eastmoney.com/a/202611303942825573.html) （11.26）主题是"信创 + AI"，上交所技术团队分享了核心交易系统的研发历程。
10. [某券商采购金证极速交易系统改造](https://www.ulilink.com/newDetailsView?id=e18505ce119c7ec7610fb1121922eee76abd1a338478ccd2cfa4f576d7e1792a) （11.26 公示）为适配沪深京交易所多项交易机制调整。交易所一改规则，全行业的柜台都要跟着改。

## 监管科技

1. [SEC 豁免盘后时段卖空借券确认](https://www.federalregister.gov/documents/2026/11/27/2026-24048/order-granting-temporary-exemptive-relief-pursuant-to-section-36a1-of-the-securities-exchange-act-of) （11.23）应 PTG 请求临时豁免 Reg SHO 203(b)(1)，理由是夜间借券基础设施还没建起来。
2. [参议员要求 SEC 撤回代币化证券豁免](https://www.vanhollen.senate.gov/news/press-releases/van-hollen-warren-lead-colleagues-in-calling-on-sec-to-rescind-efforts-to-create-special-treatment-for-crypto-assets-and-tokenized-securities) （11.25）Van Hollen、Warren 认为 9 月的"创新豁免"让代币化股票平台绕开了公平定价和反操纵要求。SEC 投资者咨询委员会 12 月 3 日开会讨论此事。
3. 证券业人工智能应用发展联盟成立（11.20，杭州）。证监会科技监管司指导、中证协牵头，21 家机构发起。监管强调"先试点、后推广"和"技术中立，不为特定厂商背书"。
4. 中证协数据：截至 2026 年 7 月，32 家券商完成算法备案。大模型上线先得过备案这一关。

## 代币化与链上证券

1. [OKXICE 开业](https://www.cnbc.com/2026/11/23/tokenized-stocks-face-pushback-as-nyse-nasdaq-pivot-for-a-new-market-.html) （11.23）ICE 与 OKX 合办的代币化股票平台上线，但最初选定的 62 家公司里有 56 家拒绝被代币化。开业时只有 Coinbase、Robinhood、Circle 等 6 只加密概念股。
2. [Injective 请 SEC 允许链上订单簿](https://www.coindesk.com/markets/2026/11/27/injective-asks-sec-to-allow-order-books-for-tokenized-stock-trading) （11.23 提交）现行豁免只认 AMM 流动性池，Injective 认为订单簿定价更透明。纳斯达克则发函反对。
3. [币安将上线港股与 ETF 交易](https://www.bloomberg.com/news/articles/2026-11-29/binance-widens-stock-trading-in-push-into-traditional-finance) （11.29）此前一周它刚接入 Cboe 的实时指数行情。加密交易所正在变成券商。
4. [SS&C 为代币化基金做基金会计](https://www.waterstechnology.com/emerging-technologies/7953388/ssc-building-fund-accounting-into-calastone-platform) （11.30）把 Calastone 的数字过户代理延伸到基金会计，计划明年初上线。
5. [Coinbase 与 Broadridge 发布链上股东通讯标准](https://www.broadridge.com/press-release/2026/broadridge-launches-data-oracle) （11.16，稍早于本期）股东公告直接发到持有代币化股票的钱包，已提交为以太坊 EIP。
6. 纳斯达克的发行人主导式代币化股票。与 Kraken 母公司 Payward 合作，计划 2027 年二季度上线，是 OKXICE 模式的对照组。
7. DTCC 代币化服务计划 2027 年下半年接入 Solana。Alpaca 即时代币化网络累计铸造和赎回量超过 100 亿美元。
8. Talos、Marex、Broadridge 合作（12.1）。让机构在盘后时段交易 DTCC 代币化证券用于融资，把执行、主经纪和交易后处理串在一起。
9. 日内瓦峰会现场调查：约 85% 的与会者认为代币化资产的流动性"还没有或只是有时"是真的。

## AI 与券商

1. 华泰证券与万得签署 AI 战略合作（11.18）。华泰将把研究 MCP、Skill、专家 Agent 通过 Wind Alice 开放给外部客户。
2. [华金证券接入千问办公](https://finance.sina.com.cn/jjxw/2026-11-24/doc-inizvecm2253429.shtml) （11.24）自营业务沉淀了 73 个 AI 技能，盘前准备从 2 小时压到 10 分钟以内，风控日报从 2 小时降到 5 分钟。
3. [4 家券商入驻 WorkBuddy](https://news.qq.com/rain/a/20261126A0G4KP00) （11.26）中金财富、银河、国金、东北证券跟进。当大家都用同一个 AI 平台，拼的就只剩独家数据了。
4. 西部证券上线 AI 小西 2.0；东方财富升级端侧助手，支持语音发起研究任务并调用 Skill（国泰海通金融科技双周报，11.23）。
5. 券商买方投顾加速：国泰海通买方投顾规模较 2025 年末增长 63.7%（2026 年半年报）。
6. [BlackRock 谈 Aladdin 里的后台 AI Agent](https://www.thetradenews.com/news/post-trade/) 一句很清醒的话：AI 可能很贵，必须严格管控，而且很多时候根本不需要。

## IT 厂商动态

1. [金证股份 11 月回顾](http://stock.10jqka.com.cn/20261130/c682349208.shtml) 新一代核心交易平台 FS2.5 中标某头部券商信创核心柜台，华西证券协议中心完成信创改造。金证新增代码中 AI 生成占比平均 67.1%。
2. [顶点软件推出"睿办"智能中台](https://yuanchuang.10jqka.com.cn/20261123/c682102502.shtml) 面向券商运营，整合多模态大模型、OCR、ASR 和智能体编排，目前仍在推广。
3. [恒生电子：收入拐点只走了一步](https://aistockmind.cn/companies/600570-sh/research) 三季度营收 11.49 亿元、同比 +8%，年内首次转正；前三季度仍同比 -5.66%，利润增长主要来自参股公司。同周中信证券以单一来源采购恒生 O45 改造，见 [采购结果公告](https://www.citics.com/newsite/xxgs/cgxmjg/202611/t20261126_1219136.html) 。
4. 恒生电子总裁范径武访谈（11.23，中国基金报）。AI 对金融系统的影响分三层：交易执行层变化最小，流程编排层变化最大，决策分析层靠私有数据。
5. [Broadridge Sentry 延伸到前台](https://www.broadridge.com/press-release/2026/broadridge-expands-sentry-platform-front-office-capabilities) （11.30）私募信贷与 CLO 平台新增组合构建和优化。
6. [Pirum 推出 SSIConnect](https://www.pirum.com/news/pirum-launches-ssiconnect-to-link-settlement-instructions-before-and-after-the-trade) （11.25）交易前后匹配标准结算指令，为欧洲 T+1 做准备。
7. [Adaptive 发布 Aeron Equities Accelerator](https://www.businesswire.com/news/home/20261201328122/en/Adaptive-Launches-Aeron-Equities-Accelerator-to-Speed-Up-and-De-Risk-Sell-Side-Trading-Technology-Modernization) （12.1）基于低延迟消息库 Aeron 的源码可见平台，帮卖方重建股票交易系统。
8. [Bloomberg RHUB 接入 Velocity Trade](https://www.bloomberg.com/company/press/velocity-trade-international-streamlines-multi-jurisdictional-reporting-with-bloomberg-rhub) （11.24）一套流程覆盖五个司法辖区的监管报送。
9. [印尼 STAR 资管选用 Bloomberg AIM](https://www.bloomberg.com/company/press/star-asset-management-adopts-bloomberg-aim-to-streamline-its-investment-operations/) （11.23）前中台投资流程自动化。
10. [Murex 获两项 Risk 市场技术奖](https://www.murex.com/en/news/murex-wins-two-risk-markets-technology-awards) （11.25）系统实施支持三连冠，商品定价分析首次获奖。另见 [Risk.net 年度榜单](https://www.risk.net/awards/7964519/markets-technology-awards-2027-traders-want-more-more-more) 。
11. 金融科技板块 11 月 27 日大涨，金证股份涨停。券商 IT 被认为进入"信创 + 两融规则 + AI"叠加的新一轮升级周期。

## 政策背景

1. 11 月 27 日国常会谈资本市场，"国家队"一词首次出现在国务院新闻稿中。
2. 上交所终止湘财股份吸收合并大智慧审核（11.27）。
3. 央行发布《中国金融稳定报告（2026）》，关注 AI 对金融稳定的潜在影响。

## 数字

- 38.1 亿美元：11 月 29 日链上代币化股票总市值（Castle Labs）。
- 90%：OKXICE 最初选定的公司中，拒绝被代币化的比例。
- 67.1%：金证股份新增代码中 AI 生成的平均占比。

## 言论

> "夜盘一笔交易并不在成交时结束，机构还需要人、控制和技术来盯住异常，一直支持到结算。"
> —— Quentin Limouzi，Broadridge 全球交易后业务负责人

> "很多 AI 应用只是把原来的菜单功能平移过来。真正的 AI 原生，是要重构底层流程。"
> —— 范径武，恒生电子总裁

（完）
