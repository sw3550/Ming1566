// 每个动作怎么结算：收钱、上疏、查账、弹劾、捐输、买官、密奏、主动技能。
import { S, hooks, sleep } from './state.js';
import { CFG } from '../data/config.js';
import { nm, isC, byC, others, log, big, stat, valid, note, act, amend, askP, nmK, rdK } from './helpers.js';
import { aiClaim } from '../ai/ai.js';
import { relate } from './declare.js';

// 第一次遇到某个动作时的新手提示
export const tipAudit = () => hooks.tip('audit', '查账', '查账是私下看一个人上次行动以来有没有收孝敬。查的人看完要公开说结果，但他可以说谎。收孝敬来钱快，但在收钱的人下一次行动前都可能被查出来。');
export const tipImpeach = () => hooks.tip('impeach', '弹劾', '弹劾是押对方收了孝敬。押中了，对方掉 3 声望并丢官职，弹劾的人加 2 声望，之前揭发他的查账人加 1。押错了算诬告，弹劾的人掉 2 声望。');
export const tipMizou = () => hooks.tip('mizou', '密奏', '密奏是猜嘉靖这局的两张心思牌。第一个猜中的人加 4，第二个加 2，之后加 1，猜错扣 3。每人整局只能密奏一次。');

/* ---------- 收钱 ---------- */
export async function income(p, bribe) {
  const G = S.G;
  let a;
  if (bribe) {
    a = CFG.bribe + (isC(p, '严世蕃') ? 2 : 0) + (p.off === '江南织造总管' ? 1 : 0);
    p.bribed = true; p.bribeR = G.round;
    if (isC(p, '严世蕃')) stat('巨贪');
  } else {
    a = CFG.salary + (isC(p, '杨金水') ? 1 : 0);
    G.tk[p.fac].sal++;
    if (isC(p, '杨金水')) stat('织造');
  }
  p.w += a; p.earned = true; act(p, '收钱');
  log(nm(p) + ' 收了钱'); note(p, '你' + (bribe ? '收孝敬' : '领俸禄') + ' +' + a + ' 财富');
}
export const salaryAmt = p => CFG.salary + (isC(p, '杨金水') ? 1 : 0);
export const bribeAmt = p => CFG.bribe + (isC(p, '严世蕃') ? 2 : 0) + (p.off === '江南织造总管' ? 1 : 0);

/* ---------- 上疏 ---------- */
export async function memorial(p, c) {
  const G = S.G;
  p.memo = c; p.f -= CFG.stake;
  if (G.mode === 'seal') {
    act(p, p.human ? '上疏' + (c === 'A' ? '甲' : '乙') : '上疏');
    log(nm(p) + ' 押 ' + CFG.stake + ' 声望上疏，主张密封');
    note(p, '你上疏主张' + G.ev[c]);
  } else {
    act(p, '上疏' + (c === 'A' ? '甲' : '乙'));
    log(nm(p) + ' 押 ' + CFG.stake + ' 声望上疏，主张' + G.ev[c]);
  }
}

/* ---------- 查账 ---------- */
export async function audit(p, ts) {
  const G = S.G;
  await tipAudit();
  act(p, '查账'); if (ts.length > 1) stat('缇骑');
  const parts = [];
  for (const t of ts) {
    const truth = t.bribed;
    p.checked.set(t.id, G.tick); p.know.truth[t.id] = { v: truth, s: G.tick };
    let claim;
    if (p.human) {
      claim = await hooks.ask('查账结果', '你看到 ' + nm(t) + ' 上次行动以来' + (truth ? '收了孝敬' : '没收孝敬') + '。你要当众怎么说？', [{ l: '说他收了孝敬', v: true }, { l: '说他没收孝敬', v: false }]);
      note(p, '你查 ' + t.c.k + '，实际' + (truth ? '收了' : '没收') + '，你说' + (claim ? '收了' : '没收'), { id: t.id, s: G.tick });
    } else claim = aiClaim(p, t, truth);
    G.claims.push({ r: G.round, stamp: G.tick, by: p.id, t: t.id, claim });
    log(nm(p) + ' 查了 ' + nm(t) + ' 的账，说他' + (claim ? '收了孝敬' : '没收孝敬'));
    parts.push(t.c.k + (claim ? '说收了' : '说没收'));
  }
  amend(p, '查' + parts.join('、'));
}

