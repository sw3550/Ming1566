// 规则代码里常用的小工具：找人、写朝报、记笔记。
import { S, hooks } from './state.js';
import { XS } from '../data/xinsi.js';

// 心思键是 心思名+理解编号，比如 国库空1。nmK 取出心思名，rdK 取出这种理解的名字。
export const nmK = k => k.slice(0, -1);
export const rdK = k => { const x = XS.find(x => x.k === nmK(k)); return k.endsWith('1') ? x.v[0] : x.w[0]; };

// 所有可能的嘉靖心思组合（两张牌，各有两种理解），推理时用。
export const HYP = [];
for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) for (const a of [1, 2]) for (const b of [1, 2]) HYP.push([XS[i].k + a, XS[j].k + b]);

export function nm(p) { return p.c.k + (p.human ? '（你）' : ''); }
export function isC(p, k) { return p.c.k === k; }
export function byC(k) { return S.G.ps.find(p => p.c.k === k); }
export function others(p) { return S.G.ps.filter(q => q !== p); }

// 让玩家从一组人里选一个
export function askP(t, d, list, cancel) {
  return hooks.ask(t, d, list.map(q => ({ l: nm(q) + '　声望 ' + q.f + (q.off ? '　' + q.off : ''), v: q })), cancel);
}

export function log(t, cls) { S.G.log.unshift({ t, cls }); hooks.renderLog(); }
export function big(t) { log(t, 'g'); if (!S.AUTO) hooks.toast(t); }
export function stat(k) { S.G.stats[k] = (S.G.stats[k] || 0) + 1; }

// 查账结果是否仍有效：被查的人查账之后还没再行动过
export function valid(c) { return c.stamp > S.G.ps[c.t].stamp; }

export function note(p, t, chk) { if (p.human) { S.G.notes.push({ t: '第' + S.G.round + '轮 ' + t, chk }); hooks.render(); } }
export function noteTxt(n) {
  if (typeof n === 'string') return n;
  if (!n.chk) return n.t;
  return n.t + ((n.chk.s > S.G.ps[n.chk.id].stamp) ? '（仍有效）' : '（已失效，他之后行动过）');
}

// 记录某人这一轮做了什么，显示在人物卡上
export function act(p, t) { p.act = t; (p.alog || (p.alog = [])).push({ r: S.G.round, t }); }
export function amend(p, t) { const l = p.alog && p.alog[p.alog.length - 1]; if (l) l.t = t; p.act = t; }
