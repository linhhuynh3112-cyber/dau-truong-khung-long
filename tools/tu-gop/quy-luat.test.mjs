import { describe, expect, it } from 'vitest';
import { coThucChat, kiemTienBo, loiNhiemVuMoi, trucDonDieu } from './quy-luat.mjs';
import { viecNhanDuoc } from './tien-do.mjs';

const banGiao = (than) => `# Bàn giao\n\n## Đã làm\n\n- x\n\n## Tiến bộ của đợt này\n\n${than}\n\n## Cách kiểm tra\n\n- **Trước:** không thuộc mục trên\n`;

describe('kiemTienBo', () => {
  it('đạt khi đủ bốn dòng', () => {
    const t = banGiao('- **Người chơi được gì:** thấy Tiếng gầm đẩy lùi đối thủ\n- **Trước:** 4 kỹ năng chạy được\n- **Sau:** 7 kỹ năng chạy được\n- **Bằng chứng:** 6 test mới trong engine.test.ts');
    expect(kiemTienBo(t)).toEqual([]);
  });
  it('báo thiếu mục', () => {
    expect(kiemTienBo('# Bàn giao\n\n## Đã làm\n')).toHaveLength(1);
  });
  it('báo dòng còn để mẫu hoặc bỏ trống', () => {
    const t = banGiao('- **Người chơi được gì:** <một câu>\n- **Trước:** \n- **Sau:** 7 kỹ năng\n- **Bằng chứng:** Không');
    expect(kiemTienBo(t)).toHaveLength(3);
  });
  it('không lấy nhầm dòng của mục khác', () => {
    const t = banGiao('- **Người chơi được gì:** có màn hình Kết quả\n- **Sau:** màn hình Kết quả hiện sau mỗi ván\n- **Bằng chứng:** ảnh chụp');
    expect(kiemTienBo(t)).toEqual(['Mục "Tiến bộ của đợt này" chưa điền dòng "- **Trước:**".']);
  });
});

describe('coThucChat', () => {
  it('PR chỉ có giấy tờ thì chưa có thực chất', () => {
    expect(coThucChat(['docs/tien-do/gameplay/GP-011.md', 'docs/ban-giao/gameplay/2026-12-22-GP-002.md'])).toBe(false);
  });
  it('mã, dữ liệu, nội dung, tài liệu thiết kế đều là thực chất', () => {
    expect(coThucChat(['docs/tien-do/gameplay/GP-002.md', 'src/rules/engine.ts'])).toBe(true);
    expect(coThucChat(['content/story/chapters/02.json'])).toBe(true);
    expect(coThucChat(['docs/my-thuat/NHAN_DIEN.md'])).toBe(true);
  });
});

describe('loiNhiemVuMoi', () => {
  const truc = ['Luật và kỹ năng', 'Cân bằng'];
  const du = '# GP-011 — Tên\n\n- **Trạng thái:** Sẵn sàng\n- **Phụ thuộc:** Không\n- **Mốc:** M1\n- **Trục:** Cân bằng\n- **Người chơi được gì:** ván đấu công bằng hơn cho người đi sau\n- **Tiêu chí xong:** người đi trước thắng dưới 60%\n- **Cách chứng minh:** npm run sim -- 2000\n';
  it('đạt khi đủ trường', () => {
    expect(loiNhiemVuMoi(du, truc)).toEqual([]);
  });
  it('báo trường thiếu, trục lạ, mốc lạ', () => {
    expect(loiNhiemVuMoi(du.replace('- **Cách chứng minh:** npm run sim -- 2000\n', ''), truc)).toHaveLength(1);
    expect(loiNhiemVuMoi(du.replace('Cân bằng', 'Linh tinh'), truc)).toHaveLength(1);
    expect(loiNhiemVuMoi(du.replace('M1', 'Mốc 9'), truc)).toHaveLength(1);
  });
});

describe('trucDonDieu', () => {
  it('chỉ báo khi từ ba việc trở lên cùng một trục', () => {
    expect(trucDonDieu([{ truc: 'A' }, { truc: 'A' }, { truc: 'A' }])).toBe('A');
    expect(trucDonDieu([{ truc: 'A' }, { truc: 'A' }, { truc: 'B' }])).toBeNull();
    expect(trucDonDieu([{ truc: 'A' }, { truc: '' }, { truc: '' }])).toBeNull();
  });
});

describe('viecNhanDuoc', () => {
  const nv = (ma, them = {}) => ({ luong: 'gameplay', ma, ten: ma, trangThai: 'Sẵn sàng', phuThuoc: [], uuTien: 'Thường', ...them });
  const tin = { dangMo: [{ ma: 'GP-003' }], tuChoi: [] };
  it('bỏ việc đã xong, việc đang có PR, việc còn chờ phụ thuộc; ưu tiên Cao lên đầu', () => {
    const ds = [
      nv('GP-001', { trangThai: 'Xong' }),
      nv('GP-002'),
      nv('GP-003'),
      nv('GP-004', { phuThuoc: ['GP-009'] }),
      nv('GP-005', { uuTien: 'Cao' }),
      nv('GP-006', { phuThuoc: ['GP-001'], uuTien: 'Thấp' }),
      nv('GP-007'),
    ];
    expect(viecNhanDuoc(ds, tin, 'gameplay').map((n) => n.ma)).toEqual(['GP-005', 'GP-002', 'GP-007', 'GP-006']);
  });
});