/* ---------- 弹劾 ---------- */
export function penOf(att, v) { return CFG.impPen + (isC(att, '海瑞') ? 2 : 0) + (att.off === '锦衣卫' ? 1 : 0) - (v.off === '司礼监掌印' ? 1 : 0); }

export async function impeach(att, t) {
  const G = S.G;
  await tipImpeach();
  act(att, '弹劾' + t.c.k); log(nm(att) + ' 弹劾 ' + nm(t));
  if (!t.human) t.sus[att.id] = (t.sus[att.id] || 0) + .5;
  relate(att, t, -CFG.hitW);
  await sleep(S.speed);

  // 押错，算诬告
  if (!t.bribed) {
    const l = CFG.falsePen - (att.off === '都察院' ? 1 : 0); att.f -= l;
    big('查无实据，' + nm(att) + ' 诬告，声望 −' + l); amend(att, '弹劾' + t.c.k + ' 诬告');
    G.claims.filter(c => valid(c) && c.t === t.id && c.claim).forEach(c => G.ps.forEach(q => { if (!q.human && q.id !== c.by) q.sus[c.by] = (q.sus[c.by] || 0) + (q === t ? .6 : .25); }));
    return;
  }

  t.bribed = false; t.hit = true;
  // 吕芳庇护
  if (t.prot) { stat('庇护'); relate(byC('吕芳'), t, CFG.sideW); amend(att, '弹劾' + t.c.k + ' 被保'); big('吕芳暗中周全，' + nm(t) + ' 免于处罚'); return; }

  // 弹劾有功、查账举发有功、徐阶借刀
  att.f += CFG.impGain; log(nm(att) + ' 弹劾有功，声望 +' + CFG.impGain);
  [...new Set(G.claims.filter(c => valid(c) && c.t === t.id && c.claim).map(c => c.by))].forEach(id => { const q = G.ps[id]; q.f += CFG.claimGain; log(nm(q) + ' 查账举发有功，声望 +' + CFG.claimGain); });
  const xj = byC('徐阶');
  if (xj && xj !== att && (xj.checked.get(t.id) || 0) > t.stamp) { xj.f += CFG.xjGain; stat('借刀'); log(nm(xj) + ' 借刀，声望 +' + CFG.xjGain); }
  if (isC(att, '海瑞')) stat('铁面');

  // 齐大柱肝胆
  const qi = byC('齐大柱');
  if (qi && qi !== t && qi !== att) {
    const pen = penOf(att, qi), half = Math.ceil(pen / 2);
    let yes;
    if (qi.human) yes = await hooks.ask('肝胆', nm(t) + ' 被弹劾成功。要替他挡下吗？你会 −' + half + ' 声望，再 +1 声望。', [{ l: '替他挡下', v: true }, { l: '不管', v: false }]);
    else { const k = qi.know.fac[t.id]; yes = k ? k === qi.fac : (qi.sus[t.id] || 0) < -.2; }
    if (yes) { stat('肝胆'); relate(qi, t, CFG.sideW); amend(att, '弹劾' + t.c.k + ' 被挡'); qi.f += 1 - half; big(nm(qi) + ' 挺身而出，替 ' + nm(t) + ' 挡下弹劾'); log('齐大柱声望 −' + half + ' +1'); return; }
  }

  let pen = penOf(att, t);
  // 郑泌昌推诿
  if (isC(t, '郑泌昌')) {
    const sh = Math.floor(pen / 2);
    let to;
    if (t.human) to = await askP('推诿', '把 ' + sh + ' 点声望惩罚转给谁？', others(t));
    else to = others(t).sort((a, b) => (t.sus[b.id] || 0) - (t.sus[a.id] || 0))[0];
    if (to) { stat('推诿'); relate(t, to, -CFG.hitW); to.f -= sh; pen -= sh; log(nm(t) + ' 推诿，' + nm(to) + ' 声望 −' + sh, 'g'); }
  }

  amend(att, '弹劾' + t.c.k + ' 成功'); t.f -= pen;
  let msg = nm(t) + ' 被罢，声望 −' + pen;
  if (t.off) { G.pool.push(t.off); msg += '，' + t.off + '回到池子'; t.off = null; t.lostImp = true; }
  big(msg);
  // 何茂才抄没
  if (isC(att, '何茂才')) { stat('抄没'); const g = Math.min(2, t.w); t.w -= g; att.w += g; log(nm(att) + ' 抄没 ' + g + ' 财富'); note(att, '抄没 +' + g + ' 财富'); }
}

