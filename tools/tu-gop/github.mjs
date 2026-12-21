// Gọi GitHub qua lệnh `gh` (có sẵn trên máy chạy GitHub Actions, đọc GH_TOKEN từ môi trường).

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const GOC = join(import.meta.dirname, '..', '..');
export const REPO = process.env.GITHUB_REPOSITORY ?? '';
export const NHAN = { giu: 'cho-chu-du-an', tuChoi: 'tu-gop-tu-choi', nguoiGiu: 'giu-lai' };

export function docSoHuu() {
  return JSON.parse(readFileSync(join(GOC, '.github/so-huu.json'), 'utf8'));
}

export function api(method, path, body) {
  const args = ['api', '-X', method, path, '-H', 'Accept: application/vnd.github+json'];
  const options = { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['pipe', 'pipe', 'pipe'] };
  if (body !== undefined) {
    args.push('--input', '-');
    options.input = JSON.stringify(body);
  }
  const out = execFileSync('gh', args, options);
  return out.trim() === '' ? null : JSON.parse(out);
}

/** Lấy mọi trang của một danh sách. */
export function apiList(path) {
  const out = execFileSync('gh', ['api', '--paginate', '--slurp', path], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  return JSON.parse(out).flat();
}

export function thu(fn, macDinh = null) {
  try {
    return fn();
  } catch (err) {
    console.error(String(err.stderr ?? err.message ?? err).trim());
    return macDinh;
  }
}

export function ghiDauRa(ten, giaTri) {
  console.log(`${ten}=${giaTri}`);
  if (process.env.GITHUB_OUTPUT) {
    execFileSync('bash', ['-c', 'printf "%s=%s\\n" "$1" "$2" >> "$GITHUB_OUTPUT"', '_', ten, String(giaTri)]);
  }
}

export function themNhan(so, nhan) {
  thu(() => api('POST', `repos/${REPO}/issues/${so}/labels`, { labels: [nhan] }));
}

export function binhLuan(so, loi) {
  thu(() => api('POST', `repos/${REPO}/issues/${so}/comments`, { body: loi }));
}
