// Kiểm tra một PR có nằm trọn trong phần sở hữu của luồng hay không.
// Thuần logic, không gọi mạng: dùng chung cho máy tự gộp và cho test.

export const LUONG = ['do-hoa', 'gameplay', 'cot-truyen', 'hieu-nang'];

/** Đổi mẫu đường dẫn kiểu "src/ui/**" thành biểu thức chính quy. */
export function mauThanhRegex(mau) {
  const escaped = mau.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  const body = escaped.replace(/\*\*/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0000/g, '.*');
  return new RegExp(`^${body}$`);
}

export function khop(tep, cacMau) {
  return cacMau.some((m) => mauThanhRegex(m).test(tep));
}

/**
 * Đọc tiêu đề PR. Mẫu đúng: "[gameplay] GP-002: thêm kỹ năng Tiếng gầm".
 * Đổi hợp đồng: "[hop-dong] [gameplay] GP-003: ...".
 */
export function docTieuDe(tieuDe, tienTo) {
  const m = /^(\[hop-dong\]\s*)?\[([a-z-]+)\]\s+([A-Z]{2})-(\d{3}):\s+\S/.exec(tieuDe.trim());
  if (!m) return { hopLe: false, lyDo: 'Tiêu đề không đúng mẫu "[<luồng>] <MÃ>: <việc đã làm>".' };
  const [, hopDong, luong, chu, so] = m;
  if (!LUONG.includes(luong)) return { hopLe: false, lyDo: `Không có luồng "${luong}".` };
  if (tienTo[luong] !== chu) {
    return { hopLe: false, lyDo: `Mã ${chu}-${so} không thuộc luồng ${luong} (luồng này dùng ${tienTo[luong]}-).` };
  }
  return { hopLe: true, luong, ma: `${chu}-${so}`, hopDong: Boolean(hopDong) };
}

/** Phân loại các tệp bị sửa: được phép, thuộc phần bảo vệ, hay nằm ngoài phần của luồng. */
export function kiemPhamVi(luong, cacTep, soHuu) {
  const duocPhep = [
    ...soHuu.luong[luong],
    ...soHuu.moiLuong.map((m) => m.replaceAll('{luong}', luong)),
  ];
  const baoVe = [];
  const ngoai = [];
  for (const tep of cacTep) {
    if (khop(tep, soHuu.baoVe)) baoVe.push(tep);
    else if (!khop(tep, duocPhep)) ngoai.push(tep);
  }
  return { duoc: baoVe.length === 0 && ngoai.length === 0, baoVe, ngoai };
}

/**
 * Quyết định cho một PR đang mở.
 * Trả về { quyetDinh: 'ung-vien' | 'giu' | 'bo-qua', lyDo, luong?, ma? }.
 */
export function xetPr(pr, cacTep, soHuu, repo) {
  if (pr.draft) return { quyetDinh: 'bo-qua', lyDo: 'PR nháp.' };
  if (pr.head.repo?.full_name !== repo) return { quyetDinh: 'bo-qua', lyDo: 'PR từ kho khác; máy không tự gộp.' };
  const nhan = pr.labels.map((l) => l.name);
  if (nhan.includes('giu-lai')) return { quyetDinh: 'bo-qua', lyDo: 'Có nhãn giu-lai.' };
  const t = docTieuDe(pr.title, soHuu.tienTo);
  if (!t.hopLe) return { quyetDinh: 'giu', lyDo: t.lyDo };
  if (t.hopDong) return { quyetDinh: 'giu', lyDo: 'PR đổi hợp đồng: cần chủ dự án xem.', luong: t.luong, ma: t.ma };
  const pv = kiemPhamVi(t.luong, cacTep, soHuu);
  if (!pv.duoc) {
    const phan = [];
    if (pv.baoVe.length > 0) phan.push(`Tệp được bảo vệ: ${pv.baoVe.join(', ')}.`);
    if (pv.ngoai.length > 0) phan.push(`Tệp ngoài phần của luồng ${t.luong}: ${pv.ngoai.join(', ')}.`);
    return { quyetDinh: 'giu', lyDo: phan.join(' '), luong: t.luong, ma: t.ma };
  }
  return { quyetDinh: 'ung-vien', lyDo: '', luong: t.luong, ma: t.ma };
}

/**
 * Xếp hàng các ứng viên: mỗi luồng chỉ PR cũ nhất được xét, rồi theo thứ tự ưu tiên luồng.
 * `ungVien` là danh sách { so, luong, taoLuc }.
 */
export function xepHang(ungVien, thuTu) {
  const cuNhat = new Map();
  for (const u of [...ungVien].sort((a, b) => a.taoLuc.localeCompare(b.taoLuc) || a.so - b.so)) {
    if (!cuNhat.has(u.luong)) cuNhat.set(u.luong, u);
  }
  return [...cuNhat.values()].sort((a, b) => thuTu.indexOf(a.luong) - thuTu.indexOf(b.luong));
}
