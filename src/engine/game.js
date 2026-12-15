// 一局游戏的流程：开局、每轮轮流行动、轮末结算、阵营任务、胜负。
import { S, hooks, sleep, shuffle } from './state.js';
import { CFG } from '../data/config.js';
import { XS } from '../data/xinsi.js';
import { OFF } from '../data/offices.js';
import { CH } from '../data/characters.js';
import { EV } from '../data/events.js';
import { TASKS } from '../data/tasks.js';
import { nm, isC, others, log, big, stat, note, askP, nmK, rdK } from './helpers.js';
import { base, stance } from './infer.js';
import { aiTurn } from '../ai/ai.js';
import { aiDecl, declareAll, relate } from './declare.js';

export const FACS = ['严党', '清流'];

// 开新局。返回一个 Promise，这局结束时给出结果。
export function newGame() {
  S.gameId++;
  const chars = shuffle(CH).slice(0, CFG.n);
  const facs = shuffle(['严党', '严党', '严党', '清流', '清流', '清流']);
  const offs = shuffle(Object.keys(OFF));
  const hi = S.AUTO ? -1 : Math.floor(Math.random() * CFG.n); // 真人玩家坐哪个位置
  const ts = shuffle(TASKS);
  const G = S.G = {
    id: S.gameId, round: 0, over: false, ps: [], pool: offs.slice(),
    task: { 严党: ts[0], 清流: ts[1] },
    tk: {
      严党: { don: 0, sal: 0, win: 0, streak: 0, unity: false, done: false },
      清流: { don: 0, sal: 0, win: 0, streak: 0, unity: false, done: false },
    },
    firstMz: null,
    // 嘉靖这局的两张心思，各带随机的理解编号
    xs: shuffle(XS.map(x => x.k)).slice(0, 2).map(k => k + (Math.random() < .5 ? 1 : 2)),
    deck: shuffle(EV), ev: null, evid: [], mode: S.mode, tick: 0, stats: {}, tanmo: false,
    bonus: { 严党: 0, 清流: 0 }, mzOk: 0, claims: [], log: [], notes: [], hist: [],
    turn: null, pend: null,
  };
  chars.forEach((c, i) => G.ps.push({
    id: i, c, fac: facs[i], human: i === hi, w: CFG.startW, f: CFG.startF, off: null, lostImp: false,
    bribed: false, bribeR: 0, stamp: 0, earned: false, memo: null, prot: false, dbl: false, used: {},
    hit: false, f0: CFG.startF, forget: new Set(), checked: new Map(),
    know: { peek: [], fac: {}, truth: {} }, sus: {}, dadj: {}, decl: null, dchg: 0, act: '',
  }));
  G.me = G.ps.find(p => p.human) || null;
  G.ps.forEach(p => { p.know.fac[p.id] = p.fac; });
  hooks.renderStatic(); hooks.render(); hooks.renderLog();
  return run(S.gameId);
}

async function run(id) {
  const G = S.G;
  while (!G.over) {
    if (id !== S.gameId) return null;
    G.round++; G.ev = G.deck[G.round - 1];
    G.ps.forEach(p => { p.memo = null; p.prot = false; p.f0 = p.f; p.act = ''; if (p.off === '户部尚书') p.w += 1; });
    log('第 ' + G.round + ' 轮　' + G.ev.k, 'r'); hooks.render();
    if (G.round === 1) {
      if (G.me) await openingTips();
      await openingDecl();
    }

    // 每轮从不同的人开始
    const st = (G.round - 1) % CFG.n, order = G.ps.slice(st).concat(G.ps.slice(0, st));
    for (const p of order) {
      if (id !== S.gameId) return null;
      G.turn = p; hooks.render();
      G.tick++; p.stamp = G.tick; p.bribed = false; p.earned = false; p.hit = false;
      const n = p.dbl ? 2 : 1; p.dbl = false;
      for (let i = 0; i < n; i++) {
        if (p.human) await hooks.humanTurn(p, n === 1);
        else { await sleep(S.speed); await aiTurn(p, n === 1); }
        if (id !== S.gameId) return null;
        hooks.render();
      }
    }
    G.turn = null; await sleep(S.speed);
    if (id !== S.gameId) return null;
    await settle();
  }
  return G.result;
}

