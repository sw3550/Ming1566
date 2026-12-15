// 网页入口：把界面接到规则上，绑定顶栏按钮，开第一局。
import './ui/style.css';
import { S, hooks } from './engine/state.js';
import { newGame } from './engine/game.js';
import { $, ask, toast, tip, resetTips } from './ui/dom.js';
import { render, renderLog, renderStatic, record, selectSeat, renderTable, narrow } from './ui/render.js';
import { humanTurn } from './ui/human.js';
import { showRoster } from './ui/roster.js';

Object.assign(hooks, {
  render, renderLog, renderStatic, toast, ask, tip, humanTurn,
  gameOver(r) {
    if (S.AUTO) { window.__result = { ...r, acts: S.G.log.map(l => l.t) }; return; }
    const me = S.G.me; if (!me) return;
    const { t, w, xsT } = r;
    ask(w ? (w === me.fac ? '你的阵营赢了' : '你的阵营输了') : '平局', '严党 ' + t.严党 + '，清流 ' + t.清流 + '。嘉靖的心思是 ' + xsT + '。',
      [{ l: '再来一局', v: 1 }, { l: '看看朝报', v: 0 }]).then(v => { if (v) newGame(); });
  },
});

$('btnCopy').onclick = async e => {
  e.preventDefault(); // 按钮在朝报标题里，不让它顺带折叠朝报
  const t = record();
  try {
    await navigator.clipboard.writeText(t);
    $('btnCopy').textContent = '已复制'; setTimeout(() => $('btnCopy').textContent = '复制本局记录', 1500);
  } catch (e) {
    // 手机上自动复制可能不成功，改成弹出文本框让玩家自己复制
    if ($('modal').open) { toast('自动复制没成功，请稍后重试。'); return; }
    $('promptArt').replaceChildren();
    $('mt').textContent = '本局记录'; $('md').textContent = '自动复制没成功，请长按下面的文字全选复制。';
    $('mbtns').innerHTML = '<textarea aria-label="本局记录" readonly></textarea><button class="pri">关闭</button>';
    const ta = $('mbtns').querySelector('textarea'); ta.value = t;
    $('mbtns').querySelector('button').onclick = () => $('modal').close();
    $('modal').oncancel = null;
    $('modal').showModal(); ta.select();
  }
};
$('btnTip').onclick = () => { resetTips(); const b = $('btnTip'); b.textContent = '提示已重置'; setTimeout(() => b.textContent = '重看提示', 1500); };
$('btnNew').onclick = newGame;
$('btnSpeed').onclick = e => {
  S.speed = S.speed === 500 ? 150 : S.speed === 150 ? 900 : 500;
  e.target.textContent = '速度 ' + (S.speed === 150 ? '快' : S.speed === 900 ? '慢' : '正常');
};

// 默认随系统配色，手动切换后沿用玩家的选择。
const dark = matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => document.documentElement.dataset.theme || (dark.matches ? 'dark' : 'light');
function updateThemeLabel() {
  const isDark = currentTheme() === 'dark';
  $('btnTheme').textContent = isDark ? '纸色' : '夜色';
  $('btnTheme').title = '切换为' + $('btnTheme').textContent;
}
try {
  const saved = localStorage.getItem('ming1566-theme');
  if (['dark', 'light'].includes(saved)) document.documentElement.dataset.theme = saved;
} catch { /* 无法读取偏好时跟随系统 */ }
updateThemeLabel();
dark.addEventListener('change', updateThemeLabel);
$('btnTheme').onclick = () => {
  const theme = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('ming1566-theme', theme); } catch { /* 只在当前页面生效 */ }
  updateThemeLabel();
};

$('btnRoster').onclick = () => showRoster(S.G.me?.c.k || '嘉靖');
$('table').onclick = e => {
  const portrait = e.target.closest('[data-person]');
  if (portrait) return showRoster(portrait.dataset.person);
  const compact = e.target.closest('.compact');
  if (compact) selectSeat(+compact.dataset.id);
};
// 手机上的五张小卡可以点开看详情，朝报默认折叠。
narrow.addEventListener('change', renderTable);
if (narrow.matches) $('logBox').open = false;

newGame();
