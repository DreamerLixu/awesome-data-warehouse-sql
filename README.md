<!--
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


### 🔤 字符串函数 (String Functions)

字符串处理是日常 SQL 开发中最常见的操作。下面这些函数覆盖了拼接、截取、查找、替换、正则、编码等所有场景。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `ascii` | `ascii(str)` | 返回首字符的ASCII码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ascii) |
| `btrim` | `btrim(`str` [, `trimStr`])` | 去除两端指定字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/btrim) |
| `char` | `char(expr)` | 根据ASCII码返回字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/char) |
| `char_length` | `char_length(expr)` | 返回字符串字符数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/char_length) |
| `character_length` | `character_length(expr)` | 返回字符串字符数（char_length别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/character_length) |
| `chr` | `chr(expr)` | 根据ASCII码返回字符（char别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/chr) |
| `concat` | `concat(col1, col2, ..., colN)` | 连接多个字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/concat) |
| `concat_ws` | `concat_ws(sep, str1, str2, ...)` | 分隔符连接字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/concat_ws) |
| `contains` | `contains(left, right)` | 判断字符串包含 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/contains) |
| `decode` | `-- 形式一：字符集解码` | 解码（条件选择） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/decode) |
| `elt` | `elt(n, input1, input2, ...)` | 返回指定索引位置的字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/elt) |
| `encode` | `encode(str, charset)` | 编码字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/encode) |
| `endswith` | `endswith(left, right)` | 判断字符串后缀 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/endswith) |
| `find_in_set` | `find_in_set(str, str_array)` | 在逗号分隔列表中查找位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/find_in_set) |
| `format_string` | `format_string(strfmt, obj, ...)` | C风格字符串格式化 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/format_string) |
| `from_csv` | `from_csv(csvStr, schema[, options])` | CSV 字符串解析 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/from_csv) |
| `from_json` | `from_json(jsonStr, schema[, options])` | JSON 字符串解析 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/from_json) |
| `ilike` | `str ilike pattern [ESCAPE escape]` | 不区分大小写的LIKE | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ilike) |
| `initcap` | `initcap(str)` | 首字母大写 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/initcap) |
| `instr` | `instr(str, substr)` | 查找子串位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/instr) |
| `lcase` | `lcase(str)` | 转小写 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/lcase) |
| `left` | `left(str, len)` | 取左侧N个字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/left) |
| `len` | `len(expr)` | 返回字符串长度（length别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/len) |
| `length` | `length(expr)` | 获取字符串/二进制长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/length) |
| `levenshtein` | `levenshtein(str1, str2[, threshold])` | 计算编辑距离 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/levenshtein) |
| `like` | `str like pattern [ESCAPE escape]` | 通配符匹配 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/like) |
| `locate` | `locate(substr, str[, pos])` | 查找子串位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/locate) |
| `lower` | `lower(str)` | 转小写 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/lower) |
| `lpad` | `lpad(str, len[, pad])` | 左侧填充字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/lpad) |
| `ltrim` | `ltrim(str)` | 去除左侧空格 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ltrim) |
| `luhn_check` | `luhn_check(str)` | Luhn算法校验 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/luhn_check) |
| `mask` | `mask(input[, upperChar, lowerChar, digitChar, otherChar])` | 数据脱敏遮盖 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/mask) |
| `overlay` | `overlay(input, replace, pos[, len])` | 覆盖替换子串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/overlay) |
| `parse_url` | `parse_url(url, partToExtract[, key])` | 解析URL各部分 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/parse_url) |
| `position` | `position(substr, str[, pos])` | 查找子串位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/position) |
| `printf` | `printf(strfmt, obj, ...)` | C风格格式化输出 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/printf) |
| `regexp` | `regexp(str, regexp)` | 正则匹配（rlike别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp) |
| `regexp_count` | `regexp_count(str, regexp)` | 正则匹配计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_count) |
| `regexp_extract` | `regexp_extract(str, regexp[, idx])` | 正则提取子串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_extract) |
| `regexp_extract_all` | `regexp_extract_all(str, regexp[, idx])` | 正则提取所有匹配 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_extract_all) |
| `regexp_instr` | `regexp_instr(str, regexp)` | 正则匹配位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_instr) |
| `regexp_like` | `regexp_like(str, regexp)` | 正则匹配判断（ANSI SQL标准） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_like) |
| `regexp_replace` | `regexp_replace(str, regexp, rep[, position])` | 正则替换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_replace) |
| `regexp_substr` | `regexp_substr(str, regexp)` | 正则提取子串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regexp_substr) |
| `repeat` | `repeat(str, n)` | 重复字符串N次 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/repeat) |
| `replace` | `replace(str, search[, replace])` | 替换子串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/replace) |
| `reverse` | `reverse(str)` | 反转字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/reverse) |
| `right` | `right(str, len)` | 取右侧N个字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/right) |
| `rlike` | `rlike(str, regexp)` | 正则表达式匹配 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rlike) |
| `rpad` | `rpad(str, len[, pad])` | 右侧填充字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rpad) |
| `rtrim` | `rtrim(str)` | 去除右侧空格 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rtrim) |
| `sentences` | `sentences(str[, lang, country])` | 将文本拆分为句子数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sentences) |
| `soundex` | `soundex(str)` | 计算Soundex编码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/soundex) |
| `space` | `space(n)` | 生成N个空格 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/space) |
| `split` | `split(str, regex[, limit])` | 字符串拆分为数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/split) |
| `split_part` | `split_part(str, delimiter, partNum)` | 按分隔符拆分并取指定部分 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/split_part) |
| `startswith` | `startswith(left, right)` | 判断字符串前缀 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/startswith) |
| `substr` | `substr(str, pos[, len])` | 截取子串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/substr) |
| `substring` | `substring(str, pos[, len])` | 截取子串（substr别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/substring) |
| `substring_index` | `substring_index(str, delim, count)` | 按分隔符截取 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/substring_index) |
| `to_binary` | `to_binary(str[, fmt])` | 字符串转二进制 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_binary) |
| `to_char` | `to_char(numberExpr, formatExpr)` | 转为字符串（格式化） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_char) |
| `to_number` | `to_number(expr, fmt)` | 字符串转数字 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_number) |
| `to_varchar` | `to_varchar(numberExpr, formatExpr)` | 转为字符串（to_char别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_varchar) |
| `translate` | `translate(input, from, to)` | 字符级替换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/translate) |
| `ucase` | `ucase(str)` | 转大写 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ucase) |
| `upper` | `upper(str)` | 转大写 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/upper) |
| `url_decode` | `url_decode(str)` | URL解码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/url_decode) |
| `url_encode` | `url_encode(str)` | URL编码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/url_encode) |


