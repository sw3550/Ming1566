// 网页入口：把界面接到规则上，绑定顶栏按钮，开第一局。
import './ui/style.css';
import { S, hooks } from './engine/state.js';
import { newGame } from './engine/game.js';
import { $, ask, toast, tip, resetTips } from './ui/dom.js';
import { render, renderLog, renderStatic, record, selectSeat } from './ui/render.js';
import { humanTurn } from './ui/human.js';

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
    $('mt').textContent = '本局记录'; $('md').textContent = '自动复制没成功，请长按下面的文字全选复制。';
    $('mbtns').innerHTML = '<textarea readonly></textarea><button class="pri">关闭</button>';
    const ta = $('mbtns').querySelector('textarea'); ta.value = t;
    $('mbtns').querySelector('button').onclick = () => $('modal').classList.remove('on');
    $('modal').classList.add('on'); ta.focus(); ta.select();
  }
};
$('btnTip').onclick = () => { resetTips(); const b = $('btnTip'); b.textContent = '提示已重置'; setTimeout(() => b.textContent = '重看提示', 1500); };
$('btnNew').onclick = () => { $('modal').classList.remove('on'); newGame(); };
$('btnSpeed').onclick = e => {
  S.speed = S.speed === 500 ? 150 : S.speed === 150 ? 900 : 500;
  e.target.textContent = '速度 ' + (S.speed === 150 ? '快' : S.speed === 900 ? '慢' : '正常');
};

// 手机上点别人的小卡，在下面展开看详情
$('table').onclick = e => {
  const s = e.target.closest('.seat[data-id]');
  if (!s || s.classList.contains('full') || s.classList.contains('pos0')) return;
  if (matchMedia('(max-width:699px)').matches) selectSeat(+s.dataset.id);
};
// 手机上朝报默认折叠
if (matchMedia('(max-width:699px)').matches) $('logBox').open = false;

newGame();
