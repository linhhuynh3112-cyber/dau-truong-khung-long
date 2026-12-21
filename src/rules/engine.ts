// BỘ LUẬT — thuần logic, không đụng tới DOM, Three.js hay Math.random.
// Nhận hành động, trả về trạng thái mới và danh sách sự kiện.

import { counters } from './counters';
import { buildDeck } from './deck';
import { Rng } from './rng';
import type {
  Action,
  AttackPreview,
  CardFile,
  CombatResult,
  Config,
  GameEvent,
  GameState,
  PlayerIndex,
  PlayerState,
  StepResult,
  SupportCard,
  Unit,
} from './types';

export class RuleError extends Error {}

const other = (p: PlayerIndex): PlayerIndex => (p === 0 ? 1 : 0);

export function createGame(file: CardFile, config: Config, seed: number): StepResult {
  const rng = new Rng(seed);
  const makePlayer = (): PlayerState => ({
    eggs: config.soTrung,
    food: 0,
    deck: buildDeck(file, config, rng),
    hand: [],
    fossils: [],
    lanes: Array.from({ length: config.soDuong }, () => null),
    turnsTaken: 0,
  });
  const players: [PlayerState, PlayerState] = [makePlayer(), makePlayer()];
  const first: PlayerIndex = rng.next() < 0.5 ? 0 : 1;

  const state: GameState = {
    config,
    seed,
    rng: rng.state,
    turn: 0,
    active: first,
    players,
    winner: null,
    nextUid: 1,
    noAttackThisTurn: false,
  };
  const events: GameEvent[] = [{ type: 'gameStarted', first }];

  for (const p of [first, other(first)]) {
    // Người đi sau nhận thêm 1 lá để bù thiệt.
    const n = config.tayBaiDauVan + (p === first ? 0 : 1);
    draw(state, p, n, events);
  }
  startTurn(state, events);
  return { state, events };
}

export function applyAction(prev: GameState, action: Action): StepResult {
  if (prev.winner !== null) throw new RuleError('Ván đã kết thúc.');
  const state = structuredClone(prev);
  const events: GameEvent[] = [];
  switch (action.type) {
    case 'place':
      place(state, action.hand, action.lane, events);
      break;
    case 'support':
      support(state, action.hand, action.lane, events);
      break;
    case 'attack':
      attack(state, action.lane, events);
      break;
    case 'endTurn':
      endTurn(state, events);
      break;
  }
  return { state, events };
}

/** Mọi hành động hợp lệ ở trạng thái hiện tại. Dùng cho máy đối thủ, giao diện và kiểm thử. */
export function legalActions(state: GameState): Action[] {
  if (state.winner !== null) return [];
  const me = state.players[state.active];
  const opp = state.players[other(state.active)];
  const out: Action[] = [];
  me.hand.forEach((card, hand) => {
    if (card.gia > me.food) return;
    if (card.loai === 'khung_long') {
      for (let lane = 0; lane < state.config.soDuong; lane++) out.push({ type: 'place', hand, lane });
      return;
    }
    if (!card.daLapTrinh) return;
    if (card.tacDung.mucTieu === 'khong') {
      out.push({ type: 'support', hand });
      return;
    }
    const side = card.tacDung.mucTieu === 'khung_long_cua_ban' ? me : opp;
    side.lanes.forEach((unit, lane) => {
      if (unit) out.push({ type: 'support', hand, lane });
    });
  });
  if (!state.noAttackThisTurn) {
    me.lanes.forEach((unit, lane) => {
      if (unit && !unit.attacked) out.push({ type: 'attack', lane });
    });
  }
  out.push({ type: 'endTurn' });
  return out;
}

/** Kết quả nếu khủng long ở đường này tấn công ngay bây giờ; null nếu không tấn công được. */
export function previewAttack(state: GameState, lane: number): AttackPreview | null {
  if (state.winner !== null || state.noAttackThisTurn) return null;
  const me = state.players[state.active];
  const opp = state.players[other(state.active)];
  const attacker = me.lanes[lane];
  if (!attacker || attacker.attacked) return null;
  const defender = opp.lanes[lane];
  if (!defender) {
    return { kind: 'egg', attackerPower: basePower(attacker), defenderPower: 0, result: 'egg' };
  }
  const c = combat(state, attacker, defender);
  return { kind: 'combat', attackerPower: c.attackerPower, defenderPower: c.defenderPower, result: c.result };
}

/** Sức mạnh đang hiển thị trên bàn (chưa tính tương khắc và kỹ năng theo tình huống). */
export function basePower(unit: Unit): number {
  return unit.card.sucManh + unit.bonus + unit.tempBonus;
}

// ---------------------------------------------------------------------------

function startTurn(state: GameState, events: GameEvent[]): void {
  const p = state.players[state.active];
  const turnNumber = p.turnsTaken + 1;
  p.food = Math.min(turnNumber, state.config.thucAnToiDa);
  for (const unit of p.lanes) if (unit) unit.attacked = false;
  state.noAttackThisTurn = state.turn === 0;
  state.turn += 1;
  events.push({ type: 'turnStarted', player: state.active, turnNumber, food: p.food });
  draw(state, state.active, p.hand.length === 0 ? 2 : 1, events);
}

