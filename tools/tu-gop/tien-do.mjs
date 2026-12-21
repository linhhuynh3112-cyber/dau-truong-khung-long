// Đọc các tệp nhiệm vụ trong docs/tien-do/<luồng>/<MÃ>.md và bảng tin của máy tự gộp.
//   npm run tiendo               in tổng hợp bốn luồng
//   npm run tiendo -- gameplay   in việc kế tiếp của một luồng (các phiên AI dùng lệnh này)

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LUONG } from './pham-vi.mjs';

export const TRANG_THAI = ['Sẵn sàng', 'Xong', 'Bị chặn', 'Hoãn'];
export const UU_TIEN = ['Cao', 'Thường', 'Thấp'];
export const TEN = { 'do-hoa': 'Đồ họa', gameplay: 'Gameplay', 'cot-truyen': 'Cốt truyện', 'hieu-nang': 'Hiệu năng' };

const truong = (text, ten) => new RegExp(`^- \\*\\*${ten}:\\*\\*\\s*(.*)$`, 'm').exec(text)?.[1].trim() ?? '';

export function docNhiemVu(goc) {
  const out = [];
  const loi = [];
  for (const luong of LUONG) {
    const dir = join(goc, 'docs/tien-do', luong);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).sort()) {
      const m = /^([A-Z]{2}-\d{3})\.md$/.exec(file);
      if (!m) continue;
      const text = readFileSync(join(dir, file), 'utf8');
      const tieuDe = /^# ([A-Z]{2}-\d{3}) — (.+)$/m.exec(text);
      const trangThai = truong(text, 'Trạng thái');
      if (!tieuDe || tieuDe[1] !== m[1]) loi.push(`${luong}/${file}: dòng tiêu đề phải là "# ${m[1]} — <tên>"`);
      if (!TRANG_THAI.includes(trangThai)) loi.push(`${luong}/${file}: trạng thái lạ "${trangThai}"`);
      const uuTien = truong(text, 'Ưu tiên') || 'Thường';
      if (!UU_TIEN.includes(uuTien)) loi.push(`${luong}/${file}: ưu tiên lạ "${uuTien}" (dùng Cao, Thường hoặc Thấp)`);
      out.push({
        luong,
        ma: m[1],
        ten: tieuDe?.[2].trim() ?? '',
        trangThai,
        phuThuoc: truong(text, 'Phụ thuộc').match(/[A-Z]{2}-\d{3}/g) ?? [],
        uuTien,
        truc: truong(text, 'Trục'),
        moc: truong(text, 'Mốc'),
      });
    }
  }
  return { nhiemVu: out, loi };
}

/** Đọc lại các bảng trong docs/BANG_TIN.md do máy tự gộp viết. */
export function docBangTin(goc) {
  const path = join(goc, 'docs/BANG_TIN.md');
  const tin = { dangMo: [], tuChoi: [] };
  if (!existsSync(path)) return tin;
  let muc = '';
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (line.startsWith('## ')) muc = line.slice(3).trim();
    const m = /^\| #(\d+) \| ([a-z-]+) \| ([A-Z]{2}-\d{3}) \| ([^|]*) \|/.exec(line);
    if (!m) continue;
    const row = { so: Number(m[1]), luong: m[2], ma: m[3], ghiChu: m[4].trim() };
    if (muc === 'PR đang mở') tin.dangMo.push(row);
    if (muc === 'Bị từ chối gần đây') tin.tuChoi.push(row);
  }
  return tin;
}

/**
 * Các nhiệm vụ một luồng nhận được ngay: Sẵn sàng, mọi phụ thuộc đã Xong, chưa có PR đang mở.
 * Xếp theo ưu tiên (Cao, Thường, Thấp) rồi theo mã.
 */
