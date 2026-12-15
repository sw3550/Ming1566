// 真人玩家的回合：动作按钮，以及点按钮后弹出的选择。
import { S, hooks } from '../engine/state.js';
import { CFG } from '../data/config.js';
import { XS } from '../data/xinsi.js';
import { OFF } from '../data/offices.js';
import { nm, isC, others, valid, askP } from '../engine/helpers.js';
import {
  income, memorial, audit, impeach, donate, buy, buyCost, mizou, skill, skillOK,
  salaryAmt, bribeAmt, donCost, donFame, tipAudit, tipImpeach, tipMizou,
} from '../engine/actions.js';
import { changeDecl, otherFac } from '../engine/declare.js';
import { ask, tip } from './dom.js';

// 对某人掌握的线索，弹劾时显示
export function myInfo(q) {
  const G = S.G, me = G.me; if (!me) return '';
  const tr = me.know.truth[q.id];
  let a = '';
  if (tr) a = (tr.v ? '你查过他收了' : '你查过他没收') + (tr.s > q.stamp ? '，仍有效' : '，他之后行动过，已失效');
  const cs = G.claims.filter(c => valid(c) && c.t === q.id && c.by !== me.id).map(c => G.ps[c.by].c.k + '说' + (c.claim ? '收了' : '没收'));
  return [a, cs.join('，')].filter(Boolean).join('；');
}

// 轮到真人时，先出提示，然后等玩家点按钮
export async function humanTurn(p, canDbl) {
  await tip('turn', '你的回合', '每回合只能做一个动作。收钱攒财富，上疏争声望，查账和弹劾打击对手，捐输把财富换成声望。动作按钮上方的框列出了眼下要紧的事，拿不准时先看那里。');
  if (p.w >= Math.min(CFG.donCost, buyCost(p))) await tip('donate', '捐输和官职', '你的财富够捐输了。捐输可以花 4 财富换 2 声望，也可以花 4 财富买一个官职。开局所有官职都在池子里。每个官职给一个小好处，每人只能握一个。');
  if (p.c.t === '主动' && skillOK(p)) await tip('skill', '你的技能', '你的技能' + p.c.s + '是主动技能。' + p.c.d + '。使用它要占掉这回合的动作，按钮在动作列表的最后。');
  return new Promise(res => { S.G.pend = { p, canDbl, res }; hooks.render(); });
}

