# 贡献指南

感谢你对 **Awesome Data Warehouse SQL** 的关注！这个仓库是一个数据仓库 SQL 领域的知识库，欢迎任何形式的贡献。

## 可以贡献什么？

- 🔧 **补充函数用法**：发现了遗漏的 Spark SQL 函数？发现了某个函数的特殊用法或坑点？非常欢迎补充
- 🐛 **修正错误**：函数签名写错了、描述不准确、链接失效——发现了就直接提 PR
- 📝 **贡献面试题**：在面试中遇到了新题？欢迎提交（需要附题目来源、完整解析和 SQL 答案）
- 🏗️ **推荐资源**：有好的数仓建模实践文章、SQL 性能优化博客？分享出来大家一起学习
- 🌐 **改进文档**：可读性、结构组织、翻译——任何让文档变得更好的改动都欢迎

## 贡献流程

1. **Fork** 本仓库到你的 GitHub 账号
2. 克隆你的 fork：`git clone git@github.com:你的用户名/awesome-data-warehouse-sql.git`
3. 创建特性分支：`git checkout -b feat/add-function-xxx`
4. 提交你的变更：`git commit -m '添加 xxx 函数 / 修正 xxx 描述'`
5. 推送到你的仓库：`git push origin feat/add-function-xxx`
6. 在 GitHub 上创建 Pull Request

## 内容规范

### 新增函数的格式

如果你在 README.md 的函数速查表中添加新的函数行，请保持格式一致：

```markdown
| `function_name` | `function_name(param1, param2)` | 一句话功能描述 | [📖 详情](https://dwsql.com/docs/spark-sql/sparkfunctions/content/function_name) |
```

### 新增面试题的格式

如果你在面试题区域添加新题目：

```markdown
| 题目名称 | 🔴/🟡/🟢 hard/medium/easy | 核心考点1、考点2 | [📖 详解](题目链接) |
```

### 提交信息规范

- 使用中文或英文提交信息都可以
- 提交信息请简要说明改了什么，例如：
  - `添加 array_sort 函数说明`
  - `修正 concat 函数签名`
  - `新增 字节跳动 面试题：xxx`

## 质量标准

- 函数签名和说明应与 Spark 官方文档保持一致
- 面试题目请确认来自真实面试（标注公司、面试时间、题目出处更佳）
- 如果引用了 [dwsql.com](https://dwsql.com) 的内容，请确保链接正确可用
- 不要直接大量复制 dwsql.com 的完整文章内容到仓库中——函数速查表保留摘要和链接即可

## 行为准则

- 保持专业和友好的交流方式
- 建设性的批评欢迎，人身攻击不允许
- 尊重他人的工作和贡献

## 有问题？

如果在贡献过程中遇到任何问题，可以通过以下方式联系：

- 在 GitHub 上提交 Issue
- 通过 [dwsql.com](https://dwsql.com) 的评论区反馈
- 加入微信交流群讨论（加微信备注「数据仓库技术」）

感谢每一位贡献者！🙏
