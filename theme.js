// 在加载样式前确定配色，避免深色模式刷新时先闪出白底。
const pageRoot = document.documentElement;
const themeKey = 'opensource-hub.theme';
pageRoot.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

try {
  const saved = localStorage.getItem(themeKey);
  if (saved === 'light' || saved === 'dark') pageRoot.dataset.theme = saved;
} catch {
  // 浏览器可能禁止本地文件访问存储，仍然可以在当前页面切换。
}

document.addEventListener('DOMContentLoaded', () => {
  const group = document.querySelector('.theme-switch');
  group.querySelector(`[value="${pageRoot.dataset.theme}"]`).checked = true;
  group.addEventListener('change', event => {
    pageRoot.dataset.theme = event.target.value;
    try {
      localStorage.setItem(themeKey, pageRoot.dataset.theme);
    } catch {
      // 存储不可用时保留本页的选择。
    }
  });
});
