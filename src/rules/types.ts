// HỢP ĐỒNG GIAO DIỆN — mọi luồng đều đọc tệp này.
// Đổi kiểu dữ liệu ở đây phải theo quy trình "Đổi hợp đồng" trong docs/HOP_DONG.md.

export type Group = 'san_moi' | 'giap_sung' | 'co_dai' | 'bay_luon' | 'duoi_nuoc';
export type Rig = 'hai_chan' | 'bon_chan_thap' | 'bon_chan_co_dai' | 'co_canh' | 'boi';
export type SupportKind = 'tang_luc' | 'trang_bi' | 'su_kien';
export type SupportTarget = 'khung_long_cua_ban' | 'khung_long_doi_thu' | 'khong';

export interface Skill {
  ma: string;
  ten: string;
  moTa: string;
  /** false = bộ luật chưa xử lý kỹ năng này; lá bài vẫn chơi được như lá không kỹ năng. */
  daLapTrinh: boolean;
}

export interface DinoCard {
  ma: string;
  loai: 'khung_long';
  bietDanh: string;
  tenKhoaHoc: string;
  nhom: Group;
  gia: number;
  sucManh: number;
  kyNang: Skill | null;
  boXuong: Rig;
  /** Đường dẫn tương đối trong public/assets/models, hoặc null khi chưa có mô hình. */
  moHinh: string | null;
  /** Đường dẫn tương đối trong public/assets/art, hoặc null khi chưa có tranh. */
  tranh: string | null;
}

export interface SupportEffect {
  ma: string;
  mucTieu: SupportTarget;
  giaTri: number;
}

export interface SupportCard {
  ma: string;
  loai: 'ho_tro';
  ten: string;
  kieu: SupportKind;
  gia: number;
  moTa: string;
  hopNhom: Group | null;
  tacDung: SupportEffect;
  /** false = chưa có trong bộ luật; máy phát bài sẽ không phát lá này. */
  daLapTrinh: boolean;
}

export type Card = DinoCard | SupportCard;

export interface CardFile {
  phienBan: number;
  khungLong: DinoCard[];
  hoTro: SupportCard[];
}

export interface Config {
  soTrung: number;
  thuongKhacChe: number;
  thucAnToiDa: number;
  soDuong: number;
  soLaTrongBo: number;
  soLaHoTro: number;
  duongCongGia: Record<string, number>;
  toiDaBanSao: number;
  toiThieuMoiNhom: number;
  tayBaiDauVan: number;
  tayBaiToiDa: number;
  soLuotToiDa: number;
}

export type PlayerIndex = 0 | 1;

/** Một khủng long đang đứng trên bàn. */
export interface Unit {
  uid: number;
  card: DinoCard;
  /** Cộng Sức mạnh lâu dài (trang bị). */
  bonus: number;
  /** Cộng hoặc trừ Sức mạnh đến hết lượt. */
  tempBonus: number;
  attacked: boolean;
}

export interface PlayerState {
  eggs: number;
  food: number;
  deck: Card[];
  hand: Card[];
  fossils: Card[];
  lanes: (Unit | null)[];
  turnsTaken: number;
}

export interface GameState {
  config: Config;
  seed: number;
  /** Trạng thái bộ sinh số ngẫu nhiên; cùng seed và cùng chuỗi hành động cho cùng một ván. */
  rng: number;
  /** Số lượt đã bắt đầu tính cả hai bên. */
  turn: number;
  active: PlayerIndex;
  players: [PlayerState, PlayerState];
  winner: PlayerIndex | 'draw' | null;
  nextUid: number;
  /** Người đi trước không được tấn công ở lượt đầu tiên của ván. */
  noAttackThisTurn: boolean;
}

export type Action =
  | { type: 'place'; hand: number; lane: number }
  | { type: 'support'; hand: number; lane?: number }
  | { type: 'attack'; lane: number }
  | { type: 'endTurn' };

export type CombatResult = 'attacker' | 'defender' | 'tie';

/**
 * Sự kiện do bộ luật phát ra. Lớp trình diễn (giao diện 2D, sân khấu 3D, âm thanh,
 * cốt truyện) CHỈ đọc các sự kiện này, không tự suy ra luật.
 */
export type GameEvent =
  | { type: 'gameStarted'; first: PlayerIndex }
  | { type: 'turnStarted'; player: PlayerIndex; turnNumber: number; food: number }
  | { type: 'cardDrawn'; player: PlayerIndex; cardMa: string }
  | { type: 'dinoPlaced'; player: PlayerIndex; lane: number; uid: number; cardMa: string }
  | {
      type: 'supportPlayed';
      player: PlayerIndex;
      cardMa: string;
      lane: number | null;
      targetUid: number | null;
      groupMatch: boolean;
    }
  | { type: 'powerChanged'; uid: number; delta: number; temporary: boolean }
  | { type: 'foodChanged'; player: PlayerIndex; food: number }
  | {
      type: 'attackStarted';
      player: PlayerIndex;
      lane: number;
      attackerUid: number;
      defenderUid: number | null;
    }
  | { type: 'counterTriggered'; uid: number; bonus: number }
  | { type: 'skillTriggered'; uid: number; skillMa: string }
  | {
      type: 'combatResolved';
      lane: number;
      attackerPower: number;
      defenderPower: number;
      result: CombatResult;
    }
  | {
      type: 'dinoDefeated';
      player: PlayerIndex;
      lane: number;
      uid: number;
      cardMa: string;
      reason: 'combat' | 'replaced';
    }
  | { type: 'eggBroken'; player: PlayerIndex; eggsLeft: number }
  | { type: 'eggRestored'; player: PlayerIndex; eggsLeft: number }
  | { type: 'turnEnded'; player: PlayerIndex }
  | { type: 'gameEnded'; winner: PlayerIndex | 'draw' };

export interface StepResult {
  state: GameState;
  events: GameEvent[];
}

export interface AttackPreview {
  kind: 'egg' | 'combat';
  attackerPower: number;
  defenderPower: number;
  result: CombatResult | 'egg';
}
