# 图片素材

游戏里用的图都在 `visual/` 下，按类别分文件夹（portraits 人物、events 朝局事件、thoughts 心思牌、offices 官职、actions 动作……）。文件名用英文或拼音，格式用 WebP。

- 每张图的用途、推荐版和生成提示词见 `docs/visual-assets.json`，网页版图录是 `docs/visual-gallery.html`。
- 带 `-v2`、`-v3` 的是修改稿，游戏只用推荐版。
- 游戏代码通过 `src/ui/art.js` 按中文名找图。新加一张图，要在那里登记，否则打包时不会带上。
