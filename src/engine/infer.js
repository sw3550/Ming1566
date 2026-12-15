// 根据已经公开的上疏赏罚，推测嘉靖的心思。电脑玩家用它来决定怎么上疏、何时密奏。
import { S } from './state.js';
import { CFG } from '../data/config.js';
import { HYP, nmK } from './helpers.js';

// 某张心思对某个主张的态度：1 赞成，-1 反对，0 不在乎
export function stance(x, ev, c) { const s = ev.s[x]; return !s ? 0 : (s === c ? 1 : -1); }
// 一组心思对某个主张的合计态度
export function base(pair, ev, c) { return pair.reduce((a, x) => a + stance(x, ev, c), 0); }

export function infer(p) {
  const G = S.G;
  let best = -1, bp = [];
  for (const pr of HYP) {
    if (G.tanmo && !pr.some(k => nmK(k) === '恶贪墨')) continue;
    if (p.know.peek.some(x => !pr.includes(x))) continue;
    let sc = 0;
    G.evid.forEach((e, i) => {
      if (!p.forget.has(i) && (p.human || e.r >= G.round - CFG.aiMem) && Math.sign(base(pr, e.ev, e.c)) === e.sign) sc++;
    });
    if (sc > best) { best = sc; bp = [pr]; } else if (sc === best) bp.push(pr);
  }
  const ev = G.ev, avg = c => bp.reduce((a, pr) => a + base(pr, ev, c), 0) / Math.max(1, bp.length);
  return { pairs: bp, A: avg('A'), B: avg('B') };
}
