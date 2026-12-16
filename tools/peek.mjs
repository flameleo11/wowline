// 查看 head.html 结构：跳过超长的 base64 行
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const head = fs.readFileSync(path.join(root, 'src', 'head.html'), 'utf8');
head.split('\n').forEach((line, i) => {
  const shown = line.length > 300 ? line.slice(0, 160) + ` ... [${line.length} chars]` : line;
  console.log(String(i + 1).padStart(3), shown);
});
console.log('--- TAIL ---');
console.log(fs.readFileSync(path.join(root, 'src', 'tail.html'), 'utf8'));
