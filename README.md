# Benny Skills · 一稿多用

**写一次，做成 3:4 图文卡片、公众号文章和短视频字幕。** 发布前，用原稿核对数字有没有被改错。

[**打开在线工作台 →**](https://isbenny.github.io/benny-skills/)　·　[下载离线版](https://github.com/isbenny/benny-skills/archive/refs/heads/main.zip)　·　[English](README.en.md)　·　[反馈问题](https://github.com/isbenny/benny-skills/issues/new)

<p align="center"><img src="examples/pixel.png" width="32%" alt="像素暮色样图"> <img src="examples/ink.png" width="32%" alt="青墨山水样图"> <img src="examples/sun.png" width="32%" alt="落日海报样图"></p>

同一篇[经营笔记](examples/stock.md)，三种实际渲染效果。浏览器本地运行，稿件不上传，无需 API 密钥。打开即有示例，关闭前请导出，页面不保存草稿。

## 试一次真实的改稿错误

1. 先看[多仓补货试算](https://isbenny.github.io/awesome-workbuddy/cases/parts/)。虚构样例中，汇总只差 38 件，逐项却要补 45 件。
2. 打开[工作台](https://isbenny.github.io/benny-skills/)，试试「下一张」和「落日海报」。下载单张 PNG 或整组 SVG 压缩包。
3. 切换到「数字核对」，把[故意写错的稿子](examples/rewrite.md)粘进改写栏。会看到 54 件新增、45 件遗漏，以及对应行号。

## 给 Agent 安装

在项目目录运行，选择需要的技能。脚本需要 Node.js 18 或更高版本，无运行时第三方依赖。

```sh
npx skills add isbenny/benny-skills
```

| 技能 | 可以这样提要求 | 结果 |
| --- | --- | --- |
| [benny-cards](skills/benny-cards) | 把这份笔记按章节做成像素风图文卡片，保留数字单位 | 1080 × 1440 SVG，网页可另存 PNG |
| [benny-wechat](skills/benny-wechat) | 把周报排成青墨色公众号草稿，保留小标题和引用 | [内联 HTML](examples/article.html) |
| [benny-captions](skills/benny-captions) | 把口播稿按每秒 4 字切分，标出估算时间 | [SRT 字幕](examples/stock.srt) |
| [benny-numbers](skills/benny-numbers) | 对比两版稿的百分比和金额，告诉我哪些行需要复核 | 新增、遗漏和行号 |

## 离线使用与测试

解压后双击 `index.html` 可离线使用，浏览器限制剪贴板时可下载 HTML。也可在仓库根目录直接运行脚本。

```sh
node skills/benny-cards/scripts/cards.js examples/stock.md out/cards pixel
node skills/benny-wechat/scripts/wechat.js examples/stock.md ink > out/post.html
node skills/benny-captions/scripts/captions.js examples/stock.md 4 > out/voice.srt
node --test test.js
node skills/benny-numbers/scripts/numbers.js examples/stock.md examples/rewrite.md
```

最后一条发现差异时返回退出码 2。卡片命令不会覆盖已有同名文件。样图以 540 像素宽展示，字体随设备变化。

## 使用边界

- 网页按标题和段落排版，支持常用 Markdown 子集。卡片最多 80 张，长文请分批。没有自动发布或读取账号的功能。
- 字幕根据字数估算时间，录音停顿需手动校准。公众号编辑器可能改变部分样式。
- 校对比较常见阿拉伯数字和单位的集合，不核实事实。两家店销量对调、否定词变化或中文数字仍要人工复核。

[MIT](LICENSE) · [Benny](https://github.com/isbenny) · [Awesome WorkBuddy](https://github.com/isbenny/awesome-workbuddy)
