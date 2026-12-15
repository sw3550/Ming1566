// 把游戏状态画到网页上。以后加图形界面，主要改这个文件和 style.css。
import { S } from '../engine/state.js';
import { CFG } from '../data/config.js';
import { XS } from '../data/xinsi.js';
import { OFF } from '../data/offices.js';
import { others, valid, noteTxt, nmK, rdK } from '../engine/helpers.js';
import { skillOK } from '../engine/actions.js';
import { taskProg } from '../engine/game.js';
import { $, esc } from './dom.js';
import { H, clickAct } from './human.js';
import { FACE, EVENT, THOUGHT, TASK, BACK, CORNER, ico } from './art.js';

// 开局画一次：心思牌说明、规则速览
export function renderStatic() {
  const G = S.G;
  $('xsList').innerHTML = '<div class="mute">每张心思有两种理解，开局随机定一种，谁都不知道是哪种。</div>'
    + XS.map(x => '<div class="xrow"><img src="' + THOUGHT[x.k] + '" alt=""><span><b>' + x.k + '</b>　可能是' + x.v[0] + '，' + x.v[1] + '；也可能是' + x.w[0] + '，' + x.w[1] + '。</span></div>').join('')
    + '<div class="mute">恶贪墨两种理解都会罚本轮收孝敬的人 1 声望。</div>';
  const mode = G.mode === 'seal' ? '本局是密封上疏，主张到轮末才揭晓。' : '本局是跟风递减。一人选对拿全额；n 人选同一主张都对时，每人拿全额×2÷(n+1)，最少 1。受罚不分摊。';
  const R = [
    '每轮翻一张朝局事件。每人每回合只做一个动作。',
    '<b>收钱</b> 俸禄 ' + CFG.salary + ' 财富，孝敬 ' + CFG.bribe + ' 财富。别人只看到你收了钱。孝敬的痕迹保留到你下一次行动之前。',
    '<b>上疏</b> 先押 ' + CFG.stake + ' 声望，选甲或乙。轮末按嘉靖的两张心思算，每张顺着 +' + CFG.memo + '，逆着 −' + CFG.memo + '。合计受赏收回押注，受罚押注没收，无事收回押注。<br>' + mode,
    '<b>查账</b> 私下看一个人上次行动以来有没有收孝敬，再公开说结果，可以说谎。你说他收了，之后他被弹劾成功，你 +' + CFG.claimGain + ' 声望。',
    '<b>弹劾</b> 对方上次行动以来收了孝敬就成功，对方 −' + CFG.impPen + ' 声望并丢官职，你 +' + CFG.impGain + ' 声望。押错算诬告，你 −' + CFG.falsePen + ' 声望。',
    '<b>捐输</b> ' + CFG.donCost + ' 财富换 ' + CFG.donFame + ' 声望，或 ' + CFG.buyCost + ' 财富从池子买官职（旧官职交回）。',
    '<b>密奏</b> 整局一次，猜两张心思的牌名。第一个猜中 +' + CFG.mzWin[0] + '，第二个 +' + CFG.mzWin[1] + '，之后 +' + CFG.mzWin[2] + '；猜错 −' + CFG.mzLose + '。',
    '<b>制衡</b> 轮末一方阵营领先 ' + CFG.gap + ' 分以上，落后的一方暗中 +' + CFG.gapBonus + '。',
    '<b>官职</b> 开局所有官职都在池子里，花财富去买。每人只能握一个。',
    '<b>阵营任务</b> 开局每个阵营抽一张秘密任务，只有本阵营知道。某轮结算时达成，阵营暗中 +' + CFG.taskGain + '，并公开是哪一方完成了。',
    '<b>胜负</b> 阵营声望合计先到 ' + CFG.target + ' 的一方赢。' + CFG.maxRounds + ' 轮后比总分。',
    '<span class="mute">所有数字都是暂定，用来试玩。</span>',
  ];
  $('rules').innerHTML = R.map(t => '<div>' + t + '</div>').join('');
}

