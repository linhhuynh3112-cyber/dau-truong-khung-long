// Hai lệnh mở đầu và kết thúc một đợt làm việc của một luồng AI.
//   npm run phien -- bat-dau <luồng> [MÃ]            lấy main mới, tạo nhánh, cài đặt, in nhiệm vụ
//   npm run phien -- ket-thuc <luồng> ["việc đã làm"]  soát quy luật, kiểm tra, commit, đẩy nhánh, mở PR đúng mẫu
//
//   --tai-cho  (bat-dau) làm ngay trên bản mã đang có: không lấy main, không đổi nhánh, không cài lại thư viện.
//              Dùng cho Codex cloud, nơi môi trường đã lấy sẵn main và tự tạo PR. ket-thuc sẽ không đẩy nhánh.
//   --thu      (ket-thuc) soát, kiểm tra, commit tại máy và in tiêu đề PR, nhưng không đẩy lên GitHub.
//
// Lệnh gom các bước cần mạng vào một chỗ và soát các quy luật ở docs/PHAT_TRIEN.md trước khi có PR:
// đợt này có tiến bộ đo được không, có thay đổi thật ở game không, hàng chờ còn đủ việc không.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { kiemPhamVi, LUONG } from './pham-vi.mjs';
import { coThucChat, kiemTienBo, loiNhiemVuMoi, trucDonDieu } from './quy-luat.mjs';
import { docBangTin, docNhiemVu, viecNhanDuoc } from './tien-do.mjs';

const GOC = join(import.meta.dirname, '..', '..');
const args = process.argv.slice(2);
const thuNghiem = args.includes('--thu');
const taiChoYeuCau = args.includes('--tai-cho');
const [lenh, luong, them] = args.filter((a) => a !== '--thu' && a !== '--tai-cho');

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
  console.error(`\nDỪNG: ${Array.isArray(loi) ? loi.join('\n      ') : loi}`);
  process.exit(1);
};

if (!['bat-dau', 'ket-thuc'].includes(lenh) || !LUONG.includes(luong)) {
  dung(`Cách dùng: npm run phien -- bat-dau|ket-thuc <luồng>. Luồng là một trong: ${LUONG.join(', ')}.`);
}
const soHuu = JSON.parse(readFileSync(join(GOC, '.github/so-huu.json'), 'utf8'));
const tienTo = soHuu.tienTo[luong];
const TOI_THIEU = soHuu.phatTrien.hangChoToiThieu;
const CAC_TRUC = soHuu.phatTrien.truc[luong];

// Ghi nhớ của đợt nằm trong thư mục .git nên không bao giờ vào commit.
const tepPhien = () => resolve(GOC, chay('git', ['rev-parse', '--git-dir']), 'phien.json');
const docPhien = () => {
  try {
    return JSON.parse(readFileSync(tepPhien(), 'utf8'));
  } catch {
    return null;
  }
};

if (lenh === 'bat-dau') batDau();
else ketThuc();

