// 生成压缩版单文件（发布用）：用 terser CLI 压缩游戏脚本后重新拼装
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');

execFileSync('npx', ['--yes', 'terser@5.38.1', path.join(root, 'src', 'game.js'), '-o', path.join(root, 'dist', 'game.min.js'), '--compress', '--mangle'], {
  stdio: 'inherit',
  shell: true,
});

let head = read('src', 'head.html')
  .replace(/<!-- Privacy-friendly analytics by Plausible -->[\s\S]*?<\/script>\s*/, '')
  .replace(/<!-- Google Tag Manager -->[\s\S]*?<\/script>\s*/, '');
const tail = read('src', 'tail.html').replace(/<script type="module" src="https:\/\/static\.cloudflareinsights[^>]*><\/script>\s*/g, '');

const file = path.join(root, 'dist', 'saltline.min.html');
fs.writeFileSync(file, head + read('dist', 'game.min.js') + tail, 'utf8');
console.log('built', file, (fs.statSync(file).size / 1048576).toFixed(2) + ' MB');