async function openingTips() {
  const G = S.G, me = G.me, T = G.task[me.fac];
  await hooks.tip('start', '开局', '你扮演' + me.c.k + '，属于' + me.fac + '。六人中三人是严党，三人是清流，你不知道别人属于哪一方。两个阵营的声望加在一起比，先到 ' + CFG.target + ' 的一方获胜，最多打 ' + CFG.maxRounds + ' 轮。' + (me.c.t === '触发' ? '你的技能' + me.c.s + '会在条件满足时自动生效。' + me.c.d + '。' : ''));
  await hooks.tip('decl', '宣称阵营', '开局每人都要公开宣称自己的阵营，可以说谎，说谎没有惩罚。电脑大约每三人里有一人说谎。把大家的宣称和他们之后护谁、打谁对照着看，慢慢就能分出谁是哪一方。');
  await hooks.tip('task', '阵营任务', '你们阵营有一个秘密任务，' + T.k + '。' + T.d + '。完成后阵营加 ' + CFG.taskGain + ' 分。只有本阵营知道任务内容，任务进度显示在你的面板上。');
  await hooks.tip('xinsi', '嘉靖的心思', '嘉靖这局心里有两张心思牌，没人知道是哪两张。每轮会翻开一个朝局事件。上疏时选甲或乙，顺着他的心思受赏，逆着受罚。上疏要先押 1 声望，主张到轮末才揭晓。');
}

// 开局宣称：电脑按概率说谎，真人自己选
async function openingDecl() {
  const G = S.G;
  G.ps.forEach(p => { if (!p.human) p.decl = aiDecl(p); });
  if (G.me) {
    const me = G.me, o = me.fac === '严党' ? '清流' : '严党';
    G.me.decl = await hooks.ask('宣称阵营', '开局每个人都要公开说自己是哪一方。你可以说真话，也可以说谎。之后轮到你时可以随时免费改口，改口会写进朝报。', [
      { l: '宣称' + me.fac + '（真话）', v: me.fac },
      { l: '宣称' + o + '（说谎）', v: o },
    ]);
  }
  declareAll(); hooks.render();
}

