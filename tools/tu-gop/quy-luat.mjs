// Các phép kiểm của quy luật phát triển liên tục (docs/PHAT_TRIEN.md).
// Thuần logic, không đọc tệp, không gọi mạng: dùng cho lệnh kết thúc phiên và cho test.

const muc = (text, ten) => {
  const dong = text.split('\n');
  const dau = dong.findIndex((d) => d.trim() === `## ${ten}`);
  if (dau < 0) return null;
  const het = dong.findIndex((d, i) => i > dau && d.startsWith('## '));
  return dong.slice(dau + 1, het < 0 ? undefined : het).join('\n');
};
const truong = (text, ten) => new RegExp(`^- \\*\\*${ten}:\\*\\*[ \\t]*(.*)$`, 'm').exec(text)?.[1].trim() ?? '';
const daDien = (v) => v.length >= 2 && !v.startsWith('<') && !/^(không|chưa có|n\/a)\.?$/i.test(v);

/** Các dòng bắt buộc trong mục "Tiến bộ của đợt này" của tệp bàn giao. */
export const DONG_TIEN_BO = ['Người chơi được gì', 'Trước', 'Sau', 'Bằng chứng'];

/** Trả về danh sách lỗi của mục "Tiến bộ của đợt này" trong một tệp bàn giao. Rỗng là đạt. */
export function kiemTienBo(banGiao) {
  const phan = muc(banGiao, 'Tiến bộ của đợt này');
  if (phan === null) return ['Tệp bàn giao thiếu mục "## Tiến bộ của đợt này".'];
  return DONG_TIEN_BO.filter((ten) => !daDien(truong(phan, ten))).map(
    (ten) => `Mục "Tiến bộ của đợt này" chưa điền dòng "- **${ten}:**".`,
  );
}

/** Thư mục chỉ chứa giấy tờ của quy trình: PR chỉ sửa trong đây thì chưa thay đổi gì ở game. */
const GIAY_TO = ['docs/tien-do/', 'docs/ban-giao/', 'docs/yeu-cau/'];

/** PR có chạm vào sản phẩm (mã, dữ liệu, nội dung, tài nguyên, tài liệu thiết kế) hay chỉ có giấy tờ? */
export function coThucChat(cacTep) {
  return cacTep.some((t) => !GIAY_TO.some((g) => t.startsWith(g)));
}

/** Các trường một nhiệm vụ do luồng tự lập phải có. */
export const TRUONG_NHIEM_VU = ['Mốc', 'Trục', 'Người chơi được gì', 'Tiêu chí xong', 'Cách chứng minh'];

/** Trả về danh sách lỗi của một tệp nhiệm vụ mới lập. `cacTruc` là các trục hợp lệ của luồng. */
export function loiNhiemVuMoi(text, cacTruc) {
  const loi = TRUONG_NHIEM_VU.filter((ten) => !daDien(truong(text, ten))).map((ten) => `thiếu dòng "- **${ten}:**"`);
  const truc = truong(text, 'Trục');
  if (daDien(truc) && !cacTruc.includes(truc)) loi.push(`trục "${truc}" không có trong danh sách: ${cacTruc.join(', ')}`);
  const moc = truong(text, 'Mốc');
  if (daDien(moc) && !/^M[1-5]$/.test(moc)) loi.push(`mốc "${moc}" phải là một trong M1 đến M5`);
  return loi;
}

/** Hàng chờ nên trải trên ít nhất hai trục. Trả về tên trục nếu mọi việc có ghi trục đều cùng một trục. */
export function trucDonDieu(cacViec) {
  const coTruc = cacViec.map((v) => v.truc).filter(Boolean);
  if (coTruc.length < 3) return null;
  return new Set(coTruc).size === 1 ? coTruc[0] : null;
}
