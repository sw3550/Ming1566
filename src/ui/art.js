// 游戏插图由 scripts/prepare-art.js 从图录推荐版生成，按中文名取图。
// 这里用静态 URL，让 Vite 能在打包时找到每张图。人物志的大图由 roster.js 按需加载。

// 人物胸像
export const FACE = {
  海瑞: new URL('../../assets/game/portraits/hai-rui.webp', import.meta.url).href,
  高拱: new URL('../../assets/game/portraits/gao-gong.webp', import.meta.url).href,
  张居正: new URL('../../assets/game/portraits/zhang-juzheng-v2.webp', import.meta.url).href,
  徐阶: new URL('../../assets/game/portraits/xu-jie.webp', import.meta.url).href,
  严嵩: new URL('../../assets/game/portraits/yan-song.webp', import.meta.url).href,
  严世蕃: new URL('../../assets/game/portraits/yan-shifan.webp', import.meta.url).href,
  胡宗宪: new URL('../../assets/game/portraits/hu-zongxian-v3.webp', import.meta.url).href,
  吕芳: new URL('../../assets/game/portraits/lyu-fang-v2.webp', import.meta.url).href,
  杨金水: new URL('../../assets/game/portraits/yang-jinshui-v2.webp', import.meta.url).href,
  沈一石: new URL('../../assets/game/portraits/shen-yishi-v2.webp', import.meta.url).href,
  郑泌昌: new URL('../../assets/game/portraits/zheng-michang.webp', import.meta.url).href,
  何茂才: new URL('../../assets/game/portraits/he-maocai.webp', import.meta.url).href,
  朱七: new URL('../../assets/game/portraits/zhu-qi-v3.webp', import.meta.url).href,
  齐大柱: new URL('../../assets/game/portraits/qi-dazhu-v2.webp', import.meta.url).href,
  芸娘: new URL('../../assets/game/portraits/yun-niang-v2.webp', import.meta.url).href,
  赵贞吉: new URL('../../assets/game/portraits/zhao-zhenji-v2.webp', import.meta.url).href,
  李玉湖: new URL('../../assets/game/portraits/li-yuhu-v3.webp', import.meta.url).href,
  嘉靖: new URL('../../assets/game/portraits/jiajing-v2.webp', import.meta.url).href,
};

// 朝局事件
export const EVENT = {
  改稻为桑: new URL('../../assets/game/events/mulberry.webp', import.meta.url).href,
  毁堤淹田: new URL('../../assets/game/events/flooded-fields-v2.webp', import.meta.url).href,
  倭寇犯境: new URL('../../assets/game/events/coastal-alarm.webp', import.meta.url).href,
  修宫观: new URL('../../assets/game/events/temple.webp', import.meta.url).href,
  献祥瑞: new URL('../../assets/game/events/omen.webp', import.meta.url).href,
  北边告急: new URL('../../assets/game/events/northern-alarm.webp', import.meta.url).href,
  天降瑞雪: new URL('../../assets/game/events/first-snow.webp', import.meta.url).href,
  百官行述: new URL('../../assets/game/events/official-records.webp', import.meta.url).href,
  开海禁: new URL('../../assets/game/events/maritime-trade.webp', import.meta.url).href,
  宗室请禄: new URL('../../assets/game/events/stipends-v2.webp', import.meta.url).href,
  宫中失火: new URL('../../assets/game/events/palace-fire.webp', import.meta.url).href,
  科场舞弊: new URL('../../assets/game/events/exams-v2.webp', import.meta.url).href,
  黄河决口: new URL('../../assets/game/events/yellow-river.webp', import.meta.url).href,
  边将请饷: new URL('../../assets/game/events/frontier-pay.webp', import.meta.url).href,
  京畿大旱: new URL('../../assets/game/events/drought.webp', import.meta.url).href,
};

// 心思牌正面
export const THOUGHT = {
  国库空: new URL('../../assets/game/thoughts/treasury.webp', import.meta.url).href,
  求长生: new URL('../../assets/game/thoughts/longevity.webp', import.meta.url).href,
  好面子: new URL('../../assets/game/thoughts/face.webp', import.meta.url).href,
  求安稳: new URL('../../assets/game/thoughts/stability.webp', import.meta.url).href,
  防边患: new URL('../../assets/game/thoughts/border.webp', import.meta.url).href,
  疑心重: new URL('../../assets/game/thoughts/suspicion.webp', import.meta.url).href,
  恶贪墨: new URL('../../assets/game/thoughts/corruption-v2.webp', import.meta.url).href,
  守祖制: new URL('../../assets/game/thoughts/precedent.webp', import.meta.url).href,
};