function batDau() {
  if (chay('git', ['status', '--porcelain']) !== '') {
    dung('Thư mục làm việc có thay đổi chưa lưu. Đợt mới phải bắt đầu từ thư mục sạch.');
  }
  let taiCho = taiChoYeuCau;
  if (!taiCho) {
    const lay = thuChay('git', ['fetch', 'origin', '--prune']);
    const coMain = thuChay('git', ['rev-parse', '--verify', '--quiet', 'origin/main']).ok;
    if (!coMain) {
      console.log('Không có origin/main trong môi trường này: làm tại chỗ, trên bản mã đang có.');
      taiCho = true;
    } else {
      if (!lay.ok) console.log('Không lấy được main mới từ GitHub; dùng bản origin/main đang có trên máy.');
      if (!thuChay('git', ['checkout', '--detach', 'origin/main']).ok) dung('Không chuyển được sang origin/main.');
    }
  }

  const { nhiemVu } = docNhiemVu(GOC);
  const tin = docBangTin(GOC);
  for (const r of tin.dangMo.filter((x) => x.luong === luong)) {
    console.log(`Lưu ý: PR #${r.so} của ${r.ma} đang mở (${r.ghiChu}). Không làm lại nhiệm vụ này.`);
  }
  for (const r of tin.tuChoi.filter((x) => x.luong === luong)) {
    console.log(`Lưu ý: PR #${r.so} của ${r.ma} từng bị máy từ chối: ${r.ghiChu}.`);
  }

  const hang = viecNhanDuoc(nhiemVu, tin, luong);
  const chiDinh = them ? nhiemVu.find((n) => n.ma === them && n.luong === luong) : null;
  if (them && !chiDinh) dung(`Không có nhiệm vụ ${them} trong luồng ${luong}.`);
  const viec = chiDinh ?? hang[0] ?? null;

  const d = new Date();
  const hai = (n) => String(n).padStart(2, '0');
  const dau = `${hai(d.getMonth() + 1)}${hai(d.getDate())}-${hai(d.getHours())}${hai(d.getMinutes())}`;
  const soMoi = Math.max(0, ...nhiemVu.filter((n) => n.luong === luong).map((n) => Number(n.ma.slice(3)))) + 1;
  const maMoi = `${tienTo}-${String(soMoi).padStart(3, '0')}`;
  const ma = viec?.ma ?? maMoi;
  let nhanh = thuChay('git', ['rev-parse', '--abbrev-ref', 'HEAD']).out;
  if (!taiCho) {
    nhanh = `${luong}/${ma}-${dau}`;
    chay('git', ['switch', '-c', nhanh]);
  }
  const goc = chay('git', ['rev-parse', 'HEAD']);
  writeFileSync(tepPhien(), JSON.stringify({ luong, ma, goc, taiCho, nhanh }, null, 2));

  if (taiCho && existsSync(join(GOC, 'node_modules'))) {
    console.log('\nThư viện đã cài sẵn; bỏ qua npm ci.');
  } else {
    console.log('\nĐang cài đặt thư viện (npm ci)…');
    if (!hienThi('npm', ['ci', '--no-audit', '--no-fund'])) {
      dung('npm ci không chạy được. Trên Codex cloud: thêm "npm ci" vào setup script của environment rồi chạy lại nhiệm vụ.');
    }
  }

  const conLai = hang.filter((n) => n.ma !== ma).length;
  console.log(taiCho ? `\nLàm tại chỗ trên nhánh hiện tại (${nhanh}). Không đổi nhánh.` : `\nNhánh làm việc: ${nhanh}`);
  if (viec) {
    console.log(`VIỆC CỦA ĐỢT NÀY: ${viec.ma} — ${viec.ten}`);
  } else {
    console.log(`VIỆC CỦA ĐỢT NÀY: hàng chờ trống. Lập ít nhất ${TOI_THIEU + 1} nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4,`);
    console.log(`bắt đầu từ mã ${maMoi}, rồi làm trọn ${maMoi} ngay trong đợt này.`);
  }
  console.log('Đọc theo thứ tự:');
  console.log(`  1. docs/tien-do/${luong}/${ma}.md${viec ? '' : ' (bạn sẽ tạo)'}`);
  console.log('  2. docs/PHAT_TRIEN.md');
  console.log(`  3. docs/luong/${luong}.md`);
  console.log(`  4. tệp mới nhất trong docs/ban-giao/${luong}/`);
  console.log(`  5. các tệp gửi cho ${luong} trong docs/yeu-cau/`);
  if (viec && conLai < TOI_THIEU) {
    console.log(`HÀNG CHỜ: sau việc này chỉ còn ${conLai} việc nhận được. Đợt này phải lập thêm ít nhất ${TOI_THIEU - conLai} nhiệm vụ mới`);
    console.log(`(mã kế tiếp: ${maMoi}) theo docs/PHAT_TRIEN.md mục 4.`);
  }
  console.log(`Khi xong: npm run phien -- ket-thuc ${luong} "<việc đã làm>"`);
}

