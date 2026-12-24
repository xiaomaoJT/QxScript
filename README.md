<div align="center">

![QxScript · XiaoMao 四端脚本与规则库](assets/banner.svg)

# ✦ QxScript @XiaoMao

**一套规则 · 四端自由** —— 脚本、重写、分流与自动化资源库

<a href="https://xiaomao-qx.pages.dev"><img src="https://img.shields.io/badge/🌐_QxWeb_在线资源站-xiaomao--qx.pages.dev-2563EB?style=for-the-badge&logo=cloudflare&logoColor=white" alt="QxWeb 在线资源站" /></a>
&nbsp;
<a href="https://t.me/ListenToMao"><img src="https://img.shields.io/badge/Telegram-XiaoMao_频道-229ED9?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram 频道" /></a>
&nbsp;
<a href="https://github.com/xiaomaoJT/QxScript"><img src="https://img.shields.io/badge/GitHub-xiaomaoJT%2FQxScript-181717?style=for-the-badge&logo=github" alt="GitHub 仓库" /></a>

<br>

<a href="https://xiaomao-qx.pages.dev"><img src="https://img.shields.io/badge/675_条资源-全量收录-8B5CF6?style=flat-square" alt="675 条资源" /></a>
<a href="https://xiaomao-qx.pages.dev"><img src="https://img.shields.io/badge/623_条四端适配-Quantumult_X_·_Loon_·_Surge_·_Stash-0891B2?style=flat-square" alt="623 条四端适配" /></a>
<a href="https://github.com/xiaomaoJT/QxScript/tree/main/adapt"><img src="https://img.shields.io/badge/1863_个端模块-621_×_3-10B981?style=flat-square" alt="1863 个端模块" /></a>
<a href="https://github.com/xiaomaoJT/QxScript/tree/main/rewrite/boxJS"><img src="https://img.shields.io/badge/BoxJS-139_项配置键持久化-F59E0B?style=flat-square" alt="BoxJS 持久化" /></a>

</div>

---

## 🌐 QxWeb · 在线资源站（推荐入口）

> **https://xiaomao-qx.pages.dev**

