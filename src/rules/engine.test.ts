import { describe, expect, it } from 'vitest';
import cardsJson from '../../data/cards.json';
import configJson from '../../data/config.json';
import { counters, GROUPS, KHAC } from './counters';
import { buildDeck } from './deck';
import { applyAction, createGame, legalActions, previewAttack, RuleError } from './engine';
import { Rng } from './rng';
import type { CardFile, Config, DinoCard, GameState, Unit } from './types';

const file = cardsJson as CardFile;
const config = configJson as Config;

const dino = (ma: string): DinoCard => {
  const c = file.khungLong.find((k) => k.ma === ma);
  if (!c) throw new Error(ma);
  return c;
};
let uid = 1000;
const unit = (ma: string): Unit => ({ uid: uid++, card: dino(ma), bonus: 0, tempBonus: 0, attacked: false });

/** Ván trống để dựng tình huống: bàn sạch, tay sạch, đến lượt người chơi 0, được phép tấn công. */
function blank(): GameState {
  const { state } = createGame(file, config, 1);
  state.active = 0;
  state.noAttackThisTurn = false;
  for (const p of state.players) {
    p.hand = [];
    p.lanes = [null, null, null];
    p.food = 5;
  }
  return state;
}

describe('vòng tương khắc', () => {
  it('mỗi nhóm khắc đúng một nhóm và bị đúng một nhóm khắc', () => {
    for (const g of GROUPS) {
      expect(GROUPS.filter((x) => counters(g, x))).toHaveLength(1);
      expect(GROUPS.filter((x) => counters(x, g))).toHaveLength(1);
    }
    expect(KHAC.san_moi).toBe('co_dai');
    expect(KHAC.giap_sung).toBe('san_moi');
  });
});

describe('phát bài', () => {
  it('đúng khuôn 20 lá, mỗi nhóm ít nhất 2, tối đa 2 bản sao', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const deck = buildDeck(file, config, new Rng(seed));
      expect(deck).toHaveLength(config.soLaTrongBo);
      const dinos = deck.filter((c): c is DinoCard => c.loai === 'khung_long');
      expect(dinos).toHaveLength(14);
      for (const [cost, n] of Object.entries(config.duongCongGia)) {
        expect(dinos.filter((d) => d.gia === Number(cost))).toHaveLength(n);
      }
      for (const g of GROUPS) {
        expect(dinos.filter((d) => d.nhom === g).length).toBeGreaterThanOrEqual(2);
      }
      const count = new Map<string, number>();
      for (const c of deck) count.set(c.ma, (count.get(c.ma) ?? 0) + 1);
      expect(Math.max(...count.values())).toBeLessThanOrEqual(config.toiDaBanSao);
      expect(deck.every((c) => c.loai === 'khung_long' || c.daLapTrinh)).toBe(true);
    }
  });

  it('tay bài đầu ván luôn có khủng long giá 1 và giá 2', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const { state } = createGame(file, config, seed);
      for (const p of state.players) {
        const costs = p.hand.filter((c) => c.loai === 'khung_long').map((c) => c.gia);
        expect(costs).toContain(1);
        expect(costs).toContain(2);
      }
    }
  });

  it('cùng hạt giống cho cùng một ván', () => {
    const a = createGame(file, config, 42).state;
    const b = createGame(file, config, 42).state;
    expect(a).toEqual(b);
  });
});