/* ---------- 轮末结算 ---------- */
async function settle() {
  const G = S.G;
  log('轮末结算', 'r');
  if (G.ps.some(p => p.memo)) await hooks.tip('settle', '轮末结算', '上疏的主张在这时揭晓。每个人的赏罚由嘉靖的两张心思决定，系统只说结果，不说原因。看谁选了什么、受赏还是受罚，可以慢慢推出嘉靖这局在意什么。每张心思的两种理解写在页面下方。');

  // 上疏赏罚
  const cnt = { A: 0, B: 0 }; G.ps.forEach(p => { if (p.memo) cnt[p.memo]++; });
  if (G.mode === 'seal' && cnt.A + cnt.B) log('奏疏揭晓：' + G.ps.filter(p => p.memo).map(p => p.c.k + (p.memo === 'A' ? '甲' : '乙')).join('，'));
  for (const p of G.ps) {
    if (!p.memo) continue;
    const b = base(G.xs, G.ev, p.memo), sg = Math.sign(b);
    G.evid.push({ ev: G.ev, c: p.memo, sign: sg, r: G.round });
    const ei = G.evid.length - 1;
    G.ps.forEach(q => { if (!q.human && Math.random() < .3) q.forget.add(ei); }); // 电脑会忘掉一些线索
    G.hist.push({ r: G.round, w: p.c.k, o: G.ev[p.memo], sg });
    { const e = (p.alog || []).slice().reverse().find(x => x.r === G.round && x.t.startsWith('上疏')); if (e) e.t = '上疏' + (p.memo === 'A' ? '甲' : '乙') + (sg > 0 ? ' 赏' : sg < 0 ? ' 罚' : ' 无事'); }

    if (b > 0) {
      G.tk[p.fac].win++;
      let g = b * CFG.memo, n = cnt[p.memo], sh = '';
      if (G.mode === 'follow' && n > 1) { g = Math.max(1, Math.floor(g * 2 / (n + 1))); sh = '（' + n + ' 人同主张，功劳分薄）'; }
      g += (p.off === '内阁首辅' ? 1 : 0);
      p.f += g + CFG.stake;
      log(nm(p) + ' 上疏受赏，收回押注，声望再 +' + g + sh);
      if (isC(p, '高拱')) {
        stat('裕邸旧臣');
        let t;
        if (p.human) t = await askP('裕邸旧臣', '让谁也加 1 声望？', others(p));
        else t = others(p).sort((a, c) => (p.sus[a.id] || 0) - (p.sus[c.id] || 0))[0];
        if (t) { t.f += 1; log(nm(p) + ' 提携 ' + nm(t) + '，声望 +1'); relate(p, t, CFG.sideW); }
      }
    } else if (b < 0) {
      if (isC(p, '胡宗宪')) stat('周旋');
      const l = -b * CFG.memo - (isC(p, '胡宗宪') ? 1 : 0);
      p.f -= l; log(nm(p) + ' 上疏受罚，押注没收，声望再 −' + l);
    } else {
      p.f += CFG.stake; log(nm(p) + ' 上疏留中不发，收回押注');
    }

    if (isC(p, '赵贞吉')) {
      stat('天子门生');
      const ks = G.xs.filter(k => stance(k, G.ev, p.memo) !== 0);
      if (p.human) note(p, '天子门生 ' + (ks.length ? ks.map(k => nmK(k) + (stance(k, G.ev, p.memo) > 0 ? '赞成' : '反对') + '你的主张').join('，') : '两张心思都不在乎此事'));
      else ks.forEach(k => { if (!p.know.peek.includes(k)) p.know.peek.push(k); });
    }
  }

  // 阵营任务进度
  for (const f of FACS) { const m = G.ps.filter(q => q.fac === f); if (m.every(q => q.memo && base(G.xs, G.ev, q.memo) > 0)) G.tk[f].unity = true; }
  for (const f of FACS) { const T = G.task[f], k = G.tk[f]; if (T.o) { const h = G.ps.find(q => q.off === T.o); k.streak = h && h.fac === f ? k.streak + 1 : 0; } }
  await checkTasks();

  // 恶贪墨：罚本轮收孝敬的人
  if (G.xs.some(k => nmK(k) === '恶贪墨')) {
    const bs = G.ps.filter(p => p.bribed && p.bribeR === G.round);
    if (bs.length) G.tanmo = true;
    bs.forEach(p => { p.f -= 1; log(nm(p) + ' 贪墨被察，声望 −1', 'g'); });
  }

  // 制衡
  const tot = totals();
  if (Math.abs(tot.严党 - tot.清流) >= CFG.gap) {
    const lo = tot.严党 < tot.清流 ? '严党' : '清流';
    G.bonus[lo] += CFG.gapBonus; log('圣上有意制衡，落后的一方暗中得了照应');
  }

  const t2 = totals();
  if (t2.严党 >= CFG.target || t2.清流 >= CFG.target || G.round >= CFG.maxRounds) return end(t2);
  hooks.render();
}

/* ---------- 阵营任务 ---------- */
export function taskDone(f) {
  const G = S.G, T = G.task[f], k = G.tk[f];
  if (T.o) return k.streak >= 2;
  if (T.k === '广开财路') return G.ps.filter(q => q.fac === f).reduce((a, q) => a + q.w, 0) >= 15;
  if (T.k === '充盈国库') return k.don >= 3;
  if (T.k === '两袖清风') return k.sal >= 10;
  if (T.k === '圣眷正隆') return G.firstMz === f;
  if (T.k === '揣摩上意') return k.win >= 5;
  if (T.k === '同心上疏') return k.unity;
  return false;
}