### 📅 日期时间函数 (Date/Time Functions)

日期计算是数据分析的基本功。Spark SQL 提供了一套丰富的日期函数，从简单的年月日提取到复杂的时区转换都有覆盖。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `add_months` | `add_months(`start_date`, `num_months`)` | 日期加/减月份 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/add_months) |
| `convert_timezone` | `convert_timezone([sourceTz, ]targetTz, sourceTs)` | 时区转换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/convert_timezone) |
| `curdate` | `curdate()` | 返回当前日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/curdate) |
| `current_date` | `current_date()` | 获取当前日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_date) |
| `current_timestamp` | `current_timestamp()` | 返回当前时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_timestamp) |
| `current_timezone` | `current_timezone()` | 返回当前时区 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_timezone) |
| `date` | `date(expr)` | 构造或提取日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date) |
| `date_add` | `date_add(start_date, num_days)` | 日期加天数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_add) |
| `date_diff` | `date_diff(endDate, startDate)` | 计算日期差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_diff) |
| `date_format` | `date_format(timestamp, fmt)` | 格式化日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_format) |
| `date_from_unix_date` | `date_from_unix_date(days)` | Unix天数转日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_from_unix_date) |
| `date_part` | `date_part(field, source)` | 提取日期部分 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_part) |
| `date_sub` | `date_sub(start_date, num_days)` | 日期减法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_sub) |
| `date_trunc` | `date_trunc(fmt, ts)` | 日期截断 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/date_trunc) |
| `dateadd` | `dateadd(start_date, num_days)` | 日期加（date_add别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/dateadd) |
| `datediff` | `datediff(endDate, startDate)` | 日期差计算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/datediff) |
| `datepart` | `datepart(field, source)` | 提取日期部分（date_part别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/datepart) |
| `day` | `day(date)` | 提取日 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/day) |
| `dayofmonth` | `dayofmonth(date)` | 返回月中第几天 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/dayofmonth) |
| `dayofweek` | `dayofweek(date)` | 返回周中第几天 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/dayofweek) |
| `dayofyear` | `dayofyear(date)` | 返回年中第几天 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/dayofyear) |
| `extract` | `extract(field FROM source)` | 从日期/时间中提取字段 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/extract) |
| `from_unixtime` | `from_unixtime(unix_time[, fmt])` | Unix时间戳转日期字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/from_unixtime) |
| `from_utc_timestamp` | `from_utc_timestamp(timestamp, timezone)` | UTC时间戳转指定时区 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/from_utc_timestamp) |
| `hour` | `hour(timestamp)` | 提取小时 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hour) |
| `last_day` | `last_day(date)` | 返回月份最后一天 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/last_day) |
| `localtimestamp` | `localtimestamp()` | 返回本地时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/localtimestamp) |
| `make_date` | `make_date(year, month, day)` | 构造日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_date) |
| `make_dt_interval` | `make_dt_interval([days[, hours[, mins[, secs]]]])` | 构造日时间间隔 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_dt_interval) |
| `make_interval` | `make_interval([years[, months[, weeks[, days[, hours[, mins[, secs]]]]]]])` | 构造时间间隔 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_interval) |
| `make_timestamp` | `make_timestamp(year, month, day, hour, min, sec[, timezone])` | 构造时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_timestamp) |
| `make_timestamp_ltz` | `make_timestamp_ltz(year, month, day, hour, min, sec[, timezone])` | 构造带时区时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_timestamp_ltz) |
| `make_timestamp_ntz` | `make_timestamp_ntz(year, month, day, hour, min, sec)` | 构造无时区时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_timestamp_ntz) |
| `make_ym_interval` | `make_ym_interval([years[, months]])` | 构造年月间隔 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/make_ym_interval) |
| `minute` | `minute(timestamp)` | 提取分钟 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/minute) |
| `month` | `month(date)` | 提取月份 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/month) |
| `months_between` | `months_between(timestamp1, timestamp2[, roundOff])` | 计算两个日期之间的月数差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/months_between) |
| `next_day` | `next_day(start_date, day_of_week)` | 返回下一个指定星期几 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/next_day) |
| `now` | `now()` | 返回当前时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/now) |
| `quarter` | `quarter(date)` | 提取季度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/quarter) |
| `second` | `second(timestamp)` | 提取秒 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/second) |
| `sequence` | `sequence(start, stop[, step])` | 生成等差数列 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sequence) |
| `session_window` | `session_window(time_column, gap_duration)` | 会话窗口函数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/session_window) |
| `timestamp` | `timestamp(expr)` | 构造时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/timestamp) |
| `timestamp_micros` | `timestamp_micros(microseconds)` | 微秒数转时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/timestamp_micros) |
| `timestamp_millis` | `timestamp_millis(milliseconds)` | 毫秒数转时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/timestamp_millis) |
| `timestamp_seconds` | `timestamp_seconds(seconds)` | 秒数转时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/timestamp_seconds) |
| `to_date` | `to_date(date_str[, fmt])` | 字符串转日期 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_date) |
| `to_timestamp` | `to_timestamp(timestamp_str[, fmt])` | 字符串转时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_timestamp) |
| `to_timestamp_ltz` | `to_timestamp_ltz(timestamp_str[, fmt])` | 字符串转带时区时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_timestamp_ltz) |
| `to_timestamp_ntz` | `to_timestamp_ntz(timestamp_str[, fmt])` | 字符串转无时区时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_timestamp_ntz) |
| `to_unix_timestamp` | `to_unix_timestamp(timeExp[, fmt])` | 日期转 Unix 时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_unix_timestamp) |
| `to_utc_timestamp` | `to_utc_timestamp(timestamp, timezone)` | 指定时区转UTC时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_utc_timestamp) |
| `trunc` | `trunc(date, fmt)` | 日期截断（date_trunc别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/trunc) |
| `try_to_timestamp` | `try_to_timestamp(timestamp_str[, fmt])` | 安全时间戳转换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_to_timestamp) |
| `unix_date` | `unix_date(date)` | 日期转Unix天数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unix_date) |
| `unix_micros` | `unix_micros(timestamp)` | 获取微秒级Unix时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unix_micros) |
| `unix_millis` | `unix_millis(timestamp)` | 获取 Unix 毫秒时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unix_millis) |
| `unix_seconds` | `unix_seconds(timestamp)` | 获取秒级Unix时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unix_seconds) |
| `unix_timestamp` | `unix_timestamp([timeExp[, fmt]])` | 获取或转换Unix时间戳 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unix_timestamp) |
| `weekday` | `weekday(date)` | 返回星期几 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/weekday) |
| `weekofyear` | `weekofyear(date)` | 返回年中第几周 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/weekofyear) |
| `window` | `window(time_column, window_duration[, slide_duration[, start_time]])` | 窗口函数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/window) |
| `window_time` | `window_time(window_column)` | 窗口时间函数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/window_time) |
| `year` | `year(date)` | 提取年份 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/year) |