// 每个动作按钮：ok 是能不能点，run 是点了以后做什么（返回 false 表示玩家取消了）
export const H = {
  收钱: {
    ok: () => true,
    run: async p => {
      const v = await ask('收钱', '别人只会看到你收了钱。', [
        { l: '领俸禄 +' + salaryAmt(p) + ' 财富', v: 's' },
        { l: '收孝敬 +' + bribeAmt(p) + ' 财富（本轮可能被查、被弹劾）', v: 'b' },
      ], 1);
      if (!v) return false; await income(p, v === 'b'); return true;
    },
  },
  上疏: {
    ok: p => !p.memo,
    run: async p => {
      const G = S.G;
      const ca = G.ps.filter(q => q.memo === 'A').length, cb = G.ps.filter(q => q.memo === 'B').length, fl = G.mode === 'follow';
      const v = await ask('上疏 · ' + G.ev.k, fl ? '主张公开。同一主张的人越多，受赏时每人分得越少。' : '主张密封，轮末才揭晓。', [
        { l: '甲　' + G.ev.A + (fl ? '　已有 ' + ca + ' 人' : ''), v: 'A' },
        { l: '乙　' + G.ev.B + (fl ? '　已有 ' + cb + ' 人' : ''), v: 'B' },
      ], 1);
      if (!v) return false; await memorial(p, v); return true;
    },
  },
  查账: {
    ok: () => true,
    run: async p => {
      await tipAudit();
      const n = isC(p, '朱七') ? 2 : 1, ts = [];
      for (let i = 0; i < n; i++) {
        const t = await askP('查账' + (n > 1 ? '（第' + (i + 1) + '人）' : ''), '看他上次行动以来有没有收孝敬。', others(p).filter(q => !ts.includes(q)), 1);
        if (!t) { if (!ts.length) return false; break; }
        ts.push(t);
      }
      await audit(p, ts); return true;
    },
  },
  弹劾: {
    ok: () => true,
    run: async p => {
      const G = S.G;
      await tipImpeach();
      const cl = G.claims.filter(c => valid(c));
      const hint = cl.length ? '有效的查账结果：' + cl.map(c => G.ps[c.by].c.k + '说' + G.ps[c.t].c.k + (c.claim ? '收了' : '没收')).join('；') : '目前没有有效的查账结果。';
      const t = await ask('弹劾', '押他上次行动以来收了孝敬。押中你 +2 声望，押错算诬告。刚被弹劾成功的人，在他下次行动前不能再弹劾。' + hint,
        others(p).filter(q => !q.hit).map(q => ({ l: nm(q) + '　' + (myInfo(q) || '没有线索'), v: q })), 1);
      if (!t) return false; await impeach(p, t); return true;
    },
  },
  捐输: {
    ok: p => p.w >= Math.min(donCost(p), buyCost(p)),
    run: async p => {
      const G = S.G, dc = donCost(p), bc = buyCost(p);
      const opts = [{ l: '花 ' + dc + ' 财富，声望 +' + donFame(p), v: 'd', d: p.w < dc }]
        .concat(G.pool.map(o => ({ l: '花 ' + bc + ' 财富买 ' + o + '（' + OFF[o] + '）', v: o, d: p.w < bc })));
      const v = await ask('捐输', '你有 ' + p.w + ' 财富。' + (p.off ? '买新官职要把 ' + p.off + ' 交回池子。' : ''), opts, 1);
      if (!v) return false;
      if (v === 'd') await donate(p); else await buy(p, v);
      return true;
    },
  },
  // 改口不占动作，改完还可以接着选动作
  改口: {
    free: true,
    ok: p => !!p.decl,
    run: async p => {
      const o = otherFac(p.decl);
      const v = await ask('改口', '你现在宣称自己是' + p.decl + '，真实阵营是' + p.fac + '。改口免费，不占这回合的动作，但所有人都会在朝报里看到。', [
        { l: '改口宣称' + o + (o === p.fac ? '（真话）' : '（说谎）'), v: o },
      ], 1);
      if (!v) return false; changeDecl(p, v); return true;
    },
  },
  密奏: {
    ok: p => !p.used.mz,
    run: async p => {
      const G = S.G;
      await tipMizou();
      const a = await ask('密奏（第一张）', '猜嘉靖这局的两张心思。现在猜中 +' + CFG.mzWin[Math.min(G.mzOk, CFG.mzWin.length - 1)] + '，猜错 −' + CFG.mzLose + '。整局一次。', XS.map(x => ({ l: x.k, v: x.k })), 1);
      if (!a) return false;
      const b = await ask('密奏（第二张）', '第一张：' + a, XS.filter(x => x.k !== a).map(x => ({ l: x.k, v: x.k })), 1);
      if (!b) return false;
      await mizou(p, [a, b]); return true;
    },
  },
};

// 真人用主动技能
async function humanSkill(p, canDbl) {
  const G = S.G, k = p.c.k;
  if (k === '张居正') {
    if (!canDbl) { await ask('隐忍', '这回合已经是连做两个动作，不能再用隐忍。', [{ l: '知道了', v: 1 }]); return false; }
    await skill(p); return true;
  }
  if (k === '严嵩') { await skill(p); return true; }
  if (k === '吕芳') { const t = await askP('庇护', '暗中保谁？这一轮他被弹劾不受罚。', G.ps, 1); if (!t) return false; await skill(p, t); return true; }
  if (k === '芸娘') { const t = await askP('知音', '私下看谁的阵营？', others(p), 1); if (!t) return false; await skill(p, t); return true; }
  if (k === '李玉湖') {
    const t = await askP('营救', '给谁官职？只能给被弹劾丢了官的人。', G.ps.filter(q => !q.off && q.lostImp), 1); if (!t) return false;
    const o = await ask('营救', '给 ' + t.c.k + ' 哪个官职？', G.pool.map(o => ({ l: o + '　' + OFF[o], v: o })), 1); if (!o) return false;
    await skill(p, [t, o]); return true;
  }
  return false;
}

// 点了某个动作按钮
export async function clickAct(name) {
  const G = S.G, pd = G.pend;
  if (!pd || G.busy) return;
  G.busy = true;
  const done = name === '技能' ? await humanSkill(pd.p, pd.canDbl) : await H[name].run(pd.p);
  G.busy = false;
  if (H[name] && H[name].free) { hooks.render(); return; } // 不占动作，回合继续
  if (done && G.pend === pd) { G.pend = null; hooks.render(); pd.res(); } else hooks.render();
}