// 每次状态变化都重画一遍
export function render() {
  const G = S.G; if (!G) return;
  $('status').textContent = (G.over ? '本局结束' : '第 ' + G.round + ' / ' + CFG.maxRounds + ' 轮 · 目标 ' + CFG.target + ' 声望') + ' · ' + (G.mode === 'seal' ? '密封上疏' : '跟风递减');
  renderTable();
  renderMe();
  $('hist').innerHTML = G.hist.slice().reverse().map(h => '<tr><td>' + h.r + '</td><td>' + esc(h.w) + '</td><td>' + esc(h.o) + '</td><td class="' + (h.sg > 0 ? 'up' : h.sg < 0 ? 'dn' : '') + '">' + ico(h.sg > 0 ? '受赏' : h.sg < 0 ? '受罚' : '无事', 'sm') + (h.sg > 0 ? '受赏' : h.sg < 0 ? '受罚' : '无事') + '</td></tr>').join('');
}

/* ---------- 桌面 ---------- */

// 手机上点开查看的那个人
let selId = null;
export function selectSeat(id) { selId = selId === id ? null : id; render(); }

// 记录每个人上一次的声望，变了就让卡片闪一下
let flashGame = 0, prevF = {}, flashAt = {};
const FLASH_MS = 1200;
function flashClass(p) {
  const G = S.G, now = Date.now();
  if (flashGame !== G.id) { flashGame = G.id; prevF = {}; flashAt = {}; selId = null; }
  if (prevF[p.id] !== undefined && prevF[p.id] !== p.f) flashAt[p.id] = { t: now, up: p.f > prevF[p.id] };
  prevF[p.id] = p.f;
  const fl = flashAt[p.id];
  if (!fl || now - fl.t >= FLASH_MS) return { cls: '', style: '' };
  // 重画时卡片是新建的，用负的延迟让动画接着上次的进度播，不会从头再闪
  return { cls: fl.up ? ' fup' : ' fdn', style: ' style="animation-delay:-' + (now - fl.t) + 'ms"' };
}

// 一张人物卡。pos 是座位编号，0 是你自己，1 到 5 从你左手边顺时针数
function seatHTML(p, pos, full) {
  const G = S.G, me = G.me;
  const known = G.over || (me && me.know.fac[p.id]);
  const facCls = known ? (p.fac === '严党' ? ' yan' : ' qing') : '';
  const fl = full ? { cls: '', style: '' } : flashClass(p);
  const delta = p.f !== p.f0 ? '<span class="d ' + (p.f > p.f0 ? 'up' : 'dn') + '">本轮' + (p.f > p.f0 ? '+' : '') + (p.f - p.f0) + '</span>' : '';
  const pills = [];
  if (p.human) pills.push('<span class="pill">你</span>');
  if (known && (G.over || p !== me)) pills.push('<span class="pill' + facCls + '">' + ico(p.fac, 'sm') + p.fac + '</span>');
  pills.push('<span class="pill">' + (p.off ? ico(p.off, 'sm') + esc(p.off) : '无官职') + '</span>');
  if (p.human || G.over) pills.push('<span class="pill">' + ico('财富', 'sm') + '财富 ' + p.w + '</span>');
  const acts = (p.alog || []).slice(-3).map(x => '<span class="ch' + (x.r === G.round ? ' cur' : '') + '">' + x.r + ' ' + esc(x.t) + '</span>').join('') || '<span class="mute">还没行动</span>';
  const cls = 'seat' + (full ? ' full' : ' pos' + pos) + (p === G.turn ? ' now' : '') + (p.human ? ' you' : '') + (!full && p.id === selId ? ' sel' : '') + fl.cls;
  return '<div class="' + cls + '" data-id="' + p.id + '"' + fl.style + (full ? '' : ' title="' + esc(p.c.k + ' · ' + p.c.s + '：' + p.c.d) + '"') + '>'
    + '<img class="face' + facCls + '" src="' + FACE[p.c.k] + '" alt="">'
    + '<div class="nm">' + esc(p.c.k) + (p === G.turn ? ico('当前回合', 'sm') : '') + '</div>'
    + '<div class="sk">' + esc(p.c.s) + ' · ' + p.c.t + '</div>'
    + '<div class="sd">' + esc(p.c.d) + '</div>'
    + '<div class="nums"><span>' + ico('声望', 'sm') + '声望 <span class="f">' + p.f + '</span></span>' + delta + '</div>'
    + '<div class="nums off">' + pills.join('') + '</div>'
    + '<div class="a">' + acts + '</div>'
    + '</div>';
}

