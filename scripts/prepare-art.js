// 图录保留原尺寸。开发和打包时只从推荐版导出游戏用图。
import { mkdir, readFile, stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

// 按显示尺寸留出高密度屏幕的余量。没有单独指定的图标宽度为 64。
const widths = { P: 264, E: 824, T: 360, X: 120, B: 96, D: 640, U: 144 };
const qualities = { P: 84, E: 80, D: 74 };

async function exportImage(src, dest, width, quality, changed) {
  const cached = await stat(dest).catch(() => null);
  if (cached?.size && cached.mtimeMs > changed) return;
  await mkdir(dirname(dest), { recursive: true });
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(dest);
}

export async function prepareArt() {
  const manifest = 'docs/visual-assets.json';
  const { items } = JSON.parse(await readFile(manifest, 'utf8'));
  const updated = Math.max((await stat(manifest)).mtimeMs, (await stat('scripts/prepare-art.js')).mtimeMs);
  await Promise.all(items.map(async ({ id, name, preferred }) => {
    const src = preferred.path, kind = id[0];
    if (!/^assets\/visual\/[a-z]+\/[a-z0-9-]+\.webp$/.test(src)) throw new Error('美术图路径有误：' + src);
    const changed = Math.max(updated, (await stat(src)).mtimeMs);
    const dest = src.replace('assets/visual/', 'assets/game/');
    await exportImage(src, dest, widths[kind] ?? 64, qualities[kind] ?? 85, changed);

    // 人物志的大图按人名查找，不依赖角色在数据中的排列顺序。
    if (kind === 'P') {
      if (!/^\p{Script=Han}+$/u.test(name)) throw new Error('人物文件名有误：' + name);
      await exportImage(src, 'assets/game/profiles/' + name + '.webp', 608, 86, changed);
    }
  }));
}
