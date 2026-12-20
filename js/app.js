/**
 * OpenSource Hub · 搜索 / 分类适配层
 *
 * 逻辑来自 B 同学的 js/filter.js（只做筛选与排序，不碰 DOM），
 * 这里把筛选结果接到 A 同学的页面结构上：
 *   #searchInput / #categoryFilter / #resultCount / #softwareList / #softwareCard / #noResults
 * 样式与主题（style.css + theme.js）保持 A 的版本不变。
 */
(function () {
  "use strict";

  var F = window.OpenSourceFilter;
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

  if (!F || !els.list || !els.tpl) return;

  var state = {
    keyword: "",
    category: F.ALL
  };

  var ALL_ICON = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">' +
    '<path d="M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm8 0h6v6H9z"/></svg>';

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

  /** 把命中的关键词包进 <mark>，输入先转义再做替换，避免注入 */
  function highlight(text, keyword) {
    var safe = escapeHtml(text);
    F.normalizeText(keyword).split(" ").filter(Boolean).forEach(function (word) {
      var pattern = escapeRegExp(word);
      if (!pattern) return;
      safe = safe.replace(new RegExp("(" + pattern + ")", "gi"), "<mark>$1</mark>");
    });
    return safe;
  }

  function renderCategories() {
    var counts = F.countByCategory(data);
    var html = F.getCategories(data).map(function (category) {
      var active = category === state.category;
      var label = category === F.ALL ? ALL_ICON + "全部" : escapeHtml(category);
      return '<button type="button" data-category="' + escapeHtml(category) + '"' +
        ' aria-pressed="' + active + '">' + label +
        '<span class="count">' + (counts[category] || 0) + "</span></button>";
    }).join("");
    els.categoryBar.innerHTML = html;
  }

  function fillCard(node, item) {
    var name = node.querySelector(".software-name");
    var category = node.querySelector(".software-category");
    var desc = node.querySelector(".software-description");
    var license = node.querySelector(".software-license");
    var website = node.querySelector(".website");
    var repository = node.querySelector(".repository");

    name.innerHTML = highlight(item.name, state.keyword);
    category.textContent = item.category || "";
    desc.innerHTML = highlight(item.description, state.keyword);
    license.textContent = item.license || "";

    var site = item.website || item.url || "";
    if (site) {
      website.href = site;
      website.hidden = false;
    } else {
      website.hidden = true;
    }

    var repo = item.repository || item.repo || "";
    if (repo) {
      repository.href = repo;
      repository.hidden = false;
    } else {
      repository.hidden = true;
    }
    return node;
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

    var frag = document.createDocumentFragment();
    results.forEach(function (item) {
      var node = els.tpl.content.firstElementChild.cloneNode(true);
      frag.appendChild(fillCard(node, item));
    });
    els.list.textContent = "";
    els.list.appendChild(frag);

    var hasData = data.length > 0;
    els.empty.hidden = hasData;
    els.noResults.hidden = !(hasData && results.length === 0);
    els.list.hidden = results.length === 0;
    els.count.textContent = "共 " + results.length + " / " + data.length + " 款软件";

    renderCategories();
    syncUrl();
  }

  function readUrl() {
    try {
      var params = new URLSearchParams(location.search);
      state.keyword = params.get("q") || "";
      state.category = params.get("category") || F.ALL;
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
  render();
})();
