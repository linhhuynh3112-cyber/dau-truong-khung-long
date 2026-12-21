import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { vietBangTin } from './bang-tin.mjs';
import { docTieuDe, kiemPhamVi, khop, LUONG, xepHang, xetPr } from './pham-vi.mjs';
import { docNhiemVu, viecKeTiep } from './tien-do.mjs';

const goc = join(import.meta.dirname, '..', '..');
const soHuu = JSON.parse(readFileSync(join(goc, '.github/so-huu.json'), 'utf8'));
const REPO = 'chu/kho';
const pr = (title, extra = {}) => ({
  number: 1,
  title,
  draft: false,
  labels: [],
  head: { repo: { full_name: REPO }, ref: 'nhanh', sha: 'abc' },
  created_at: '2026-12-21T00:00:00Z',
  merged_at: null,
  ...extra,
});

describe('bản đồ sở hữu', () => {
  it('khớp mẫu đường dẫn', () => {
    expect(khop('src/ui/app.ts', ['src/ui/**'])).toBe(true);
    expect(khop('src/uix/app.ts', ['src/ui/**'])).toBe(false);
    expect(khop('content/LONG_TIENG.md', ['content/*.md'])).toBe(true);
    expect(khop('content/story/a.md', ['content/*.md'])).toBe(false);
    expect(khop('index.html', ['index.html'])).toBe(true);
  });

  it('không có tệp nào thuộc hai luồng', () => {
    const mau = [
      'src/stage/a.ts', 'src/ui/a.ts', 'src/rules/a.ts', 'src/ai/a.ts', 'src/story/a.ts', 'src/perf/a.ts',
      'data/cards.json', 'content/story/chapters/01.json', 'content/handbook/a.json',
      'content/strings/vi.json', 'content/strings/do-hoa.vi.json', 'content/strings/gameplay.vi.json',
      'content/strings/hieu-nang.vi.json', 'public/assets/models/a.glb', 'public/assets/art/a.webp',
      'public/assets/audio/a.mp3', 'tools/sim.ts', 'tools/check-budget.mjs', 'vite.config.ts', 'index.html',
    ];
    for (const tep of mau) {
      const chu = LUONG.filter((l) => khop(tep, soHuu.luong[l]));
      expect(chu, tep).toHaveLength(1);
    }
  });

  it('mỗi luồng chỉ ghi tiến độ và bàn giao của mình', () => {
    expect(kiemPhamVi('gameplay', ['docs/tien-do/gameplay/GP-001.md', 'docs/ban-giao/gameplay/x.md'], soHuu).duoc).toBe(true);
    expect(kiemPhamVi('gameplay', ['docs/tien-do/do-hoa/DH-001.md'], soHuu).ngoai).toEqual(['docs/tien-do/do-hoa/DH-001.md']);
    expect(kiemPhamVi('do-hoa', ['docs/yeu-cau/2026-12-22-do-hoa-gui-gameplay-x.md'], soHuu).duoc).toBe(true);
  });

  it('tệp bảo vệ luôn bị giữ, kể cả với luồng hiệu năng', () => {
    for (const tep of ['.github/workflows/ci.yml', 'package.json', 'AGENTS.md', 'tools/tu-gop/gop.mjs', 'src/main.ts', 'src/perf/budget.json']) {
      expect(kiemPhamVi('hieu-nang', [tep], soHuu).baoVe, tep).toEqual([tep]);
    }
    expect(kiemPhamVi('hieu-nang', ['src/perf/fps.ts'], soHuu).duoc).toBe(true);
  });
});

describe('tiêu đề PR', () => {
  it('đọc luồng và mã', () => {
    expect(docTieuDe('[gameplay] GP-002: thêm Tiếng gầm', soHuu.tienTo)).toMatchObject({ hopLe: true, luong: 'gameplay', ma: 'GP-002', hopDong: false });
    expect(docTieuDe('[hop-dong] [do-hoa] DH-007: đổi Stage', soHuu.tienTo)).toMatchObject({ hopLe: true, hopDong: true });
  });
  it('từ chối tiêu đề sai', () => {
    expect(docTieuDe('Add feature', soHuu.tienTo).hopLe).toBe(false);
    expect(docTieuDe('[gameplay] DH-001: nhầm mã', soHuu.tienTo).hopLe).toBe(false);
    expect(docTieuDe('[marketing] GP-001: x', soHuu.tienTo).hopLe).toBe(false);
  });
});

