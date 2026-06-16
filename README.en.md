<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
  <a href="https://dwsql.com"><img src="https://img.shields.io/badge/Website-dwsql.com-blue"></a>
  <img src="https://img.shields.io/badge/Functions-417-orange">
  <img src="https://img.shields.io/badge/Questions-165-green">
</p>

<h1 align="center">Awesome Data Warehouse SQL</h1>
<h3 align="center">🚀 A Curated List of Data Warehouse SQL Resources</h3>

<p align="center">
  <a href="./README.md">中文</a> | <b>English</b>
</p>

---

## What Is This?

This is a curated reference for data warehouse developers working with Spark SQL. It brings together:

- **417 Spark SQL built-in functions** — categorized, with signatures and quick descriptions
- **165 real interview questions** from 23 top Chinese tech companies (ByteDance, Tencent, Alibaba, etc.)
- **Data warehouse modeling methodology** — layering, dimensional modeling, SCD types
- **Common error troubleshooting guides**

All detailed content is hosted on **[dwsql.com](https://dwsql.com)** — a dedicated site with full syntax explanations, multi-scenario code examples, and error avoidance guides for every function.

## ⭐ Spark SQL Function Quick Reference

We've organized all 417 Spark SQL functions into 19 categories. Each function links to its full documentation on dwsql.com.

### Categories

| Category | Functions | Description |
|----------|-----------|-------------|
| 🔤 [String Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 69 | Concatenation, splitting, regex, encoding |
| 📅 [Date/Time Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 65 | Date arithmetic, formatting, timezone conversion |
| 🔢 [Math Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 55 | Rounding, trigonometry, logarithms |
| 📊 [Aggregate Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 58 | SUM, COUNT, statistical functions, HLL |
| 🪟 [Window Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 11 | Ranking, offset, distribution |
| 🔀 [NULL Handling](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 11 | COALESCE, NVL, NULLIF, etc. |
| 🔄 [Type Conversion](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 14 | CAST, type constructors |
| 📦 [Array Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 42 | Array manipulation, explode, transform |
| 🗺️ [Map Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 13 | Map construction, filtering, merging |
| 📋 [JSON Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 8 | JSON parsing and generation |
| 🔐 [Encryption & Hash](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 10 | AES, MD5, SHA, CRC32 |
| 🔗 [URL & Encoding](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 5 | Base64, hex encoding, URL parsing |
| ⚙️ [Bitwise Operations](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 10 | Bit counting, shifting |
| 🏗️ [Struct Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 2 | Struct construction |
| ℹ️ [System & Metadata](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 10 | Current database, user, version |
| 📄 [XML / XPath](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 9 | XPath queries |
| 🗂️ [BitMap Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 5 | Bitmap aggregation and counting |
| 🚀 [Advanced Functions](https://dwsql.com/docs/spark-sql/sparkfunctions/) | 5 | Java reflection, UUID generation |

> 📖 For the complete function reference with detailed syntax, parameters, examples, and error guides, visit **[dwsql.com Function Reference](https://dwsql.com/docs/spark-sql/sparkfunctions/)**.

## 📝 SQL Interview Questions

We've collected **165 real SQL interview questions** from 23 top Chinese tech companies. Each question includes:

- Problem description in Chinese
- Sample data and table creation scripts
- Step-by-step solution walkthrough
- Multiple SQL approaches with explanations

### Companies Covered

ByteDance (13) · Tencent (15) · Alibaba (11) · Meituan (10) · Pinduoduo (10) · Baidu (8) · Kuaishou (8) · Xiaohongshu (8) · NetEase (8) · Bilibili (8) · Ant Group (5) · Didi (5) · JD (5) · Huawei (5) · Ctrip (5) · SHEIN (5) · Dewu (5) · Xiaomi (5) · NIO (3) · Li Auto (3) · SANY (1) · Meta (1) · plus 18 general high-frequency questions.

> 🎯 **[Browse all interview questions on dwsql.com](https://dwsql.com/docs/spark-sql/interview/)** — filterable by company, difficulty, and knowledge point.

## 🏗️ Data Warehouse Methodology

- **Data Layering**: ODS → DWD → DWS → ADS → DIM
- **Dimensional Modeling**: Star Schema vs Snowflake Schema
- **SCD (Slowly Changing Dimensions)**: Type 0/1/2/3/4/6
- **Fact Table Types**: Transaction, Periodic Snapshot, Accumulating Snapshot

> 📚 Full methodology articles on **[dwsql.com DW Section](https://dwsql.com/docs/dw/)**.

## 👥 Community

- 🌐 **Website**: [dwsql.com](https://dwsql.com) — Full Spark SQL function reference + interview questions + DW guides
- 📱 **WeChat Official Account**: 「数据仓库技术」— 6,000+ followers, daily SQL interview tips

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📄 License

[CC-BY-SA-4.0](./LICENSE) — Share with attribution, adapt under the same license.

---

<p align="center">
  ⭐ If you find this useful, please give it a Star!
  <br><br>
  <a href="https://dwsql.com">dwsql.com</a> ·
  <a href="https://github.com/dwsql">GitHub</a>
</p>
