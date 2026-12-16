# 人物改稿与游戏画面

[PR #3](https://github.com/sw3550/Ming1566/pull/3) 里有 11 条人物意见。下表左列是评审前游戏采用的版本（`fbd4ff9`），右列是现在的版本。点开图片可看大图。

| 人物 | 原来 | 现在 | 改动 |
| --- | :---: | :---: | --- |
| 嘉靖 | <img src="../assets/visual/portraits/jiajing.webp" width="108" alt="嘉靖旧稿"> | <img src="../assets/visual/portraits/jiajing-v2.webp" width="108" alt="嘉靖改稿"> | 用冠饰、龙袍和端坐的姿态，让小像也能一眼认出皇帝。 |
| 吕芳 | <img src="../assets/visual/portraits/lyu-fang.webp" width="108" alt="吕芳旧稿"> | <img src="../assets/visual/portraits/lyu-fang-v2.webp" width="108" alt="吕芳改稿"> | 改穿红色内官服，用较繁的花纹和稳重神情区分吕芳与杨金水。 |
| 杨金水 | <img src="../assets/visual/portraits/yang-jinshui.webp" width="108" alt="杨金水旧稿"> | <img src="../assets/visual/portraits/yang-jinshui-v2.webp" width="108" alt="杨金水改稿"> | 与吕芳同穿红色内官服，衣纹更简，神情更警觉。 |
| 胡宗宪 | <img src="../assets/visual/portraits/hu-zongxian-v2.webp" width="108" alt="胡宗宪旧稿"> | <img src="../assets/visual/portraits/hu-zongxian-v3.webp" width="108" alt="胡宗宪改稿"> | 保留侧望和短髯，换上盔甲，突出领兵时的形象。 |
| 朱七 | <img src="../assets/visual/portraits/zhu-qi-v2.webp" width="108" alt="朱七旧稿"> | <img src="../assets/visual/portraits/zhu-qi-v3.webp" width="108" alt="朱七改稿"> | 与齐大柱同用锦衣卫装束，以回望的角度和窄颏区分两人。 |
| 齐大柱 | <img src="../assets/visual/portraits/qi-dazhu.webp" width="108" alt="齐大柱旧稿"> | <img src="../assets/visual/portraits/qi-dazhu-v2.webp" width="108" alt="齐大柱改稿"> | 收起散发，修整面须，换上与朱七呼应的锦衣卫装束。 |
| 李玉湖 | <img src="../assets/visual/portraits/li-yuhu-v2.webp" width="108" alt="李玉湖旧稿"> | <img src="../assets/visual/portraits/li-yuhu-v3.webp" width="108" alt="李玉湖改稿"> | 按平民女子重新塑造李玉湖，衣着简朴，发饰从简。 |
| 芸娘 | <img src="../assets/visual/portraits/yun-niang.webp" width="108" alt="芸娘旧稿"> | <img src="../assets/visual/portraits/yun-niang-v2.webp" width="108" alt="芸娘改稿"> | 让抚琴姿态呼应“知音”，保留面容、双手和琴弦。 |
| 沈一石 | <img src="../assets/visual/portraits/shen-yishi.webp" width="108" alt="沈一石旧稿"> | <img src="../assets/visual/portraits/shen-yishi-v2.webp" width="108" alt="沈一石改稿"> | 用精细的绸料表现家资，用方巾和折扇表现儒商气质。 |
| 张居正 | <img src="../assets/visual/portraits/zhang-juzheng.webp" width="108" alt="张居正旧稿"> | <img src="../assets/visual/portraits/zhang-juzheng-v2.webp" width="108" alt="张居正改稿"> | 保留长髯和官帽，提亮眼神，眉峰和下颏更利落。 |
| 赵贞吉 | <img src="../assets/visual/portraits/zhao-zhenji.webp" width="108" alt="赵贞吉旧稿"> | <img src="../assets/visual/portraits/zhao-zhenji-v2.webp" width="108" alt="赵贞吉改稿"> | 缩短灰白长须，减轻眼角与面颊的皱纹，使年龄感与胡宗宪相近。 |

服饰帮助辨认人物。玩家的阵营和官职每局另定，不能从画像推断。飞鱼纹参考了[故宫博物院的纹样研究](https://www.dpm.org.cn/Uploads/File/2024/03/06/u65e7e57e4b9ba.pdf#page=17)。画像是游戏创作。

## 同一局的三种视图

张居正行动时，桌上可以看见其他五人的声望、官职和公开行动。自己的任务和财富在右侧。手机上点对手的小像展开详情，轮到自己时可以直接用底部的动作栏。

![纸色牌桌，朝局事件为改稻为桑](game-board.webp)

| 人物志 | 手机夜色 |
| :---: | :---: |
| <img src="game-roster.webp" width="610" alt="人物志中的芸娘和其余十七人"> | <img src="game-mobile.webp" width="188" alt="手机上的夜色牌桌和动作栏"> |

点顶栏的「人物志」或牌桌上的大头像，随时可以看嘉靖和 17 名可扮演人物。人物志只列公开资料，局中的私密信息仍在自己的面板里。

## 查阅原图和提示词

- [整套选图](visual-atlas.webp)收录 81 项素材。[文件清单](visual-assets.csv)列出各版图片，[生成记录](visual-assets.json)保留推荐版、旧稿、生成提示词和校验值。
- 下载仓库后直接打开 [visual-gallery.html](visual-gallery.html)，选择「看改版」可并排查看首版和改稿。胡宗宪、朱七、李玉湖还能在「中间稿」里看到评审前的第二版。
- [visual-table.html](visual-table.html) 是早期的静态排版样张。上面三张截图来自可以实际游玩的版本，运行方法见[项目说明](../README.md)。
