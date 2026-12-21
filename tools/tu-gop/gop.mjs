// Bước 3 của máy tự gộp: gộp PR đã qua gộp thử, hoặc đóng PR bị xung đột, trượt kiểm tra.
// Chỉ chạy mã của nhánh main. Không lấy mã của PR về ở bước này.

import { api, binhLuan, NHAN, REPO, themNhan, thu } from './github.mjs';

const { SO, SHA, MAIN, KET_QUA, RUN_URL } = process.env;
if (!SO) process.exit(0);

const LY_DO = {
  'xung-dot': 'Nhánh xung đột với `main` hiện tại.',
  truot: '`npm run check` không đạt sau khi gộp thử với `main` hiện tại.',
};

if (KET_QUA === 'dat') {
  const mainNow = api('GET', `repos/${REPO}/git/ref/heads/main`).object.sha;
  if (mainNow !== MAIN) {
    console.log('main đã đổi sau khi gộp thử; để lần chạy sau xét lại.');
    process.exit(0);
  }
  const pr = api('GET', `repos/${REPO}/pulls/${SO}`);
  const kq = thu(() =>
    api('PUT', `repos/${REPO}/pulls/${SO}/merge`, {
      merge_method: 'squash',
      sha: SHA,
      commit_title: `${pr.title} (#${SO})`,
    }),
  );
  if (!kq?.merged) {
    console.log(`Không gộp được #${SO}; để lần chạy sau xét lại.`);
    process.exit(0);
  }
  console.log(`Đã gộp #${SO}.`);
  thu(() => api('DELETE', `repos/${REPO}/git/refs/heads/${pr.head.ref}`));
  // Gộp bằng GITHUB_TOKEN không tự kích hoạt quy trình khác, nên gọi triển khai trực tiếp.
  thu(() => api('POST', `repos/${REPO}/actions/workflows/pages.yml/dispatches`, { ref: 'main' }));
} else if (KET_QUA in LY_DO) {
  themNhan(SO, NHAN.tuChoi);
  themNhan(SO, KET_QUA === 'xung-dot' ? 'ly-do-xung-dot' : 'ly-do-truot');
  binhLuan(
    SO,
    `**Máy tự gộp đóng PR này.** ${LY_DO[KET_QUA]}\n\n` +
      `Chi tiết: ${RUN_URL}\n\n` +
      'Nhánh được giữ nguyên. Nhiệm vụ vẫn ở trạng thái Sẵn sàng trên `main`, nên phiên kế tiếp của luồng sẽ làm lại từ `main` mới nhất. ' +
      'Lý do đã được ghi vào `docs/BANG_TIN.md`.',
  );
  thu(() => api('PATCH', `repos/${REPO}/pulls/${SO}`, { state: 'closed' }));
  console.log(`Đã đóng #${SO}: ${KET_QUA}.`);
} else {
  console.log(`Kết quả gộp thử "${KET_QUA ?? ''}" không rõ; không làm gì với #${SO}.`);
}