### 🔢 数学函数 (Math Functions)

日常计算离不开数学函数。以下覆盖了四舍五入、指数对数、三角函数以及进制转换。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `abs` | `abs(`expr`)` | 计算绝对值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/abs) |
| `acos` | `acos(`expr`)` | 计算反余弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/acos) |
| `acosh` | `acosh(`expr`)` | 计算反双曲余弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/acosh) |
| `asin` | `asin(`expr`)` | 计算反正弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/asin) |
| `asinh` | `asinh(`expr`)` | 计算反双曲正弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/asinh) |
| `atan` | `atan(`expr`)` | 计算反正切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/atan) |
| `atan2` | `atan2(`exprY`, `exprX`)` | 计算两参数反正切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/atan2) |
| `atanh` | `atanh(`expr`)` | 计算反双曲正切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/atanh) |
| `bround` | `bround(`expr`, `d`)` | 银行家舍入 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bround) |
| `cbrt` | `cbrt(`expr`)` | 计算立方根 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cbrt) |
| `ceil` | `ceil(`expr` [, `scale`])` | 向上取整 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ceil) |
| `ceiling` | `ceiling(`expr` [, `scale`])` | 向上取整（ceil别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ceiling) |
| `conv` | `conv(num, from_base, to_base)` | 进制转换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/conv) |
| `cos` | `cos(expr)` | 计算余弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cos) |
| `cosh` | `cosh(expr)` | 计算双曲余弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cosh) |
| `cot` | `cot(expr)` | 计算余切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cot) |
| `csc` | `csc(expr)` | 计算余割 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/csc) |
| `degrees` | `degrees(expr)` | 弧度转角度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/degrees) |
| `div` | `expr1 div expr2` | 整数除法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/div) |
| `e` | `e()` | 返回自然常数e | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/e) |
| `exp` | `exp(expr)` | 计算e的幂 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/exp) |
| `expm1` | `expm1(expr)` | 计算e^x - 1 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/expm1) |
| `factorial` | `factorial(expr)` | 计算阶乘 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/factorial) |
| `floor` | `floor(expr[, scale])` | 向下取整 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/floor) |
| `hypot` | `hypot(expr1, expr2)` | 计算斜边长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hypot) |
| `ln` | `ln(expr)` | 计算自然对数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ln) |
| `log` | `log(base, expr)` | 计算对数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/log) |
| `log10` | `log10(expr)` | 计算以10为底的对数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/log10) |
| `log1p` | `log1p(expr)` | 计算ln(1+x) | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/log1p) |
| `log2` | `log2(expr)` | 计算以2为底的对数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/log2) |
| `mod` | `expr1 mod expr2` | 计算取模（余数） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/mod) |
| `negative` | `negative(expr)` | 取负数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/negative) |
| `pi` | `pi()` | 返回圆周率π | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/pi) |
| `pmod` | `pmod(expr1, expr2)` | 计算正数取模 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/pmod) |
| `positive` | `positive(expr)` | 返回原值（正号） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/positive) |
| `pow` | `pow(expr1, expr2)` | 计算幂运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/pow) |
| `power` | `power(expr1, expr2)` | 计算幂运算（pow别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/power) |
| `radians` | `radians(expr)` | 角度转弧度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/radians) |
| `rand` | `rand([seed])` | 生成随机数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rand) |
| `randn` | `randn([seed])` | 生成标准正态分布随机数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/randn) |
| `random` | `random([seed])` | 生成随机数（rand别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/random) |
| `rint` | `rint(expr)` | 四舍五入到最近的整数（返回double） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rint) |
| `round` | `round(expr, d)` | 四舍五入 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/round) |
| `sec` | `sec(expr)` | 计算正割 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sec) |
| `sign` | `sign(expr)` | 返回数值符号 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sign) |
| `signum` | `signum(expr)` | 返回数值符号（sign别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/signum) |
| `sin` | `sin(expr)` | 计算正弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sin) |
| `sinh` | `sinh(expr)` | 计算双曲正弦 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sinh) |
| `sqrt` | `sqrt(expr)` | 计算平方根 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sqrt) |
| `tan` | `tan(expr)` | 计算正切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/tan) |
| `tanh` | `tanh(expr)` | 计算双曲正切 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/tanh) |
| `try_add` | `try_add(expr1, expr2)` | 安全加法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_add) |
| `try_multiply` | `try_multiply(expr1, expr2)` | 安全乘法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_multiply) |
| `try_subtract` | `try_subtract(expr1, expr2)` | 安全减法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_subtract) |
| `width_bucket` | `width_bucket(value, min_value, max_value, num_bucket)` | 等宽分桶 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/width_bucket) |


