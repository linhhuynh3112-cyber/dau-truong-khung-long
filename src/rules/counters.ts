import type { Group } from './types';

/** Vòng tương khắc: nhóm ở khóa khắc nhóm ở giá trị. Xem docs/GDD.md mục 3. */
export const KHAC: Record<Group, Group> = {
  san_moi: 'co_dai',
  co_dai: 'bay_luon',
  bay_luon: 'duoi_nuoc',
  duoi_nuoc: 'giap_sung',
  giap_sung: 'san_moi',
};

export const GROUPS: readonly Group[] = ['san_moi', 'giap_sung', 'co_dai', 'bay_luon', 'duoi_nuoc'];

export function counters(a: Group, b: Group): boolean {
  return KHAC[a] === b;
}
