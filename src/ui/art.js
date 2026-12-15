// 美术素材：按游戏里的中文名找图片。只放 docs/visual-assets.json 里的推荐版。
// 每个路径都要写成完整的 new URL('...', import.meta.url)，Vite 才认得出来并打包；
// 不要改成拼字符串的小函数，那样打包后图片会丢。只会带上这里列出的图片。

// 人物胸像
export const FACE = {
  海瑞: new URL('../../assets/visual/portraits/hai-rui.webp', import.meta.url).href,
  高拱: new URL('../../assets/visual/portraits/gao-gong.webp', import.meta.url).href,
  张居正: new URL('../../assets/visual/portraits/zhang-juzheng.webp', import.meta.url).href,
  徐阶: new URL('../../assets/visual/portraits/xu-jie.webp', import.meta.url).href,
  严嵩: new URL('../../assets/visual/portraits/yan-song.webp', import.meta.url).href,
  严世蕃: new URL('../../assets/visual/portraits/yan-shifan.webp', import.meta.url).href,
  胡宗宪: new URL('../../assets/visual/portraits/hu-zongxian-v2.webp', import.meta.url).href,
  吕芳: new URL('../../assets/visual/portraits/lyu-fang.webp', import.meta.url).href,
  杨金水: new URL('../../assets/visual/portraits/yang-jinshui.webp', import.meta.url).href,
  沈一石: new URL('../../assets/visual/portraits/shen-yishi.webp', import.meta.url).href,
  郑泌昌: new URL('../../assets/visual/portraits/zheng-michang.webp', import.meta.url).href,
  何茂才: new URL('../../assets/visual/portraits/he-maocai.webp', import.meta.url).href,
  朱七: new URL('../../assets/visual/portraits/zhu-qi-v2.webp', import.meta.url).href,
  齐大柱: new URL('../../assets/visual/portraits/qi-dazhu.webp', import.meta.url).href,
  芸娘: new URL('../../assets/visual/portraits/yun-niang.webp', import.meta.url).href,
  赵贞吉: new URL('../../assets/visual/portraits/zhao-zhenji.webp', import.meta.url).href,
  李玉湖: new URL('../../assets/visual/portraits/li-yuhu-v2.webp', import.meta.url).href,
  嘉靖: new URL('../../assets/visual/portraits/jiajing.webp', import.meta.url).href,
};

// 朝局事件
export const EVENT = {
  改稻为桑: new URL('../../assets/visual/events/mulberry.webp', import.meta.url).href,
  毁堤淹田: new URL('../../assets/visual/events/flooded-fields-v2.webp', import.meta.url).href,
  倭寇犯境: new URL('../../assets/visual/events/coastal-alarm.webp', import.meta.url).href,
  修宫观: new URL('../../assets/visual/events/temple.webp', import.meta.url).href,
  献祥瑞: new URL('../../assets/visual/events/omen.webp', import.meta.url).href,
  北边告急: new URL('../../assets/visual/events/northern-alarm.webp', import.meta.url).href,
  天降瑞雪: new URL('../../assets/visual/events/first-snow.webp', import.meta.url).href,
  百官行述: new URL('../../assets/visual/events/official-records.webp', import.meta.url).href,
  开海禁: new URL('../../assets/visual/events/maritime-trade.webp', import.meta.url).href,
  宗室请禄: new URL('../../assets/visual/events/stipends-v2.webp', import.meta.url).href,
  宫中失火: new URL('../../assets/visual/events/palace-fire.webp', import.meta.url).href,
  科场舞弊: new URL('../../assets/visual/events/exams-v2.webp', import.meta.url).href,
  黄河决口: new URL('../../assets/visual/events/yellow-river.webp', import.meta.url).href,
  边将请饷: new URL('../../assets/visual/events/frontier-pay.webp', import.meta.url).href,
  京畿大旱: new URL('../../assets/visual/events/drought.webp', import.meta.url).href,
};

// 心思牌正面
export const THOUGHT = {
  国库空: new URL('../../assets/visual/thoughts/treasury.webp', import.meta.url).href,
  求长生: new URL('../../assets/visual/thoughts/longevity.webp', import.meta.url).href,
  好面子: new URL('../../assets/visual/thoughts/face.webp', import.meta.url).href,
  求安稳: new URL('../../assets/visual/thoughts/stability.webp', import.meta.url).href,
  防边患: new URL('../../assets/visual/thoughts/border.webp', import.meta.url).href,
  疑心重: new URL('../../assets/visual/thoughts/suspicion.webp', import.meta.url).href,
  恶贪墨: new URL('../../assets/visual/thoughts/corruption-v2.webp', import.meta.url).href,
  守祖制: new URL('../../assets/visual/thoughts/precedent.webp', import.meta.url).href,
};