### 📊 聚合函数 (Aggregate Functions)

聚合函数配合 GROUP BY 使用，是生成报表和统计指标的核心工具。除了常见的 SUM/COUNT/AVG，Spark SQL 还提供了丰富的统计函数。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `any` | `any(expr)` | 判断是否存在任意值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/any) |
| `any_value` | `any_value(expr[, isIgnoreNull])` | 返回任意非NULL值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/any_value) |
| `approx_count_distinct` | `approx_count_distinct(expr[, relativeSD])` | 近似去重计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/approx_count_distinct) |
| `approx_percentile` | `approx_percentile(col, percentage [, accuracy])` | 近似百分位数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/approx_percentile) |
| `array_agg` | `array_agg(expr)` | 聚合成数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_agg) |
| `avg` | `avg(`expr`)` | 计算平均值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/avg) |
| `bit_and` | `bit_and(expr)` | 按位与聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_and) |
| `bit_or` | `bit_or(expr)` | 按位或聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_or) |
| `bit_xor` | `bit_xor(expr)` | 按位异或聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_xor) |
| `bool_and` | `bool_and(expr)` | 逻辑与聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bool_and) |
| `bool_or` | `bool_or(expr)` | 逻辑或聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bool_or) |
| `collect_list` | `collect_list(expr)` | 聚合成列表（不去重） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/collect_list) |
| `collect_set` | `collect_set(expr)` | 聚合成集合（去重） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/collect_set) |
| `corr` | `corr(expr1, expr2)` | 计算相关系数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/corr) |
| `count` | `count(*)` | 计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/count) |
| `count_if` | `count_if(expr)` | 条件计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/count_if) |
| `count_min_sketch` | `count_min_sketch(col, eps, confidence, seed)` | Count-Min Sketch | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/count_min_sketch) |
| `covar_pop` | `covar_pop(expr1, expr2)` | 计算总体协方差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/covar_pop) |
| `covar_samp` | `covar_samp(expr1, expr2)` | 计算样本协方差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/covar_samp) |
| `every` | `every(expr)` | 判断是否全部为真 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/every) |
| `first` | `first(expr[, isIgnoreNull])` | 返回第一个值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/first) |
| `grouping` | `grouping(col)` | 判断是否为汇总行 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/grouping) |
| `grouping_id` | `grouping_id([col1[, col2 ..]])` | 返回分组级别 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/grouping_id) |
| `histogram_numeric` | `histogram_numeric(expr, nb)` | 生成数值直方图 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/histogram_numeric) |
| `hll_sketch_agg` | `hll_sketch_agg(expr, lgConfigK)` | HyperLogLog草图聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hll_sketch_agg) |
| `hll_sketch_estimate` | `hll_sketch_estimate(expr)` | HyperLogLog基数估计 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hll_sketch_estimate) |
| `hll_union` | `hll_union(first, second, allowDifferentLgConfigK)` | HyperLogLog合并 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hll_union) |
| `hll_union_agg` | `hll_union_agg(expr, allowDifferentLgConfigK)` | HyperLogLog聚合合并 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hll_union_agg) |
| `kurtosis` | `kurtosis(expr)` | 计算峰度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/kurtosis) |
| `last` | `last(expr[, isIgnoreNull])` | 返回最后一个值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/last) |
| `max` | `max(expr)` | 返回最大值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/max) |
| `mean` | `mean(expr)` | 计算平均值（avg别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/mean) |
| `min` | `min(expr)` | 返回最小值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/min) |
| `min_by` | `min_by(x, y)` | 按最小值取对应值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/min_by) |
| `mode` | `mode(col)` | 计算众数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/mode) |
| `percentile` | `percentile(col, percentage [, frequency])` | 计算百分位数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/percentile) |
| `percentile_approx` | `percentile_approx(col, percentage [, accuracy])` | 近似百分位数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/percentile_approx) |
| `regr_avgx` | `regr_avgx(y, x)` | 回归分析：自变量均值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_avgx) |
| `regr_avgy` | `regr_avgy(y, x)` | 回归分析：因变量均值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_avgy) |
| `regr_count` | `regr_count(y, x)` | 回归分析：计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_count) |
| `regr_intercept` | `regr_intercept(y, x)` | 回归分析：截距 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_intercept) |
| `regr_r2` | `regr_r2(y, x)` | 回归分析：R方 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_r2) |
| `regr_slope` | `regr_slope(y, x)` | 回归分析：斜率 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_slope) |
| `regr_sxx` | `regr_sxx(y, x)` | 回归分析：SXX | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_sxx) |
| `regr_sxy` | `regr_sxy(y, x)` | 回归分析：SXY | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_sxy) |
| `regr_syy` | `regr_syy(y, x)` | 回归分析：SYY | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/regr_syy) |
| `skewness` | `skewness(expr)` | 计算偏度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/skewness) |
| `some` | `some(expr)` | 判断是否存在（any别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/some) |
| `std` | `std(expr)` | 计算标准差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/std) |
| `stddev` | `stddev(expr)` | 计算标准差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/stddev) |
| `stddev_pop` | `stddev_pop(expr)` | 计算总体标准差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/stddev_pop) |
| `stddev_samp` | `stddev_samp(expr)` | 计算样本标准差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/stddev_samp) |
| `sum` | `sum(expr)` | 求和 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sum) |
| `try_avg` | `try_avg(expr)` | 安全平均值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_avg) |
| `try_sum` | `try_sum(expr)` | 安全求和 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_sum) |
| `var_pop` | `var_pop(expr)` | 计算总体方差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/var_pop) |
| `var_samp` | `var_samp(expr)` | 计算样本方差 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/var_samp) |
| `variance` | `variance(expr)` | 计算方差（var_samp别名） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/variance) |