function draw(state: GameState, player: PlayerIndex, n: number, events: GameEvent[]): void {
  const p = state.players[player];
  for (let i = 0; i < n; i++) {
    if (p.deck.length === 0 || p.hand.length >= state.config.tayBaiToiDa) return;
    const card = p.deck.shift()!;
    p.hand.push(card);
    events.push({ type: 'cardDrawn', player, cardMa: card.ma });
  }
}

function place(state: GameState, hand: number, lane: number, events: GameEvent[]): void {
  const me = state.players[state.active];
  const card = me.hand[hand];
  if (!card || card.loai !== 'khung_long') throw new RuleError('Lá này không phải khủng long.');
  if (lane < 0 || lane >= state.config.soDuong) throw new RuleError('Đường đấu không tồn tại.');
  if (card.gia > me.food) throw new RuleError('Không đủ Thức ăn.');
  me.food -= card.gia;
  me.hand.splice(hand, 1);
  const old = me.lanes[lane];
  if (old) {
    me.fossils.push(old.card);
    events.push({
      type: 'dinoDefeated',
      player: state.active,
      lane,
      uid: old.uid,
      cardMa: old.card.ma,
      reason: 'replaced',
    });
  }
  const unit: Unit = { uid: state.nextUid++, card, bonus: 0, tempBonus: 0, attacked: false };
  me.lanes[lane] = unit;
  events.push({ type: 'dinoPlaced', player: state.active, lane, uid: unit.uid, cardMa: card.ma });
  // GP: các kỹ năng "khi xuất hiện" (tieng_gam, quat_duoi, keo_xuong_vuc) nối vào đây.
}

function support(state: GameState, hand: number, lane: number | undefined, events: GameEvent[]): void {
  const me = state.players[state.active];
  const opp = state.players[other(state.active)];
  const card = me.hand[hand];
  if (!card || card.loai !== 'ho_tro') throw new RuleError('Lá này không phải lá hỗ trợ.');
  if (!card.daLapTrinh) throw new RuleError('Lá hỗ trợ này chưa được lập trình.');
  if (card.gia > me.food) throw new RuleError('Không đủ Thức ăn.');

  let target: Unit | null = null;
  if (card.tacDung.mucTieu !== 'khong') {
    const side = card.tacDung.mucTieu === 'khung_long_cua_ban' ? me : opp;
    target = lane === undefined ? null : (side.lanes[lane] ?? null);
    if (!target) throw new RuleError('Lá này cần chọn một khủng long.');
  }

  me.food -= card.gia;
  me.hand.splice(hand, 1);
  me.fossils.push(card);
  const groupMatch =
    card.tacDung.mucTieu === 'khung_long_cua_ban' && target !== null && card.hopNhom === target.card.nhom;
  events.push({
    type: 'supportPlayed',
    player: state.active,
    cardMa: card.ma,
    lane: lane ?? null,
    targetUid: target?.uid ?? null,
    groupMatch,
  });
  runSupportEffect(state, card, target, events);
  // Thưởng Hợp nhóm: dùng đúng nhóm thì rút thêm 1 lá.
  if (groupMatch) draw(state, state.active, 1, events);
}

function runSupportEffect(
  state: GameState,
  card: SupportCard,
  target: Unit | null,
  events: GameEvent[],
): void {
  const me = state.players[state.active];
  const value = card.tacDung.giaTri;
  switch (card.tacDung.ma) {
    case 'tang_suc_manh_vinh_vien':
      target!.bonus += value;
      events.push({ type: 'powerChanged', uid: target!.uid, delta: value, temporary: false });
      return;
    case 'tang_suc_manh_tam_thoi':
      target!.tempBonus += value;
      events.push({ type: 'powerChanged', uid: target!.uid, delta: value, temporary: true });
      return;
    case 'giam_suc_manh_doi_thu_tam_thoi':
      target!.tempBonus -= value;
      events.push({ type: 'powerChanged', uid: target!.uid, delta: -value, temporary: true });
      return;
    case 'rut_bai':
      draw(state, state.active, value, events);
      return;
    case 'them_thuc_an':
      me.food += value;
      events.push({ type: 'foodChanged', player: state.active, food: me.food });
      return;
    case 'hoi_trung':
      me.eggs = Math.min(state.config.soTrung, me.eggs + value);
      events.push({ type: 'eggRestored', player: state.active, eggsLeft: me.eggs });
      return;
    default:
      // GP: thêm tác dụng mới ở đây rồi bật daLapTrinh trong data/cards.json.
      throw new RuleError(`Tác dụng "${card.tacDung.ma}" chưa được lập trình.`);
  }
}