describe('lượt chơi', () => {
  it('người đi trước không được tấn công ở lượt đầu, người đi sau có thêm 1 lá', () => {
    const { state, events } = createGame(file, config, 7);
    const first = state.active;
    expect(events[0]).toEqual({ type: 'gameStarted', first });
    expect(state.noAttackThisTurn).toBe(true);
    expect(state.players[first].hand).toHaveLength(config.tayBaiDauVan + 1); // 4 lá + 1 lá rút đầu lượt
    expect(state.players[first === 0 ? 1 : 0].hand).toHaveLength(config.tayBaiDauVan + 1);
    expect(legalActions(state).some((a) => a.type === 'attack')).toBe(false);
  });

  it('Thức ăn bằng số thứ tự lượt, tối đa 5', () => {
    let { state } = createGame(file, config, 3);
    const seen: number[] = [];
    for (let i = 0; i < 14; i++) {
      if (state.active === 0) seen.push(state.players[0].food);
      state = applyAction(state, { type: 'endTurn' }).state;
      if (state.winner !== null) break;
    }
    expect(seen.slice(0, 6)).toEqual([1, 2, 3, 4, 5, 5]);
  });

  it('hết 12 lượt mỗi bên thì so số Trứng', () => {
    let { state } = createGame(file, config, 5);
    state.players[1].eggs = 3;
    while (state.winner === null) state = applyAction(state, { type: 'endTurn' }).state;
    expect(state.winner).toBe(0);
  });

  it('không đặt được lá quá Thức ăn', () => {
    const state = blank();
    state.players[0].hand = [dino('bao_chua')];
    state.players[0].food = 4;
    expect(() => applyAction(state, { type: 'place', hand: 0, lane: 0 })).toThrow(RuleError);
  });
});

describe('tấn công', () => {
  it('ô đối diện trống thì vỡ 1 Trứng', () => {
    const state = blank();
    state.players[0].lanes[1] = unit('ham_xinh');
    const { state: next, events } = applyAction(state, { type: 'attack', lane: 1 });
    expect(next.players[1].eggs).toBe(config.soTrung - 1);
    expect(events.some((e) => e.type === 'eggBroken')).toBe(true);
  });

  it('vỡ quả Trứng cuối cùng thì thắng', () => {
    const state = blank();
    state.players[1].eggs = 1;
    state.players[0].lanes[0] = unit('ham_xinh');
    const { state: next } = applyAction(state, { type: 'attack', lane: 0 });
    expect(next.winner).toBe(0);
  });

  it('ví dụ trong GDD: Thợ Săn Nhanh 3 (+2 khắc chế) thắng Gai Đôi 4', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('tho_san_nhanh');
    state.players[1].lanes[0] = unit('gai_doi');
    expect(previewAttack(state, 0)).toMatchObject({ attackerPower: 5, defenderPower: 4, result: 'attacker' });
    const { state: next, events } = applyAction(state, { type: 'attack', lane: 0 });
    expect(next.players[1].lanes[0]).toBeNull();
    expect(next.players[0].lanes[0]).not.toBeNull();
    expect(events.some((e) => e.type === 'counterTriggered')).toBe(true);
  });

  it('bên bị tấn công cũng được thưởng khắc chế', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('gai_doi'); // Cổ Dài 4
    state.players[1].lanes[0] = unit('ham_xinh'); // Săn Mồi 2, khắc Cổ Dài
    expect(previewAttack(state, 0)).toMatchObject({ attackerPower: 4, defenderPower: 4, result: 'tie' });
  });

  it('bằng Sức mạnh thì cả hai về Bãi Hóa thạch', () => {
    const state = blank();
    state.players[0].lanes[2] = unit('bo_sung'); // 6
    state.players[1].lanes[2] = unit('lung_buom'); // 8, cùng nhóm
    state.players[0].lanes[2]!.bonus = 2;
    const { state: next } = applyAction(state, { type: 'attack', lane: 2 });
    expect(next.players[0].lanes[2]).toBeNull();
    expect(next.players[1].lanes[2]).toBeNull();
    expect(next.players[0].fossils.at(-1)?.ma).toBe('bo_sung');
  });

  it('mỗi khủng long chỉ tấn công một lần mỗi lượt', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('ham_xinh');
    const { state: next } = applyAction(state, { type: 'attack', lane: 0 });
    expect(() => applyAction(next, { type: 'attack', lane: 0 })).toThrow(RuleError);
  });
});