### 🪟 窗口函数 (Window Functions)

窗口函数是面试中的必考点，也是日常复杂分析场景的利器。排名、偏移、累计这些操作都需要用到它们。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `cume_dist` | `cume_dist()` | 累计分布值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cume_dist) |
| `dense_rank` | `dense_rank()` | 连续排名 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/dense_rank) |
| `first_value` | `first_value(expr[, isIgnoreNull])` | 窗口内第一个值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/first_value) |
| `lag` | `lag(input[, offset[, default]])` | 向前偏移取值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/lag) |
| `last_value` | `last_value(expr[, isIgnoreNull])` | 窗口内最后一个值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/last_value) |
| `lead` | `lead(input[, offset[, default]])` | 向后偏移取值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/lead) |
| `nth_value` | `nth_value(input[, offset])` | 窗口内第N个值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/nth_value) |
| `ntile` | `ntile(n)` | 将窗口均分为N组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ntile) |
| `percent_rank` | `percent_rank()` | 百分比排名 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/percent_rank) |
| `rank` | `rank()` | 排名 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/rank) |
| `row_number` | `row_number()` | 行号 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/row_number) |


### 🔀 NULL 处理函数

数据仓库中最头疼的就是 NULL 值。以下函数帮你优雅地处理各种空值场景。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `coalesce` | `coalesce(expr1, expr2, ...)` | 返回第一个非NULL值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/coalesce) |
| `equal_null` | `equal_null(expr1, expr2)` | NULL 安全的等值比较 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/equal_null) |
| `ifnull` | `ifnull(expr1, expr2)` | NULL 值替换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/ifnull) |
| `isnan` | `isnan(expr)` | 判断是否为NaN | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/isnan) |
| `isnotnull` | `isnotnull(expr)` | 判断是否不为NULL | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/isnotnull) |
| `isnull` | `isnull(expr)` | 判断是否为NULL | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/isnull) |
| `nanvl` | `nanvl(expr1, expr2)` | NaN值替换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/nanvl) |
| `nullif` | `nullif(expr1, expr2)` | 等值判断返回 NULL | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/nullif) |
| `nvl` | `nvl(expr1, expr2)` | NULL 值替换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/nvl) |
| `nvl2` | `nvl2(expr1, expr2, expr3)` | NULL/非NULL双路径取值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/nvl2) |
| `try_element_at` | `try_element_at(expr, indexOrKey)` | 数组/Map 安全取值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_element_at) |


### 🔀 条件与控制函数

IF、CASE WHEN、断言——这些函数让你在 SQL 中实现分支逻辑。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `assert_true` | `assert_true(expr)` | 断言检查 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/assert_true) |
| `between` | `expr1 [NOT] BETWEEN expr2 AND expr3` | 范围判断 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/between) |
| `case` | `CASE expr1 WHEN expr2 THEN expr3 [WHEN expr4 THEN expr5]* [ELSE expr6] END` | 条件表达式 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/case) |
| `if` | `if(expr1, expr2, expr3)` | 条件判断 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/if) |
| `in` | `expr1 in(expr2, expr3, ...)` | 判断值是否在列表中 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/in) |
| `raise_error` | `raise_error(expr)` | 抛出自定义错误 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/raise_error) |
| `when` | `CASE WHEN expr1 THEN expr2 [WHEN expr3 THEN expr4]* [ELSE expr5] END` | CASE WHEN条件 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/when) |


### 🧮 逻辑运算函数

AND、OR、NOT 等逻辑运算符，用于组合多个布尔条件。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `and` | `expr1 and expr2` | 逻辑与运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/and) |
| `not` | `not expr` | 逻辑非运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/not) |
| `or` | `expr1 or expr2` | 逻辑或运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/or) |


### 🔄 类型转换函数

