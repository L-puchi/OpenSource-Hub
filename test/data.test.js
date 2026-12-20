/**
 * C 部分数据校验测试
 * 运行：node test/data.test.js
 *
 * 作用：新增或修改 js/data.js 后，先跑一遍这个脚本，
 * 确保软件信息格式统一、必填字段齐全、链接是合法的 https 地址。
 */
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dataPath = path.join(__dirname, "..", "js", "data.js");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(dataPath, "utf8"), sandbox);
const data = sandbox.window.SOFTWARE_DATA;

const CATEGORIES = ["学习与论文", "编程与实验", "设计与创作", "效率与生活"];
const PLATFORMS = ["Windows", "macOS", "Linux", "Web"];
const REQUIRED_STRINGS = ["name", "category", "description", "license", "website", "repository"];

assert.ok(Array.isArray(data), "window.SOFTWARE_DATA 应该是数组");

const seenNames = new Set();
const categoryCount = {};

data.forEach((item, index) => {
  const where = "第 " + (index + 1) + " 条（" + (item && item.name) + "）";

  REQUIRED_STRINGS.forEach((field) => {
    assert.ok(
      typeof item[field] === "string" && item[field].trim() !== "",
      where + " 缺少必填字段 " + field
    );
  });

  assert.ok(CATEGORIES.includes(item.category), where + " 的分类不在允许范围内：" + item.category);

  assert.ok(Array.isArray(item.tags) && item.tags.length >= 2, where + " 至少需要两个标签");
  item.tags.forEach((tag) => {
    assert.ok(typeof tag === "string" && tag.trim() !== "", where + " 的 tags 含空值");
    assert.strictEqual(tag, tag.trim().toLowerCase(), where + " 的标签应使用小写且首尾不留空格");
  });
  assert.strictEqual(new Set(item.tags).size, item.tags.length, where + " 的 tags 有重复项");

  assert.ok(Array.isArray(item.platforms) && item.platforms.length > 0, where + " 的 platforms 应为非空数组");
  item.platforms.forEach((platform) => {
    assert.ok(PLATFORMS.includes(platform), where + " 的 platform 不支持：" + platform);
  });
  assert.strictEqual(new Set(item.platforms).size, item.platforms.length, where + " 的 platforms 有重复项");

  ["website", "repository"].forEach((field) => {
    let url;
    try {
      url = new URL(item[field]);
    } catch (e) {
      assert.fail(where + " 的 " + field + " 不是合法链接：" + item[field]);
    }
    assert.strictEqual(url.protocol, "https:", where + " 的 " + field + " 必须使用 https");
    assert.ok(url.hostname.includes("."), where + " 的 " + field + " 缺少有效域名");
  });

  assert.notStrictEqual(item.website, item.repository, where + " 的官网和源码地址不能相同");

  const key = item.name.trim().toLowerCase();
  assert.ok(!seenNames.has(key), "软件名称重复：" + item.name);
  seenNames.add(key);

  categoryCount[item.category] = (categoryCount[item.category] || 0) + 1;
});

CATEGORIES.forEach((category) => {
  assert.ok(categoryCount[category] > 0, "分类没有任何软件：" + category);
});

console.log("数据校验通过：共 " + data.length + " 款软件，各分类数量 " +
  CATEGORIES.map((category) => category + " " + categoryCount[category]).join(" / "));
