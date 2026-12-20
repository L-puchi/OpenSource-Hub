# OpenSource Hub · 开源软件导航

想给论文整理参考文献，或者在手机和电脑之间传文件？输入用途或软件名，就能找到相关工具，查看简介、许可说明、官网和源码。

[在线打开软件目录](https://l-puchi.github.io/OpenSource-Hub/) · [收录指南](CONTRIBUTING.md) · [反馈问题](https://github.com/L-puchi/OpenSource-Hub/issues)

![OpenSource Hub 桌面端预览](docs/screenshots/preview-desktop.png)

## 功能

- 按用途整理常用开源软件，覆盖学习与论文、编程与实验、设计与创作、效率与生活四个分类
- 实时搜索软件名称、简介与标签，多个关键词用空格分隔时需同时命中
- 分类筛选，支持与搜索关键词同时生效
- 显示当前结果数量；没有匹配结果时给出提示
- 搜索结果中的关键词高亮
- 每张软件卡片提供「官网」和「源码」两个链接，在新标签页打开
- 支持浅色和深色两种主题，可查看[手机端预览](docs/screenshots/preview-mobile.png)
- 搜索关键词和分类会保存在地址栏里，刷新后能继续浏览。复制在线页面的网址，就能分享当前筛选结果

## 快速开始

无需安装依赖或构建步骤：

1. 直接双击打开 `index.html`（或把它拖进浏览器）；
2. 也可以在本目录启动静态服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 项目结构

```text
OpenSource-Hub/
├── index.html              # 页面结构与软件卡片模板
├── style.css               # 页面样式与响应式布局
├── theme.js                # 浅色 / 深色主题切换
├── js/
│   ├── data.js             # 软件数据（C 部分，唯一需要编辑的数据文件）
│   ├── filter.js           # 搜索、筛选、排序逻辑（B 部分）
│   ├── cards.js            # 卡片渲染、关键词高亮、官网 / 源码链接（C 部分）
│   └── app.js              # 页面事件绑定与筛选结果适配
├── test/
│   ├── data.test.js        # 软件数据格式与链接格式校验（C 部分）
│   ├── cards.test.js       # 卡片辅助函数测试（C 部分）
│   └── filter.test.js      # 搜索与筛选逻辑测试（B 部分）
├── scripts/
│   └── check-links.js      # 联网检查全部官网 / 源码链接是否可访问（C 部分）
├── docs/
│   └── screenshots/        # 页面预览截图
├── assets/                 # 页面使用的图标与像素插画
├── CONTRIBUTING.md         # 收录标准与协作流程
└── README.md
```

## 软件信息格式

所有软件数据都放在 `js/data.js` 的 `window.SOFTWARE_DATA` 数组中。每条记录统一使用下面的 8 个字段：

| 字段 | 类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| `name` | string | 软件名称，全站唯一 | `"Zotero"` |
| `category` | string | 分类，四选一：`学习与论文` / `编程与实验` / `设计与创作` / `效率与生活` | `"学习与论文"` |
| `description` | string | 一句话中文简介，说明软件能帮用户做什么 | `"免费开源的文献管理工具…"` |
| `tags` | string[] | 搜索关键词，小写、不重复，至少 2 个 | `["文献管理", "论文", "引用"]` |
| `platforms` | string[] | 支持平台，取值来自 `Windows` / `macOS` / `Linux` / `Web` | `["Windows", "macOS", "Linux"]` |
| `license` | string | 许可证标识或简要说明，涉及多种许可时注明适用范围 | `"AGPL-3.0"` |
| `website` | string | 软件官网，必须是 `https` | `"https://www.zotero.org"` |
| `repository` | string | 项目源码地址，必须是 `https` | `"https://github.com/zotero/zotero"` |

示例：

```js
{
  name: "Zotero",
  category: "学习与论文",
  description: "免费开源的文献管理工具，自动抓取网页文献信息，支持分组、标签与 Word 论文引用插入。",
  tags: ["文献管理", "参考文献", "论文", "引用", "research"],
  platforms: ["Windows", "macOS", "Linux"],
  license: "AGPL-3.0",
  website: "https://www.zotero.org",
  repository: "https://github.com/zotero/zotero"
}
```

### 如何新增一款软件

1. 在 `js/data.js` 的 `window.SOFTWARE_DATA` 数组末尾新增一条记录，按上表填写 8 个字段（注意逗号不要漏）；
2. 确认 `name` 没有与已有条目重复，`category` 与 `platforms` 只使用允许的取值；
3. 运行测试确认格式正确：

```bash
node test/data.test.js
node test/filter.test.js
```

4. 刷新页面，确认新增卡片的分类、简介、官网和源码链接正确。无需再修改页面或筛选逻辑。

如果通过 GitHub 贡献，请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，从最新 `main` 创建分支后提交 Pull Request。

## 验证方法

```bash
node test/data.test.js        # 数据格式、必填字段、分类、链接协议、重名检查
node test/cards.test.js       # 高亮 / 转义 / 官网与源码链接设置
node test/filter.test.js      # 搜索、分类筛选、排序、数量统计
node scripts/check-links.js   # 联网检查所有官网和源码链接（需要网络）
```

`scripts/check-links.js` 会对每个链接发起请求并跟随重定向；若个别站点返回 403/429，请人工在浏览器中打开确认。

## 小组分工

| 成员 | 负责内容 |
| --- | --- |
| 成员 A | 仓库与页面结构、卡片布局与样式、明暗主题、手机 / 电脑适配、项目整合与发布 |
| 成员 B | 实时搜索、分类筛选、搜索与分类叠加、结果数量、无结果提示 |
| 成员 C | 软件信息格式设计、数据汇总、卡片动态生成、官网 / 源码链接、项目 README 与数据 / 链接校验脚本 |

## 许可说明

本项目的原创代码采用 [MIT 许可证](LICENSE)。目录收录的软件各自适用其项目许可，第三方名称、商标和标识不在本项目的许可范围内。

- [Visual Studio Code](https://code.visualstudio.com/docs/supporting/faq) 的 MIT 许可对应 Code - OSS 源码，微软发行版使用单独的产品许可。
- [Audacity 的许可文件](https://github.com/audacity/audacity/blob/master/LICENSE.txt) 区分了整体发行版的 GPLv3 和部分源文件的许可。
- [7-Zip 的许可文件](https://www.7-zip.org/license.txt) 列出了 LGPL、BSD 条款和部分代码适用的 unRAR 限制。

## 说明

- 本网站只收录开源软件的官方链接，不提供安装包镜像或下载代理；
- 每款软件的代码与文档均遵循各自仓库中的许可证，网站中的 `license` 字段仅供快速参考，具体以官方仓库为准；
- 软件信息如有更新或链接失效，欢迎提交 Issue 或 Pull Request。