数据类型不匹配时最常见的报错来源之一。掌握类型转换函数，能从根源上避免大量问题。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `bigint` | `bigint(expr)` | 转为BIGINT类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bigint) |
| `binary` | `binary(expr)` | 转为BINARY类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/binary) |
| `boolean` | `boolean(expr)` | 转为BOOLEAN类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/boolean) |
| `cast` | `cast(expr AS type)` | 通用类型转换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cast) |
| `decimal` | `decimal(expr)` | 转为DECIMAL类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/decimal) |
| `double` | `double(expr)` | 转为DOUBLE类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/double) |
| `float` | `float(expr)` | 转为FLOAT类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/float) |
| `int` | `int(expr)` | 转为INT类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/int) |
| `smallint` | `smallint(expr)` | 转为SMALLINT类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/smallint) |
| `string` | `string(expr)` | 转为STRING类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/string) |
| `tinyint` | `tinyint(expr)` | 转为TINYINT类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/tinyint) |
| `try_to_binary` | `try_to_binary(str[, fmt])` | 安全转为二进制 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_to_binary) |
| `try_to_number` | `try_to_number(expr, fmt)` | 安全转为数字 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_to_number) |
| `typeof` | `typeof(expr)` | 获取数据类型 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/typeof) |


### 📦 集合函数 — Array

Spark SQL 对复杂数据类型（ARRAY）有强大的原生支持。数组函数让你能在 SQL 中直接操作集合，不需要写 UDF。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `aggregate` | `aggregate(expr, start, merge, finish)` | 数组聚合操作 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/aggregate) |
| `array` | `array(expr, ...)` | 构造数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array) |
| `array_append` | `array_append(array, element)` | 数组追加元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_append) |
| `array_compact` | `array_compact(array)` | 去除数组中的NULL元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_compact) |
| `array_contains` | `array_contains(array, value)` | 判断数组是否包含元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_contains) |
| `array_distinct` | `array_distinct(array)` | 数组去重 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_distinct) |
| `array_except` | `array_except(array1, array2)` | 数组差集 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_except) |
| `array_insert` | `array_insert(x, pos, val)` | 数组插入元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_insert) |
| `array_intersect` | `array_intersect(array1, array2)` | 数组交集 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_intersect) |
| `array_join` | `array_join(array, delimiter[, nullReplacement])` | 数组元素连接为字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_join) |
| `array_max` | `array_max(array)` | 数组最大值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_max) |
| `array_min` | `array_min(array)` | 数组最小值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_min) |
| `array_position` | `array_position(array, element)` | 元素在数组中的位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_position) |
| `array_prepend` | `array_prepend(array, element)` | 数组头部插入元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_prepend) |
| `array_remove` | `array_remove(array, element)` | 移除数组中的指定元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_remove) |
| `array_repeat` | `array_repeat(element, count)` | 构造重复元素数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_repeat) |
| `array_size` | `array_size(expr)` | 返回数组长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_size) |
| `array_sort` | `array_sort(expr, func)` | 数组排序 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_sort) |
| `array_union` | `array_union(array1, array2)` | 数组并集 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/array_union) |
| `arrays_overlap` | `arrays_overlap(a1, a2)` | 判断数组是否有交集 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/arrays_overlap) |
| `arrays_zip` | `arrays_zip(a1, a2, ...)` | 拉链合并多个数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/arrays_zip) |
| `cardinality` | `cardinality(expr)` | 返回数组/Map长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/cardinality) |
| `element_at` | `-- 数组取值` | 获取数组/Map 元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/element_at) |
| `exists` | `exists(expr, pred)` | 判断数组是否有元素满足条件 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/exists) |
| `explode` | `explode(expr)` | 数组/Map 拆分为多行 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/explode) |
| `explode_outer` | `explode_outer(expr)` | 拆分数组/Map为多行（保留NULL） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/explode_outer) |
| `filter` | `filter(expr, func)` | 过滤数组元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/filter) |
| `flatten` | `flatten(arrayOfArrays)` | 展平嵌套数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/flatten) |
| `forall` | `forall(expr, pred)` | 判断数组所有元素是否满足条件 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/forall) |
| `get` | `get(array, index)` | 从数组/Map获取元素 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/get) |
| `inline` | `inline(expr)` | 拆分结构体数组为多行 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/inline) |
| `inline_outer` | `inline_outer(expr)` | 拆分结构体数组为多行（保留NULL） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/inline_outer) |
| `posexplode` | `posexplode(expr)` | 拆分数组为多行并返回位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/posexplode) |
| `posexplode_outer` | `posexplode_outer(expr)` | 拆分数组为多行返回位置（保留NULL） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/posexplode_outer) |
| `reduce` | `reduce(expr, start, merge, finish)` | 数组归约操作 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/reduce) |
| `shuffle` | `shuffle(array)` | 随机打乱数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/shuffle) |
| `size` | `size(expr)` | 返回数组/Map长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/size) |
| `slice` | `slice(x, start, length)` | 数组切片 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/slice) |
| `sort_array` | `sort_array(array[, ascendingOrder])` | 数组排序 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sort_array) |
| `stack` | `stack(n, expr1, ..., exprk)` | 将多行转为多列 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/stack) |
| `transform` | `transform(expr, func)` | 数组元素转换 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/transform) |
| `zip_with` | `zip_with(left, right, func)` | 两个数组逐元素合并 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/zip_with) |


### 🗺️ 集合函数 — Map

