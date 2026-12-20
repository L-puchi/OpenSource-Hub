/**
 * OpenSource Hub - B 部分：搜索、分类、筛选
 *
 * 纯逻辑文件，不依赖页面结构。
 * A 同学负责的页面只要把数据和筛选条件传进来即可；
 * C 同学负责的数据只要保持 README 里约定的字段格式即可。
 */
(function (global) {
  "use strict";

  var ALL = "全部";

  function normalizeText(value) {
    return String(value == null ? "" : value)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function toArray(value) {
    if (Array.isArray(value)) return value;
    if (value == null || value === "") return [];
    return [value];
  }

  function searchableText(item) {
    return normalizeText([
      item.name,
      item.description,
      item.category,
      item.license,
      toArray(item.tags).join(" "),
      toArray(item.platforms).join(" ")
    ].join(" "));
  }

  /**
   * 关键词搜索：支持多个关键词，空格分隔，全部命中才算匹配。
   * 例如输入“视频 编辑”会同时匹配描述或标签中包含这两个词的软件。
   */
  function matchesKeyword(item, keyword) {
    var words = normalizeText(keyword).split(" ").filter(Boolean);
    if (!words.length) return true;
    var text = searchableText(item);
    return words.every(function (word) {
      return text.indexOf(word) !== -1;
    });
  }

  function matchesCategory(item, category) {
    return !category || category === ALL || item.category === category;
  }

  function matchesPlatform(item, platform) {
    return !platform || platform === ALL || toArray(item.platforms).indexOf(platform) !== -1;
  }

  function matchesLicense(item, license) {
    return !license || license === ALL || item.license === license;
  }

  function relevanceScore(item, keyword) {
    var words = normalizeText(keyword).split(" ").filter(Boolean);
    if (!words.length) return 0;

    var name = normalizeText(item.name);
    var tags = normalizeText(toArray(item.tags).join(" "));
    var description = normalizeText(item.description);
    var score = 0;

    words.forEach(function (word) {
      if (name === word) score += 100;
      else if (name.indexOf(word) === 0) score += 60;
      else if (name.indexOf(word) !== -1) score += 40;

      if (tags.indexOf(word) !== -1) score += 20;
      if (description.indexOf(word) !== -1) score += 10;
    });

    return score;
  }

  function sortSoftware(list, sortBy, keyword) {
    var result = list.slice();

    if (sortBy === "name") {
      result.sort(function (a, b) {
        return String(a.name).localeCompare(String(b.name), "zh-CN");
      });
    } else if (sortBy === "category") {
      result.sort(function (a, b) {
        var byCategory = String(a.category).localeCompare(String(b.category), "zh-CN");
        return byCategory || String(a.name).localeCompare(String(b.name), "zh-CN");
      });
    } else {
      // 默认按搜索相关度排序；没有关键词时保持数据原顺序。
      result.sort(function (a, b) {
        return relevanceScore(b, keyword) - relevanceScore(a, keyword);
      });
    }

    return result;
  }

  /**
   * 核心筛选函数。
   * state 示例：
   * {
   *   keyword: "论文",
   *   category: "学习与论文",
   *   platform: "Windows",
   *   license: "GPL-3.0",
   *   sortBy: "relevance" | "name" | "category"
   * }
   */
  function filterSoftware(list, state) {
    var options = state || {};
    var filtered = (list || []).filter(function (item) {
      return matchesKeyword(item, options.keyword) &&
        matchesCategory(item, options.category) &&
        matchesPlatform(item, options.platform) &&
        matchesLicense(item, options.license);
    });

    return sortSoftware(filtered, options.sortBy || "relevance", options.keyword);
  }

  function uniqueValues(list, getter) {
    var seen = {};
    var values = [];

    (list || []).forEach(function (item) {
      toArray(getter(item)).forEach(function (value) {
        if (value && !seen[value]) {
          seen[value] = true;
          values.push(value);
        }
      });
    });

    return values;
  }

  function getCategories(list) {
    return [ALL].concat(uniqueValues(list, function (item) { return item.category; }));
  }

  function getPlatforms(list) {
    return [ALL].concat(uniqueValues(list, function (item) { return item.platforms; }));
  }

  function getLicenses(list) {
    return [ALL].concat(uniqueValues(list, function (item) { return item.license; }).sort());
  }

  function countByCategory(list) {
    var counts = {};
    counts[ALL] = (list || []).length;

    (list || []).forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    return counts;
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments;
      var context = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, wait == null ? 150 : wait);
    };
  }

  var api = {
    ALL: ALL,
    normalizeText: normalizeText,
    matchesKeyword: matchesKeyword,
    filterSoftware: filterSoftware,
    getCategories: getCategories,
    getPlatforms: getPlatforms,
    getLicenses: getLicenses,
    countByCategory: countByCategory,
    debounce: debounce
  };

  global.OpenSourceFilter = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
