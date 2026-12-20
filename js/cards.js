/**
 * OpenSource Hub · C 部分：软件卡片渲染与链接
 *
 * 只负责把一条软件数据填进 <template id="softwareCard"> 的副本里，
 * 不处理搜索、分类和排序（这些由 js/filter.js + js/app.js 负责）。
 *
 * 页面结构依赖 index.html 中的 #softwareCard 模板：
 *   .software-name / .software-category / .software-description /
 *   .software-license / .website / .repository
 */
(function (global) {
  "use strict";

  var filter = global.OpenSourceFilter;

  function normalizeText(value) {
    if (filter && typeof filter.normalizeText === "function") {
      return filter.normalizeText(value);
    }
    return String(value == null ? "" : value)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** 只在原文上匹配一次，避免后续关键词改写已生成的标签和转义实体。 */
  function highlight(text, keyword) {
    var words = normalizeText(keyword).split(" ").filter(Boolean);
    if (!words.length) return escapeHtml(text);

    words.sort(function (a, b) { return b.length - a.length; });
    var pattern = new RegExp("(" + words.map(escapeRegExp).join("|") + ")", "gi");
    return String(text == null ? "" : text).split(pattern).map(function (part, index) {
      // 捕获组让命中的原文落在奇数位置。
      var safe = escapeHtml(part);
      return index % 2 ? "<mark>" + safe + "</mark>" : safe;
    }).join("");
  }

  /** 设置官网 / 源码链接：地址为空时隐藏按钮，地址有效时新标签页打开 */
  function setLink(anchor, url) {
    if (!anchor) return;
    var value = typeof url === "string" ? url.trim() : "";

    if (!value) {
      anchor.hidden = true;
      anchor.removeAttribute("href");
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
      return;
    }

    anchor.href = value;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.hidden = false;
  }

  function createCard(item, options) {
    var opts = options || {};
    var template = opts.template || document.getElementById("softwareCard");
    var node = template.content.firstElementChild.cloneNode(true);
    var keyword = opts.keyword || "";

    var name = node.querySelector(".software-name");
    var category = node.querySelector(".software-category");
    var description = node.querySelector(".software-description");
    var license = node.querySelector(".software-license");
    var website = node.querySelector(".website");
    var repository = node.querySelector(".repository");

    name.innerHTML = highlight(item.name, keyword);
    category.textContent = item.category || "";
    description.innerHTML = highlight(item.description, keyword);
    license.textContent = item.license || "";

    setLink(website, item.website);
    setLink(repository, item.repository);

    if (website) website.title = item.name + " 官网";
    if (repository) repository.title = item.name + " 源码仓库";

    return node;
  }

  /** 清空列表后按传入顺序生成卡片，返回生成的卡片数量 */
  function render(container, items, options) {
    var opts = options || {};
    var fragment = document.createDocumentFragment();

    (items || []).forEach(function (item) {
      fragment.appendChild(createCard(item, {
        template: opts.template,
        keyword: opts.keyword
      }));
    });

    container.textContent = "";
    container.appendChild(fragment);
    return (items || []).length;
  }

  var api = {
    escapeHtml: escapeHtml,
    highlight: highlight,
    setLink: setLink,
    createCard: createCard,
    render: render
  };

  global.OpenSourceCards = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