Map 是键值对结构，常用于存储配置、属性等半结构化数据。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `map` | `map(key0, value0, key1, value1, ...)` | 构造Map | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map) |
| `map_concat` | `map_concat(map, ...)` | 合并多个Map | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_concat) |
| `map_contains_key` | `map_contains_key(map, key)` | 判断Map是否包含key | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_contains_key) |
| `map_entries` | `map_entries(map)` | Map转条目数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_entries) |
| `map_filter` | `map_filter(expr, func)` | 过滤Map条目 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_filter) |
| `map_from_arrays` | `map_from_arrays(keys, values)` | 从键值数组构造Map | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_from_arrays) |
| `map_from_entries` | `map_from_entries(arrayOfEntries)` | 从条目数组构造Map | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_from_entries) |
| `map_keys` | `map_keys(map)` | 获取Map所有key的数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_keys) |
| `map_values` | `map_values(map)` | 获取Map所有value的数组 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_values) |
| `map_zip_with` | `map_zip_with(map1, map2, function)` | 两个Map逐key合并 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/map_zip_with) |
| `str_to_map` | `str_to_map(text[, pairDelim[, keyValueDelim]])` | 字符串转Map | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/str_to_map) |
| `transform_keys` | `transform_keys(expr, func)` | 转换Map的keys | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/transform_keys) |
| `transform_values` | `transform_values(expr, func)` | 转换Map的values | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/transform_values) |


### 📋 JSON 函数

JSON 是数据仓库中最常见的数据格式之一。Spark SQL 内置了 JSON 解析和生成函数，不需要额外依赖。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `get_json_object` | `get_json_object(json_txt, path)` | 从JSON中提取字段 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/get_json_object) |
| `json_array_length` | `json_array_length(jsonArray)` | JSON数组长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/json_array_length) |
| `json_object_keys` | `json_object_keys(json_object)` | JSON对象key列表 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/json_object_keys) |
| `json_tuple` | `json_tuple(jsonStr, p1, p2, ..., pn)` | JSON多字段提取 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/json_tuple) |
| `schema_of_csv` | `schema_of_csv(csv[, options])` | 推断CSV数据的schema | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/schema_of_csv) |
| `schema_of_json` | `schema_of_json(json[, options])` | 推断JSON数据的schema | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/schema_of_json) |
| `to_csv` | `to_csv(expr[, options])` | 结构体转CSV字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_csv) |
| `to_json` | `to_json(expr[, options])` | 结构体转JSON字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/to_json) |


### 🔐 加密与哈希函数 — AES 加解密

数据安全和脱敏场景中的必备函数。AES 加解密、MD5/SHA 哈希，以及 Base64 编解码。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `aes_decrypt` | `aes_decrypt(expr, key[, mode[, padding[, aad]]])` | AES解密 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/aes_decrypt) |
| `aes_encrypt` | `aes_encrypt(expr, key[, mode[, padding[, iv[, aad]]]])` | AES加密 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/aes_encrypt) |
| `try_aes_decrypt` | `try_aes_decrypt(expr, key[, mode[, padding[, aad]]])` | AES解密（安全版本） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_aes_decrypt) |


### 🔐 加密与哈希函数 — 哈希与校验

数据安全和脱敏场景中的必备函数。MD5/SHA 哈希、CRC 校验。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `crc32` | `crc32(expr)` | 计算CRC32哈希 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/crc32) |
| `hash` | `hash(expr1, expr2, ...)` | 计算哈希值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hash) |
| `md5` | `md5(expr)` | 计算MD5哈希 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/md5) |
| `sha` | `sha(expr)` | 计算SHA-224哈希 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sha) |
| `sha1` | `sha1(expr)` | 计算SHA-1哈希 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sha1) |
| `sha2` | `sha2(expr, bitLength)` | 计算SHA-2哈希 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/sha2) |
| `xxhash64` | `xxhash64(expr1, expr2, ...)` | 计算64位xxHash | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xxhash64) |


### 🔗 URL 与编码函数

处理 URL 参数、Base64 编码、进制转换等场景时会用到的函数。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `base64` | `base64(bin)` | Base64编码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/base64) |
| `bin` | `bin(`expr`)` | 转为二进制字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bin) |
| `hex` | `hex(expr)` | 转为十六进制字符串 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/hex) |
| `unbase64` | `unbase64(str)` | Base64解码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unbase64) |
| `unhex` | `unhex(expr)` | 十六进制解码 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/unhex) |


### ⚙️ 位运算函数

位运算在权限系统、标签去重等场景中有独特优势。Spark SQL 支持完整的位操作。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `bit_count` | `bit_count(expr)` | 统计置位bit数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_count) |
| `bit_get` | `bit_get(expr, pos)` | 获取指定bit位值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_get) |
| `bit_length` | `bit_length(expr)` | 返回bit长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bit_length) |
| `format_number` | `format_number(expr, d)` | 数字格式化千分位 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/format_number) |
| `getbit` | `getbit(expr, pos)` | 获取指定位的值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/getbit) |
| `median` | `median(col)` | 计算中位数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/median) |
| `octet_length` | `octet_length(expr)` | 返回字节长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/octet_length) |
| `shiftleft` | `shiftleft(base, expr)` | 左移运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/shiftleft) |
| `shiftright` | `shiftright(base, expr)` | 右移运算 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/shiftright) |
| `shiftrightunsigned` | `shiftrightunsigned(base, expr)` | 无符号右移 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/shiftrightunsigned) |


### 🏗️ 结构体函数 (Struct)

STRUCT 类型让你能在单列中组织多层数据，配合 struct() 和 named_struct() 使用。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `named_struct` | `named_struct(name1, val1, name2, val2, ...)` | 构造结构体 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/named_struct) |
| `struct` | `struct(col1, col2, col3, ...)` | 构造结构体 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/struct) |


### ℹ️ 系统与元数据函数

