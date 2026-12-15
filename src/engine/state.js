// 整局游戏共用的状态。G 是当前这一局，其他文件通过 import { S } 读写。
// 规则代码不直接碰网页，凡是要显示或要问玩家的地方，都通过 hooks 交给界面去做。

const search = (globalThis.location && globalThis.location.search) || '';

export const S = {
  G: null,          // 当前这一局
  gameId: 0,        // 每开新局加 1，用来停掉旧局
  AUTO: /auto=1/.test(search), // 全部电脑自动对打（测试用）
  MEMO: /memo=1/.test(search), // 0 号电脑只上疏（测试用）
  mode: (search.match(/mode=(\w+)/) || [])[1] || 'seal', // seal 密封上疏，follow 跟风递减
  speed: /auto=1/.test(search) ? 0 : 500,
};

// 界面在启动时把这些换成真的实现。测试时保持默认，什么也不显示。
export const hooks = {
  render() {},
  renderLog() {},
  renderStatic() {},
  toast(_text) {},
  // 问玩家一个选择题，返回选中项的 v
  ask(_title, _desc, opts) { return Promise.resolve(opts[0].v); },
  // 新手提示
  tip() { return Promise.resolve(); },
  // 轮到真人玩家
  humanTurn() { return Promise.resolve(); },
  // 一局结束
  gameOver() {},
};

export const sleep = ms => (ms > 0 ? new Promise(r => setTimeout(r, ms)) : Promise.resolve());
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = a => a[Math.floor(Math.random() * a.length)];