[![打开 QxWeb](https://img.shields.io/badge/立即打开_QxWeb-在线搜索_·_筛选_·_一键导入-4F46E5?style=for-the-badge)](https://xiaomao-qx.pages.dev)

无需翻找目录：在网页里按端切换、搜索分类、查看详情与操作指引、一键导入到客户端，手机与桌面均适配。

| 能力 | 说明 |
| :--- | :--- |
| 🔎 全量检索 | 收录仓库 **675 条**资源：重写脚本、自动任务、分流规则、完整配置、BoxJS 订阅、文档与工具，支持关键词 + 二级分类筛选 |
| 🔄 四端切换 | 切换 Quantumult X / Loon / Surge / Stash 后**只展示该端确有适配模块的资源**，并生成对应导入链接 |
| 🧾 端化详情 | 按端展示操作指引、MITM 域名、已转换 cron、规则条数与策略；不再混入 QX 专有路径 |
| ⚡ 一键导入 | 卡片直接提供「一键导入 / 查看 / 收藏」，配合吸顶工具栏、明暗主题与返回顶部 |
| 📮 反馈入口 | [意见反馈表](https://docs.google.com/spreadsheets/d/18VmtvHjlbksm3DVZIAJeYAHnj-AnRkK4lLBmTWjTVi8/edit?usp=drive_web&ouid=101726024879927741843) · [交流群](https://t.me/hSuMjrQppKE5MWU9) · [机器人](https://t.me/Xiao_MaoMao_bot) |

---

> [!WARNING]
> **四端兼容说明（务必阅读）**
>
> | 客户端 | 支持情况 | 说明 |
> | :--- | :--- | :--- |
> | 🟦 **Quantumult X** | **原生支持 · 675 条** | 本仓库原始配置与脚本均面向 QX，为首选与基准端 |
> | 🟣 **Loon** | **转换适配 · 621 个 `.plugin`** | 由 QX 脚本与规则转换生成，从 `adapt/loon/` 导入 |
> | 🟠 **Surge** | **转换适配 · 621 个 `.sgmodule`** | 由 QX 脚本与规则转换生成，从 `adapt/surge/` 导入 |
> | 🟢 **Stash** | **转换适配 · 621 个 `.stoverride`** | 由 QX 脚本与规则转换生成，从 `adapt/stash/` 导入 |
>
> **Loon / Surge / Stash 的适配文件由 Quantumult X 脚本转换生成，可能存在适配问题；如遇到导入或运行异常，请通过 [意见反馈表](https://docs.google.com/spreadsheets/d/18VmtvHjlbksm3DVZIAJeYAHnj-AnRkK4lLBmTWjTVi8/edit?usp=drive_web&ouid=101726024879927741843) 或 [Telegram 交流群](https://t.me/hSuMjrQppKE5MWU9) 提交。**
>
> 另有 **2 条 BoxJS 订阅为四端通用**（合称 623 条四端适配）；配置类懒人文件（QX `.conf`）、文档与 Node 服务端脚本不作端适配。

<details>
<summary>🗂 查看适配目录与一键导入 Scheme</summary>

```text
adapt/
├── surge/    621 个 .sgmodule    → surge:///install-module?url=
├── loon/     621 个 .plugin      → loon://import?plugin=
├── stash/    621 个 .stoverride  → stash://install-override?url=
└── shared/     2 个共享适配脚本（被上述模块引用，随模块自动拉取）
```

- 三端模块统一引用本仓库 `raw.githubusercontent.com/xiaomaoJT/QxScript/main/...` 下的原始脚本，**脚本路径未迁移**，QX 端零改动。
- 定时任务已按端转换：`? → *`，Loon 6 位 cron 去掉秒位；MITM 域名与重写规则已写入模块。
- BoxJS 三端本体安装：`https://api.boxjs.app/surge-install` / `loon-install` / `stash-install`。

</details>

---

## 🚀 快速开始

| 步骤 | Quantumult X | Loon / Surge / Stash |
| :--- | :--- | :--- |
| 1️⃣ 选资源 | 在 [QxWeb](https://xiaomao-qx.pages.dev) 切到 **Quantumult X**，浏览并复制远程地址 | 在 [QxWeb](https://xiaomao-qx.pages.dev) 切到对应客户端，筛选后点「一键导入」 |
| 2️⃣ 装证书 | 设置 → MITM → 生成证书 → 安装并信任 | 开启 MITM 并信任证书，按详情提示加入所需域名 |
| 3️⃣ 启用 | 添加 `[mitm]` / `[rewrite_local]` / `[task_local]` 或导入懒人配置 | 启用对应模块；分流规则模块置顶生效，定时任务已内置于模块 |

> [!TIP]
> **BoxJS 持久化配置四端打通**：`XiaoMao.json`（22 应用 / 90 设置）与 `XiaoMaoReverseTools.json`（4 应用 / 49 设置）为跨端通用订阅；QX 下写入 `$prefs`，其余三端由脚本跨端垫片映射到 `$persistentStore`，**139 个配置键已逐项验证读写等价**，QX 原生 `$prefs` 不被覆盖。自动任务订阅 `XiaoMaoAutoTask.json` 另已重写为三端定时合集模块（`adapt/*/rewrite_boxJS_XiaoMaoAutoTask.*`，34 条本仓库兼容任务）。

### 环境信息

| 项目 | 内容 |
| :--- | :--- |
| Quantumult X | 1.9.0-953（兼容 Surge / Loon / Stash） |
| iOS | 27.0（兼容其他版本） |
| 适配设备 | iPhone / iPad / Mac M 芯片 |
| 懒人版本 | 4.2 中英文双版 |

---

## 🧭 目录总览

| 目录 | 资源内容 | 定位 |
| :--- | :--- | :--- |
| 🟣 **[`adapt/`](https://github.com/xiaomaoJT/QxScript/tree/main/adapt)** | Loon / Surge / Stash 适配模块与共享脚本 | 三端入口 · 1865 文件 |
| 🔵 **[`rewrite/`](https://github.com/xiaomaoJT/QxScript/tree/main/rewrite)** | 脚本订阅、脚本集合、去广告模块、**逆向工具链**、BoxJS 配置 | 核心能力 · 1310 文件 |
| 🟠 **[`lazy/`](https://github.com/xiaomaoJT/QxScript/tree/main/lazy)** | 各版本懒人规则、Clash YAML、配置图解 | 一键配置 · 69 文件 |
| 🟢 **[`filter/`](https://github.com/xiaomaoJT/QxScript/tree/main/filter)** | XiaoMao 分流（QX / Surge / Clash YAML） | 规则分流 · 12 文件 |
| 🩷 **[`auto/`](https://github.com/xiaomaoJT/QxScript/tree/main/auto)** | 自动任务收藏与推荐库 | 定时任务 |
| 🟡 **[`server/`](https://github.com/xiaomaoJT/QxScript/tree/main/server)** | 节点转换图解、远程节点、本地订阅服务 | 工具服务 |

---

## 🧩 懒人规则 · 使用教程

| 设备 | 懒人规则 | 教程 | 图解 |
| :--- | :--- | :--- | :--- |
| 📱 iPhone / iPad | [通用版](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/lazy/iOS/general/QX_XiaoMao_CN.conf) · [自定义版](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/lazy/iOS/custom/QX_XiaoMao_CN.conf) | [iOS 配置](COURSE.md) | [配置图解](https://github.com/xiaomaoJT/QxScript/tree/main/lazy/iOS/配置图解) |
| 🖥 Mac M 芯片 | [英文版](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/lazy/macOS/QX_XiaoMao.conf) · [中文版](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/lazy/macOS/QX_XiaoMao_CN.conf) | [Mac 配置](https://github.com/xiaomaoJT/QxScript/tree/main/lazy/macOS) | [配置图解](https://github.com/xiaomaoJT/QxScript/tree/main/lazy/macOS/配置图解) |
| 🕰 QX 历史版本 | [配置历史版本](https://github.com/xiaomaoJT/QxScript/tree/main/lazy/oldConfig) | — | — |
| 📦 BoxJS | [XiaoMao 订阅](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/rewrite/boxJS/XiaoMao.json) · [自动任务订阅](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/rewrite/boxJS/XiaoMaoAutoTask.json) · [逆向工具箱](https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/rewrite/boxJS/XiaoMaoReverseTools.json) | 四端通用 | — |
| 🌈 Clash | 兼容 Win / Android / iOS / macOS | [Clash 仓库](https://github.com/xiaomaoJT/clash) | [在线配置](https://static-mp-4c1955c1-4e3f-4ed7-9f2b-ea2165e28195.next.bspapp.com/xiaomao-clash/index.html#/) |

### 版本选择

| 版本 | 特点 | 关键字 | 推荐 |
| :--- | :--- | :--- | :---: |
| ⚡ 通用版 | 策略精简：剔除低效策略组、绑定默认策略<br />分流精简：剔除流媒体分流、剔除备选 ad 类分流<br />重写精简：剔除自定义及备选规则 | 精简 · 默认策略 | ✅ |
| 🎛 自定义版 | 策略自定义：多种策略组类型、拦截防护自定义控制<br />分流自定义：多种分流规则、多种备选分流防护<br />重写自定义：多种聚合脚本、单独规则自定义 | 自定义 · 多策略 | |
| 🖥 Mac 版 | 策略聚合：常用策略默认选择、热门策略自定义选择<br />分流精简：同通用版<br />重写极简：仅保留 boxjs 及 substore | 聚合 · Mac | |
| 🌈 Clash 版 | 兼容 Win / Android / iOS / macOS，更适用于 PC 端 | PC | ✅ |

> 规则命名规范：`S.` 静态策略组 / `U.` 自动延迟测速 / `A.` 健康策略 / `XiaoMao.T` 自动任务

---

## 📚 文档与教程

| 文档 / 教程 | 内容 |
| :--- | :--- |
| ✨ **[新增内容 · 脚本与工具链](NEW.md)** | 实用脚本、通用逆向分析工具链、TGBot 配置面板 |
| 📖 **[QuantumultX 使用教程及远程订阅精品库](COURSE.md)** | 从入门到进阶的完整使用说明 |
| 🧰 [XiaoMao 教程合集](http://mp.weixin.qq.com/mp/homepage?__biz=MzI3MjE3NTc4OA==&hid=1&sn=69f77280608382e9ab1e6afac8c2a881&scene=18#wechat_redirect) | 微信公众号教程汇总 |
| 🏖 [三分钟免费注册外区 Apple ID](https://mp.weixin.qq.com/s/YzYsF9QyHZVJK9P7bsrURQ) · [Apple 礼品卡购买教程](https://mp.weixin.qq.com/s/Ehi23fjFpeUc2DocnQb4hw) | 常用账号与礼品卡指南 |
| 🔗 **[相关资源](RELATED.md)** | 关联项目与推荐订阅 |
| 🕒 **[仓库资源更新日志](UPDATELOG.md)** <span id="update"></span> | 全量变更记录 |
| 🌐 **[QxWeb 在线资源站](https://xiaomao-qx.pages.dev)** | 全库检索、四端切换、一键导入 |

---

## ⚠️ 使用注意

- 脚本配置项均在文件顶部 `CONFIG` / `RULES` / `SUBS` / `SITES` 常量里，每项均有注释。
- **MITM 证书**：QX → 设置 → MITM → 生成证书 → 安装并信任，否则重写不生效；其余三端同样需开启 MITM 并信任证书。
- **定时任务依赖 App 存活**：iOS 杀后台后任务不执行，属系统机制限制。
- **单次执行 10 秒上限**：脚本均已做超时控制，监控类站点建议 ≤ 5 个。
- **优先使用 [QxWeb](https://xiaomao-qx.pages.dev) 导入**：可自动匹配当前客户端的适配模块与端专属指引，避免误用 QX 专有配置。

---

## 📜 声明

- 此项目仅用于学习研究，不保证其合法性、准确性、有效性，请根据情况自行判断。
- 您必须在下载后 24 小时内将所有内容从存储设备中完全删除。
- 请勿将此脚本用于任何商业或非法目的，若违反规定请自行负责。
- 逆向工具链为通用分析工具，**不含任何具体目标的配置**。请仅在自有应用或获得明确授权的目标上使用，并遵守当地法律法规。
- 本人对此脚本引起的问题概不负责，包括但不限于由脚本错误引起的任何损失和损害。

---

<div align="center">

<a href="https://xiaomao-qx.pages.dev"><img src="https://img.shields.io/badge/QxWeb-🌐_xiaomao--qx.pages.dev-4F46E5?style=for-the-badge" alt="QxWeb" /></a>
&nbsp;
<a href="https://t.me/ListenToMao"><img src="https://img.shields.io/badge/Telegram_频道-ListenToMao-229ED9?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram 频道" /></a>
&nbsp;
<a href="https://t.me/hSuMjrQppKE5MWU9"><img src="https://img.shields.io/badge/交流群-hSuMjrQppKE5MWU9-08A88A?style=for-the-badge&logo=telegram&logoColor=white" alt="交流群" /></a>
&nbsp;
<a href="https://t.me/Xiao_MaoMao_bot"><img src="https://img.shields.io/badge/机器人-@Xiao_MaoMao_bot-7C3AED?style=for-the-badge&logo=telegram&logoColor=white" alt="机器人" /></a>

<br><br>

<img src="https://github-readme-stats.vercel.app/api?username=xiaomaoJT&show_icons=true&count_private=true&hide_border=true" align="center" style="height:165px;" />

</div>
