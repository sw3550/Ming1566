// 网页上的小工具：取元素、转义文字、弹窗、提示条、新手提示。
import { S } from '../engine/state.js';
import { FACE, THOUGHT, TASK, ico } from './art.js';

export const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 选择目标时用公开头像。密奏列出所有候选牌，不能用当前局的底牌来选图。
function optionHTML(o, i) {
  let image = ico(o.icon);
  if (o.v?.c) image = '<img class="target" src="' + FACE[o.v.c.k] + '" alt="">';
  if (typeof o.v === 'string' && THOUGHT[o.v]) image = '<img class="guess" src="' + THOUGHT[o.v] + '" alt="">';
  const group = o.group ? '<div class="group">' + ico(o.group) + esc(o.group) + '</div>' : '';
  const cls = o.detail ? 'job-choice' : i === 0 && !o.d ? 'pri' : '';
  return group + '<button data-i="' + i + '" class="' + cls + '"' + (o.d ? ' disabled' : '') + '>'
    + image + '<span>' + esc(o.l) + '</span>' + (o.detail ? '<small>' + esc(o.detail) + '</small>' : '') + '</button>';
}

// opts 中的 l 是文字，v 是返回值，d 表示禁用。只有可以取消的提问允许按 Esc 退出。
export function ask(title, desc, opts, cancel, picture = '') {
  if (S.AUTO) return Promise.resolve(opts[0].v);
  return new Promise(res => {
    const dialog = $('modal'), buttons = $('mbtns');
    $('mt').textContent = title;
    $('md').textContent = desc || '';
    $('promptArt').innerHTML = picture ? '<img src="' + picture + '" alt="">' : '';
    const all = cancel ? opts.concat([{ l: '取消', v: null }]) : opts;
    const finish = value => { dialog.close(); res(value); };
    buttons.innerHTML = all.map(optionHTML).join('');
    buttons.querySelectorAll('button').forEach(b => b.onclick = () => finish(all[+b.dataset.i].v));
    dialog.oncancel = e => { e.preventDefault(); if (cancel) finish(null); };
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}

// 屏幕上方弹出的提示条
export function toast(t) {
  const d = document.createElement('div'); d.textContent = t;
  $('toast').appendChild(d);
  setTimeout(() => d.remove(), Math.max(2600, S.speed * 5));
}

// 新手提示：每条只出现一次，可以全部关掉。记在浏览器里。
let SEEN = new Set(), TIPOFF = false;
try { SEEN = new Set(JSON.parse(localStorage.getItem('tut1566') || '[]')); TIPOFF = localStorage.getItem('tut1566off') === '1'; } catch (e) { /* 浏览器不让存就算了 */ }
function saveTip() { try { localStorage.setItem('tut1566', JSON.stringify([...SEEN])); localStorage.setItem('tut1566off', TIPOFF ? '1' : '0'); } catch (e) { /* 同上 */ } }

export async function tip(k, title, text) {
  if (S.AUTO || TIPOFF || SEEN.has(k) || !S.G || !S.G.me) return;
  SEEN.add(k); saveTip();
  const me = S.G.me;
  const picture = k === 'start' ? FACE[me.c.k] : k === 'task' ? TASK[S.G.task[me.fac].k] : '';
  const v = await ask('新手提示 · ' + title, text, [{ l: '知道了', v: 1 }, { l: '不再显示提示', v: 0 }], false, picture);
  if (!v) { TIPOFF = true; saveTip(); }
}
export function resetTips() { SEEN = new Set(); TIPOFF = false; saveTip(); }
