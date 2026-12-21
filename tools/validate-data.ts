// Kiểm tra dữ liệu và nội dung trước khi gộp. Chạy: npm run validate
// Bất kỳ luồng nào sửa data/ hoặc content/ đều phải chạy lệnh này.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import cardsJson from '../data/cards.json';
import configJson from '../data/config.json';
import { GROUPS } from '../src/rules/counters';
import type { CardFile, Config } from '../src/rules/types';

const file = cardsJson as CardFile;
const config = configJson as Config;
const errors: string[] = [];
const check = (ok: boolean, message: string) => {
  if (!ok) errors.push(message);
};
const root = join(import.meta.dirname, '..');

// --- Lá bài ---------------------------------------------------------------
const all = [...file.khungLong, ...file.hoTro];
const ids = new Set<string>();
for (const c of all) {
  check(/^[a-z0-9_]+$/.test(c.ma), `Mã "${c.ma}" chỉ được dùng chữ thường, số và gạch dưới`);
  check(!ids.has(c.ma), `Trùng mã "${c.ma}"`);
  ids.add(c.ma);
  check(Number.isInteger(c.gia) && c.gia >= 0 && c.gia <= 5, `${c.ma}: giá phải từ 0 đến 5`);
}
for (const d of file.khungLong) {
  check(GROUPS.includes(d.nhom), `${d.ma}: nhóm "${d.nhom}" không tồn tại`);
  check(d.gia >= 1, `${d.ma}: khủng long có giá từ 1`);
  check(d.sucManh >= 1 && d.sucManh <= 10, `${d.ma}: Sức mạnh phải từ 1 đến 10`);
  const standard = d.gia * 2 - (d.kyNang ? 1 : 0);
  check(
    Math.abs(d.sucManh - standard) <= 1,
    `${d.ma}: Sức mạnh ${d.sucManh} lệch quá 1 so với chuẩn ${standard} (GDD mục 4)`,
  );
  if (d.kyNang) {
    check(d.kyNang.moTa.split(/\s+/).length <= 20, `${d.ma}: lời kỹ năng dài quá 20 chữ`);
  }
  for (const [key, dir] of [
    ['moHinh', 'models'],
    ['tranh', 'art'],
  ] as const) {
    const path = d[key];
    if (path) check(existsSync(join(root, 'public/assets', dir, path)), `${d.ma}: thiếu tệp ${dir}/${path}`);
  }
}
for (const g of GROUPS) {
  for (const cost of Object.keys(config.duongCongGia)) {
    const n = file.khungLong.filter((d) => d.nhom === g && d.gia === Number(cost)).length;
    check(n >= 1, `Nhóm ${g} thiếu khủng long giá ${cost}`);
  }
}
const deckDinos = Object.values(config.duongCongGia).reduce((a, b) => a + b, 0);
check(
  deckDinos + config.soLaHoTro === config.soLaTrongBo,
  `Khuôn bộ bài không khớp: ${deckDinos} khủng long + ${config.soLaHoTro} hỗ trợ ≠ ${config.soLaTrongBo}`,
);
const readySupports = file.hoTro.filter((h) => h.daLapTrinh).length;
check(
  readySupports * config.toiDaBanSao >= config.soLaHoTro,
  `Chưa đủ lá hỗ trợ đã lập trình để phát ${config.soLaHoTro} lá`,
);

// --- Lời thoại giao diện --------------------------------------------------
const stringDir = join(root, 'content/strings');
const streamKeys = new Map<string, string>();
for (const name of readdirSync(stringDir).filter((f) => f.endsWith('.json'))) {
  const strings = JSON.parse(readFileSync(join(stringDir, name), 'utf8')) as Record<string, string>;
  for (const [key, value] of Object.entries(strings)) {
    check(typeof value === 'string' && value.trim().length > 0, `${name}: khóa "${key}" trống`);
    check(/^[a-zA-Z0-9_.-]+$/.test(key), `${name}: khóa "${key}" có ký tự lạ`);
    // vi.json được phép trùng khóa để chỉnh câu chữ; các tệp theo luồng thì không được trùng nhau.
    if (name === 'vi.json') continue;
    check(!streamKeys.has(key), `${name}: khóa "${key}" đã có trong ${streamKeys.get(key)}`);
    streamKeys.set(key, name);
  }
}

// --- Nội dung không được nhắc tới thương hiệu khác (AGENTS.md, mục an toàn và pháp lý) -----
const banned = /jurassic|indominus|indoraptor|pok[eé]mon|yu-?gi-?oh|digimon|disney|marvel|godzilla/i;
const scan = (dir: string) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) scan(path);
    else if (/\.(json|md)$/.test(entry.name)) {
      const hit = banned.exec(readFileSync(path, 'utf8'));
      check(!hit, `${path.slice(root.length + 1)}: nhắc tới thương hiệu khác ("${hit?.[0]}")`);
    }
  }
};
scan(join(root, 'content'));
scan(join(root, 'data'));

// --- Cốt truyện -----------------------------------------------------------
const chapterDir = join(root, 'content/story/chapters');
for (const name of readdirSync(chapterDir).filter((f) => f.endsWith('.json'))) {
  const chapter = JSON.parse(readFileSync(join(chapterDir, name), 'utf8')) as {
    ma?: string;
    tieuDe?: string;
    canh?: { ma?: string; loiThoai?: { nguoiNoi?: string; loi?: string }[]; theBai?: string[] }[];
  };
  check(!!chapter.ma && !!chapter.tieuDe, `${name}: thiếu "ma" hoặc "tieuDe"`);
  for (const scene of chapter.canh ?? []) {
    for (const line of scene.loiThoai ?? []) {
      check(!!line.nguoiNoi && !!line.loi, `${name}/${scene.ma}: lời thoại thiếu người nói hoặc lời`);
      check((line.loi ?? '').split(/\s+/).length <= 25, `${name}/${scene.ma}: một câu thoại dài quá 25 chữ`);
    }
    for (const ma of scene.theBai ?? []) check(ids.has(ma), `${name}/${scene.ma}: không có lá bài "${ma}"`);
  }
}

if (errors.length > 0) {
  console.error(`Dữ liệu có ${errors.length} lỗi:`);
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log(
  `Dữ liệu hợp lệ: ${file.khungLong.length} khủng long, ${file.hoTro.length} lá hỗ trợ (${readySupports} đã lập trình).`,
);
