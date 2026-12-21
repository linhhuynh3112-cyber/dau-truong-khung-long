// Bước cuối của máy tự gộp: viết docs/BANG_TIN.md lên nhánh main.
// Các phiên AI không có mạng nên không xem được PR trên GitHub; bảng tin là cách chúng biết
// PR nào đang mở, PR nào bị từ chối và vì sao.
//   node tools/tu-gop/bang-tin.mjs          ghi lên main nếu nội dung đổi
//   node tools/tu-gop/bang-tin.mjs --thu    chỉ in ra màn hình

import { api, apiList, docSoHuu, GOC, NHAN, REPO, thu } from './github.mjs';
import { docTieuDe } from './pham-vi.mjs';
import { docNhiemVu, TEN, tongHop, TRANG_THAI } from './tien-do.mjs';

const soHuu = docSoHuu();
const sach = (s) => s.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const ma = (pr) => {
  const t = docTieuDe(pr.title, soHuu.tienTo);
  return t.hopLe ? { luong: t.luong, ma: t.ma } : { luong: '?', ma: '?' };
};
const bang = (dau, hang) =>
  hang.length === 0 ? 'Không có.' : [`| ${dau.join(' | ')} |`, `| ${dau.map(() => '---').join(' | ')} |`, ...hang].join('\n');

export function vietBangTin({ mo, dong, nhiemVu, gio }) {
  const xong = new Set(nhiemVu.filter((n) => n.trangThai === 'Xong').map((n) => n.ma));

  const dangMo = mo.map((pr) => {
    const nhan = pr.labels.map((l) => l.name);
    const tinhTrang = nhan.includes(NHAN.giu)
      ? 'Chờ chủ dự án'
      : nhan.includes(NHAN.nguoiGiu)
        ? 'Chủ dự án giữ lại'
        : pr.draft
          ? 'Nháp'
          : 'Chờ gộp';
    const m = ma(pr);
    return { so: pr.number, ...m, ghiChu: tinhTrang, tieuDe: sach(pr.title) };
  });

  const tuChoi = dong
    .filter((pr) => !pr.merged_at && pr.labels.some((l) => l.name === NHAN.tuChoi))
    .map((pr) => {
      const nhan = pr.labels.map((l) => l.name);
      const lyDo = nhan.includes('ly-do-xung-dot') ? 'Xung đột với main' : 'npm run check không đạt sau khi gộp thử';
      return { so: pr.number, ...ma(pr), ghiChu: lyDo };
    })
    .filter((r) => !xong.has(r.ma))
    .slice(0, 10);

  const vuaGop = dong
    .filter((pr) => pr.merged_at)
    .sort((a, b) => b.merged_at.localeCompare(a.merged_at))
    .slice(0, 10)
    .map((pr) => ({ so: pr.number, ...ma(pr), tieuDe: sach(pr.title) }));

  const tin = { dangMo, tuChoi };
  const tienDo = tongHop(nhiemVu, tin);
  const hang3 = (r) => `| #${r.so} | ${r.luong} | ${r.ma} | ${r.ghiChu} |`;

  return [
    '# Bảng tin',
    '',
    'Tệp này do máy tự gộp viết lên `main` sau mỗi lần chạy. Không sửa bằng tay: nội dung sẽ bị ghi đè.',
    '',
    `Cập nhật: ${gio}`,
    '',
    '## PR đang mở',
    '',
    bang(['PR', 'Luồng', 'Mã', 'Tình trạng', 'Tiêu đề'], dangMo.map((r) => `${hang3(r)} ${r.tieuDe} |`)),
    '',
    '## Bị từ chối gần đây',
    '',
    bang(['PR', 'Luồng', 'Mã', 'Lý do'], tuChoi.map(hang3)),
    '',
    '## Vừa gộp',
    '',
    bang(['PR', 'Luồng', 'Mã', 'Tiêu đề'], vuaGop.map((r) => `| #${r.so} | ${r.luong} | ${r.ma} | ${r.tieuDe} |`)),
    '',
    '## Tiến độ',
    '',
    bang(
      ['Luồng', ...TRANG_THAI, 'Việc kế tiếp'],
      tienDo.map((r) => `| ${TEN[r.luong]} | ${TRANG_THAI.map((s) => r.dem[s]).join(' | ')} | ${sach(r.keTiep)} |`),
    ),
    '',
  ].join('\n');
}

if (import.meta.filename === process.argv[1]) {
  const mo = apiList(`repos/${REPO}/pulls?state=open&base=main&per_page=100`);
  const dong = api('GET', `repos/${REPO}/pulls?state=closed&base=main&sort=updated&direction=desc&per_page=50`);
  const { nhiemVu } = docNhiemVu(GOC);
  const gio = `${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`;
  const moi = vietBangTin({ mo, dong, nhiemVu, gio });

  if (process.argv.includes('--thu')) {
    console.log(moi);
    process.exit(0);
  }
  const path = `repos/${REPO}/contents/docs/BANG_TIN.md`;
  const cu = thu(() => api('GET', `${path}?ref=main`));
  const noiDungCu = cu ? Buffer.from(cu.content, 'base64').toString('utf8') : '';
  const boGio = (s) => s.replace(/^Cập nhật: .*$/m, '');
  if (boGio(noiDungCu) === boGio(moi)) {
    console.log('Bảng tin không đổi.');
  } else {
    api('PUT', path, {
      message: 'tu-gop: cập nhật bảng tin',
      content: Buffer.from(moi, 'utf8').toString('base64'),
      branch: 'main',
      ...(cu ? { sha: cu.sha } : {}),
    });
    console.log('Đã ghi docs/BANG_TIN.md.');
  }
}