function attack(state: GameState, lane: number, events: GameEvent[]): void {
  if (state.noAttackThisTurn) throw new RuleError('Người đi trước không được tấn công ở lượt đầu.');
  const player = state.active;
  const me = state.players[player];
  const opp = state.players[other(player)];
  const attacker = me.lanes[lane];
  if (!attacker) throw new RuleError('Không có khủng long ở đường này.');
  if (attacker.attacked) throw new RuleError('Khủng long này đã tấn công trong lượt.');
  attacker.attacked = true;
  const defender = opp.lanes[lane] ?? null;
  events.push({
    type: 'attackStarted',
    player,
    lane,
    attackerUid: attacker.uid,
    defenderUid: defender?.uid ?? null,
  });

  if (!defender) {
    opp.eggs -= 1;
    events.push({ type: 'eggBroken', player: other(player), eggsLeft: opp.eggs });
    if (opp.eggs <= 0) finish(state, player, events);
    return;
  }

  const c = combat(state, attacker, defender);
  events.push(...c.notes);
  events.push({
    type: 'combatResolved',
    lane,
    attackerPower: c.attackerPower,
    defenderPower: c.defenderPower,
    result: c.result,
  });
  if (c.result !== 'attacker') defeat(state, player, lane, events);
  if (c.result !== 'defender') defeat(state, other(player), lane, events);
  if (c.result === 'attacker') afterWin(state, player, attacker, events);
  if (c.result === 'defender') afterWin(state, other(player), defender, events);
}

function combat(
  state: GameState,
  attacker: Unit,
  defender: Unit,
): { attackerPower: number; defenderPower: number; result: CombatResult; notes: GameEvent[] } {
  const me = state.players[state.active];
  const opp = state.players[other(state.active)];
  const bonus = state.config.thuongKhacChe;
  const notes: GameEvent[] = [];
  let a = basePower(attacker);
  let d = basePower(defender);

  if (counters(attacker.card.nhom, defender.card.nhom)) {
    a += bonus;
    notes.push({ type: 'counterTriggered', uid: attacker.uid, bonus });
  }
  if (counters(defender.card.nhom, attacker.card.nhom)) {
    d += bonus;
    notes.push({ type: 'counterTriggered', uid: defender.uid, bonus });
  }

  if (hasSkill(attacker, 'huc_dau')) {
    a += 2;
    notes.push({ type: 'skillTriggered', uid: attacker.uid, skillMa: 'huc_dau' });
  }
  if (hasSkill(defender, 'lan_sau')) {
    d += 2;
    notes.push({ type: 'skillTriggered', uid: defender.uid, skillMa: 'lan_sau' });
  }
  const packA = packBonus(attacker, me);
  if (packA > 0) {
    a += packA;
    notes.push({ type: 'skillTriggered', uid: attacker.uid, skillMa: 'san_bay' });
  }
  const packD = packBonus(defender, opp);
  if (packD > 0) {
    d += packD;
    notes.push({ type: 'skillTriggered', uid: defender.uid, skillMa: 'san_bay' });
  }

  const result: CombatResult = a > d ? 'attacker' : a < d ? 'defender' : 'tie';
  return { attackerPower: a, defenderPower: d, result, notes };
}

function hasSkill(unit: Unit, ma: string): boolean {
  return unit.card.kyNang?.ma === ma && unit.card.kyNang.daLapTrinh;
}

/** Săn bầy: +1 cho mỗi khủng long Săn Mồi khác cùng phe trên bàn. */
function packBonus(unit: Unit, side: PlayerState): number {
  if (!hasSkill(unit, 'san_bay')) return 0;
  return side.lanes.filter((u) => u && u.uid !== unit.uid && u.card.nhom === 'san_moi').length;
}

function afterWin(state: GameState, owner: PlayerIndex, unit: Unit, events: GameEvent[]): void {
  if (hasSkill(unit, 'can_xe')) {
    events.push({ type: 'skillTriggered', uid: unit.uid, skillMa: 'can_xe' });
    draw(state, owner, 1, events);
  }
}

function defeat(state: GameState, player: PlayerIndex, lane: number, events: GameEvent[]): void {
  const side = state.players[player];
  const unit = side.lanes[lane];
  if (!unit) return;
  // GP: giap_cung, duoi_gai và lá Giáp Đá nối vào đây.
  side.lanes[lane] = null;
  side.fossils.push(unit.card);
  events.push({ type: 'dinoDefeated', player, lane, uid: unit.uid, cardMa: unit.card.ma, reason: 'combat' });
}

function endTurn(state: GameState, events: GameEvent[]): void {
  const player = state.active;
  events.push({ type: 'turnEnded', player });
  state.players[player].turnsTaken += 1;
  for (const side of state.players) {
    for (const unit of side.lanes) if (unit) unit.tempBonus = 0;
  }
  const limit = state.config.soLuotToiDa;
  if (state.players[0].turnsTaken >= limit && state.players[1].turnsTaken >= limit) {
    const [a, b] = state.players;
    finish(state, a.eggs === b.eggs ? 'draw' : a.eggs > b.eggs ? 0 : 1, events);
    return;
  }
  state.active = other(player);
  startTurn(state, events);
}

function finish(state: GameState, winner: PlayerIndex | 'draw', events: GameEvent[]): void {
  state.winner = winner;
  events.push({ type: 'gameEnded', winner });
}