describe('kỹ năng đã lập trình', () => {
  it('Húc đầu: +2 khi chủ động tấn công', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('dau_bua'); // 3
    state.players[1].lanes[0] = unit('sung_nho'); // 2, cùng nhóm
    expect(previewAttack(state, 0)?.attackerPower).toBe(5);
  });

  it('Lặn sâu: +2 khi bị tấn công', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('co_sieu_dai'); // 6
    state.players[1].lanes[0] = unit('co_ran'); // 5 + 2
    expect(previewAttack(state, 0)).toMatchObject({ defenderPower: 7, result: 'defender' });
  });

  it('Săn bầy: +1 cho mỗi Săn Mồi khác cùng phe', () => {
    const state = blank();
    state.players[0].lanes = [unit('tho_san_nhanh'), unit('ham_xinh'), unit('bo_sung')];
    state.players[1].lanes[0] = unit('sung_nho');
    expect(previewAttack(state, 0)?.attackerPower).toBe(5);
  });

  it('Cắn xé: thắng trận thì rút 1 lá', () => {
    const state = blank();
    state.players[0].lanes[0] = unit('ham_sat');
    state.players[1].lanes[0] = unit('ham_xinh');
    const { state: next } = applyAction(state, { type: 'attack', lane: 0 });
    expect(next.players[0].hand).toHaveLength(1);
  });
});

describe('lá hỗ trợ', () => {
  const support = (ma: string) => {
    const c = file.hoTro.find((h) => h.ma === ma);
    if (!c) throw new Error(ma);
    return c;
  };

  it('Rừng Dương Xỉ: +3 đến hết lượt, hợp nhóm Cổ Dài thì rút 1 lá', () => {
    const state = blank();
    state.players[0].hand = [support('rung_duong_xi')];
    state.players[0].lanes[0] = unit('gai_doi');
    const { state: next, events } = applyAction(state, { type: 'support', hand: 0, lane: 0 });
    expect(next.players[0].lanes[0]!.tempBonus).toBe(3);
    expect(next.players[0].hand).toHaveLength(1);
    expect(events.find((e) => e.type === 'supportPlayed')).toMatchObject({ groupMatch: true });
    const after = applyAction(next, { type: 'endTurn' }).state;
    expect(after.players[0].lanes[0]!.tempBonus).toBe(0);
  });

  it('Nanh Vuốt Sắc: +2 lâu dài, không hợp nhóm thì không rút', () => {
    const state = blank();
    state.players[0].hand = [support('nanh_vuot_sac')];
    state.players[0].lanes[0] = unit('gai_doi');
    const { state: next } = applyAction(state, { type: 'support', hand: 0, lane: 0 });
    expect(next.players[0].lanes[0]!.bonus).toBe(2);
    expect(next.players[0].hand).toHaveLength(0);
  });

  it('Tổ Trứng An Toàn không vượt quá số Trứng tối đa', () => {
    const state = blank();
    state.players[0].hand = [support('to_trung_an_toan')];
    const { state: next } = applyAction(state, { type: 'support', hand: 0 });
    expect(next.players[0].eggs).toBe(config.soTrung);
  });

  it('lá chưa lập trình không chơi được', () => {
    const state = blank();
    state.players[0].hand = [support('mua_thien_thach')];
    expect(() => applyAction(state, { type: 'support', hand: 0 })).toThrow(RuleError);
  });
});

describe('việc còn lại của luồng Gameplay', () => {
  it.todo('Tiếng gầm (bao_chua): khi xuất hiện, khủng long đối diện −2 đến hết lượt');
  it.todo('Đuôi gai (lung_gai): kẻ hạ nó cũng bị hạ');
  it.todo('Giáp cứng (xe_tang): lần đầu thua trận, không bị hạ');
  it.todo('Quật đuôi (duoi_roi): khi xuất hiện, hạ 1 khủng long đối thủ Sức mạnh ≤ 2');
  it.todo('Lượn qua (canh_rong): bay qua khủng long đối diện để làm vỡ 1 Trứng');
  it.todo('Đổi gió (chua_te_bau_troi): sau khi tấn công, bay sang 1 ô trống');
  it.todo('Kéo xuống vực (thuy_quai): đưa khủng long đối diện giá ≤ 3 về tay đối thủ');
  it.todo('Giáp Đá, Gió Lốc, Sóng Thần, Hóa Thạch Sống Lại, Mưa Thiên Thạch, Ngụy Trang');
});
