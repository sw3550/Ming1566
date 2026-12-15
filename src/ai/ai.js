// 电脑玩家。每回合给每个可做的动作打分，加一点随机，选分最高的那个。
// 想让电脑更爱弹劾、更少收孝敬，就改这里的分数。
import { S } from '../engine/state.js';
import { CFG } from '../data/config.js';
import { isC, others, valid, nmK } from '../engine/helpers.js';
import { infer } from '../engine/infer.js';
import { pick } from '../engine/state.js';
import { income, memorial, audit, impeach, donate, buy, buyCost, mizou, skill, skillOK } from '../engine/actions.js';

// 电脑查完账后公开怎么说：多半说实话，会帮队友瞒，偶尔栽赃对手
export function aiClaim(p, t, truth) {
  const k = p.know.fac[t.id], s = p.sus[t.id] || 0;
  const mate = k ? k === p.fac : s < -.3, foe = k ? k !== p.fac : s > .3;
  if (truth && mate && Math.random() < .7) return false;
  if (!truth && foe && Math.random() < .25) return true;
  return truth;
}

// 对某人有多信任，0 到 1
function trust(p, id) { const s = p.sus[id] || 0; return 1 - Math.max(0, s); }

export async function aiTurn(p, canDbl) {
  const G = S.G;
  // 测试用：0 号电脑只上疏
  if (S.MEMO && p.id === 0) {
    if (!p.memo) return memorial(p, (() => { const i = infer(p); return i.A >= i.B ? 'A' : 'B'; })());
    return income(p, false);
  }

  const o = [], add = (s, f) => o.push({ s: s + Math.random() * 1.2, f });
  const inf = infer(p);
  let bc = inf.A >= inf.B ? 'A' : 'B';
  const bev = Math.max(inf.A, inf.B);
  if (Math.random() < CFG.aiFlip) bc = bc === 'A' ? 'B' : 'A';

  // 上疏
  if (!p.memo) add(2.3 + bev * 1.1, () => memorial(p, bc));

  // 收钱
  const T = G.task[p.fac];
  const bribeP = T.k === '两袖清风' ? 0 : T.k === '广开财路' ? .5 : (isC(p, '严世蕃') ? .6 : .35);
  add((p.w < 4 ? 2.6 : 1) + (T.t === '钱粮' ? 1.3 : 0), () => income(p, Math.random() < bribeP));

  // 为阵营任务买官
  if (T.o && p.off !== T.o && G.pool.includes(T.o) && p.w >= buyCost(p)) add(5.5, () => buy(p, T.o));

  // 弹劾：根据有效的查账结果
  const cl = G.claims.filter(c => valid(c) && c.claim && c.t !== p.id);
  for (const c of cl) {
    const t = G.ps[c.t]; if (t.hit) continue;
    const tr = p.know.truth[t.id]; if (tr && tr.s > t.stamp && !tr.v) continue;
    const k = p.know.fac[t.id]; if (k === p.fac) continue;
    if (!k && (p.sus[t.id] || 0) <= -.3) continue; // 信任的人不弹劾
    let s = 4.5 + (p.sus[t.id] || 0) * 3 + trust(p, c.by) * 1.5 + (T.o && t.off === T.o ? 2 : 0);
    if (c.by === p.id && tr && tr.v) s += 3;
    if (k && k !== p.fac) s += 2;
    add(s, () => impeach(p, t));
  }

  // 查账：优先查收过钱还没被自己查过的人
  const earners = others(p).filter(q => q.earned && !((p.checked.get(q.id) || 0) > q.stamp));
  const tgs = (earners.length ? earners : others(p)).sort((a, b) => (p.sus[b.id] || 0) - (p.sus[a.id] || 0));
  add(earners.length ? 2.8 : .9, () => { const n = isC(p, '朱七') ? 2 : 1; return audit(p, tgs.slice(0, n)); });

  // 捐输和买官
  const dc = CFG.donCost - (isC(p, '沈一石') ? 1 : 0);
  if (p.w >= dc) add(2.8 + (p.w - dc) * .3 + (T.k === '充盈国库' ? 3 : T.k === '广开财路' ? -1.5 : 0), () => donate(p));
  if (G.pool.length && p.w >= buyCost(p) && !p.off) add(3 - (T.k === '广开财路' ? 1.5 : 0), () => buy(p, pick(G.pool)));

  // 密奏：线索够了才出手
  if (!p.used.mz && G.evid.filter(e => e.r >= G.round - CFG.aiMem).length >= 5 && Math.random() < .6) {
    const nps = [...new Set(inf.pairs.map(pr => pr.map(nmK).join('|')))];
    if (nps.length === 1) add(9, () => mizou(p, nps[0].split('|')));
    else if (nps.length <= 2 && G.round >= 7) add(5, () => mizou(p, pick(nps).split('|')));
  }

  // 主动技能
  if (skillOK(p)) {
    const k = p.c.k;
    if (k === '张居正' && canDbl) add(1.2, () => skill(p));
    if (k === '严嵩' && G.round >= 2) add(4, () => skill(p));
    if (k === '芸娘' && G.round >= 2) { const t = others(p).filter(q => !p.know.fac[q.id]).sort((a, b) => Math.abs(p.sus[b.id] || 0) - Math.abs(p.sus[a.id] || 0))[0]; if (t) add(3.5, () => skill(p, t)); }
    // 庇护只给信任的人，没有信任的人就保自己
    if (k === '吕芳') { const b = others(p).sort((a, c) => (p.sus[a.id] || 0) - (p.sus[c.id] || 0))[0]; const t = b && (p.sus[b.id] || 0) < -.2 ? b : p; add(1.3, () => skill(p, t)); }
    if (k === '李玉湖') { const t = G.ps.filter(q => !q.off && q.lostImp).sort((a, b) => (a === p ? -1 : 0) || (p.sus[a.id] || 0) - (p.sus[b.id] || 0))[0]; if (t) add(3, () => skill(p, [t, G.pool[0]])); }
  }

  o.sort((a, b) => b.s - a.s);
  await o[0].f();
}
