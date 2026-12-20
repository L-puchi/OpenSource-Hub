/**
 * B 部分筛选逻辑测试
 * 运行：node test/filter.test.js
 */
"use strict";

const assert = require("assert");
const F = require("../js/filter.js");

// 在 Node 里加载浏览器格式的示例数据
global.window = {};
require("../js/data.js");
const data = global.window.SOFTWARE_DATA;

function names(list) {
  return list.map((item) => item.name);
}

// 1. 示例数据有 30 款
assert.strictEqual(data.length, 30, "示例数据应为 30 款");

// 2. 无条件时返回全部
assert.strictEqual(F.filterSoftware(data, {}).length, 30);

// 3. 按名称搜索（不区分大小写）
assert.deepStrictEqual(names(F.filterSoftware(data, { keyword: "zotero" })), ["Zotero"]);

// 4. 多关键词搜索：两个词都要命中
const paperTools = names(F.filterSoftware(data, { keyword: "论文 引用" }));
assert.ok(paperTools.includes("Zotero"), "论文+引用 应包含 Zotero");
assert.ok(!paperTools.includes("Anki"), "论文+引用 不应包含 Anki");

// 5. 按标签搜索
assert.ok(names(F.filterSoftware(data, { keyword: "背单词" })).includes("Anki"));

// 6. 分类筛选
const study = F.filterSoftware(data, { category: "学习与论文" });
assert.ok(study.length > 0 && study.every((item) => item.category === "学习与论文"));

// 7. 分类 + 关键词叠加
assert.deepStrictEqual(
  names(F.filterSoftware(data, { category: "效率与生活", keyword: "传文件" })),
  ["LocalSend"]
);

// 8. 平台筛选
const webApps = F.filterSoftware(data, { platform: "Web" });
assert.ok(webApps.length > 0);
assert.ok(webApps.every((item) => item.platforms.includes("Web")));

// 9. 许可证筛选
const mitApps = F.filterSoftware(data, { license: "MIT" });
assert.ok(mitApps.length > 0 && mitApps.every((item) => item.license === "MIT"));

// 10. 搜不到时返回空数组
assert.deepStrictEqual(F.filterSoftware(data, { keyword: "不存在的软件xyz" }), []);

// 11. 相关度排序：名称完全命中的排最前
const ranked = F.filterSoftware(data, { keyword: "git" });
assert.strictEqual(ranked[0].name, "Git");

// 12. 名称排序
const byName = names(F.filterSoftware(data, { sortBy: "name" }));
assert.deepStrictEqual(byName, byName.slice().sort((a, b) => a.localeCompare(b, "zh-CN")));

// 13. 分类统计与选项生成
const counts = F.countByCategory(data);
assert.strictEqual(counts["全部"], 30);
assert.strictEqual(
  counts["学习与论文"] + counts["编程与实验"] + counts["设计与创作"] + counts["效率与生活"],
  30
);
assert.deepStrictEqual(F.getCategories(data), ["全部", "学习与论文", "编程与实验", "设计与创作", "效率与生活"]);
assert.ok(F.getPlatforms(data).includes("Windows"));
assert.ok(F.getLicenses(data).includes("MIT"));

// 14. 筛选不修改原数据顺序
const before = names(data).join(",");
F.filterSoftware(data, { keyword: "笔记", sortBy: "name" });
assert.strictEqual(names(data).join(","), before);

console.log("全部测试通过（15 组）");

// 15. 不使用图里的示例软件
assert.ok(!names(data).includes("Blender"));
assert.ok(!names(data).includes("Godot"));
assert.ok(!names(data).includes("VLC"));
