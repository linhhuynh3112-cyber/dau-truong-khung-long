// Hai lệnh mở đầu và kết thúc một phiên làm việc của một luồng AI.
//   npm run phien -- bat-dau <luồng> [MÃ]            lấy main mới, tạo nhánh, cài đặt, in nhiệm vụ
//   npm run phien -- ket-thuc <luồng> ["việc đã làm"]  kiểm tra, commit, đẩy nhánh, mở PR đúng mẫu
//   thêm --thu vào ket-thuc để kiểm tra, commit tại máy và in tiêu đề PR, nhưng không đẩy lên GitHub
//
// Gom các bước cần mạng (git fetch, npm ci, git push, gh) vào một lệnh duy nhất, để phía Codex
// chỉ phải cho phép đúng một lệnh chạy ngoài hộp cát, và để tiêu đề PR luôn đúng mẫu máy đọc.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kiemPhamVi, LUONG } from './pham-vi.mjs';
import { docBangTin, docNhiemVu, viecKeTiep } from './tien-do.mjs';

const GOC = join(import.meta.dirname, '..', '..');
const args = process.argv.slice(2);
const thuNghiem = args.includes('--thu');
const [lenh, luong, them] = args.filter((a) => a !== '--thu');

const chay = (cmd, a, opt = {}) => execFileSync(cmd, a, { cwd: GOC, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opt }).trim();
const thuChay = (cmd, a) => {
  try {
    return { ok: true, out: chay(cmd, a) };
  } catch (err) {
    return { ok: false, out: String(err.stderr ?? err.message).trim() };
  }
};
const hienThi = (cmd, a) => spawnSync(cmd, a, { cwd: GOC, stdio: 'inherit', shell: process.platform === 'win32' }).status === 0;
const dung = (loi) => {
  console.error(`\nDỪNG: ${loi}`);
  process.exit(1);
};

if (!['bat-dau', 'ket-thuc'].includes(lenh) || !LUONG.includes(luong)) {
  dung(`Cách dùng: npm run phien -- bat-dau|ket-thuc <luồng>. Luồng là một trong: ${LUONG.join(', ')}.`);
}
const soHuu = JSON.parse(readFileSync(join(GOC, '.github/so-huu.json'), 'utf8'));
const tienTo = soHuu.tienTo[luong];

if (lenh === 'bat-dau') batDau();
else ketThuc();

function batDau() {
  if (chay('git', ['status', '--porcelain']) !== '') {
    dung('Thư mục làm việc có thay đổi chưa lưu. Phiên mới phải bắt đầu từ thư mục sạch.');
  }
  const lay = thuChay('git', ['fetch', 'origin', '--prune']);
  if (!lay.ok) console.log('Không lấy được main mới từ GitHub; dùng bản origin/main đang có trên máy.');
  if (!thuChay('git', ['checkout', '--detach', 'origin/main']).ok) dung('Không chuyển được sang origin/main.');

  const { nhiemVu } = docNhiemVu(GOC);
  const tin = docBangTin(GOC);
  for (const r of tin.dangMo.filter((x) => x.luong === luong)) {
    console.log(`Lưu ý: PR #${r.so} của ${r.ma} đang mở (${r.ghiChu}). Không làm lại nhiệm vụ này.`);
  }
  for (const r of tin.tuChoi.filter((x) => x.luong === luong)) {
    console.log(`Lưu ý: PR #${r.so} của ${r.ma} từng bị máy từ chối: ${r.ghiChu}.`);
  }

  const chiDinh = them ? nhiemVu.find((n) => n.ma === them && n.luong === luong) : null;
  if (them && !chiDinh) dung(`Không có nhiệm vụ ${them} trong luồng ${luong}.`);
  const viec = chiDinh ?? viecKeTiep(nhiemVu, tin, luong);

  const d = new Date();
  const hai = (n) => String(n).padStart(2, '0');
  const dau = `${hai(d.getMonth() + 1)}${hai(d.getDate())}-${hai(d.getHours())}${hai(d.getMinutes())}`;
  const soMoi = Math.max(0, ...nhiemVu.filter((n) => n.luong === luong).map((n) => Number(n.ma.slice(3)))) + 1;
  const maMoi = `${tienTo}-${String(soMoi).padStart(3, '0')}`;
  const nhanh = viec ? `${luong}/${viec.ma}-${dau}` : `${luong}/${maMoi}-ke-hoach-${dau}`;
  chay('git', ['switch', '-c', nhanh]);

  console.log('\nĐang cài đặt thư viện (npm ci)…');
  if (!hienThi('npm', ['ci', '--no-audit', '--no-fund'])) dung('npm ci không chạy được.');

  console.log(`\nNhánh làm việc: ${nhanh}`);
  if (viec) {
    console.log(`VIỆC CỦA PHIÊN NÀY: ${viec.ma} — ${viec.ten}`);
    console.log('Đọc theo thứ tự:');
    console.log(`  1. docs/tien-do/${luong}/${viec.ma}.md`);
    console.log(`  2. docs/luong/${luong}.md`);
    console.log(`  3. tệp mới nhất trong docs/ban-giao/${luong}/`);
    console.log(`  4. các tệp gửi cho ${luong} trong docs/yeu-cau/`);
    console.log(`Khi xong: npm run phien -- ket-thuc ${luong}`);
  } else {
    console.log('VIỆC CỦA PHIÊN NÀY: lập kế hoạch, vì không còn nhiệm vụ nào nhận được.');
    console.log(`Làm theo mục "Khi hết việc" trong AGENTS.md. Mã nhiệm vụ mới bắt đầu từ ${maMoi}.`);
    console.log(`Khi xong: npm run phien -- ket-thuc ${luong}`);
  }
}

