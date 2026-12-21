// Bước 1 của máy tự gộp: xét mọi PR đang mở, giữ lại PR cần chủ dự án, chọn một PR để gộp thử.
// Chỉ chạy mã của nhánh main. Không bao giờ chạy mã của PR ở bước này.

import { api, apiList, binhLuan, docSoHuu, ghiDauRa, NHAN, REPO, themNhan } from './github.mjs';
import { xepHang, xetPr } from './pham-vi.mjs';

const soHuu = docSoHuu();
if (!soHuu.tuGop.bat) {
  console.log('Máy tự gộp đang tắt (.github/so-huu.json, tuGop.bat = false).');
  ghiDauRa('so', '');
  process.exit(0);
}

const main = api('GET', `repos/${REPO}/git/ref/heads/main`).object.sha;
const prs = apiList(`repos/${REPO}/pulls?state=open&base=main&per_page=100`);
const ungVien = [];

for (const pr of prs) {
  const nhan = pr.labels.map((l) => l.name);
  if (nhan.includes(NHAN.giu)) {
    console.log(`#${pr.number}: đang chờ chủ dự án, bỏ qua.`);
    continue;
  }
  const tep = apiList(`repos/${REPO}/pulls/${pr.number}/files?per_page=100`).flatMap((f) =>
    f.previous_filename ? [f.filename, f.previous_filename] : [f.filename],
  );
  const kq = xetPr(pr, tep, soHuu, REPO);
  console.log(`#${pr.number} "${pr.title}": ${kq.quyetDinh}${kq.lyDo ? ` — ${kq.lyDo}` : ''}`);
  if (kq.quyetDinh === 'giu') {
    themNhan(pr.number, NHAN.giu);
    binhLuan(
      pr.number,
      `**Máy tự gộp giữ PR này lại cho chủ dự án.**\n\n${kq.lyDo}\n\n` +
        `Chủ dự án có thể gộp bằng tay. Nếu đã sửa xong lý do trên, gỡ nhãn \`${NHAN.giu}\` để máy xét lại.`,
    );
  } else if (kq.quyetDinh === 'ung-vien') {
    ungVien.push({ so: pr.number, luong: kq.luong, ma: kq.ma, taoLuc: pr.created_at, sha: pr.head.sha, nhanh: pr.head.ref });
  }
}

const hang = xepHang(ungVien, soHuu.tuGop.thuTu);
const chon = hang[0];
if (!chon) {
  console.log('Không có PR nào để gộp.');
  ghiDauRa('so', '');
  process.exit(0);
}

console.log(`Chọn #${chon.so} (${chon.luong} ${chon.ma}). Còn ${ungVien.length - 1} PR khác đang chờ.`);
ghiDauRa('so', chon.so);
ghiDauRa('sha', chon.sha);
ghiDauRa('nhanh', chon.nhanh);
ghiDauRa('main', main);
ghiDauRa('con', ungVien.length - 1);
