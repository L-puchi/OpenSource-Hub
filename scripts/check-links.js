/**
 * 检查 js/data.js 中每条软件的官网与源码链接是否可访问（需要联网）
 * 运行：node scripts/check-links.js
 *
 * 判断标准：GET 请求跟随重定向后状态码为 2xx/3xx。
 * 部分站点对脚本请求有限制（403/429），结果仅供参考，遇到失败请人工打开确认。
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dataPath = path.join(__dirname, "..", "js", "data.js");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(dataPath, "utf8"), sandbox);
const data = sandbox.window.SOFTWARE_DATA;

const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;

async function checkOne(label, url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; OpenSourceHubLinkChecker/1.0)",
        "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8"
      }
    });
    if (response.body && typeof response.body.cancel === "function") {
      await response.body.cancel().catch(() => {});
    }
    const ok = response.status >= 200 && response.status < 400;
    return { label, url, status: response.status, ok };
  } catch (error) {
    return { label, url, status: "ERROR", error: error.message, ok: false };
  } finally {
    clearTimeout(timer);
  }
}

async function run() {
  const targets = [];
  data.forEach((item) => {
    targets.push({ label: item.name + " · 官网", url: item.website });
    targets.push({ label: item.name + " · 源码", url: item.repository });
  });

  const results = new Array(targets.length);
  let cursor = 0;
  async function worker() {
    while (cursor < targets.length) {
      const index = cursor++;
      const target = targets[index];
      results[index] = await checkOne(target.label, target.url);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const failed = results.filter((result) => !result.ok);
  results.forEach((result) => {
    const status = result.ok ? "OK  " : "FAIL";
    console.log(status + "  " + String(result.status).padEnd(5) + " " + result.label + "  " + result.url);
  });

  console.log("\n合计 " + results.length + " 个链接，失败 " + failed.length + " 个");
  if (failed.length > 0) {
    console.log("请人工确认以下链接（部分站点可能只是拦截了脚本请求）：");
    failed.forEach((result) => console.log("  - " + result.label + "  " + result.url + "  " + (result.error || result.status)));
    process.exitCode = 1;
  }
}

run();