// 阵营任务
export const TASK = {
  把持内阁: new URL('../../assets/visual/tasks/cabinet.webp', import.meta.url).href,
  执掌钱粮: new URL('../../assets/visual/tasks/granary.webp', import.meta.url).href,
  耳目天下: new URL('../../assets/visual/tasks/dispatch.webp', import.meta.url).href,
  广开财路: new URL('../../assets/visual/tasks/trade.webp', import.meta.url).href,
  充盈国库: new URL('../../assets/visual/tasks/contribution.webp', import.meta.url).href,
  两袖清风: new URL('../../assets/visual/tasks/salary.webp', import.meta.url).href,
};

// 下面都是透明底的黑色小图标
export const ICON = {
  // 官职
  内阁首辅: new URL('../../assets/visual/offices/cabinet-v2.webp', import.meta.url).href,
  户部尚书: new URL('../../assets/visual/offices/revenue-v2.webp', import.meta.url).href,
  吏部尚书: new URL('../../assets/visual/offices/personnel-v2.webp', import.meta.url).href,
  都察院: new URL('../../assets/visual/offices/censorate-v2.webp', import.meta.url).href,
  司礼监掌印: new URL('../../assets/visual/offices/seal-keeper-v3.webp', import.meta.url).href,
  浙江巡抚: new URL('../../assets/visual/offices/zhejiang-v2.webp', import.meta.url).href,
  江南织造总管: new URL('../../assets/visual/offices/weaving-v2.webp', import.meta.url).href,
  锦衣卫: new URL('../../assets/visual/offices/guard-v2.webp', import.meta.url).href,
  // 动作
  收钱: new URL('../../assets/visual/actions/receive-v2.webp', import.meta.url).href,
  上疏: new URL('../../assets/visual/actions/memorial-v2.webp', import.meta.url).href,
  查账: new URL('../../assets/visual/actions/audit-v2.webp', import.meta.url).href,
  弹劾: new URL('../../assets/visual/actions/impeach-v2.webp', import.meta.url).href,
  捐输: new URL('../../assets/visual/actions/donate-v2.webp', import.meta.url).href,
  密奏: new URL('../../assets/visual/actions/secret-v2.webp', import.meta.url).href,
  技能: new URL('../../assets/visual/actions/skill-v2.webp', import.meta.url).href,
  // 主动技能
  隐忍: new URL('../../assets/visual/skills/patience.webp', import.meta.url).href,
  揣摩: new URL('../../assets/visual/skills/insight.webp', import.meta.url).href,
  庇护: new URL('../../assets/visual/skills/shelter.webp', import.meta.url).href,
  知音: new URL('../../assets/visual/skills/harmony.webp', import.meta.url).href,
  营救: new URL('../../assets/visual/skills/restore.webp', import.meta.url).href,
  // 资源、阵营、状态
  声望: new URL('../../assets/visual/resources/fame-v2.webp', import.meta.url).href,
  财富: new URL('../../assets/visual/resources/wealth.webp', import.meta.url).href,
  严党: new URL('../../assets/visual/factions/yan.webp', import.meta.url).href,
  清流: new URL('../../assets/visual/factions/qing.webp', import.meta.url).href,
  当前回合: new URL('../../assets/visual/status/turn.webp', import.meta.url).href,
  受赏: new URL('../../assets/visual/status/reward.webp', import.meta.url).href,
  受罚: new URL('../../assets/visual/status/penalty.webp', import.meta.url).href,
  无事: new URL('../../assets/visual/status/neutral.webp', import.meta.url).href,
};

// 牌桌、牌背、边角
export const TABLE = new URL('../../assets/visual/table/table.webp', import.meta.url).href;
export const BACK = new URL('../../assets/visual/table/hidden.webp', import.meta.url).href;
export const CORNER = new URL('../../assets/visual/table/corner.webp', import.meta.url).href;

// 小图标的 img 标签。装饰用，alt 留空，旁边一定有文字。
export const ico = (k, cls) => ICON[k] ? '<img class="ic' + (cls ? ' ' + cls : '') + '" src="' + ICON[k] + '" alt="" aria-hidden="true">' : '';
