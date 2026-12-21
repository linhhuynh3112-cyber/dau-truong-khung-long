// In bảng tổng hợp tiến độ của bốn luồng. Chạy: npm run tiendo
// Đọc các bảng trong docs/tien-do/*.md; không ghi tệp nào.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const dir = join(root, 'docs/tien-do');
const STATES = ['Sẵn sàng', 'Đang làm', 'Chờ duyệt', 'Xong', 'Bị chặn', 'Hoãn'];
const NAMES = { 'do-hoa': 'Đồ họa', gameplay: 'Gameplay', 'cot-truyen': 'Cốt truyện', 'hieu-nang': 'Hiệu năng' };

const rows = [];
const problems = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
  const stream = file.replace('.md', '');
  const count = Object.fromEntries(STATES.map((s) => [s, 0]));
  const next = [];
  for (const line of readFileSync(join(dir, file), 'utf8').split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    if (!/^[A-Z]{2}-\d{3}$/.test(cells[1] ?? '')) continue;
    const [, id, title, state] = cells;
    if (!STATES.includes(state)) {
      problems.push(`${file}: ${id} có trạng thái lạ "${state}"`);
      continue;
    }
    count[state] += 1;
    if (state === 'Sẵn sàng' && next.length === 0) next.push(`${id} ${title}`);
  }
  rows.push({ stream, count, next: next[0] ?? '(không còn việc Sẵn sàng)' });
}

const pad = (s, n) => String(s).padEnd(n);
console.log(pad('Luồng', 12) + STATES.map((s) => pad(s, 11)).join('') + 'Việc kế tiếp');
for (const r of rows) {
  console.log(
    pad(NAMES[r.stream] ?? r.stream, 12) + STATES.map((s) => pad(r.count[s], 11)).join('') + r.next,
  );
}
const total = rows.reduce((n, r) => n + Object.values(r.count).reduce((a, b) => a + b, 0), 0);
const done = rows.reduce((n, r) => n + r.count['Xong'], 0);
console.log(`\nTổng: ${done}/${total} nhiệm vụ đã xong.`);
if (problems.length > 0) {
  console.error('\nCần sửa:');
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}
