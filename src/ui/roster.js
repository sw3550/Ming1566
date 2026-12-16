// 人物志只用公开的角色资料，不读取本局的身份、阵营或心思。
import { CH } from '../data/characters.js';
import { FACE } from './art.js';
import { $, esc } from './dom.js';

const cast = [{ k: '嘉靖', s: '皇帝', d: '每轮按两张心思牌评断上疏。嘉靖不占玩家座位。' }, ...CH];
const dialog = $('roster');

function choose(name) {
  const c = cast.find(x => x.k === name);
  // 只为正在查看的人物加载大图。较小的窗口可以沿用牌桌的小像。
  const large = new URL(`../../assets/game/profiles/${name}.webp`, import.meta.url).href;
  $('profile').innerHTML = '<img src="' + FACE[name] + '" srcset="' + FACE[name] + ' 264w, ' + large
    + ' 608w" sizes="(max-width:699px) 158px, 302px" alt="' + esc(name) + '画像">'
    + '<div><h3>' + esc(c.k) + '</h3><b>' + esc(c.s) + (c.t ? ' · ' + c.t : '') + '</b><p>' + esc(c.d) + '</p></div>';
  for (const b of $('cast').children) b.setAttribute('aria-pressed', String(b.dataset.name === name));
}

export function showRoster(name) {
  if (!$('cast').children.length) {
    $('cast').innerHTML = cast.map(c => '<button data-name="' + esc(c.k) + '"><img src="'
      + FACE[c.k] + '" alt="">' + esc(c.k) + '</button>').join('');
  }
  choose(name);
  dialog.showModal();
  $('cast').querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest' });
}

$('cast').onclick = e => {
  const b = e.target.closest('button');
  if (b) choose(b.dataset.name);
};
$('closeRoster').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
