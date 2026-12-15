// 网页上的小工具：取元素、转义文字、弹窗、提示条、新手提示。
import { S } from '../engine/state.js';

export const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 弹窗问一个选择题。opts 是 [{l: 按钮文字, v: 返回值, d: 是否禁用}]。cancel 为真时加一个取消按钮，返回 null。
export function ask(title, desc, opts, cancel) {
  if (S.AUTO) return Promise.resolve(opts[0].v);
  return new Promise(res => {
    $('mt').textContent = title; $('md').textContent = desc || '';
    const all = cancel ? opts.concat([{ l: '取消', v: null }]) : opts;
    $('mbtns').innerHTML = all.map((o, i) => '<button data-i="' + i + '"' + (o.d ? ' disabled' : '') + (i === 0 ? ' class="pri"' : '') + '>' + esc(o.l) + '</button>').join('');
    $('mbtns').querySelectorAll('button').forEach(b => b.onclick = () => { $('modal').classList.remove('on'); res(all[+b.dataset.i].v); });
    $('modal').classList.add('on');
    $('mbtns').querySelector('button:not([disabled])')?.focus();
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
  const v = await ask('新手提示 · ' + title, text, [{ l: '知道了', v: 1 }, { l: '不再显示提示', v: 0 }]);
  if (!v) { TIPOFF = true; saveTip(); }
}
export function resetTips() { SEEN = new Set(); TIPOFF = false; saveTip(); }
