import { GROUPS } from './counters';
import type { Rng } from './rng';
import type { Card, CardFile, Config, DinoCard, SupportCard } from './types';

/**
 * Phát một bộ bài ngẫu nhiên theo khuôn chung (GDD mục 2):
 * - số khủng long theo từng mức giá lấy từ config.duongCongGia;
 * - mỗi nhóm có ít nhất config.toiThieuMoiNhom lá;
 * - mỗi lá xuất hiện tối đa config.toiDaBanSao lần;
 * - lá hỗ trợ chỉ lấy từ các lá đã lập trình;
 * - hai lá trên cùng luôn là một khủng long giá 1 và một khủng long giá 2.
 */
export function buildDeck(file: CardFile, config: Config, rng: Rng): Card[] {
  const dinos = pickDinos(file.khungLong, config, rng);
  const supports = pickSupports(file.hoTro, config, rng);
  const deck: Card[] = rng.shuffle([...dinos, ...supports]);
  guaranteeOpening(deck);
  return deck;
}

function pickDinos(pool: DinoCard[], config: Config, rng: Rng): DinoCard[] {
  for (let attempt = 0; attempt < 500; attempt++) {
    const picked: DinoCard[] = [];
    for (const [cost, count] of Object.entries(config.duongCongGia)) {
      const candidates = copies(
        pool.filter((c) => c.gia === Number(cost)),
        config.toiDaBanSao,
      );
      rng.shuffle(candidates);
      picked.push(...candidates.slice(0, count));
    }
    const ok = GROUPS.every(
      (g) => picked.filter((c) => c.nhom === g).length >= config.toiThieuMoiNhom,
    );
    if (ok) return picked;
  }
  throw new Error('Không phát được bộ bài đúng khuôn: kiểm tra data/cards.json và data/config.json');
}

function pickSupports(pool: SupportCard[], config: Config, rng: Rng): SupportCard[] {
  const ready = pool.filter((c) => c.daLapTrinh);
  if (ready.length === 0) return [];
  const candidates = copies(ready, config.toiDaBanSao);
  rng.shuffle(candidates);
  return candidates.slice(0, config.soLaHoTro);
}

function copies<T>(cards: T[], n: number): T[] {
  const out: T[] = [];
  for (const c of cards) for (let i = 0; i < n; i++) out.push(c);
  return out;
}

function guaranteeOpening(deck: Card[]): void {
  moveToFront(deck, 0, (c) => c.loai === 'khung_long' && c.gia === 1);
  moveToFront(deck, 1, (c) => c.loai === 'khung_long' && c.gia === 2);
}

function moveToFront(deck: Card[], position: number, match: (c: Card) => boolean): void {
  const index = deck.findIndex((c, i) => i >= position && match(c));
  if (index < 0 || index === position) return;
  const a = deck[position]!;
  deck[position] = deck[index]!;
  deck[index] = a;
}