export function taskProg(f) {
  const G = S.G, T = G.task[f], k = G.tk[f];
  if (k.done) return '已完成';
  if (T.o) { const h = G.ps.find(q => q.off === T.o); return (h ? h.c.k + '握着' : '在池子里') + '，已连续 ' + k.streak + ' 轮'; }
  if (T.k === '广开财路') return '已知你自己 ' + (G.me ? G.me.w : 0) + ' 财富，队友不明';
  if (T.k === '充盈国库') return '已捐输 ' + k.don + ' / 3';
  if (T.k === '两袖清风') return '已领俸禄 ' + k.sal + ' / 10';
  if (T.k === '揣摩上意') return '已受赏 ' + k.win + ' / 5';
  if (T.k === '圣眷正隆') return G.firstMz ? '已有人抢先' : '还没人猜中';
  return '尚未达成';
}

async function checkTasks() {
  const G = S.G;
  for (const f of FACS) {
    const k = G.tk[f];
    if (!k.done && taskDone(f)) {
      k.done = true; G.bonus[f] += CFG.taskGain;
      big(f + '完成了阵营任务，阵营 +' + CFG.taskGain);
      await hooks.tip('taskdone', '任务完成', f + '完成了阵营任务，阵营加 ' + CFG.taskGain + ' 分。只有这一方的人知道任务是什么。回头看这一轮谁做了什么，可以推测谁是哪一方。');
    }
  }
}

export function totals() {
  const G = S.G, t = { 严党: G.bonus.严党, 清流: G.bonus.清流 };
  G.ps.forEach(p => t[p.fac] += p.f);
  return t;
}

/* ---------- 结束 ---------- */
// 测试用：结束时电脑对别人阵营的判断，有多少是对的（只算有倾向、又没有直接看过阵营的）
function readRate() {
  const G = S.G; let ok = 0, n = 0;
  G.ps.forEach(q => { if (q.human) return; G.ps.forEach(t => {
    if (t === q || q.know.fac[t.id]) return;
    const s = q.sus[t.id] || 0; if (!s) return;
    n++; if ((s < 0) === (t.fac === q.fac)) ok++;
  }); });
  return { ok, n };
}

function end(t) {
  const G = S.G;
  G.over = true; G.pend = null; G.turn = null;
  const w = t.严党 === t.清流 ? null : (t.严党 > t.清流 ? '严党' : '清流');
  log('游戏结束。严党 ' + t.严党 + '，清流 ' + t.清流 + '。' + (w ? w + '胜。' : '平局。'), 'r');
  const xsT = G.xs.map(k => nmK(k) + '（' + rdK(k) + '）').join('、');
  log('嘉靖这局的心思是 ' + xsT + '。', 'g');
  log('阵营：' + G.ps.map(p => p.c.k + p.fac + (p.decl && p.decl !== p.fac ? '（宣称' + p.decl + '）' : '')).join('，'));
  log('任务：' + FACS.map(f => f + ' ' + G.task[f].k + '（' + G.task[f].d + '）' + (G.tk[f].done ? '完成' : '未完成')).join('；'));
  G.result = {
    t, w, xsT, rounds: G.round, evid: G.evid.length,
    p0: G.ps[0].f, avg: G.ps.slice(1).reduce((a, p) => a + p.f, 0) / (G.ps.length - 1),
    stats: { ...G.stats }, tasks: { 严党: G.tk.严党.done, 清流: G.tk.清流.done },
    liars: G.ps.filter(p => p.decl0 !== p.fac).length, read: readRate(),
  };
  hooks.render();
  hooks.gameOver(G.result);
}
