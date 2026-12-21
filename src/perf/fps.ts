// Đồng hồ đo khung hình. Bật bằng cách thêm ?fps=1 vào địa chỉ trang.
// Luồng Hiệu năng sở hữu thư mục src/perf.

import type { StageStats } from '../stage/stage';

export function mountFpsMeter(getStats: () => StageStats | null): void {
  const box = document.createElement('div');
  box.className = 'fps';
  document.body.append(box);

  let frames = 0;
  let worst = 0;
  let last = performance.now();
  let windowStart = last;

  const tick = (now: number) => {
    frames += 1;
    worst = Math.max(worst, now - last);
    last = now;
    if (now - windowStart >= 1000) {
      const fps = Math.round((frames * 1000) / (now - windowStart));
      const s = getStats();
      const stage = s ? ` · ${s.drawCalls} lệnh vẽ · ${s.triangles} tam giác` : '';
      box.textContent = `${fps} khung/giây · khung chậm nhất ${Math.round(worst)} ms${stage}`;
      frames = 0;
      worst = 0;
      windowStart = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