// 阵营任务
export const TASK = {
  把持内阁: new URL('../../assets/game/tasks/cabinet.webp', import.meta.url).href,
  执掌钱粮: new URL('../../assets/game/tasks/granary.webp', import.meta.url).href,
  耳目天下: new URL('../../assets/game/tasks/dispatch.webp', import.meta.url).href,
  广开财路: new URL('../../assets/game/tasks/trade.webp', import.meta.url).href,
  充盈国库: new URL('../../assets/game/tasks/contribution.webp', import.meta.url).href,
  两袖清风: new URL('../../assets/game/tasks/salary.webp', import.meta.url).href,
};

// 下面都是透明底的黑色小图标
export const ICON = {
  // 官职
  内阁首辅: new URL('../../assets/game/offices/cabinet-v2.webp', import.meta.url).href,
  户部尚书: new URL('../../assets/game/offices/revenue-v2.webp', import.meta.url).href,
  吏部尚书: new URL('../../assets/game/offices/personnel-v2.webp', import.meta.url).href,
  都察院: new URL('../../assets/game/offices/censorate-v2.webp', import.meta.url).href,
  司礼监掌印: new URL('../../assets/game/offices/seal-keeper-v3.webp', import.meta.url).href,
  浙江巡抚: new URL('../../assets/game/offices/zhejiang-v2.webp', import.meta.url).href,
  江南织造总管: new URL('../../assets/game/offices/weaving-v2.webp', import.meta.url).href,
  锦衣卫: new URL('../../assets/game/offices/guard-v2.webp', import.meta.url).href,
  // 动作
  收钱: new URL('../../assets/game/actions/receive-v2.webp', import.meta.url).href,
  上疏: new URL('../../assets/game/actions/memorial-v2.webp', import.meta.url).href,
  查账: new URL('../../assets/game/actions/audit-v2.webp', import.meta.url).href,
  弹劾: new URL('../../assets/game/actions/impeach-v2.webp', import.meta.url).href,
  捐输: new URL('../../assets/game/actions/donate-v2.webp', import.meta.url).href,
  密奏: new URL('../../assets/game/actions/secret-v2.webp', import.meta.url).href,
  技能: new URL('../../assets/game/actions/skill-v2.webp', import.meta.url).href,
  领俸禄: new URL('../../assets/game/actions/salary-v2.webp', import.meta.url).href,
  收孝敬: new URL('../../assets/game/actions/gift-v2.webp', import.meta.url).href,
  买官: new URL('../../assets/game/actions/buy-office-v2.webp', import.meta.url).href,
  // 主动技能
  隐忍: new URL('../../assets/game/skills/patience.webp', import.meta.url).href,
  揣摩: new URL('../../assets/game/skills/insight.webp', import.meta.url).href,
  庇护: new URL('../../assets/game/skills/shelter.webp', import.meta.url).href,
  知音: new URL('../../assets/game/skills/harmony.webp', import.meta.url).href,
  营救: new URL('../../assets/game/skills/restore.webp', import.meta.url).href,
  // 资源、阵营、状态
  声望: new URL('../../assets/game/resources/fame-v2.webp', import.meta.url).href,
  财富: new URL('../../assets/game/resources/wealth.webp', import.meta.url).href,
  严党: new URL('../../assets/game/factions/yan.webp', import.meta.url).href,
  清流: new URL('../../assets/game/factions/qing.webp', import.meta.url).href,
  当前回合: new URL('../../assets/game/status/turn.webp', import.meta.url).href,
  受赏: new URL('../../assets/game/status/reward.webp', import.meta.url).href,
  受罚: new URL('../../assets/game/status/penalty.webp', import.meta.url).href,
  无事: new URL('../../assets/game/status/neutral.webp', import.meta.url).href,
};

// 牌桌、牌背、边角
export const TABLE = new URL('../../assets/game/table/table.webp', import.meta.url).href;
export const BACK = new URL('../../assets/game/table/hidden.webp', import.meta.url).href;
export const CORNER = new URL('../../assets/game/table/corner.webp', import.meta.url).href;

// 小图标的 img 标签。装饰用，alt 留空，旁边一定有文字。
export const ico = (k, cls) => ICON[k] ? '<img class="ic' + (cls ? ' ' + cls : '') + '" src="' + ICON[k] + '" alt="" aria-hidden="true">' : '';