获取当前数据库、用户、Spark 版本、输入文件名等元信息的工具函数。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `current_catalog` | `current_catalog()` | 返回当前Catalog | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_catalog) |
| `current_database` | `current_database()` | 返回当前数据库 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_database) |
| `current_schema` | `current_schema()` | 返回当前Schema | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_schema) |
| `current_user` | `current_user()` | 返回当前用户 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/current_user) |
| `input_file_block_length` | `input_file_block_length()` | 返回输入文件块长度 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/input_file_block_length) |
| `input_file_block_start` | `input_file_block_start()` | 返回输入文件块起始位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/input_file_block_start) |
| `input_file_name` | `input_file_name()` | 返回输入文件名 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/input_file_name) |
| `spark_partition_id` | `spark_partition_id()` | 返回分区ID | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/spark_partition_id) |
| `user` | `user()` | 返回当前用户 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/user) |
| `version` | `version()` | 返回Spark版本 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/version) |


### 📄 XML / XPath 函数

虽然 XML 在数据仓库中不如 JSON 常见，但处理企业系统对接时仍会遇到。Spark SQL 提供完整的 XPath 查询支持。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `xpath` | `xpath(xml, xpath)` | XPath查询 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath) |
| `xpath_boolean` | `xpath_boolean(xml, xpath)` | XPath布尔查询 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_boolean) |
| `xpath_double` | `xpath_double(xml, xpath)` | XPath数值查询（Double） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_double) |
| `xpath_float` | `xpath_float(xml, xpath)` | XPath数值查询（Float） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_float) |
| `xpath_int` | `xpath_int(xml, xpath)` | XPath数值查询（Int） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_int) |
| `xpath_long` | `xpath_long(xml, xpath)` | XPath数值查询（Long） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_long) |
| `xpath_number` | `xpath_number(xml, xpath)` | XPath数值查询（Number） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_number) |
| `xpath_short` | `xpath_short(xml, xpath)` | XPath数值查询（Short） | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_short) |
| `xpath_string` | `xpath_string(xml, xpath)` | XPath字符串查询 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/xpath_string) |


### 🗂️ BitMap 函数

BitMap 是精准去重和用户画像场景的高性能数据结构。Spark SQL 内置了 BitMap 的构造、计数和合并操作。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `bitmap_bit_position` | `bitmap_bit_position(child)` | BitMap位位置 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bitmap_bit_position) |
| `bitmap_bucket_number` | `bitmap_bucket_number(child)` | BitMap桶编号 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bitmap_bucket_number) |
| `bitmap_construct_agg` | `bitmap_construct_agg(child)` | BitMap构造聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bitmap_construct_agg) |
| `bitmap_count` | `bitmap_count(child)` | BitMap计数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bitmap_count) |
| `bitmap_or_agg` | `bitmap_or_agg(child)` | BitMap或聚合 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/bitmap_or_agg) |


### 🚀 高级函数

反射调用、UUID 生成、隐私保护等高级功能——当你需要突破 SQL 的限制时使用。

> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `java_method` | `java_method(class, method[, arg1[, arg2 ..]])` | 调用Java方法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/java_method) |
| `monotonically_increasing_id` | `monotonically_increasing_id()` | 生成单调递增ID | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/monotonically_increasing_id) |
| `privacy` | `privacy(...)` | 隐私保护函数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/privacy) |
| `reflect` | `reflect(class, method[, arg1[, arg2 ..]])` | 反射调用Java方法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/reflect) |
| `uuid` | `uuid()` | 生成UUID | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/uuid) |


### 📌 其他函数

| 函数 | 语法 | 说明 | 详细文档 |
|------|------|------|----------|
| `greatest` | - | 取多个值中最大值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/greatest) |
| `least` | - | least 函数 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/least) |
| `max_by` | - | 按最大值取对应值 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/max_by) |
| `trim` | - | 去除空格/指定字符 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/trim) |
| `try_divide` | - | 安全除法 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/try_divide) |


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
| `AnalysisException: cannot resolve 'column'` | 列名拼写错误、表名不存在、子查询未暴露列 | [查看排查步骤 →](https://dwsql.com/docs/spark-sql/sparkfunctions/) |
| `Container killed by YARN: exit code 137` | 内存溢出（OOM），Executor 内存不足 | 增大 executor memory、检查数据倾斜 |
| `FetchFailedException: Too many fetch failures` | Shuffle 阶段节点丢失或数据损坏 | 检查节点健康、调整 shuffle partitions |
| `ORC/Parquet schema mismatch` | 读写 schema 不一致，列类型或列数变化 | 检查建表语句、使用 mergeSchema |
| `data type mismatch` | 函数参数类型与预期不符 | 使用 CAST 显式转换、检查函数签名 |
| nvl/coalesce 不生效 | 字段是空字符串 `''` 而非 NULL | 用 CASE WHEN 同时处理 NULL 和空字符串 |
| JOIN 后数据量膨胀 | JOIN 键不唯一导致笛卡尔积 | 用子查询先去重再 JOIN |
| 正则表达式不匹配 | Spark SQL 正则语法与标准 SQL 略有差异 | 查看具体函数的参数格式 |

> 🔧 每个报错的完整排查步骤和解决方案，在 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 的每个函数页面底部都有「常见报错与避坑指南」章节。

---

## 🗺️ 学习路线图

### 🌱 阶段一：入门打基础（1-2 周）

1. **SQL 基础语法** — SELECT、WHERE、GROUP BY、ORDER BY、JOIN 搞熟
2. **Spark SQL 环境搭建** — 本地装好 Spark，能跑起来 `spark-sql` 命令行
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
2. 创建你的特性分支 `git checkout -b feat/add-xxx`
3. 提交变更 `git commit -m '添加 xxx'`
4. 推送到分支 `git push origin feat/add-xxx`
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
