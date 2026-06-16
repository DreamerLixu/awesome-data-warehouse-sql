/**
 * Assemble the final README.md from generated function tables + other sections
 */
const fs = require('fs');
const path = require('path');

const GENERATED_FUNCTIONS = path.join(__dirname, '..', 'generated-functions.md');
const OUTPUT = path.join(__dirname, '..', 'README.md');

const functionsContent = fs.readFileSync(GENERATED_FUNCTIONS, 'utf-8');

// Fix: merge duplicate 加密函数 and 哈希函数 sections by removing the duplicate intro
let cleanedFunctions = functionsContent
  // The second "加密与哈希函数" section (line 491) has the same intro as the first — we remove one
  // Actually let's just keep them separate but fix the titles to be more descriptive
  .replace(/### 🔐 加密与哈希函数\n\n数据安全和脱敏场景中的必备函数。AES 加解密、MD5\/SHA 哈希，以及 Base64 编解码。\n\n> 💡.*\n\n\| 函数 \| 语法 \| 说明 \| 详细文档 \|\n\|------\|------\|------\|----------\|\n\| `aes_decrypt`/, '### 🔐 加密与哈希函数 — AES 加解密\n\n数据安全和脱敏场景中的必备函数。AES 加解密、MD5/SHA 哈希，以及 Base64 编解码。\n\n> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。\n\n| 函数 | 语法 | 说明 | 详细文档 |\n|------|------|------|----------|\n| `aes_decrypt`')
  .replace(/### 🔐 加密与哈希函数\n\n数据安全和脱敏场景中的必备函数。AES 加解密、MD5\/SHA 哈希，以及 Base64 编解码。\n\n> 💡.*\n\n\| 函数 \| 语法 \| 说明 \| 详细文档 \|\n\|------\|------\|------\|----------\|\n\| `crc32`/, '### 🔐 加密与哈希函数 — 哈希与校验\n\n数据安全和脱敏场景中的必备函数。MD5/SHA 哈希、CRC 校验。\n\n> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。\n\n| 函数 | 语法 | 说明 | 详细文档 |\n|------|------|------|----------|\n| `crc32`');

// Build the complete README
const readme = `<!--
  Awesome Data Warehouse SQL
  数据仓库 SQL 知识库 — 一个值得收藏的综合参考手册
  ⭐ 如果觉得有用，请给个 Star 支持！
-->

<p align="center">
  <a href="https://awesome.re">
    <img src="https://awesome.re/badge.svg" alt="Awesome">
  </a>
  <a href="https://dwsql.com">
    <img src="https://img.shields.io/badge/Website-dwsql.com-blue" alt="Website">
  </a>
  <img src="https://img.shields.io/badge/Functions-417-orange" alt="417 Functions">
  <img src="https://img.shields.io/badge/Interview_Questions-165-green" alt="165 Questions">
  <img src="https://img.shields.io/badge/Companies-23-blueviolet" alt="23 Companies">
  <a href="https://github.com/dwsql/awesome-data-warehouse-sql/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/dwsql/awesome-data-warehouse-sql" alt="License">
  </a>
</p>

<h1 align="center">Awesome Data Warehouse SQL</h1>

<h3 align="center">🚀 数据仓库 SQL 知识库</h3>
<h4 align="center">417 个 Spark SQL 函数速查 · 165 道大厂面试真题 · 数仓建模指南</h4>

<p align="center">
  <b>中文</b> | <a href="./README.en.md">English</a>
</p>

---

## 📑 目录

- [为什么做这个仓库？](#-为什么做这个仓库)
- [⭐ Spark SQL 函数速查表](#-spark-sql-函数速查表) — **417 个函数的完整分类索引**
  - [字符串函数](#-字符串函数-string-functions) (69)
  - [日期时间函数](#-日期时间函数-datetime-functions) (65)
  - [数学函数](#-数学函数-math-functions) (55)
  - [聚合函数](#-聚合函数-aggregate-functions) (58)
  - [窗口函数](#-窗口函数-window-functions) (11)
  - [NULL 处理函数](#-null-处理函数) (11)
  - [条件与控制函数](#-条件与控制函数) (7)
  - [类型转换函数](#-类型转换函数) (14)
  - [集合函数 - Array](#-集合函数--array) (42)
  - [集合函数 - Map](#-集合函数--map) (13)
  - [JSON 函数](#-json-函数) (8)
  - [加密与哈希函数](#-加密与哈希函数) (10)
  - [URL 与编码函数](#-url-与编码函数) (5)
  - [位运算函数](#-位运算函数) (10)
  - [结构体函数](#-结构体函数-struct) (2)
  - [系统与元数据函数](#-系统与元数据函数) (10)
  - [XML / XPath 函数](#-xml--xpath-函数) (9)
  - [BitMap 函数](#-bitmap-函数) (5)
  - [高级函数](#-高级函数) (5)
- [📝 SQL 面试真题目录](#-sql-面试真题目录) — **23 家公司 165 道真题**
- [🏗️ 数仓建模方法论](#️-数仓建模方法论)
- [🔧 常见 SQL 报错排查](#-常见-sql-报错排查)
- [🗺️ 学习路线图](#️-学习路线图)
- [👥 社区与资源](#-社区与资源)
- [🤝 贡献指南](#-贡献指南)

---

## 💡 为什么做这个仓库？

2019年我开始做数据仓库，那时候最头疼的事儿就两件：一是写 SQL 的时候记不住函数签名，每次都得去翻 Spark 官方文档；二是面试前刷题，到处找面经，零零散散的没有一个系统的地方。

后来我索性自己动手，在 [dwsql.com](https://dwsql.com) 上把 **417 个 Spark SQL 内置函数**挨个写了详细说明——每个函数都有语法、参数说明、代码示例、常见报错和避坑指南。同时收录了**字节、腾讯、阿里等 23 家大厂的 165 道 SQL 面试真题**，每道题都附了完整解析和多种解法。

这个仓库把 [dwsql.com](https://dwsql.com) 的核心内容做成了一个**离线可查、Ctrl+F 就能搜到的速查手册**。适合：

- 🧑‍💻 写 SQL 时临时查函数签名和用法
- 📝 面试前系统刷一遍大厂真题
- 🏗️ 系统学习数仓建模方法论
- 🔧 遇到 SQL 报错时快速找到解决方案

> 如果你觉得有用，**点个 Star ⭐** 收藏一下，写 SQL 的时候随时回来查。也欢迎把仓库分享给同事和朋友~

---

## ⭐ Spark SQL 函数速查表

> 基于 Spark 3.5 版本，共收录 **417 个内置函数**，按使用场景分为 19 个大类。
>
> 每个函数都可以点击「📖 详情」链接，跳转到 [dwsql.com](https://dwsql.com/docs/spark-sql/sparkfunctions/) 查看**完整的语法说明、多场景代码示例和避坑指南**。

${cleanedFunctions}

---

## 📝 SQL 面试真题目录

> 共收录 **23 家公司、165 道真实面试真题**。
>
> 🎯 **在线刷题**：[dwsql.com 面试题库](https://dwsql.com/docs/spark-sql/interview/) — 支持按公司、难度、考点筛选，每道题都有完整的题目描述、示例数据、详细解析和多种解法。

### 🔥 高频必刷题（Top 18）

这些题目来自 [dwsql.com 高频面试题专区](https://dwsql.com/docs/spark-sql/interview/content/cj/)，按出现频率和代表性排序：

| # | 题目 | 难度 | 核心考点 |
|---|------|------|----------|
| 1 | [每年成绩都有所提升的学生](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-01-medium) | 🟡 medium | 窗口函数、lag、聚合 |
| 2 | [连续点击三次用户](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-02-easy) | 🟢 easy | lead、连续问题 |
| 3 | [去掉最大最小值的部门平均薪水](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-03-easy) | 🟢 easy | 窗口函数、排序、聚合 |
| 4 | [当前活跃用户连续活跃天数](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-04-easy) | 🟢 easy | 连续问题、row_number |
| 5 | [销售额连续3天增长的商户](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-05-hard) | 🔴 hard | 连续问题、lag、条件判断 |
| 6 | [不及格课程数大于2的学生的平均成绩及其排名](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-06-easy) | 🟢 easy | 聚合、having、rank |
| 7 | [计算次日留存率](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-07-medium) | 🟡 medium | 留存分析、datediff、left join |
| 8 | [按照顺序进行行转列拼接](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-08-medium) | 🟡 medium | collect_list、concat_ws |
| 9 | [所有考试科目的成绩都大于对应学科平均成绩的学生](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-09-easy) | 🟢 easy | 关联子查询、avg |
| 10 | [用户行为路径分析](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-10-medium) | 🟡 medium | 路径拼接、collect_list |
| 11 | [查询每个产品每年总销售额](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-11-medium) | 🟡 medium | 聚合、grouping sets |
| 12 | [查询前2大和前2小用户并有序拼接](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-12-medium) | 🟡 medium | 窗口函数、union |
| 13 | [查询每个学科第三名的学生的学科成绩总成绩及总排名](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-13-medium) | 🟡 medium | nth_value、row_number |
| 14 | [各用户最长的连续登录天数-可间断](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-14-medium) | 🟡 medium | 连续问题变体、lag |
| 15 | [奖金瓜分问题](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-15-easy) | 🟢 easy | sum over、窗口聚合 |
| 16 | [max_by处理缺失值](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-16-medium) | 🟡 medium | max_by、聚合函数 |
| 17 | [有序行转列](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-17-medium) | 🟡 medium | 行转列、collect_list、排序 |
| 18 | [近30天连续登陆3天以上次数-非开窗](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-18-medium) | 🟡 medium | 连续问题、非开窗解法 |

### 🏢 按公司分类（全部 23 家）

| 公司 | 题目数 | 难度分布 | 完整列表 |
|------|--------|----------|----------|
| 🔥 高频题 | 18 | 🟢6 🟡11 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/cj/) |
| 字节跳动 | 13 | 🟢3 🟡8 🔴2 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/zijie/) |
| 腾讯 | 15 | 🟢3 🟡10 🔴2 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/tencent/) |
| 阿里巴巴 | 11 | 🟢2 🟡7 🔴2 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/ali/) |
| 美团 | 10 | 🟢2 🟡7 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/meituan/) |
| 拼多多 | 10 | 🟢2 🟡7 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/pdd/) |
| 百度 | 8 | 🟢2 🟡5 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/baidu/) |
| 快手 | 8 | 🟢3 🟡5 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/kuaishou/) |
| 小红书 | 8 | 🟢2 🟡6 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/xhs/) |
| 网易 | 8 | 🟢2 🟡6 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/netease/) |
| B站 | 8 | 🟢2 🟡5 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/bilibili/) |
| 蚂蚁集团 | 5 | 🟢1 🟡3 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/ant/) |
| 滴滴 | 5 | 🟢1 🟡3 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/didi/) |
| 京东 | 5 | 🟢1 🟡4 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/jingdong/) |
| 华为 | 5 | 🟢1 🟡3 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/huawei/) |
| 携程 | 5 | 🟢1 🟡4 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/ctrip/) |
| SHEIN | 5 | 🟢2 🟡3 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/shein/) |
| 得物 | 5 | 🟢1 🟡4 🔴0 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/dewu/) |
| 小米 | 5 | 🟢1 🟡3 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/xiaomi/) |
| 蔚来 | 3 | 🟢0 🟡2 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/nio/) |
| 理想汽车 | 3 | 🟢0 🟡2 🔴1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/lixiang/) |
| 三一重工 | 1 | 🟡1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/sanyi/) |
| Meta | 1 | 🟡1 | [查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/meta/) |

> 💡 题目数量在持续增长，最新完整列表请访问 [dwsql.com 面试题库首页](https://dwsql.com/docs/spark-sql/interview/)。

### 🧠 核心考点分布

根据 165 道真题的统计分析，高频考点如下：

| 考点 | 出现频次 | 难度范围 | 学习资源 |
|------|----------|----------|----------|
| 窗口函数（排名/偏移/聚合） | 45+ 次 | 🟢 ~ 🔴 | [窗口函数专题教程](https://dwsql.com/docs/spark-sql/topic/content/window/) |
| 连续登录/活跃问题 | 20+ 次 | 🟡 ~ 🔴 | [连续问题解法详解](https://dwsql.com/docs/spark-sql/topic/content/analy/) |
| 行转列 / 列转行 | 15+ 次 | 🟡 ~ 🔴 | [行列转换专题](https://dwsql.com/docs/spark-sql/topic/content/row-column/) |
| 留存率计算 | 10+ 次 | 🟡 | [次日留存解法](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-07-medium) |
| 聚合与 Grouping Sets | 10+ 次 | 🟢 ~ 🟡 | 面试题中有大量多维度聚合考察 |
| TopN / 中位数 / 分位数 | 10+ 次 | 🟡 ~ 🔴 | 排序 + 窗口函数组合 |
| JOIN 优化与多表关联 | 8+ 次 | 🟡 | 大部分题目都需要多表 JOIN |
| 用户行为路径分析 | 5+ 次 | 🟡 ~ 🔴 | [用户路径分析详解](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-10-medium) |

---

## 🏗️ 数仓建模方法论

> 📚 完整的数仓建模知识体系请访问 [dwsql.com 数仓建模专区](https://dwsql.com/docs/dw/)。

### 数据分层架构

互联网公司普遍采用的数据仓库分层模型：

| 层级 | 英文全称 | 中文含义 | 核心职责 |
|------|----------|----------|----------|
| **ODS** | Operational Data Store | 操作数据层 | 保持源系统数据原貌，不做任何加工。数据粒度最细，是数仓的数据源头 |
| **DWD** | Data Warehouse Detail | 明细数据层 | 数据清洗、去重、脱敏、标准化。保持和 ODS 相同粒度，但质量更高 |
| **DWS** | Data Warehouse Summary | 汇总数据层 | 按主题域进行轻度汇总（如每日用户行为汇总表）。减少重复计算 |
| **ADS** | Application Data Service | 应用数据层 | 直接面向报表、BI、推荐系统等应用。高度汇总，查询性能最优 |
| **DIM** | Dimension | 维度层 | 公共维度表统一管理（用户、商品、日期、地域等）。保证维度一致性 |

> 💡 每一层的详细设计原则和落地实践，见 [dwsql.com 数仓建模系列](https://dwsql.com/docs/dw/)。

### 维度建模核心概念

**星型模型 vs 雪花模型**

- **星型模型**：事实表直接关联维度表，维度表不做进一步规范化。结构简单，查询效率高，是数仓中应用最广的模型
- **雪花模型**：维度表进一步拆分为多层子维度表。存储更节省，但查询时需要多表 JOIN，性能较差。一般情况下**优先选用星型模型**

**缓慢变化维（SCD）**

| 类型 | 策略 | 适用场景 |
|------|------|----------|
| Type 0 | 保留原始值，不更新 | 不可变属性（如出生日期） |
| Type 1 | 直接覆盖旧值 | 不需要追溯历史的属性（如手机号纠错） |
| Type 2 | 新增行 + 生效/失效时间 | 需要完整追溯历史变化（如用户等级变更） |
| Type 3 | 新增列保存上一个值 | 只需要知道"上一次是什么"（如部门调整） |
| Type 4 | 快照表 + 当前值表 | 历史追溯频繁但查询当前值更多 |

关于 SCD 的详细实现（拉链表、生效时间设计等），推荐阅读 [dwsql.com 数仓方法论](https://dwsql.com/docs/dw/methodology/)。

### 事实表设计

| 类型 | 特点 | 示例 |
|------|------|------|
| **事务事实表** | 一条记录对应一个业务事件，粒度最细，事实表中最常见 | 订单表、支付流水表 |
| **周期快照表** | 按固定周期（天/周/月）对业务状态做快照 | 每日库存快照、用户资产日终余额 |
| **累积快照表** | 记录关键业务节点的时间戳，标记流程进展 | 订单生命周期表（下单→支付→发货→签收） |

---

## 🔧 常见 SQL 报错排查

写 SQL 写多了，报错是家常便饭。下面整理了一些高频报错和排查思路，每个都有详细解决方案：

| 报错信息/场景 | 常见原因 | 排查与解决 |
|---------------|----------|------------|
| \`AnalysisException: cannot resolve 'column'\` | 列名拼写错误、表名不存在、子查询未暴露列 | [查看排查步骤 →](https://dwsql.com/docs/spark-sql/sparkfunctions/) |
| \`Container killed by YARN: exit code 137\` | 内存溢出（OOM），Executor 内存不足 | 增大 executor memory、检查数据倾斜 |
| \`FetchFailedException: Too many fetch failures\` | Shuffle 阶段节点丢失或数据损坏 | 检查节点健康、调整 shuffle partitions |
| \`ORC/Parquet schema mismatch\` | 读写 schema 不一致，列类型或列数变化 | 检查建表语句、使用 mergeSchema |
| \`data type mismatch\` | 函数参数类型与预期不符 | 使用 CAST 显式转换、检查函数签名 |
| nvl/coalesce 不生效 | 字段是空字符串 \`''\` 而非 NULL | 用 CASE WHEN 同时处理 NULL 和空字符串 |
| JOIN 后数据量膨胀 | JOIN 键不唯一导致笛卡尔积 | 用子查询先去重再 JOIN |
| 正则表达式不匹配 | Spark SQL 正则语法与标准 SQL 略有差异 | 查看具体函数的参数格式 |

> 🔧 每个报错的完整排查步骤和解决方案，在 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 的每个函数页面底部都有「常见报错与避坑指南」章节。

---

## 🗺️ 学习路线图

### 🌱 阶段一：入门打基础（1-2 周）

1. **SQL 基础语法** — SELECT、WHERE、GROUP BY、ORDER BY、JOIN 搞熟
2. **Spark SQL 环境搭建** — 本地装好 Spark，能跑起来 \`spark-sql\` 命令行
3. **常用函数 50 个** — 先把[字符串函数](#-字符串函数-string-functions)和[日期函数](#-日期时间函数-datetime-functions)中标注"常用"的过一遍，写 SQL 时别啥都查
4. 参考：[dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) — 按分类浏览，效率最高

### 🌿 阶段二：进阶提升（2-4 周）

5. **窗口函数精讲** — 这是面试和日常做复杂分析的基石。排名、偏移、累计都靠它们
   - [窗口函数专题教程](https://dwsql.com/docs/spark-sql/topic/content/window/) — 从入门到精通
6. **行列转换实战** — 报表需求中经常遇到的 pivot/unpivot 场景
   - [行列转换专题](https://dwsql.com/docs/spark-sql/topic/content/row-column/)
7. **连续问题专项** — 连续登录、连续增长、连续活跃，面试最爱考
   - [连续问题解法大全](https://dwsql.com/docs/spark-sql/topic/content/analy/)
8. **开始刷面试题** — 先刷 [高频必刷 18 题](https://dwsql.com/docs/spark-sql/interview/content/cj/)，再按公司专项突破

### 🌳 阶段三：高级深化（持续积累）

9. **数仓建模方法论** — 分层设计、维度建模、事实表设计，从业务视角思考数据架构
   - [dwsql.com 数仓建模](https://dwsql.com/docs/dw/)
10. **SQL 性能调优** — 看懂执行计划、识别数据倾斜、优化 JOIN 策略
11. **大数据生态扩展** — Hive SQL、Flink SQL 等其他引擎的函数差异对比
12. **业务场景深耕** — 电商、内容、金融、广告等不同行业的数仓设计思路

---

## 👥 社区与资源

### 🌐 官方网站

**[dwsql.com](https://dwsql.com)** — 完整的 Spark SQL 函数手册 + 165 道大厂面试真题 + 数仓建模指南。支持按分类搜索、按难度筛选、按公司浏览。工作日持续更新。

### 📱 微信公众号

**「数据仓库技术」** — 工作日早上 8 点推送大厂 SQL 面试真题解析、数仓建模实战、函数技巧总结。目前已积累 6000+ 数仓领域关注者。

关注后回复「**刷题**」获取完整的面试题库入口，回复「**函数**」获取函数分类速查导航。

### 💬 微信交流群

目前已建立 2 个数仓技术交流群，**500+ 数据人每日刷题、交流技术、分享内推**。群里有来自字节、阿里、腾讯、美团等大厂的同行。

加微信备注「**数据仓库技术**」入群，不备注不通过~

### 📖 更多资源

- [窗口函数专题](https://dwsql.com/docs/spark-sql/topic/content/window/) — 从基础到高级的完整体系
- [行列转换专题](https://dwsql.com/docs/spark-sql/topic/content/row-column/) — 行转列、列转行的各种姿势
- [连续问题分析法](https://dwsql.com/docs/spark-sql/topic/content/analy/) — 面试中最难的连续类问题通解
- [函数分类导航](https://dwsql.com/docs/toolbox/content/spark-function-nev/) — 按使用场景快速定位函数

---

## 🤝 贡献指南

这个仓库还在持续完善中，非常欢迎你的贡献！

**可以贡献什么？**
- 🔧 补充遗漏的 Spark SQL 函数用法
- 🐛 修正函数签名错误或描述不准确的地方
- 📝 贡献新的大厂面试真题（需附题目来源和详细解析）
- 🏗️ 推荐优质的数仓建模实践文章
- 🌐 改进文档的可读性和结构组织

**怎么参与？**

1. Fork 本仓库
2. 创建你的特性分支 \`git checkout -b feat/add-xxx\`
3. 提交变更 \`git commit -m '添加 xxx'\`
4. 推送到分支 \`git push origin feat/add-xxx\`
5. 提交 Pull Request

详细的规范和要求见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

---

## 📄 License

本仓库内容采用 [CC-BY-SA-4.0](./LICENSE) 许可协议 — 共享需署名，演绎需以相同方式共享。

这意味着你可以自由地分享、复制、改编本仓库的内容，但必须：
- **署名**：注明出处为 [dwsql.com](https://dwsql.com) 及本 GitHub 仓库
- **相同方式共享**：如果你基于本内容进行演绎，必须以相同协议发布

---

<p align="center">
  <br>
  <b>⭐ 如果这个仓库对你有帮助，请给一个 Star 支持一下！</b>
  <br>
  你的 Star 是这个项目持续更新的最大动力 🙏
  <br><br>
  <a href="https://dwsql.com">🌐 dwsql.com</a> ·
  <a href="https://github.com/dwsql">🐙 GitHub</a>
  <br><br>
  <sub>Made with ❤️ by data people, for data people.</sub>
</p>
`;

fs.writeFileSync(OUTPUT, readme);
console.log(`✅ README.md written (${readme.length.toLocaleString()} chars, ~${readme.split('\n').length.toLocaleString()} lines)`);
