// Kiểm tra ngân sách dung lượng sau khi build. Chạy: npm run build && npm run budget
// Con số nằm ở src/perf/budget.json; chỉ luồng Hiệu năng được nới.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = join(import.meta.dirname, '..');
const budget = JSON.parse(readFileSync(join(root, 'src/perf/budget.json'), 'utf8'));
const dist = join(root, 'dist');

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

let files;
try {
  files = walk(dist);
} catch {
  console.error('Chưa có thư mục dist. Chạy "npm run build" trước.');
  process.exit(1);
}

const kb = (n) => Math.round((n / 1024) * 10) / 10;
const gz = (ext) =>
  files.filter((f) => extname(f) === ext).reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0);
const total = files.reduce((sum, f) => sum + statSync(f).size, 0);

const rows = [
  ['JavaScript (gzip)', kb(gz('.js')), budget.jsGzipKB],
  ['CSS (gzip)', kb(gz('.css')), budget.cssGzipKB],
  ['Toàn bộ dist', kb(total), budget.tongDistKB],
];
for (const f of files) {
  const ext = extname(f).toLowerCase();
  const size = kb(statSync(f).size);
  const name = f.slice(dist.length + 1);
  if (['.glb', '.gltf'].includes(ext)) rows.push([`Mô hình ${name}`, size, budget.moiMoHinhKB]);
  if (['.png', '.jpg', '.jpeg', '.webp', '.avif'].includes(ext)) rows.push([`Ảnh ${name}`, size, budget.moiAnhKB]);
}

let failed = false;
for (const [label, value, limit] of rows) {
  const ok = value <= limit;
  if (!ok) failed = true;
  console.log(`${ok ? 'ĐẠT ' : 'VƯỢT'}  ${label}: ${value} KB / ${limit} KB`);
}
if (failed) {
  console.error('\nVượt ngân sách hiệu năng. Xem docs/luong/hieu-nang.md.');
  process.exit(1);
}