function ketThuc() {
  const nhanh = chay('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
  const m = new RegExp(`^${luong}/(${tienTo}-\\d{3})-`).exec(nhanh);
  if (!m) dung(`Nhánh "${nhanh}" không phải nhánh của luồng ${luong}. Chạy "npm run phien -- bat-dau ${luong}" trước.`);
  const ma = m[1];
  const keHoach = nhanh.includes('-ke-hoach-');

  thuChay('git', ['fetch', 'origin', 'main']);
  chay('git', ['add', '-A']);
  const tep = chay('git', ['diff', '--name-only', '--cached', 'origin/main']).split('\n').filter(Boolean);
  if (tep.length === 0) dung('Không có thay đổi nào so với main. Không mở PR rỗng.');

  // Tệp nhiệm vụ và tệp bàn giao phải có trước khi mở PR.
  const tepNhiemVu = join(GOC, 'docs/tien-do', luong, `${ma}.md`);
  if (!existsSync(tepNhiemVu)) dung(`Thiếu tệp nhiệm vụ docs/tien-do/${luong}/${ma}.md.`);
  const noiDung = readFileSync(tepNhiemVu, 'utf8');
  const ten = /^# [A-Z]{2}-\d{3} — (.+)$/m.exec(noiDung)?.[1].trim() ?? '';
  const xong = /^- \*\*Trạng thái:\*\*\s*Xong\s*$/m.test(noiDung);
  if (!keHoach && !xong) {
    dung(`docs/tien-do/${luong}/${ma}.md chưa ghi "Trạng thái: Xong". Làm chưa xong thì thu hẹp nhiệm vụ theo AGENTS.md, không mở PR dở.`);
  }
  const banGiao = tep.filter((f) => f.startsWith(`docs/ban-giao/${luong}/`) && existsSync(join(GOC, f))).sort().at(-1);
  if (!banGiao) dung(`Chưa có tệp bàn giao mới trong docs/ban-giao/${luong}/. Viết theo docs/ban-giao/MAU.md.`);

  console.log('Đang chạy npm run check…');
  if (!hienThi('npm', ['run', 'check'])) dung('npm run check không đạt. Sửa rồi chạy lại lệnh này.');

  chay('git', ['add', '-A']);
  const viecDaLam = (them ?? (keHoach ? 'lập nhiệm vụ đợt kế tiếp' : ten)).replace(/\s+/g, ' ').trim();
  const tieuDe = `[${luong}] ${ma}: ${viecDaLam}`;
  if (chay('git', ['diff', '--cached', '--name-only']) !== '') chay('git', ['commit', '-m', `${ma}: ${viecDaLam}`]);

  const pv = kiemPhamVi(luong, tep, soHuu);
  if (!pv.duoc) {
    console.log('\nLưu ý: PR này sẽ KHÔNG được tự gộp mà chờ chủ dự án, vì chạm:');
    for (const f of [...pv.baoVe, ...pv.ngoai]) console.log(`  - ${f}`);
    console.log('Nếu các tệp trên không thật sự cần cho nhiệm vụ, hoàn lại chúng rồi chạy lại.');
  }

  console.log(`\nTiêu đề PR: ${tieuDe}`);
  console.log(`Nội dung PR: ${banGiao}`);
  if (thuNghiem) {
    console.log('Chế độ thử: không đẩy nhánh, không mở PR.');
    return;
  }

  const day = thuChay('git', ['push', '-u', 'origin', nhanh]);
  if (!day.ok) dung(`Không đẩy được nhánh lên GitHub:\n${day.out}`);
  const repo = /github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/.exec(chay('git', ['remote', 'get-url', 'origin']))?.[1];
  if (!repo) dung('Không đọc được tên kho từ địa chỉ origin.');
  const pr = thuChay('gh', ['api', `repos/${repo}/pulls`, '-f', `title=${tieuDe}`, '-f', `head=${nhanh}`, '-f', 'base=main', '-F', `body=@${banGiao}`, '--jq', '.html_url']);
  if (!pr.ok) dung(`Đã đẩy nhánh nhưng không mở được PR:\n${pr.out}\nMở PR bằng tay với đúng tiêu đề ở trên.`);
  console.log(`Đã mở PR: ${pr.out}`);
  const goi = thuChay('gh', ['api', '-X', 'POST', `repos/${repo}/actions/workflows/tu-gop.yml/dispatches`, '-f', 'ref=main']);
  console.log(goi.ok ? 'Đã gọi máy tự gộp.' : 'Không gọi được máy tự gộp; nó sẽ tự chạy trong vòng 15 phút.');
  console.log('Phiên kết thúc. Không tự gộp PR.');
}
