/**
 * OpenSource Hub · 软件数据（C 部分）
 *
 * 三位成员各收集 10 款开源软件，共 30 款。
 * 统一格式（每条都必须包含以下字段）：
 *   name        string   软件名称（唯一）
 *   category    string   分类，四选一：学习与论文 / 编程与实验 / 设计与创作 / 效率与生活
 *   description string   一句话中文简介（建议 20~45 字）
 *   tags        string[] 搜索关键词（小写，至少 2 个）
 *   platforms   string[] 支持平台：Windows / macOS / Linux / Web
 *   license     string   SPDX 许可证标识，例如 MIT、Apache-2.0、GPL-3.0
 *   website     string   官网地址（https，不含国内镜像）
 *   repository  string   官方源码仓库地址（https）
 *
 * 新增 / 修改软件只需编辑数组中的一条记录，无需改动 HTML 或 JS。
 * 修改后可运行 `node test/data.test.js` 和 `node test/filter.test.js` 自检。
 */
window.SOFTWARE_DATA = [
  /* ==================== 学习与论文（8 款） ==================== */
  {
    name: "Zotero",
    category: "学习与论文",
    description: "免费开源的文献管理工具，自动抓取网页文献信息，支持分组、标签与 Word 论文引用插入。",
    tags: ["文献管理", "参考文献", "论文", "引用", "research"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "AGPL-3.0",
    website: "https://www.zotero.org",
    repository: "https://github.com/zotero/zotero"
  },
  {
    name: "Anki",
    category: "学习与论文",
    description: "基于间隔重复记忆算法的闪卡工具，适合背单词、记概念和考前复习。",
    tags: ["闪卡", "记忆", "间隔重复", "背单词", "复习"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "AGPL-3.0",
    website: "https://apps.ankiweb.net",
    repository: "https://github.com/ankitects/anki"
  },
  {
    name: "JabRef",
    category: "学习与论文",
    description: "以 BibTeX 为核心的文献管理软件，适合 LaTeX 用户整理参考文献和批量导出引文。",
    tags: ["bibtex", "文献管理", "latex", "论文", "引文"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "MIT",
    website: "https://www.jabref.org",
    repository: "https://github.com/JabRef/jabref"
  },
  {
    name: "Zettlr",
    category: "学习与论文",
    description: "面向学术写作的 Markdown 编辑器，支持文献引用、导出 PDF 与一体化写作流程。",
    tags: ["markdown", "写作", "论文", "笔记", "学术"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://www.zettlr.com",
    repository: "https://github.com/Zettlr/Zettlr"
  },
  {
    name: "TeXstudio",
    category: "学习与论文",
    description: "LaTeX 论文排版编辑器，内置语法高亮、自动补全和 PDF 实时预览。",
    tags: ["latex", "论文排版", "tex", "写作"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://www.texstudio.org",
    repository: "https://github.com/texstudio-org/texstudio"
  },
  {
    name: "GoldenDict-ng",
    category: "学习与论文",
    description: "本地词典与划词翻译工具，可加载多种开源词典，查词快速且不用联网。",
    tags: ["词典", "翻译", "英语", "查词"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://xiaoyifang.github.io/goldendict-ng/",
    repository: "https://github.com/xiaoyifang/goldendict-ng"
  },
  {
    name: "QGIS",
    category: "学习与论文",
    description: "开源地理信息系统，用于地图制图、空间数据分析与遥感影像处理。",
    tags: ["gis", "地理", "地图", "遥感", "空间分析"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://qgis.org",
    repository: "https://github.com/qgis/QGIS"
  },
  {
    name: "Xournal++",
    category: "学习与论文",
    description: "手写笔记与 PDF 批注工具，适合平板或数位板用户做课堂笔记、标注讲义。",
    tags: ["手写", "笔记", "pdf", "批注"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://xournalpp.github.io",
    repository: "https://github.com/xournalpp/xournalpp"
  },

  /* ==================== 编程与实验（8 款） ==================== */
  {
    name: "Git",
    category: "编程与实验",
    description: "分布式版本控制工具，记录代码每一次改动，是团队协作和开源贡献的基础。",
    tags: ["版本控制", "代码", "协作", "git"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://git-scm.com",
    repository: "https://github.com/git/git"
  },
  {
    name: "Python",
    category: "编程与实验",
    description: "通用编程语言，语法简洁，广泛用于数据分析、人工智能、Web 与自动化脚本。",
    tags: ["编程语言", "数据分析", "人工智能", "脚本"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "PSF-2.0",
    website: "https://www.python.org",
    repository: "https://github.com/python/cpython"
  },
  {
    name: "Visual Studio Code",
    category: "编程与实验",
    description: "开源核心的代码编辑器，插件生态丰富，支持几乎所有主流编程语言。",
    tags: ["编辑器", "ide", "插件", "代码"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "MIT",
    website: "https://code.visualstudio.com",
    repository: "https://github.com/microsoft/vscode"
  },
  {
    name: "GCC",
    category: "编程与实验",
    description: "GNU 编译器集合，支持 C/C++ 等语言的编译，是 Linux 和开源生态的编译基石。",
    tags: ["c", "c++", "编译", "编译器"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://gcc.gnu.org",
    repository: "https://github.com/gcc-mirror/gcc"
  },
  {
    name: "Node.js",
    category: "编程与实验",
    description: "基于 V8 引擎的 JavaScript 运行时，用于开发命令行工具、Web 服务与前端工程。",
    tags: ["javascript", "后端", "运行时", "web"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "MIT",
    website: "https://nodejs.org",
    repository: "https://github.com/nodejs/node"
  },
  {
    name: "Jupyter",
    category: "编程与实验",
    description: "交互式计算笔记本，把代码、运行结果和说明文字整合在同一文档中，适合实验记录。",
    tags: ["notebook", "数据分析", "python", "实验"],
    platforms: ["Windows", "macOS", "Linux", "Web"],
    license: "BSD-3-Clause",
    website: "https://jupyter.org",
    repository: "https://github.com/jupyter/jupyter"
  },
  {
    name: "Docker Engine",
    category: "编程与实验",
    description: "开源容器引擎，将应用及依赖打包为一致的运行环境，方便部署与实验复现。",
    tags: ["容器", "部署", "虚拟化", "docker"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "Apache-2.0",
    website: "https://www.docker.com",
    repository: "https://github.com/moby/moby"
  },
  {
    name: "PyTorch",
    category: "编程与实验",
    description: "深度学习框架，提供张量计算与自动求导，适合模型实验和教学。",
    tags: ["深度学习", "机器学习", "人工智能", "python"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "BSD-3-Clause",
    website: "https://pytorch.org",
    repository: "https://github.com/pytorch/pytorch"
  },

  /* ==================== 设计与创作（7 款） ==================== */
  {
    name: "GIMP",
    category: "设计与创作",
    description: "GNU 图像处理程序，支持图层、蒙版和丰富滤镜，可完成图片编辑、海报与修图。",
    tags: ["图像处理", "修图", "海报", "位图"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://www.gimp.org",
    repository: "https://github.com/GNOME/gimp"
  },
  {
    name: "Inkscape",
    category: "设计与创作",
    description: "专业矢量图形编辑器，适合设计图标、Logo、插画和可缩放的 SVG 海报。",
    tags: ["矢量图", "svg", "图标", "logo", "插画"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://inkscape.org",
    repository: "https://gitlab.com/inkscape/inkscape"
  },
  {
    name: "Krita",
    category: "设计与创作",
    description: "面向插画师和漫画作者的数字绘画软件，提供丰富的笔刷引擎和绘画辅助工具。",
    tags: ["绘画", "插画", "漫画", "笔刷"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://krita.org",
    repository: "https://github.com/KDE/krita"
  },
  {
    name: "Audacity",
    category: "设计与创作",
    description: "音频录制与编辑软件，支持多轨编辑、降噪、剪切和常见格式导出。",
    tags: ["音频", "录音", "剪辑", "降噪"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://www.audacityteam.org",
    repository: "https://github.com/audacity/audacity"
  },
  {
    name: "Shotcut",
    category: "设计与创作",
    description: "跨平台开源视频剪辑器，界面简洁，支持 4K、多种格式与滤镜转场。",
    tags: ["视频剪辑", "转场", "滤镜", "剪辑"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://shotcut.org",
    repository: "https://github.com/mltframework/shotcut"
  },
  {
    name: "Darktable",
    category: "设计与创作",
    description: "摄影后期处理与照片管理软件，支持 RAW 文件和非破坏性编辑。",
    tags: ["摄影", "raw", "调色", "照片管理"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://www.darktable.org",
    repository: "https://github.com/darktable-org/darktable"
  },
  {
    name: "Penpot",
    category: "设计与创作",
    description: "开源界面设计与原型协作工具，支持多人实时协作，可在浏览器直接使用。",
    tags: ["ui设计", "原型", "协作", "figma"],
    platforms: ["Web", "Windows", "macOS", "Linux"],
    license: "MPL-2.0",
    website: "https://penpot.app",
    repository: "https://github.com/penpot/penpot"
  },

  /* ==================== 效率与生活（7 款） ==================== */
  {
    name: "LibreOffice",
    category: "效率与生活",
    description: "开源办公套件，包含文字处理、电子表格和演示文稿，兼容常见 Office 文档格式。",
    tags: ["办公", "文档", "表格", "演示", "docx"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "MPL-2.0",
    website: "https://www.libreoffice.org",
    repository: "https://github.com/LibreOffice/core"
  },
  {
    name: "Thunderbird",
    category: "效率与生活",
    description: "开源邮件客户端，支持多账号收件、日历、通讯录与加密邮件。",
    tags: ["邮件", "邮箱", "日历", "rss"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "MPL-2.0",
    website: "https://www.thunderbird.net",
    repository: "https://github.com/mozilla/releases-comm-central"
  },
  {
    name: "qBittorrent",
    category: "效率与生活",
    description: "开源 BT 下载工具，界面简洁、无广告，支持种子管理、限速和远程控制。",
    tags: ["下载", "bt", "种子", "torrent"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://www.qbittorrent.org",
    repository: "https://github.com/qbittorrent/qBittorrent"
  },
  {
    name: "7-Zip",
    category: "效率与生活",
    description: "高压缩比的文件压缩与解压工具，支持 7z、ZIP、RAR 等常见格式。",
    tags: ["压缩", "解压", "7z", "zip"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "LGPL-2.1",
    website: "https://www.7-zip.org",
    repository: "https://github.com/ip7z/7zip"
  },
  {
    name: "LocalSend",
    category: "效率与生活",
    description: "跨平台局域网文件传输工具，无需账号和网络，手机电脑之间快速互传文件。",
    tags: ["传文件", "局域网", "传输", "跨平台"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "Apache-2.0",
    website: "https://localsend.org",
    repository: "https://github.com/localsend/localsend"
  },
  {
    name: "KeePassXC",
    category: "效率与生活",
    description: "本地保存密码的开源密码管理器，使用加密数据库，不依赖云端服务。",
    tags: ["密码管理", "加密", "安全", "账号"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-2.0",
    website: "https://keepassxc.org",
    repository: "https://github.com/keepassxreboot/keepassxc"
  },
  {
    name: "Flameshot",
    category: "效率与生活",
    description: "开源截图与标注工具，支持区域截图、箭头、文字标注、模糊和一键分享。",
    tags: ["截图", "标注", "屏幕", "打码"],
    platforms: ["Windows", "macOS", "Linux"],
    license: "GPL-3.0",
    website: "https://flameshot.org",
    repository: "https://github.com/flameshot-org/flameshot"
  }
];