function centerHTML() {
  const G = S.G, me = G.me;
  let xs;
  if (G.over) xs = G.xs.map(k => '<span class="xopen"><img src="' + THOUGHT[nmK(k)] + '" alt="">' + nmK(k) + '（' + rdK(k) + '）</span>').join('');
  else {
    const pk = me ? me.know.peek : [];
    xs = '<span class="mute">心思牌</span>' + G.xs.map(k => pk.includes(k) ? '<span class="xopen"><img src="' + THOUGHT[nmK(k)] + '" alt="">' + nmK(k) + '</span>' : '<img class="xcard" src="' + BACK + '" alt="扣着的心思牌" title="扣着的心思牌">').join('');
  }
  const ev = G.ev;
  const event = ev
    ? '<div class="event">' + (EVENT[ev.k] ? '<img class="plate" src="' + EVENT[ev.k] + '" alt="">' : '') + '<div class="tag">第 ' + G.round + ' 轮朝局事件</div><h2>' + esc(ev.k) + '</h2><div class="opts"><div class="opt"><b>甲</b>' + esc(ev.A) + '</div><div class="opt"><b>乙</b>' + esc(ev.B) + '</div></div></div>'
    : '<div class="event"><h2>准备中</h2></div>';
  const pool = '<div class="pool"><span class="mute">官职池</span>' + (G.pool.length ? G.pool.map(o => '<span class="ch" title="' + esc(OFF[o]) + '">' + ico(o, 'sm') + esc(o) + '</span>').join('') : '<span class="mute">空</span>') + '</div>';
  return '<div id="center"><div class="emperor"><span><img class="ruler" src="' + FACE.嘉靖 + '" alt=""><b>嘉靖</b>　第 ' + G.round + ' / ' + CFG.maxRounds + ' 轮</span><span>' + xs + '</span></div>' + event + pool + '</div>';
}

function renderTable() {
  const G = S.G, n = G.ps.length;
  const anchor = G.me || G.ps[0];
  const seats = G.ps.map(p => seatHTML(p, (p.id - anchor.id + n) % n, false)).join('');
  const sel = selId !== null && selId !== anchor.id ? G.ps[selId] : null;
  const corners = [1, 2, 3, 4].map(i => '<img class="corner c' + i + '" src="' + CORNER + '" alt="" aria-hidden="true">').join('');
  $('table').innerHTML = corners + centerHTML() + seats + '<div id="seatDetail">' + (sel ? seatHTML(sel, 0, true) : '') + '</div>';
}