/* ---------- 捐输和买官 ---------- */
export const donCost = p => CFG.donCost - (isC(p, '沈一石') ? 1 : 0);
export const donFame = p => CFG.donFame + (p.off === '浙江巡抚' ? 1 : 0);

export async function donate(p) {
  const G = S.G;
  G.tk[p.fac].don++;
  G.ps.forEach(q => { if (!q.human && q !== p && G.task[q.fac].k === '充盈国库') q.sus[p.id] = (q.sus[p.id] || 0) - .3; });
  if (isC(p, '沈一石')) stat('商路');
  const c = donCost(p), g = donFame(p);
  p.w -= c; p.f += g; act(p, '捐输'); log(nm(p) + ' 捐输，声望 +' + g);
}

export function buyCost(p) { return CFG.buyCost - (p.off === '吏部尚书' ? 1 : 0); }

export async function buy(p, o) {
  const G = S.G;
  p.w -= buyCost(p); G.pool.splice(G.pool.indexOf(o), 1);
  if (p.off) G.pool.push(p.off);
  p.off = o; p.lostImp = false;
  G.ps.forEach(q => { if (!q.human && q !== p && G.task[q.fac].o === o) q.sus[p.id] = (q.sus[p.id] || 0) - .4; });
  act(p, '买' + o); log(nm(p) + ' 捐了 ' + o);
}

/* ---------- 密奏 ---------- */
export async function mizou(p, pr) {
  const G = S.G;
  await tipMizou();
  p.used.mz = true; act(p, '密奏');
  const ok = pr.every(x => G.xs.some(k => nmK(k) === x));
  amend(p, '密奏' + (ok ? '猜中' : '未中'));
  if (ok) {
    const g = CFG.mzWin[Math.min(G.mzOk, CFG.mzWin.length - 1)];
    G.mzOk++; if (G.mzOk === 1) G.firstMz = p.fac;
    p.f += g;
    big(nm(p) + ' 递了密奏，圣心大悦，声望 +' + g + (G.mzOk > 1 ? '（第 ' + G.mzOk + ' 个猜中）' : '（第一个猜中）'));
  } else { p.f -= CFG.mzLose; big(nm(p) + ' 递了密奏，圣上不悦，声望 −' + CFG.mzLose); }
  note(p, '密奏' + (ok ? '猜中' : '未中'));
}

/* ---------- 主动技能 ---------- */
export async function skill(p, arg) {
  const G = S.G, k = p.c.k;
  act(p, p.c.s); stat(p.c.s);
  if (k === '张居正') { p.dbl = true; log(nm(p) + ' 按兵不动'); }
  if (k === '严嵩') { p.used.sk = true; const x = G.xs.find(x => !p.know.peek.includes(x)); p.know.peek.push(x); log(nm(p) + ' 在揣摩圣意'); note(p, '揣摩得知嘉靖心思之一是 ' + nmK(x) + '（' + rdK(x) + '）'); }
  if (k === '吕芳') { arg.prot = true; log(nm(p) + ' 进宫面圣'); note(p, '你暗中保了 ' + arg.c.k); }
  if (k === '芸娘') { p.used.sk = true; p.know.fac[arg.id] = arg.fac; log(nm(p) + ' 与 ' + nm(arg) + ' 夜谈'); note(p, arg.c.k + ' 是' + arg.fac); }
  if (k === '李玉湖') { const [t, o] = arg; G.pool.splice(G.pool.indexOf(o), 1); t.off = o; t.lostImp = false; log(nm(p) + ' 营救，' + nm(t) + ' 官复 ' + o); relate(p, t, CFG.sideW); }
}

// 现在能不能用主动技能
export function skillOK(p) {
  const G = S.G, k = p.c.k;
  if (p.c.t !== '主动') return false;
  if (k === '严嵩' || k === '芸娘') return !p.used.sk;
  if (k === '李玉湖') return G.pool.length > 0 && G.ps.some(q => !q.off && q.lostImp);
  return true;
}
