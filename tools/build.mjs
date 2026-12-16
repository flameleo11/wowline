// 组装单文件：head（去掉统计脚本）+ 游戏脚本 + tail
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');

let head = read('src', 'head.html');
head = head
  .replace(/<!-- Privacy-friendly analytics by Plausible -->[\s\S]*?<\/script>\s*/, '')
  .replace(/<!-- Google Tag Manager -->[\s\S]*?<\/script>\s*/, '');

let tail = read('src', 'tail.html').replace(/<script type="module" src="https:\/\/static\.cloudflareinsights[^>]*><\/script>\s*/g, '');

const game = read('src', 'game.js');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', 'saltline.html');
fs.writeFileSync(out, head + game + tail, 'utf8');
console.log('built', out, (fs.statSync(out).size / 1048576).toFixed(2) + ' MB');