/* ---------- 我的面板 ---------- */
function renderMe() {
  const G = S.G, me = G.me;
  if (me) {
    const tm = G.ps.filter(q => q !== me && me.know.fac[q.id]).map(q => q.c.k + '是' + q.fac);
    $('meTask').innerHTML = (TASK[G.task[me.fac].k] ? '<img class="taskart" src="' + TASK[G.task[me.fac].k] + '" alt="">' : '') + '<b>' + ico(me.fac, 'sm') + me.fac + '任务 ' + esc(G.task[me.fac].k) + '</b>　' + esc(G.task[me.fac].d) + '<br><span class="mute">' + esc(taskProg(me.fac)) + '。对方不知道你们的任务。</span>';
    $('meTeam').textContent = tm.length ? '已知 ' + tm.join('，') : '你不知道谁和你同阵营';
  }

  const pd = G.pend;
  $('turnMsg').textContent = G.over ? '本局已结束。' : pd ? '轮到你了，选一个动作。' + (pd.canDbl ? '' : '（隐忍，可连做两个）') : (G.turn ? '等待 ' + G.turn.c.k + ' 行动……' : '');
  const btns = pd ? Object.keys(H).map(k => '<button ' + (k === '上疏' ? 'class="pri" ' : '') + 'data-a="' + k + '"' + (H[k].ok(pd.p) ? '' : ' disabled') + '>' + ico(k) + k + '</button>').join('')
    + (pd.p.c.t === '主动' ? '<button data-a="技能"' + (skillOK(pd.p) ? '' : ' disabled') + '>' + (ico(pd.p.c.s) || ico('技能')) + pd.p.c.s + '</button>' : '') : '';

  // 眼下要紧的事
  if (pd) {
    const me2 = pd.p, L = [];
    const vc = G.claims.filter(c => valid(c) && c.t !== me2.id);
    vc.filter(c => c.claim && !G.ps[c.t].hit).forEach(c => L.push(G.ps[c.by].c.k + ' 说 ' + G.ps[c.t].c.k + ' 收了孝敬，可以弹劾'));
    vc.filter(c => !c.claim).forEach(c => L.push(G.ps[c.by].c.k + ' 说 ' + G.ps[c.t].c.k + ' 没收孝敬'));
    const er = others(me2).filter(q => q.earned && !vc.some(c => c.t === q.id));
    if (er.length) L.push('收过钱还没被查：' + er.map(q => q.c.k).join('、') + '，可能有孝敬');
    G.claims.filter(c => valid(c) && c.t === me2.id).forEach(c => L.push(G.ps[c.by].c.k + ' 查了你，说你' + (c.claim ? '收了孝敬' : '没收孝敬')));
    others(me2).forEach(q => { const tr = me2.know.truth[q.id]; if (tr && tr.v && tr.s > q.stamp && !q.hit) L.push('你查过 ' + q.c.k + ' 收了孝敬，仍有效，可以弹劾'); });
    if (me2.bribed) L.push('你收的孝敬还在风险期，到你下次行动为止');
    const lr = G.hist.filter(h => h.r === G.round - 1);
    if (lr.length) L.push('上轮上疏：' + lr.map(h => h.w + (h.sg > 0 ? '赏' : h.sg < 0 ? '罚' : '无事')).join('，'));
    L.push('任务 ' + G.task[me2.fac].k + '：' + taskProg(me2.fac));
    $('hint').innerHTML = '<b>眼下要紧的事</b><ul>' + L.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>';
    $('hint').classList.add('on');
  } else $('hint').classList.remove('on');

  $('acts').innerHTML = btns;
  $('acts').querySelectorAll('button').forEach(b => b.onclick = () => clickAct(b.dataset.a));
  $('notes').innerHTML = G.notes.slice(-8).reverse().map(n => '<li>' + esc(noteTxt(n)) + '</li>').join('');
}

export function renderLog() {
  $('log').innerHTML = S.G.log.slice(0, 200).map(l => '<li' + (l.cls ? ' class="' + l.cls + '"' : '') + '>' + esc(l.t) + '</li>').join('');
}

// 复制本局记录用的文字
export function record() {
  const G = S.G, me = G.me, L = [];
  L.push('大明王朝1566 原型 本局记录');
  L.push('上疏规则 ' + (G.mode === 'seal' ? '密封上疏' : '跟风递减'));
  L.push(G.over ? '状态 已结束' : '状态 进行中，第 ' + G.round + ' 轮');
  if (me) L.push('我 ' + me.c.k + '，' + me.fac + '，官职 ' + (me.off || '无') + '，财富 ' + me.w + '，声望 ' + me.f);
  if (me) L.push('我方任务 ' + G.task[me.fac].k + '，' + G.task[me.fac].d + '，' + (G.tk[me.fac].done ? '已完成' : '未完成'));
  L.push('座位 ' + G.ps.map(p => p.c.k + '（声望' + p.f + (G.over ? '，' + p.fac + '，财富' + p.w : '') + '）').join('，'));
  L.push(''); L.push('【技能触发次数】'); G.ps.forEach(p => L.push(p.c.k + ' ' + p.c.s + ' ' + (G.stats[p.c.s] || 0) + ' 次'));
  if (G.notes.length) { L.push(''); L.push('【我的私人笔记】'); G.notes.forEach(n => L.push(noteTxt(n))); }
  L.push(''); L.push('【朝报】'); G.log.slice().reverse().forEach(l => L.push(l.t));
  return L.join('\n');
}
