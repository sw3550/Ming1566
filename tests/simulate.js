// 自动对局模拟：六个电脑玩家打很多局，检查规则有没有出错，再看整体数据是否正常。
// 用法：npm test（默认 300 局），或 npm run sim -- 1000 follow
//   第一个参数是局数，第二个参数是上疏规则 seal（密封）或 follow（跟风递减）
import { S } from '../src/engine/state.js';
import { CFG } from '../src/data/config.js';
import { newGame } from '../src/engine/game.js';

const N = +process.argv[2] || 300;
S.AUTO = true;
S.speed = 0;
S.mode = process.argv[3] || 'seal';

const problems = [];
const check = (cond, msg) => { if (!cond) problems.push(msg); };

let wins = { 严党: 0, 清流: 0, 平局: 0 }, rounds = 0, evid = 0, tasks = 0, mzRight = 0, liars = 0, readOk = 0, readN = 0;
const skills = {};

for (let g = 0; g < N; g++) {
  const r = await newGame();
  const G = S.G;
  check(r && G.over, `第 ${g + 1} 局没有正常结束`);
  check(r.rounds >= 1 && r.rounds <= CFG.maxRounds, `第 ${g + 1} 局轮数不对：${r.rounds}`);
  check(r.rounds === CFG.maxRounds || r.t.严党 >= CFG.target || r.t.清流 >= CFG.target, `第 ${g + 1} 局提前结束但没人到目标分`);
  check(G.ps.every(p => p.w >= 0), `第 ${g + 1} 局有人财富是负数`);
  check(G.ps.filter(p => p.off).length + G.pool.length === 8, `第 ${g + 1} 局官职总数不是 8`);
  check(new Set(G.ps.filter(p => p.off).map(p => p.off)).size === G.ps.filter(p => p.off).length, `第 ${g + 1} 局有两人握着同一个官职`);
  check(G.ps.every(p => Number.isFinite(p.f)), `第 ${g + 1} 局声望出现非数字`);
  check(G.ps.every(p => p.decl === '严党' || p.decl === '清流'), `第 ${g + 1} 局有人没有宣称阵营`);

  wins[r.w || '平局']++;
  rounds += r.rounds; evid += r.evid; mzRight += G.mzOk;
  liars += r.liars; readOk += r.read.ok; readN += r.read.n;
  tasks += (r.tasks.严党 ? 1 : 0) + (r.tasks.清流 ? 1 : 0);
  for (const [k, v] of Object.entries(r.stats)) skills[k] = (skills[k] || 0) + v;
}

const pct = x => (100 * x / N).toFixed(0) + '%';
console.log(`模拟 ${N} 局（${S.mode === 'seal' ? '密封上疏' : '跟风递减'}）`);
console.log(`严党胜 ${pct(wins.严党)}，清流胜 ${pct(wins.清流)}，平局 ${pct(wins.平局)}`);
console.log(`平均 ${(rounds / N).toFixed(1)} 轮结束，每局上疏 ${(evid / N).toFixed(1)} 次，密奏猜中 ${(mzRight / N).toFixed(1)} 次，阵营任务完成 ${(tasks / N).toFixed(2)} 个`);
console.log(`每局开局说谎 ${(liars / N).toFixed(1)} 人；结束时电脑对别人阵营有倾向的判断里，看对 ${(100 * readOk / Math.max(1, readN)).toFixed(0)}%（共 ${(readN / N).toFixed(1)} 个判断）`);
console.log('每局技能平均触发：' + Object.entries(skills).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / N).toFixed(2)}`).join('，'));

if (problems.length) {
  console.error(`\n发现 ${problems.length} 个问题：`);
  [...new Set(problems)].slice(0, 20).forEach(p => console.error(' - ' + p));
  process.exit(1);
}
console.log('\n没有发现规则错误。');
