// 阵营宣称：开局每人公开说自己是哪一方，可以说谎，之后可以免费改口。
// 电脑玩家对每个人有一个怀疑程度 sus（正数是怀疑，负数是信任），这里负责根据宣称和公开行为去调它。
import { S } from './state.js';
import { CFG } from '../data/config.js';
import { nm, log } from './helpers.js';

export const otherFac = f => (f === '严党' ? '清流' : '严党');

// 电脑开局宣称：按固定概率说谎
export function aiDecl(p) { return Math.random() < CFG.declLie ? otherFac(p.fac) : p.fac; }

// 某个电脑 q 根据 t 现在的宣称调整对 t 的看法。先撤掉旧宣称的影响，再加上新的。
function applyDecl(q, t) {
  if (q.human || q === t) return;
  const v = t.decl === q.fac ? -CFG.declTrust : CFG.declTrust;
  q.sus[t.id] = (q.sus[t.id] || 0) - (q.dadj[t.id] || 0) + v;
  q.dadj[t.id] = v;
}

// 开局所有人一起宣称
export function declareAll() {
  const G = S.G;
  G.ps.forEach(p => { p.decl0 = p.decl; log(nm(p) + ' 宣称自己是' + p.decl); });
  G.ps.forEach(q => G.ps.forEach(t => applyDecl(q, t)));
}

// 改口：免费，不占动作，写进朝报
export function changeDecl(p, f) {
  const G = S.G;
  if (!f || f === p.decl) return;
  p.decl = f; p.dchg = (p.dchg || 0) + 1;
  log(nm(p) + ' 改口，宣称自己是' + f, 'g');
  G.ps.forEach(q => applyDecl(q, p));
}

// 公开行为让电脑调整看法。a 对 b 做了一件事：w 为正表示站在 b 一边（挡弹劾、保人、提携），为负表示和 b 作对（弹劾、推诿）。
// 每个电脑 q 先看自己怎么看 b：信任 b，就跟着信任站在 b 一边的人、怀疑和 b 作对的人；怀疑 b 则反过来。
export function relate(a, b, w) {
  if (!a || !b || a === b) return;
  S.G.ps.forEach(q => {
    if (q.human || q === a) return;
    const k = q === b ? q.fac : q.know.fac[b.id];
    const sb = k ? (k === q.fac ? -1 : 1) : Math.sign(q.sus[b.id] || 0);
    if (sb) q.sus[a.id] = (q.sus[a.id] || 0) + w * sb;
  });
}