export function viecNhanDuoc(nhiemVu, tin, luong) {
  const xong = new Set(nhiemVu.filter((n) => n.trangThai === 'Xong').map((n) => n.ma));
  const dangMo = new Set(tin.dangMo.map((r) => r.ma));
  const hang = (n) => Math.max(0, UU_TIEN.indexOf(n.uuTien ?? 'Thường'));
  return nhiemVu
    .filter((n) => n.luong === luong && n.trangThai === 'Sẵn sàng')
    .filter((n) => !dangMo.has(n.ma) && n.phuThuoc.every((p) => xong.has(p)))
    .sort((a, b) => hang(a) - hang(b) || a.ma.localeCompare(b.ma));
}

/** Nhiệm vụ một luồng nên làm tiếp. */
export function viecKeTiep(nhiemVu, tin, luong) {
  return viecNhanDuoc(nhiemVu, tin, luong)[0] ?? null;
}

export function tongHop(nhiemVu, tin) {
  return LUONG.map((luong) => {
    const cua = nhiemVu.filter((n) => n.luong === luong);
    const dem = Object.fromEntries(TRANG_THAI.map((s) => [s, cua.filter((n) => n.trangThai === s).length]));
    const ke = viecKeTiep(nhiemVu, tin, luong);
    const hangCho = viecNhanDuoc(nhiemVu, tin, luong).length;
    return { luong, dem, tong: cua.length, hangCho, keTiep: ke ? `${ke.ma} ${ke.ten}` : 'Không còn việc nhận được' };
  });
}

if (import.meta.filename === process.argv[1]) {
  const goc = join(import.meta.dirname, '..', '..');
  const { nhiemVu, loi } = docNhiemVu(goc);
  const tin = docBangTin(goc);
  const luong = process.argv[2];

  if (luong) {
    if (!LUONG.includes(luong)) {
      console.error(`Không có luồng "${luong}". Chọn một trong: ${LUONG.join(', ')}.`);
      process.exit(1);
    }
    const hang = viecNhanDuoc(nhiemVu, tin, luong);
    const ke = hang[0] ?? null;
    console.log(`Hàng chờ: ${hang.length} việc nhận được${hang.length > 0 ? ` (${hang.map((n) => n.ma).join(', ')})` : ''}.`);
    for (const r of tin.dangMo.filter((x) => x.luong === luong)) {
      console.log(`PR #${r.so} của ${r.ma} đang mở (${r.ghiChu}). Không làm lại nhiệm vụ này.`);
    }
    for (const r of tin.tuChoi.filter((x) => x.luong === luong)) {
      console.log(`PR #${r.so} của ${r.ma} từng bị máy từ chối: ${r.ghiChu}. Đọc lý do trước khi làm lại.`);
    }
    if (ke) {
      console.log(`VIỆC KẾ TIẾP: ${ke.ma} — ${ke.ten}`);
      console.log(`Tệp nhiệm vụ: docs/tien-do/${luong}/${ke.ma}.md`);
    } else {
      console.log('VIỆC KẾ TIẾP: hàng chờ trống. Lập nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4 và làm ngay việc đầu tiên.');
    }
  } else {
    const pad = (s, n) => String(s).padEnd(n);
    console.log(pad('Luồng', 12) + TRANG_THAI.map((s) => pad(s, 10)).join('') + pad('Hàng chờ', 10) + 'Việc kế tiếp');
    const rows = tongHop(nhiemVu, tin);
    for (const r of rows) {
      console.log(pad(TEN[r.luong], 12) + TRANG_THAI.map((s) => pad(r.dem[s], 10)).join('') + pad(r.hangCho, 10) + r.keTiep);
    }
    const tong = rows.reduce((n, r) => n + r.tong, 0);
    const xong = rows.reduce((n, r) => n + r.dem['Xong'], 0);
    console.log(`\nTổng: ${xong}/${tong} nhiệm vụ đã xong. PR đang mở: ${tin.dangMo.length}.`);
  }
  if (loi.length > 0) {
    console.error('\nCần sửa:');
    for (const l of loi) console.error(` - ${l}`);
    process.exit(1);
  }
}
