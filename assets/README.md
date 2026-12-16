# 图片素材

`visual/` 保存原尺寸 WebP，按用途分目录。人物在 `portraits/`，朝局事件在 `events/`，心思牌在 `thoughts/`。同一张图的改稿加 `-v2`、`-v3` 等后缀。查看[人物改稿对照](../docs/visual-review.md)。

## 游戏用图

`npm run dev` 和 `npm run build` 都会通过 [prepare-art.js](../scripts/prepare-art.js) 从图录里的推荐版生成 `game/`。这个目录是本地缓存，不提交。打包和运行游戏只需要仓库中的 WebP。

- 人物小像宽 264 像素。打开人物志后，浏览器按显示尺寸和屏幕密度决定是否加载当前人物的 608 像素大图。
- 朝局事件宽 824 像素，任务图宽 360 像素。透明图标缩到 64 像素，仍保留透明背景。
- 旧稿只用于图录对照。单独打开 [visual-gallery.html](../docs/visual-gallery.html) 可查看原尺寸图和提示词。

## 换图

1. 把新版本放进 `visual/` 对应目录，保留原稿。用英文或拼音命名。
2. 在 [visual-assets.json](../docs/visual-assets.json) 更新 `preferred` 的文件信息和提示词，同步 CSV、图录、总览和静态样张。首版放在 `original`，中间稿放在 `alternates`。
3. 在 [art.js](../src/ui/art.js) 登记对应的 `assets/game/` 路径。重启开发服务器，检查座位小像、人物志和手机端的显示。
4. 运行 `npm test` 检查文件、校验值和各处引用，再用 `npm run build` 验证打包。
