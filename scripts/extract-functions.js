/**
 * 从 dwsql-new 项目提取所有 Spark SQL 函数数据，生成 markdown 分类表格
 * Usage: node scripts/extract-functions.js
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = '/Users/lixu/Documents/project/dwsql-new/docs/spark-sql/sparkfunctions/content';
const OUTPUT_FILE = path.join(__dirname, '..', 'generated-functions.md');

// 读取原始 FUNC_META 文件并解析
const FUNC_META_FILE = '/Users/lixu/Documents/project/cc/scripts/batch-optimize-functions.ts';
const tsContent = fs.readFileSync(FUNC_META_FILE, 'utf-8');

// 解析 FUNC_META 对象
function parseFuncMeta(tsCode) {
  const meta = {};
  // 匹配 FUNC_META 对象中的每个条目: funcName: { description: '...', category: '...' }
  const funcPattern = /\s+(\w+):\s*\{\s*description:\s*'([^']+)',\s*category:\s*'([^']+)'\s*\}/g;
  let match;
  while ((match = funcPattern.exec(tsCode)) !== null) {
    meta[match[1]] = {
      description: match[2],
      category: match[3]
    };
  }
  return meta;
}

const FUNC_META = parseFuncMeta(tsContent);
console.log(`Parsed ${Object.keys(FUNC_META).length} functions from FUNC_META`);

// 分类排序和显示配置
const CATEGORY_CONFIG = [
  { key: '字符串函数', emoji: '🔤', title: '字符串函数 (String Functions)', intro: '字符串处理是日常 SQL 开发中最常见的操作。下面这些函数覆盖了拼接、截取、查找、替换、正则、编码等所有场景。' },
  { key: '日期函数', emoji: '📅', title: '日期时间函数 (Date/Time Functions)', intro: '日期计算是数据分析的基本功。Spark SQL 提供了一套丰富的日期函数，从简单的年月日提取到复杂的时区转换都有覆盖。' },
  { key: '数学函数', emoji: '🔢', title: '数学函数 (Math Functions)', intro: '日常计算离不开数学函数。以下覆盖了四舍五入、指数对数、三角函数以及进制转换。' },
  { key: '聚合函数', emoji: '📊', title: '聚合函数 (Aggregate Functions)', intro: '聚合函数配合 GROUP BY 使用，是生成报表和统计指标的核心工具。除了常见的 SUM/COUNT/AVG，Spark SQL 还提供了丰富的统计函数。' },
  { key: '窗口函数', emoji: '🪟', title: '窗口函数 (Window Functions)', intro: '窗口函数是面试中的必考点，也是日常复杂分析场景的利器。排名、偏移、累计这些操作都需要用到它们。' },
  { key: 'NULL处理', emoji: '🔀', title: 'NULL 处理函数', intro: '数据仓库中最头疼的就是 NULL 值。以下函数帮你优雅地处理各种空值场景。' },
  { key: '条件表达式', emoji: '🔀', title: '条件与控制函数', intro: 'IF、CASE WHEN、断言——这些函数让你在 SQL 中实现分支逻辑。' },
  { key: '逻辑运算', emoji: '🧮', title: '逻辑运算函数', intro: 'AND、OR、NOT 等逻辑运算符，用于组合多个布尔条件。' },
  { key: '类型转换', emoji: '🔄', title: '类型转换函数', intro: '数据类型不匹配时最常见的报错来源之一。掌握类型转换函数，能从根源上避免大量问题。' },
  { key: '数组函数', emoji: '📦', title: '集合函数 — Array', intro: 'Spark SQL 对复杂数据类型（ARRAY）有强大的原生支持。数组函数让你能在 SQL 中直接操作集合，不需要写 UDF。' },
  { key: 'Map函数', emoji: '🗺️', title: '集合函数 — Map', intro: 'Map 是键值对结构，常用于存储配置、属性等半结构化数据。' },
  { key: 'JSON函数', emoji: '📋', title: 'JSON 函数', intro: 'JSON 是数据仓库中最常见的数据格式之一。Spark SQL 内置了 JSON 解析和生成函数，不需要额外依赖。' },
  { key: '加密函数', emoji: '🔐', title: '加密与哈希函数', intro: '数据安全和脱敏场景中的必备函数。AES 加解密、MD5/SHA 哈希，以及 Base64 编解码。' },
  { key: '哈希函数', emoji: '🔐', title: '加密与哈希函数', intro: '数据安全和脱敏场景中的必备函数。AES 加解密、MD5/SHA 哈希，以及 Base64 编解码。' },
  { key: '编码函数', emoji: '🔗', title: 'URL 与编码函数', intro: '处理 URL 参数、Base64 编码、进制转换等场景时会用到的函数。' },
  { key: '位运算', emoji: '⚙️', title: '位运算函数', intro: '位运算在权限系统、标签去重等场景中有独特优势。Spark SQL 支持完整的位操作。' },
  { key: '结构体', emoji: '🏗️', title: '结构体函数 (Struct)', intro: 'STRUCT 类型让你能在单列中组织多层数据，配合 struct() 和 named_struct() 使用。' },
  { key: '元数据函数', emoji: 'ℹ️', title: '系统与元数据函数', intro: '获取当前数据库、用户、Spark 版本、输入文件名等元信息的工具函数。' },
  { key: 'XML函数', emoji: '📄', title: 'XML / XPath 函数', intro: '虽然 XML 在数据仓库中不如 JSON 常见，但处理企业系统对接时仍会遇到。Spark SQL 提供完整的 XPath 查询支持。' },
  { key: 'BitMap函数', emoji: '🗂️', title: 'BitMap 函数', intro: 'BitMap 是精准去重和用户画像场景的高性能数据结构。Spark SQL 内置了 BitMap 的构造、计数和合并操作。' },
  { key: '高级函数', emoji: '🚀', title: '高级函数', intro: '反射调用、UUID 生成、隐私保护等高级功能——当你需要突破 SQL 的限制时使用。' },
];

// 找没有对应文件的函数
function findMissingFunctions() {
  const allFiles = new Set(fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.mdx')).map(f => f.replace('.mdx', '')));
  const metaFuncs = new Set(Object.keys(FUNC_META));

  const inMetaNotInFiles = [...metaFuncs].filter(f => !allFiles.has(f));
  const inFilesNotInMeta = [...allFiles].filter(f => !metaFuncs.has(f));

  if (inMetaNotInFiles.length > 0) console.log(`\n⚠ In FUNC_META but no .mdx file (${inMetaNotInFiles.length}):`, inMetaNotInFiles.slice(0, 20));
  if (inFilesNotInMeta.length > 0) console.log(`\n⚠ Has .mdx file but not in FUNC_META (${inFilesNotInMeta.length}):`, inFilesNotInMeta.slice(0, 30));

  return { allFiles, metaFuncs, inFilesNotInMeta, inMetaNotInFiles };
}

// 从 mdx 内容中提取函数签名
function extractSignature(content) {
  // 尝试从 tip 块提取: **func(params)**
  const tipMatch = content.match(/\*\*(\w+\([^)]*\))\*\*/);
  if (tipMatch) return tipMatch[1];

  // 尝试从 语法 章节提取
  const syntaxSection = content.match(/##\s*语法\s*\n+```(?:sql)?\s*\n([^\n]+)/);
  if (syntaxSection) return syntaxSection[1].trim();

  // 尝试从第一个代码块提取
  const codeBlock = content.match(/```(?:sql)?\s*\n\s*(?:>?\s*)?SELECT\s+(\w+\([^)]*\))/);
  if (codeBlock) return codeBlock[1];

  // 尝试：查找任何 funcName(...) 模式的首个匹配
  const anyFunc = content.match(/\b(\w+\([^)]*\))/);
  if (anyFunc) return anyFunc[1];

  return '';
}

// 从 mdx frontmatter 中提取元信息（用于 FUNC_META 中缺失的文件）
function extractFrontmatter(content) {
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) return null;
  const fm = {};
  fmMatch[1].split('\n').forEach(line => {
    const m = line.match(/^(\w+):\s*(.+)$/);
    if (m) fm[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
  });
  return fm;
}

// 根据 frontmatter 信息推导分类
function inferCategory(fm, funcName) {
  if (!fm) return '其他';
  const title = (fm.title || '').toLowerCase();
  const desc = (fm.description || '').toLowerCase();
  const combined = title + ' ' + desc;

  if (combined.includes('字符串') || combined.includes('string') || combined.includes('正则') || combined.includes('regexp') || combined.includes('拼接') || combined.includes('截取')) return '字符串函数';
  if (combined.includes('日期') || combined.includes('时间') || combined.includes('date') || combined.includes('time') || combined.includes('timestamp') || combined.includes('unix')) return '日期函数';
  if (combined.includes('数学') || combined.includes('math') || combined.includes('绝对值') || combined.includes('取整') || combined.includes('四舍五入')) return '数学函数';
  if (combined.includes('聚合') || combined.includes('agg') || combined.includes('计数') || combined.includes('求和') || combined.includes('平均')) return '聚合函数';
  if (combined.includes('窗口') || combined.includes('window') || combined.includes('排名') || combined.includes('行号')) return '窗口函数';
  if (combined.includes('null') || combined.includes('空值') || combined.includes('coalesce') || title.includes('nvl')) return 'NULL处理';
  if (combined.includes('条件') || combined.includes('case when') || combined.includes('if(')) return '条件表达式';
  if (combined.includes('类型') || combined.includes('type') || combined.includes('cast') || combined.includes('转换')) return '类型转换';
  if (combined.includes('数组') || combined.includes('array') || combined.includes('集合') || combined.includes('explode') || combined.includes('split')) return '数组函数';
  if (combined.includes('map') || combined.includes('映射')) return 'Map函数';
  if (combined.includes('json')) return 'JSON函数';
  if (combined.includes('加密') || combined.includes('哈希') || combined.includes('hash') || combined.includes('md5') || combined.includes('sha') || combined.includes('aes')) return '哈希函数';
  if (combined.includes('base64') || combined.includes('编码') || combined.includes('解码') || combined.includes('url')) return '编码函数';
  if (combined.includes('xml') || combined.includes('xpath')) return 'XML函数';
  if (combined.includes('结构体') || combined.includes('struct')) return '结构体';
  if (combined.includes('位') || combined.includes('bit')) return '位运算';

  return '其他';
}

function main() {
  const { allFiles, inFilesNotInMeta } = findMissingFunctions();

  // 为 FUNC_META 中缺失的文件创建 meta 条目（从 frontmatter 推断）
  for (const funcName of (inFilesNotInMeta || [])) {
    const filePath = path.join(CONTENT_DIR, `${funcName}.mdx`);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, 'utf-8');
    const fm = extractFrontmatter(content);
    const desc = fm?.sidebar_label || fm?.description || `${funcName} 函数`;
    // 提取简短描述
    const shortDesc = desc.replace(/^.*?[：:]\s*/, '').substring(0, 30);
    const category = inferCategory(fm, funcName);
    FUNC_META[funcName] = {
      description: shortDesc,
      category,
    };
  }
  console.log(`Added ${inFilesNotInMeta.length} missing functions from frontmatter`);

  // 按分类组织函数
  const categorized = {};
  for (const [funcName, meta] of Object.entries(FUNC_META)) {
    if (!allFiles.has(funcName)) continue;

    const catKey = meta.category;
    if (!categorized[catKey]) categorized[catKey] = [];

    // 尝试读取 mdx 文件提取签名
    let signature = '';
    const filePath = path.join(CONTENT_DIR, `${funcName}.mdx`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      signature = extractSignature(content);
    }
    if (!signature) {
      signature = `${funcName}(...)`;
    }

    categorized[catKey].push({
      name: funcName,
      signature,
      description: meta.description,
    });
  }

  // 生成 markdown
  let output = '';

  for (const cfg of CATEGORY_CONFIG) {
    const funcs = categorized[cfg.key];
    if (!funcs || funcs.length === 0) continue;

    // 排序：按函数名
    funcs.sort((a, b) => a.name.localeCompare(b.name));

    // 合并相邻的相似分类（如加密+哈希）
    const nextCfg = CATEGORY_CONFIG.find(c => c.key !== cfg.key &&
      (cfg.key === '加密函数' && c.key === '哈希函数') ||
      (cfg.key === 'NULL处理' && c.key === '条件表达式' && c.key === '逻辑运算'));

    output += `\n### ${cfg.emoji} ${cfg.title}\n\n`;
    output += `${cfg.intro}\n\n`;
    output += `> 💡 每个函数的**完整语法说明、多场景代码示例和避坑指南**，请点击「详情」链接查看。或访问 [dwsql.com 函数手册](https://dwsql.com/docs/spark-sql/sparkfunctions/) 按分类浏览全部函数。\n\n`;

    output += `| 函数 | 语法 | 说明 | 详细文档 |\n`;
    output += `|------|------|------|----------|\n`;

    for (const f of funcs) {
      const url = `https://dwsql.com/docs/spark-sql/sparkfunctions/content/${f.name}`;
      output += `| \`${f.name}\` | \`${f.signature}\` | ${f.description} | [📖 详情](${url}) |\n`;
    }

    output += `\n`;
    console.log(`  ${cfg.emoji} ${cfg.title}: ${funcs.length} functions`);
  }

  // 添加未分类的函数
  const uncategorized = [];
  for (const [funcName, meta] of Object.entries(FUNC_META)) {
    if (!allFiles.has(funcName)) continue;
    const hasCategory = CATEGORY_CONFIG.some(c => c.key === meta.category);
    if (!hasCategory) uncategorized.push({ name: funcName, description: meta.description, category: meta.category });
  }

  if (uncategorized.length > 0) {
    output += `\n### 📌 其他函数\n\n`;
    output += `| 函数 | 语法 | 说明 | 详细文档 |\n`;
    output += `|------|------|------|----------|\n`;
    for (const f of uncategorized) {
      const url = `https://dwsql.com/docs/spark-sql/sparkfunctions/content/${f.name}`;
      output += `| \`${f.name}\` | - | ${f.description} | [📖 详情](${url}) |\n`;
    }
  }

  fs.writeFileSync(OUTPUT_FILE, output);
  console.log(`\n✅ Generated ${OUTPUT_FILE}`);

  // 统计
  let total = 0;
  for (const funcs of Object.values(categorized)) total += funcs.length;
  console.log(`Total functions: ${total}`);
}
main();
