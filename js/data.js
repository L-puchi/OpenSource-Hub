/**
 * 示例数据（30 款），按大学生日常学习生活场景挑选，
 * 用于演示和测试 B 部分的搜索 / 分类 / 筛选。
 * 正式合并时，C 同学可以按同样的字段格式替换或扩充这里的数据。
 *
 * 字段约定：
 * name        软件名称（必填）
 * category    分类（必填）：学习与论文 / 编程与实验 / 设计与创作 / 效率与生活
 * description 一句话介绍，写清大学生在什么场景下用（必填）
 * tags        标签数组，用于搜索，尽量放学生会搜的词
 * platforms   平台数组：Windows / macOS / Linux / Web
 * license     开源许可证
 * url         项目地址
 */
window.SOFTWARE_DATA = [
  // 学习与论文
  { name: "Zotero", category: "学习与论文", description: "写论文时收集文献、自动生成参考文献和引用格式", tags: ["论文", "文献", "引用", "参考文献"], platforms: ["Windows", "macOS", "Linux"], license: "AGPL-3.0", url: "https://www.zotero.org" },
  { name: "Anki", category: "学习与论文", description: "用间隔重复卡片背单词、记知识点，期末复习神器", tags: ["背单词", "记忆", "复习", "卡片", "四六级"], platforms: ["Windows", "macOS", "Linux"], license: "AGPL-3.0", url: "https://apps.ankiweb.net" },
  { name: "Joplin", category: "学习与论文", description: "支持 Markdown 的课堂笔记应用，可加密同步到手机", tags: ["笔记", "课堂笔记", "Markdown", "同步"], platforms: ["Windows", "macOS", "Linux"], license: "AGPL-3.0", url: "https://joplinapp.org" },
  { name: "Logseq", category: "学习与论文", description: "双向链接的本地笔记，适合整理课程知识体系", tags: ["笔记", "知识管理", "双向链接"], platforms: ["Windows", "macOS", "Linux"], license: "AGPL-3.0", url: "https://logseq.com" },
  { name: "LibreOffice", category: "学习与论文", description: "免费办公套件，做课程作业文档、表格和汇报 PPT", tags: ["文档", "表格", "PPT", "汇报", "小组作业"], platforms: ["Windows", "macOS", "Linux"], license: "MPL-2.0", url: "https://www.libreoffice.org" },
  { name: "Stirling-PDF", category: "学习与论文", description: "本地处理 PDF：合并、拆分、压缩、加水印，不用上传到陌生网站", tags: ["PDF", "合并PDF", "压缩", "论文"], platforms: ["Windows", "macOS", "Linux", "Web"], license: "MIT", url: "https://www.stirlingpdf.com" },
  { name: "Xournal++", category: "学习与论文", description: "在 PDF 课件和讲义上直接手写批注、做课堂笔记", tags: ["PDF批注", "手写笔记", "课件", "平板"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-2.0", url: "https://xournalpp.github.io" },
  { name: "Calibre", category: "学习与论文", description: "电子书管理与格式转换，把教材和课外书整理成图书馆", tags: ["电子书", "教材", "阅读", "格式转换"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://calibre-ebook.com" },

  // 编程与实验
  { name: "VSCodium", category: "编程与实验", description: "写课程代码的编辑器，VS Code 的去遥测社区版", tags: ["编程", "代码编辑器", "IDE", "课程作业"], platforms: ["Windows", "macOS", "Linux"], license: "MIT", url: "https://vscodium.com" },
  { name: "Git", category: "编程与实验", description: "小组项目协作和代码版本管理，交大作业不怕改崩", tags: ["版本控制", "小组作业", "协作", "代码"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-2.0", url: "https://git-scm.com" },
  { name: "Python", category: "编程与实验", description: "编程课、数据分析和爬虫实验最常用的语言", tags: ["编程语言", "数据分析", "爬虫", "实验"], platforms: ["Windows", "macOS", "Linux"], license: "PSF-2.0", url: "https://www.python.org" },
  { name: "JupyterLab", category: "编程与实验", description: "交互式笔记本，写实验报告时代码、图表和说明放一起", tags: ["实验报告", "数据分析", "笔记本", "Python"], platforms: ["Windows", "macOS", "Linux", "Web"], license: "BSD-3-Clause", url: "https://jupyter.org" },
  { name: "VirtualBox", category: "编程与实验", description: "在自己电脑上装 Linux 虚拟机，做操作系统实验", tags: ["虚拟机", "Linux", "操作系统实验"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://www.virtualbox.org" },
  { name: "Wireshark", category: "编程与实验", description: "计算机网络课抓包分析，看清数据包长什么样", tags: ["抓包", "计算机网络", "实验"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-2.0", url: "https://www.wireshark.org" },
  { name: "DBeaver Community", category: "编程与实验", description: "数据库课用的图形化工具，连 MySQL、PostgreSQL 都行", tags: ["数据库", "SQL", "实验"], platforms: ["Windows", "macOS", "Linux"], license: "Apache-2.0", url: "https://dbeaver.io" },
  { name: "Bruno", category: "编程与实验", description: "调试自己写的接口，请求集合存本地方便小组共享", tags: ["API", "接口调试", "后端", "小组作业"], platforms: ["Windows", "macOS", "Linux"], license: "MIT", url: "https://www.usebruno.com" },

  // 设计与创作
  { name: "Krita", category: "设计与创作", description: "数字绘画软件，画插画、做课程海报都顺手", tags: ["绘画", "插画", "海报", "板绘"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://krita.org" },
  { name: "GIMP", category: "设计与创作", description: "免费修图软件，社团推文配图、证件照处理都能做", tags: ["修图", "图片编辑", "社团", "海报"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://www.gimp.org" },
  { name: "Inkscape", category: "设计与创作", description: "矢量绘图软件，做 Logo、流程图和论文示意图", tags: ["矢量图", "Logo", "流程图", "论文配图"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://inkscape.org" },
  { name: "OBS Studio", category: "设计与创作", description: "录课程展示视频、直播和录屏的免费工具", tags: ["录屏", "直播", "课程展示", "视频"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-2.0", url: "https://obsproject.com" },
  { name: "Kdenlive", category: "设计与创作", description: "剪辑课程视频、社团活动记录的免费剪辑软件", tags: ["剪视频", "视频编辑", "社团"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://kdenlive.org" },
  { name: "Audacity", category: "设计与创作", description: "录制和剪辑音频，做播客、配音和听力材料", tags: ["录音", "音频编辑", "播客", "配音"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://www.audacityteam.org" },
  { name: "darktable", category: "设计与创作", description: "摄影社团修 RAW 照片的免费暗房软件", tags: ["摄影", "修图", "RAW", "社团"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://www.darktable.org" },

  // 效率与生活
  { name: "LocalSend", category: "效率与生活", description: "宿舍里电脑手机互传文件，不用数据线不用开会员", tags: ["传文件", "宿舍", "手机电脑互传"], platforms: ["Windows", "macOS", "Linux"], license: "Apache-2.0", url: "https://localsend.org" },
  { name: "Syncthing", category: "效率与生活", description: "在自己几台设备间自动同步课件和作业文件夹", tags: ["文件同步", "备份", "课件"], platforms: ["Windows", "macOS", "Linux"], license: "MPL-2.0", url: "https://syncthing.net" },
  { name: "KeePassXC", category: "效率与生活", description: "离线密码管理器，教务系统、邮箱密码不用记本子上", tags: ["密码管理", "安全", "账号"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://keepassxc.org" },
  { name: "Bitwarden", category: "效率与生活", description: "跨设备同步的密码管理器，手机电脑都能自动填充", tags: ["密码管理", "同步", "账号"], platforms: ["Windows", "macOS", "Linux", "Web"], license: "GPL-3.0", url: "https://bitwarden.com" },
  { name: "Thunderbird", category: "效率与生活", description: "学校邮箱客户端，重要通知邮件集中看", tags: ["邮箱", "学校邮箱", "邮件"], platforms: ["Windows", "macOS", "Linux"], license: "MPL-2.0", url: "https://www.thunderbird.net" },
  { name: "qBittorrent", category: "效率与生活", description: "无广告的 BT 下载工具，下课程资源和系统镜像", tags: ["下载", "BT", "资源"], platforms: ["Windows", "macOS", "Linux"], license: "GPL-3.0", url: "https://www.qbittorrent.org" },
  { name: "PowerToys", category: "效率与生活", description: "微软官方小工具集，分屏、批量改名、取色都方便", tags: ["效率工具", "分屏", "批量改名", "Windows"], platforms: ["Windows"], license: "MIT", url: "https://learn.microsoft.com/windows/powertoys" }
];
