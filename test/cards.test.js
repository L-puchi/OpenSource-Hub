/**
 * C 部分卡片渲染辅助函数测试（不依赖浏览器 DOM）
 * 运行：node test/cards.test.js
 */
"use strict";

const assert = require("assert");
const cards = require("../js/cards.js");

// 1. HTML 转义，避免把软件数据当成标签执行
assert.strictEqual(cards.escapeHtml('<a href="x">&\''), "&lt;a href=&quot;x&quot;&gt;&amp;'");

// 2. 关键词高亮：不区分大小写
assert.strictEqual(cards.highlight("Zotero 文献", "zot"), "<mark>Zot</mark>ero 文献");

// 3. 关键词含正则特殊字符也能安全处理
assert.strictEqual(cards.highlight("C++ 入门", "C++"), "<mark>C++</mark> 入门");

// 4. 原文中的标签按普通文字显示
assert.strictEqual(cards.highlight("a<b>c", "b"), "a&lt;<mark>b</mark>&gt;c");

// 5. 多个关键词（空格分隔）都高亮
assert.strictEqual(cards.highlight("PDF 合并 压缩", "pdf 压缩"), "<mark>PDF</mark> 合并 <mark>压缩</mark>");

// 6. 链接设置：合法地址新标签页打开
const anchor = {
  hidden: true,
  href: "",
  target: "",
  rel: "",
  removed: [],
  removeAttribute(name) { this.removed.push(name); }
};
cards.setLink(anchor, " https://www.zotero.org ");
assert.strictEqual(anchor.href, "https://www.zotero.org");
assert.strictEqual(anchor.target, "_blank");
assert.strictEqual(anchor.rel, "noopener noreferrer");
assert.strictEqual(anchor.hidden, false);

// 7. 链接设置：空地址隐藏链接并清理属性
cards.setLink(anchor, "");
assert.strictEqual(anchor.hidden, true);
assert.deepStrictEqual(anchor.removed.sort(), ["href", "rel", "target"]);

// 8. 后面的词不能命中已生成的标签或转义实体
assert.strictEqual(cards.highlight("Git", "git m"), "<mark>Git</mark>");
assert.strictEqual(cards.highlight("Anki", "a a"), "<mark>A</mark>nki");
assert.strictEqual(cards.highlight("A & B", "amp"), "A &amp; B");
assert.strictEqual(cards.highlight("A & B", "&"), "A <mark>&amp;</mark> B");

// 9. 同一起点的重叠词优先高亮较长的匹配
assert.strictEqual(cards.highlight("GitHub", "git github"), "<mark>GitHub</mark>");

console.log("卡片辅助函数测试通过（9 组）");