function ketThuc() {
  const tt = docPhien();
  const phien = tt?.luong === luong ? tt : null;
  const nhanh = chay('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
  const ma = phien?.ma ?? new RegExp(`^${luong}/(${tienTo}-\\d{3})-`).exec(nhanh)?.[1];
  if (!ma) dung(`Chưa mở đầu đợt làm việc cho luồng ${luong}. Chạy "npm run phien -- bat-dau ${luong}" trước.`);
  const taiCho = phien?.taiCho ?? false;

  let goc = null;
  if (!taiCho) {
    thuChay('git', ['fetch', 'origin', 'main']);
    const chung = thuChay('git', ['merge-base', 'HEAD', 'origin/main']);
    if (chung.ok) goc = chung.out;
  }
  goc ??= phien?.goc;
  if (!goc) dung('Không xác định được điểm bắt đầu của đợt. Chạy lại "npm run phien -- bat-dau".');

  chay('git', ['add', '-A']);
  const tep = chay('git', ['diff', '--name-only', '--cached', goc]).split('\n').filter(Boolean);
  const tepMoi = chay('git', ['diff', '--name-only', '--diff-filter=A', '--cached', goc]).split('\n').filter(Boolean);
  if (tep.length === 0) dung('Không có thay đổi nào so với lúc bắt đầu. Không mở PR rỗng.');

  // 1. Nhiệm vụ đã xong và có bàn giao.
  const tepNhiemVu = join(GOC, 'docs/tien-do', luong, `${ma}.md`);
  if (!existsSync(tepNhiemVu)) dung(`Thiếu tệp nhiệm vụ docs/tien-do/${luong}/${ma}.md.`);
  const noiDung = readFileSync(tepNhiemVu, 'utf8');
  const ten = /^# [A-Z]{2}-\d{3} — (.+)$/m.exec(noiDung)?.[1].trim() ?? '';
  if (!/^- \*\*Trạng thái:\*\*\s*Xong\s*$/m.test(noiDung)) {
    dung(`docs/tien-do/${luong}/${ma}.md chưa ghi "Trạng thái: Xong". Làm chưa xong thì thu hẹp nhiệm vụ theo AGENTS.md, không mở PR dở.`);
  }
  const banGiao = tep.filter((f) => f.startsWith(`docs/ban-giao/${luong}/`) && existsSync(join(GOC, f))).sort().at(-1);
  if (!banGiao) dung(`Chưa có tệp bàn giao mới trong docs/ban-giao/${luong}/. Viết theo docs/ban-giao/MAU.md.`);

  // 2. Đợt này có tiến bộ đáng kể (docs/PHAT_TRIEN.md mục 2).
  if (!coThucChat(tep)) {
    dung('Đợt này chỉ sửa giấy tờ (nhiệm vụ, bàn giao, yêu cầu), chưa thay đổi gì ở game. Mỗi đợt phải có tiến bộ thật: xem docs/PHAT_TRIEN.md mục 2.');
  }
  const loiTienBo = kiemTienBo(readFileSync(join(GOC, banGiao), 'utf8'));
  if (loiTienBo.length > 0) dung([...loiTienBo, `Sửa ${banGiao} theo docs/ban-giao/MAU.md.`]);

  // 3. Nhiệm vụ mới lập phải đủ trường (mục 4), và hàng chờ phải còn đủ việc (mục 3).
  const loiViecMoi = [];
  for (const f of tepMoi) {
    const m = new RegExp(`^docs/tien-do/${luong}/(${tienTo}-\\d{3})\\.md$`).exec(f);
    if (!m || m[1] === ma) continue;
    for (const l of loiNhiemVuMoi(readFileSync(join(GOC, f), 'utf8'), CAC_TRUC)) loiViecMoi.push(`${f}: ${l}`);
  }
  if (loiViecMoi.length > 0) dung(['Nhiệm vụ mới lập chưa đạt mẫu docs/tien-do/MAU.md:', ...loiViecMoi]);

  const { nhiemVu, loi } = docNhiemVu(GOC);
  if (loi.length > 0) dung(['Tệp nhiệm vụ sai mẫu:', ...loi]);
  const hang = viecNhanDuoc(nhiemVu, docBangTin(GOC), luong);
  if (hang.length < TOI_THIEU) {
    dung(
      `Hàng chờ của ${luong} chỉ còn ${hang.length} việc nhận được, cần ít nhất ${TOI_THIEU}. ` +
        `Lập thêm ${TOI_THIEU - hang.length} nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4 rồi chạy lại.`,
    );
  }
  const donDieu = trucDonDieu(hang);
  if (donDieu) console.log(`Lưu ý: mọi việc trong hàng chờ đều thuộc trục "${donDieu}". Lần lập việc tới hãy chọn trục khác.`);

  // 4. Kiểm tra kỹ thuật.
  console.log('Đang chạy npm run check…');
  if (!hienThi('npm', ['run', 'check'])) dung('npm run check không đạt. Sửa rồi chạy lại lệnh này.');

  chay('git', ['add', '-A']);
  const viecDaLam = (them ?? ten).replace(/\s+/g, ' ').trim();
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
  if (taiCho) {
    console.log('\nĐã commit tại chỗ. Bây giờ tạo pull request vào main bằng công cụ của môi trường,');
    console.log('tiêu đề ĐÚNG TỪNG KÝ TỰ như dòng "Tiêu đề PR" ở trên, nội dung là tệp bàn giao.');
    return;
  }

  const day = thuChay('git', ['push', '-u', 'origin', nhanh]);
  if (!day.ok) {
    dung(`Không đẩy được nhánh lên GitHub:\n${day.out}\nNếu môi trường tự tạo PR, hãy tạo PR bằng công cụ của môi trường với đúng tiêu đề ở trên.`);
  }
  const repo = /github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/.exec(chay('git', ['remote', 'get-url', 'origin']))?.[1];
  if (!repo) dung('Không đọc được tên kho từ địa chỉ origin.');
  const pr = thuChay('gh', ['api', `repos/${repo}/pulls`, '-f', `title=${tieuDe}`, '-f', `head=${nhanh}`, '-f', 'base=main', '-F', `body=@${banGiao}`, '--jq', '.html_url']);
  if (!pr.ok) dung(`Đã đẩy nhánh nhưng không mở được PR:\n${pr.out}\nMở PR bằng tay với đúng tiêu đề ở trên.`);
  console.log(`Đã mở PR: ${pr.out}`);
  const goi = thuChay('gh', ['api', '-X', 'POST', `repos/${repo}/actions/workflows/tu-gop.yml/dispatches`, '-f', 'ref=main']);
  console.log(goi.ok ? 'Đã gọi máy tự gộp.' : 'Không gọi được máy tự gộp; nó sẽ tự chạy trong vòng 15 phút.');
  console.log('Đợt làm việc kết thúc. Không tự gộp PR.');
}
