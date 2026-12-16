# ming-1566

根据《大明王朝1566》设计的网页卡牌游戏。玩家扮演一名明朝官员，和五个电脑玩家分成严党和清流两方，靠收钱、上疏、查账、弹劾、捐输和密奏争夺声望，同时揣摩嘉靖隐藏的心思。

点人物头像或顶栏的「人物志」可以查看 18 幅画像和人物技能。手机上点对手的小卡看详情，轮到你时在屏幕底部选择动作。右上角可以切换纸色和夜色。查看[人物改稿和游戏截图](docs/visual-review.md)。

## 在线试玩

设置好 GitHub Pages 以后，每次 main 分支更新，网页会自动重新生成，地址是：

https://sw3550.github.io/Ming1566/

## 在自己电脑上运行

1. 安装 [Node.js](https://nodejs.org/)（选 LTS 版本）。
2. 把这个 repo 下载到电脑上，在文件夹里打开终端。
3. 第一次运行前用 `npm ci` 安装依赖。开发和打包时会自动生成小尺寸插图。
4. 本地预览：`npm run dev`，然后打开终端里显示的网址。改了代码，网页会自动刷新。
5. 跑模拟测试：`npm test`。会让电脑自己打 300 局，检查规则有没有出错，并打印胜率、平均轮数、技能触发次数。随后检查美术清单、图片和游戏用图是否一致。

## 文件结构

```
index.html          网页骨架
src/
  main.js           入口，把界面接到规则上
  data/             纯数据，改数值和文字只需要改这里
    config.js       所有数值（目标分、俸禄、孝敬、弹劾惩罚……）
    characters.js   17 个人物和技能说明
    xinsi.js        8 张心思牌
    events.js       15 个朝局事件，以及每张心思对每个主张的态度
    offices.js      8 个官职
    tasks.js        阵营秘密任务
  engine/           规则和结算，不碰网页
    state.js        整局共用的状态
    game.js         开局、轮流行动、轮末结算、胜负
    actions.js      每个动作怎么结算、技能效果
    infer.js        根据上疏结果推测嘉靖心思
    helpers.js      小工具
  ai/
    ai.js           电脑玩家怎么选动作
  ui/               界面
    render.js       把状态画到网页上
    human.js        真人玩家的动作按钮
    dom.js          弹窗、提示条、新手提示
    art.js          按中文名找美术图（人物、事件、心思牌、图标）
    roster.js       人物志，展示公开的人物资料
    style.css       样式
assets/visual/      美术图（WebP），清单见 docs/visual-assets.json
scripts/
  prepare-art.js    从推荐版生成游戏用图
tests/
  art.js            校验美术文件和引用
  simulate.js       自动对局模拟
docs/               设计文档
```

## 想改什么，去哪里改

- 调数值：`src/data/config.js`
- 改人物、心思、事件、官职的文字：`src/data/` 里对应的文件
- 改技能效果：在 `src/engine/` 里搜人物名
- 让电脑玩家更爱弹劾或更会猜心思：`src/ai/ai.js`
- 改界面和图形：`src/ui/render.js` 和 `src/ui/style.css`
- 换图或加图：按[素材说明](assets/README.md)更新原图、图录和 `src/ui/art.js`

改完规则后跑一次 `npm test`，确认没有报错，胜率和平均轮数也没有变得离谱。

## 一起改的规矩

1. 不直接改 main。每次改动新建一个分支，比如 `ui-card-art`、`fix-impeach`。
2. 改完推上去，在 GitHub 上开一个 Pull Request，写清楚改了什么、为什么改。
3. 至少一个人看过再点 Merge。
4. 规则有变化，同时更新 `docs/` 里的设计文档。
