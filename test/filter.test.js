/**
 * B 部分筛选逻辑测试
 * 运行：node test/filter.test.js
 */
"use strict";

const assert = require("assert");
const F = require("../js/filter.js");

// 用固定样本验证筛选规则，正式目录增删条目时不必改动这些用例。
const data = [
  { name: "Zotero", category: "学习与论文", description: "论文引用", platforms: ["Windows"] },
  { name: "Anki", category: "学习与论文", tags: ["背单词"] },
  { name: "Git 客户端", category: "编程与实验", tags: ["传文件"], platforms: ["Web"] },
  { name: "Git", category: "编程与实验", platforms: ["macOS"] },
  { name: "画板", category: "设计与创作", license: "MIT" },
  { name: "LocalSend", category: "效率与生活", tags: ["传文件"] }
];

function names(list) {
  return list.map((item) => item.name);
}

// 1. 空目录
assert.deepStrictEqual(F.filterSoftware([], {}), []);

// 2. 无条件时返回全部
assert.deepStrictEqual(F.filterSoftware(data, {}), data);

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
assert.deepStrictEqual(counts, {
  "全部": data.length, "学习与论文": 2, "编程与实验": 2, "设计与创作": 1, "效率与生活": 1
});
assert.deepStrictEqual(F.getCategories(data), ["全部", "学习与论文", "编程与实验", "设计与创作", "效率与生活"]);
assert.ok(F.getPlatforms(data).includes("Windows"));
assert.ok(F.getLicenses(data).includes("MIT"));

// 14. 筛选不修改原数据顺序
const before = names(data).join(",");
F.filterSoftware(data, { sortBy: "name" });
assert.strictEqual(names(data).join(","), before);

// 15. 新增条目后，筛选结果和数量统计同步变化
const extended = data.concat({ name: "新增软件", category: "编程与实验" });
assert.strictEqual(F.countByCategory(extended)["全部"], extended.length);
assert.strictEqual(F.filterSoftware(extended, { category: "编程与实验" }).length, 3);

console.log("筛选逻辑测试通过（15 组）");
