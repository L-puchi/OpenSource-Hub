/**
 * OpenSource Hub · 搜索 / 分类适配层
 *
 * 逻辑来自 B 同学的 js/filter.js（只做筛选与排序，不碰 DOM）；
 * 卡片生成与官网 / 源码链接由 C 同学的 js/cards.js 负责；
 * 这里把筛选结果接到 A 同学的页面结构上：
 *   #searchInput / #categoryFilter / #resultCount / #softwareList / #noResults
 * 样式与主题（style.css + theme.js）保持 A 的版本不变。
 */
(function () {
  "use strict";

  var F = window.OpenSourceFilter;
  var Cards = window.OpenSourceCards;
  var data = window.SOFTWARE_DATA || [];

  var els = {
    search: document.getElementById("searchInput"),
    categoryBar: document.getElementById("categoryFilter"),
    count: document.getElementById("resultCount"),
    list: document.getElementById("softwareList"),
    empty: document.getElementById("emptyState"),
    noResults: document.getElementById("noResults"),
    tpl: document.getElementById("softwareCard")
  };

  if (!F || !Cards || !els.list || !els.tpl) return;

  var state = {
    keyword: "",
    category: F.ALL
  };

  var categories = F.getCategories(data);

  // 分类只创建一次，保留页面中“全部”的图标和键盘焦点。
  function initCategories() {
    var counts = F.countByCategory(data);
    var allButton = els.categoryBar.querySelector("button");
    categories.forEach(function (category) {
      var button = allButton;
      if (category !== F.ALL) {
        button = document.createElement("button");
        button.type = "button";
        button.textContent = category;
        els.categoryBar.appendChild(button);
      }
      button.dataset.category = category;
      var count = document.createElement("span");
      count.className = "count";
      count.textContent = counts[category];
      button.appendChild(count);
    });
  }

  function syncUrl() {
    try {
      var params = new URLSearchParams();
      if (state.keyword) params.set("q", state.keyword);
      if (state.category !== F.ALL) params.set("category", state.category);
      var query = params.toString();
      history.replaceState(null, "", query ? "?" + query : location.pathname);
    } catch (e) {
      // 本地直接双击打开时部分浏览器不允许改地址栏，忽略
    }
  }

  function render() {
    var results = F.filterSoftware(data, {
      keyword: state.keyword,
      category: state.category,
      sortBy: "relevance"
    });

    // 卡片模板克隆、文本高亮和官网 / 源码链接统一交给 js/cards.js
    Cards.render(els.list, results, {
      template: els.tpl,
      keyword: state.keyword
    });

    var hasData = data.length > 0;
    els.empty.hidden = hasData;
    els.noResults.hidden = !(hasData && results.length === 0);
    els.list.hidden = results.length === 0;
    els.count.textContent = "共 " + results.length + " / " + data.length + " 款软件";

    els.categoryBar.querySelectorAll("button").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.category === state.category);
    });
    syncUrl();
  }

  function readUrl() {
    try {
      var params = new URLSearchParams(location.search);
      state.keyword = params.get("q") || "";
      var category = params.get("category");
      state.category = categories.includes(category) ? category : F.ALL;
    } catch (e) {
      state.keyword = "";
      state.category = F.ALL;
    }
    if (els.search) els.search.value = state.keyword;
  }

  // 搜索输入：150ms 防抖
  if (els.search) {
    els.search.addEventListener("input", F.debounce(function (event) {
      state.keyword = event.target.value;
      render();
    }, 150));
  }

  // 分类按钮（事件委托）
  els.categoryBar.addEventListener("click", function (event) {
    var button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.getAttribute("data-category") || F.ALL;
    render();
  });

  // 快捷键：/ 聚焦搜索框，Esc 清空
  document.addEventListener("keydown", function (event) {
    var typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if (event.key === "/" && !typing && els.search) {
      event.preventDefault();
      els.search.focus();
    } else if (event.key === "Escape" && document.activeElement === els.search) {
      state.keyword = "";
      els.search.value = "";
      render();
    }
  });

  readUrl();
  initCategories();
  render();
})();