describe('xét PR', () => {
  it('PR trong phần của luồng là ứng viên', () => {
    expect(xetPr(pr('[gameplay] GP-002: x'), ['src/rules/engine.ts', 'docs/tien-do/gameplay/GP-002.md'], soHuu, REPO).quyetDinh).toBe('ung-vien');
  });
  it('PR chạm phần luồng khác hoặc tệp bảo vệ thì giữ cho chủ dự án', () => {
    expect(xetPr(pr('[gameplay] GP-002: x'), ['src/ui/app.ts'], soHuu, REPO).quyetDinh).toBe('giu');
    expect(xetPr(pr('[hieu-nang] HN-003: x'), ['.github/workflows/ci.yml'], soHuu, REPO).quyetDinh).toBe('giu');
    expect(xetPr(pr('[hop-dong] [gameplay] GP-003: x'), ['src/rules/types.ts'], soHuu, REPO).quyetDinh).toBe('giu');
    expect(xetPr(pr('sửa lỗi'), ['src/rules/engine.ts'], soHuu, REPO).quyetDinh).toBe('giu');
  });
  it('PR nháp, PR từ kho khác, PR có nhãn giu-lai thì bỏ qua', () => {
    expect(xetPr(pr('[gameplay] GP-002: x', { draft: true }), [], soHuu, REPO).quyetDinh).toBe('bo-qua');
    expect(xetPr(pr('[gameplay] GP-002: x', { head: { repo: { full_name: 'la/kho' } } }), [], soHuu, REPO).quyetDinh).toBe('bo-qua');
    expect(xetPr(pr('[gameplay] GP-002: x', { labels: [{ name: 'giu-lai' }] }), [], soHuu, REPO).quyetDinh).toBe('bo-qua');
  });
  it('mỗi luồng một PR mỗi lượt, PR cũ trước, theo thứ tự ưu tiên luồng', () => {
    const hang = xepHang(
      [
        { so: 5, luong: 'do-hoa', taoLuc: '2026-12-21T01:00:00Z' },
        { so: 7, luong: 'gameplay', taoLuc: '2026-12-21T03:00:00Z' },
        { so: 6, luong: 'gameplay', taoLuc: '2026-12-21T02:00:00Z' },
      ],
      soHuu.tuGop.thuTu,
    );
    expect(hang.map((u) => u.so)).toEqual([6, 5]);
  });
});

describe('tiến độ và bảng tin', () => {
  const { nhiemVu, loi } = docNhiemVu(goc);

  it('mọi tệp nhiệm vụ đúng khuôn và phụ thuộc trỏ tới nhiệm vụ có thật', () => {
    expect(loi).toEqual([]);
    const tatCa = new Set(nhiemVu.map((n) => n.ma));
    for (const n of nhiemVu) for (const p of n.phuThuoc) expect(tatCa.has(p), `${n.ma} phụ thuộc ${p}`).toBe(true);
  });

  it('bỏ qua nhiệm vụ đã có PR đang mở và nhiệm vụ còn chờ phụ thuộc', () => {
    const gia = [
      { luong: 'gameplay', ma: 'GP-001', ten: 'a', trangThai: 'Sẵn sàng', phuThuoc: [] },
      { luong: 'gameplay', ma: 'GP-002', ten: 'b', trangThai: 'Sẵn sàng', phuThuoc: ['GP-001'] },
      { luong: 'gameplay', ma: 'GP-003', ten: 'c', trangThai: 'Sẵn sàng', phuThuoc: [] },
    ];
    expect(viecKeTiep(gia, { dangMo: [], tuChoi: [] }, 'gameplay').ma).toBe('GP-001');
    expect(viecKeTiep(gia, { dangMo: [{ ma: 'GP-001' }], tuChoi: [] }, 'gameplay').ma).toBe('GP-003');
  });

  it('bảng tin viết ra thì đọc lại được', async () => {
    const { mkdtempSync, mkdirSync, writeFileSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { docBangTin } = await import('./tien-do.mjs');
    const text = vietBangTin({
      mo: [pr('[hieu-nang] HN-003: kiểm thử | trình duyệt', { number: 12, labels: [{ name: 'cho-chu-du-an' }] })],
      dong: [pr('[gameplay] GP-003: kỹ năng', { number: 9, labels: [{ name: 'tu-gop-tu-choi' }, { name: 'ly-do-xung-dot' }] })],
      nhiemVu,
      gio: 'thử',
    });
    const dir = mkdtempSync(join(tmpdir(), 'bang-tin-'));
    mkdirSync(join(dir, 'docs'));
    writeFileSync(join(dir, 'docs/BANG_TIN.md'), text);
    const tin = docBangTin(dir);
    expect(tin.dangMo).toEqual([{ so: 12, luong: 'hieu-nang', ma: 'HN-003', ghiChu: 'Chờ chủ dự án' }]);
    expect(tin.tuChoi).toEqual([{ so: 9, luong: 'gameplay', ma: 'GP-003', ghiChu: 'Xung đột với main' }]);
  });
});
