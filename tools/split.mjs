// 把单文件 HTML 拆成 head / 游戏脚本 / tail 三段，便于美化与编辑后重新合并
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const srcHtml = path.join(root, 'src', 'saltline-original.html');
const outDir = path.join(root, 'src');
const html = fs.readFileSync(srcHtml, 'utf8');

const marker = '(()=>{var bT=Object.defineProperty';
const start = html.indexOf(marker);
if (start < 0) throw new Error('未找到游戏脚本起始标记');
const end = html.indexOf('</script>', start);
if (end < 0) throw new Error('未找到游戏脚本结束标记');

fs.writeFileSync(path.join(outDir, 'head.html'), html.slice(0, start), 'utf8');
fs.writeFileSync(path.join(outDir, 'game.min.js'), html.slice(start, end), 'utf8');
fs.writeFileSync(path.join(outDir, 'tail.html'), html.slice(end), 'utf8');

console.log('head', start, 'js', end - start, 'tail', html.length - end);
