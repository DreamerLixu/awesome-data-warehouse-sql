# SQL 面试真题索引

> 收录 **23 家公司、165 道真实 SQL 面试真题**。全部题目均来自各大厂真实面试，附有完整解析和 SQL 答案。

## 🎯 在线刷题

👉 **[dwsql.com 面试题库](https://dwsql.com/docs/spark-sql/interview/)** — 支持按公司、难度、考点筛选。每道题包含：
- 题目描述与示例数据
- 建表语句和数据插入脚本
- 分步骤的 SQL 解法（含中间结果展示）
- 多种解法的对比与分析

## 📊 各公司题目一览

### 🔥 高频题 (18 题)
不区分公司，精选最常考的高频题目：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/cj/)

### 字节跳动 (13 题)
涵盖窗口函数、连续问题、JSON 解析等核心考点：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/zijie/)

### 腾讯 (15 题)
留存分析、路径分析、复杂聚合场景：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/tencent/)

### 阿里巴巴 (11 题)
数据倾斜处理、大表 JOIN 优化、复杂 UDF 场景：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/ali/)

### 美团 (10 题)
用户行为分析、商户数据分析、大规模数据去重：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/meituan/)

### 拼多多 (10 题)
电商场景、GMV 计算、活动效果分析：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/pdd/)

### 百度 (8 题)
搜索引擎日志分析、用户画像标签：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/baidu/)

### 快手 (8 题)
短视频场景、直播数据分析、内容消费指标：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/kuaishou/)

### 小红书 (8 题)
社区内容分析、UGC 数据处理：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/xhs/)

### 网易 (8 题)
游戏数据、用户增长、音乐平台：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/netease/)

### B站 (8 题)
视频消费、弹幕分析、UP主数据：[查看全部 →](https://dwsql.com/docs/spark-sql/interview/content/bilibili/)

### 更多公司
蚂蚁集团 (5) · 滴滴 (5) · 京东 (5) · 华为 (5) · 携程 (5) · SHEIN (5) · 得物 (5) · 小米 (5) · 蔚来 (3) · 理想汽车 (3) · 三一重工 (1) · Meta (1)

> 💡 全部公司列表请访问 [dwsql.com 面试题库](https://dwsql.com/docs/spark-sql/interview/)

## 🧠 按考点分类

### 窗口函数类 (45+)
几乎每家都考，是最核心的考点。窗函数排名 (row_number/rank/dense_rank)、偏移取值 (lag/lead)、窗口聚合 (sum over)
- [窗口函数专题教程](https://dwsql.com/docs/spark-sql/topic/content/window/)

### 连续问题类 (20+)
连续登录、连续增长、连续活跃 — 解法套路相似但变化多端
- [连续问题解法大全](https://dwsql.com/docs/spark-sql/topic/content/analy/)

### 行列转换类 (15+)
行转列 (collect_list + concat_ws)、列转行 (explode / lateral view)
- [行列转换专题](https://dwsql.com/docs/spark-sql/topic/content/row-column/)

### 留存与漏斗 (10+)
次日/7日/30日留存率，用户行为漏斗分析
- 参考 [次日留存率详解](https://dwsql.com/docs/spark-sql/interview/content/cj/cj-spark-sql-interview-07-medium)

### 聚合与统计 (10+)
Grouping Sets、Cube、Rollup；中位数、分位数、众数

---

## 🤝 贡献面试题

如果你在面试中遇到了新题，欢迎贡献！请参考 [CONTRIBUTING.md](../CONTRIBUTING.md) 了解提交格式。

我们特别欢迎来自以下公司的题目：
- 外企（Amazon、Microsoft、Google 等）
- 金融科技（蚂蚁、微众、招商银行等）
- 新能源车企（蔚来、理想、小鹏、比亚迪等）
- 制造业数字化转型企业
