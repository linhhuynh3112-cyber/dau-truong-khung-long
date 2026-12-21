import cardsJson from '../data/cards.json';
import configJson from '../data/config.json';
import type { Card, CardFile, Config } from './rules/types';

export const cardFile = cardsJson as CardFile;
export const config = configJson as Config;

const byMa = new Map<string, Card>();
for (const c of [...cardFile.khungLong, ...cardFile.hoTro]) byMa.set(c.ma, c);

export function cardByMa(ma: string): Card {
  const card = byMa.get(ma);
  if (!card) throw new Error(`Không có lá bài mã "${ma}"`);
  return card;
}

export function cardName(ma: string): string {
  const card = cardByMa(ma);
  return card.loai === 'khung_long' ? card.bietDanh : card.ten;
}
