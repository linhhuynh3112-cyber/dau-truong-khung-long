// GIAO DIỆN 2D — khung tối thiểu để chơi thử. Luồng Đồ họa sở hữu src/ui (hình thức),
// nhưng mọi thay đổi luật phải đi qua src/rules. Giao diện chỉ gọi applyAction và đọc sự kiện.

import { chooseEasyAction } from '../ai/easy';
import { cardFile, cardName, config } from '../data';
import { t } from '../i18n';
import { applyAction, basePower, createGame, previewAttack, RuleError } from '../rules/engine';
import { Rng } from '../rules/rng';
import type { Action, Card, GameEvent, GameState, PlayerIndex, Unit } from '../rules/types';
import type { Stage } from '../stage/stage';
import { chapters } from '../story/loader';

const HUMAN: PlayerIndex = 0;
const AI: PlayerIndex = 1;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const ART = `${import.meta.env.BASE_URL}assets/art/`;

export class App {
  private state!: GameState;
  private selected: number | null = null;
  private busy = false;
  private hint = '';
  private log = '';
  private aiRng = new Rng(1);

  constructor(
    private readonly root: HTMLElement,
    private readonly stage: Stage,
    private seed: number,
    private readonly pause: number,
  ) {
    this.root.addEventListener('click', (e) => this.onClick(e));
    window.addEventListener('resize', () => {
      this.stage.resize();
      this.render();
    });
  }

  async newGame(seed = this.seed): Promise<void> {
    this.seed = seed;
    this.aiRng = new Rng(seed ^ 0x9e3779b9);
    const { state, events } = createGame(cardFile, config, seed);
    this.state = state;
    this.selected = null;
    this.log = '';
    await this.present(events);
    await this.continueTurn();
  }

  /** Cho máy chơi thay người n hành động. Dùng cho đo hiệu năng và chụp ảnh kiểm thử (?tudong=n). */
  async autoPlay(n: number): Promise<void> {
    for (let i = 0; i < n && this.state.winner === null; i++) {
      await this.act(chooseEasyAction(this.state, this.aiRng));
    }
  }

  // --- Điều khiển ---------------------------------------------------------

  private onClick(e: MouseEvent): void {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!el) return;
    const act = el.dataset.act!;
    if (act === 'new') void this.newGame((this.seed + 1) >>> 0);
    else if (act === 'story') this.toggleStory(true);
    else if (act === 'closeStory') this.toggleStory(false);
    else if (this.busy || this.state.winner !== null || this.state.active !== HUMAN) return;
    else if (act === 'end') void this.act({ type: 'endTurn' });
    else if (act === 'hand') this.onHand(Number(el.dataset.i));
    else if (act === 'slot') this.onSlot(Number(el.dataset.p) as PlayerIndex, Number(el.dataset.lane));
  }

  private onHand(i: number): void {
    const me = this.state.players[HUMAN];
    const card = me.hand[i];
    if (!card) return;
    const name = cardName(card.ma);
    if (card.gia > me.food) {
      this.selected = null;
      this.hint = t('hint.noFood', { name });
    } else if (card.loai === 'ho_tro' && card.tacDung.mucTieu === 'khong') {
      if (this.selected === i) {
        void this.act({ type: 'support', hand: i });
        return;
      }
      this.selected = i;
      this.hint = t('hint.tapAgain', { name });
    } else {
      this.selected = this.selected === i ? null : i;
      const key =
        card.loai === 'khung_long'
          ? 'hint.pickSlot'
          : card.tacDung.mucTieu === 'khung_long_doi_thu'
            ? 'hint.pickEnemy'
            : 'hint.pickOwn';
      this.hint = this.selected === null ? '' : t(key, { name });
    }
    this.render();
  }

  private onSlot(player: PlayerIndex, lane: number): void {
    const me = this.state.players[HUMAN];
    const card = this.selected === null ? null : me.hand[this.selected];
    if (card && this.selected !== null) {
      if (card.loai === 'khung_long' && player === HUMAN) {
        void this.act({ type: 'place', hand: this.selected, lane });
      } else if (card.loai === 'ho_tro') {
        const wantsOwn = card.tacDung.mucTieu === 'khung_long_cua_ban';
        if ((wantsOwn && player === HUMAN) || (!wantsOwn && player === AI)) {
          void this.act({ type: 'support', hand: this.selected, lane });
        }
      }
      return;
    }
    if (player === HUMAN && me.lanes[lane]) void this.act({ type: 'attack', lane });
  }

  private async act(action: Action): Promise<void> {
    let result;
    try {
      result = applyAction(this.state, action);
    } catch (err) {
      if (!(err instanceof RuleError)) throw err;
      this.hint = err.message;
      this.render();
      return;
    }
    this.state = result.state;
    this.selected = null;
    this.hint = '';
    await this.present(result.events);
    await this.continueTurn();
  }

  /** Cho máy đi hết lượt của nó, rồi trả quyền điều khiển cho người chơi. */
  private async continueTurn(): Promise<void> {
    while (this.state.winner === null && this.state.active === AI) {
      this.busy = true;
      this.render();
      await sleep(this.pause);
      const { state, events } = applyAction(this.state, chooseEasyAction(this.state, this.aiRng));
      this.state = state;
      await this.present(events);
    }
    this.busy = false;
    this.render();
  }

  private async present(events: GameEvent[]): Promise<void> {
    this.busy = true;
    const lines = events.map((e) => this.describe(e)).filter((s) => s !== '');
    if (lines.length > 0) this.log = lines.join(' ');
    this.render();
    await this.stage.play(events);
    this.busy = false;
  }

  private describe(e: GameEvent): string {
    const who = (p: PlayerIndex) => t(p === HUMAN ? 'who.you' : 'who.opponent');
    switch (e.type) {
      case 'dinoPlaced':
        return t('log.dinoPlaced', { who: who(e.player), name: cardName(e.cardMa), lane: e.lane + 1 });
      case 'supportPlayed':
        return (
          t('log.supportPlayed', { who: who(e.player), name: cardName(e.cardMa) }) +
          (e.groupMatch ? ` ${t('log.groupMatch')}` : '')
        );
      case 'counterTriggered':
        return t('log.counter', { bonus: e.bonus });
      case 'combatResolved':
        return t('log.combat', { lane: e.lane + 1, a: e.attackerPower, d: e.defenderPower });
      case 'dinoDefeated':
        return e.reason === 'combat' ? t('log.defeated', { name: cardName(e.cardMa) }) : '';
      case 'eggBroken':
        return t('log.eggBroken', {
          who: t(e.player === HUMAN ? 'whose.you' : 'whose.opponent'),
          left: e.eggsLeft,
        });
      default:
        return '';
    }
  }

  // --- Vẽ -----------------------------------------------------------------

  private render(): void {
    const s = this.state;
    if (!s) return;
    const me = s.players[HUMAN];
    const opp = s.players[AI];
    const myTurn = s.winner === null && s.active === HUMAN && !this.busy;

    const status =
      s.winner !== null
        ? t(s.winner === 'draw' ? 'result.draw' : s.winner === HUMAN ? 'result.win' : 'result.lose')
        : this.hint ||
          (s.active === AI ? t('hint.oppTurn') : t(s.noAttackThisTurn ? 'hint.firstTurn' : 'hint.yourTurn'));

    this.set('#opp', this.sideBar(AI, opp.eggs, null, opp.deck.length, opp.fossils.length, opp.hand.length));
    this.set('#me', this.sideBar(HUMAN, me.eggs, me.food, me.deck.length, me.fossils.length, null));
    this.set('#status', esc(status));
    this.set('#log', esc(this.log));
    this.set(
      '#slots',
      ([AI, HUMAN] as const)
        .flatMap((p) => s.players[p].lanes.map((unit, lane) => this.slot(p, lane, unit, myTurn)))
        .join(''),
    );
    this.set('#hand', me.hand.map((c, i) => this.card(c, i, me.food, myTurn)).join(''));
    const end = this.root.querySelector<HTMLButtonElement>('[data-act="end"]');
    if (end) end.disabled = !myTurn;
    this.root.classList.toggle('flat', !this.stage.is3D);
  }

  private set(selector: string, html: string): void {
    const el = this.root.querySelector(selector);
    if (el && el.innerHTML !== html) el.innerHTML = html;
  }

  private sideBar(
    p: PlayerIndex,
    eggs: number,
    food: number | null,
    deck: number,
    fossils: number,
    hand: number | null,
  ): string {
    const eggIcons = Array.from(
      { length: config.soTrung },
      (_, i) => `<i class="egg${i < eggs ? '' : ' broken'}"></i>`,
    ).join('');
    const parts = [
      `<b>${t(p === HUMAN ? 'label.you' : 'label.opponent')}</b>`,
      `<span class="eggs" title="${t('label.eggs')}: ${eggs}">${eggIcons}</span>`,
    ];
    if (food !== null) {
      const foodIcons = Array.from(
        { length: Math.max(config.thucAnToiDa, food) },
        (_, i) => `<i class="food${i < food ? '' : ' spent'}"></i>`,
      ).join('');
      parts.push(`<span class="foods" title="${t('label.food')}: ${food}">${foodIcons}</span>`);
    }
    if (hand !== null) {
      const back = `<i class="back" style="background-image:url('${ART}mat-sau.webp')"></i>`;
      const backs = Array.from({ length: hand }, () => back).join('');
      parts.push(`<span class="backs" title="${t('label.oppHand')}: ${hand}">${backs}</span>`);
    }
    parts.push(`<span>${t('label.deck')}: ${deck}</span>`, `<span>${t('label.fossils')}: ${fossils}</span>`);
    return parts.join('');
  }

  private slot(p: PlayerIndex, lane: number, unit: Unit | null, myTurn: boolean): string {
    const { x, y } = this.stage.anchor(p, lane);
    const style = `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%`;
    const attrs = `data-act="slot" data-p="${p}" data-lane="${lane}" style="${style}"`;
    if (!unit) {
      return `<button class="slot empty" ${attrs}><small>${t('label.lane', { n: lane + 1 })}</small></button>`;
    }
    let badge = '';
    if (p === HUMAN && myTurn) {
      const preview = previewAttack(this.state, lane);
      if (preview) badge = `<em class="pv ${preview.result}">${t(`preview.${preview.result}`)}</em>`;
    }
    const power = basePower(unit);
    const changed = power === unit.card.sucManh ? '' : power > unit.card.sucManh ? ' up' : ' down';
    return (
      `<button class="slot g-${unit.card.nhom}" ${attrs}>` +
      `<span class="nm">${esc(unit.card.bietDanh)}</span>` +
      `<span class="pw${changed}">${power}</span>${badge}</button>`
    );
  }

  private card(c: Card, i: number, food: number, myTurn: boolean): string {
    const classes = ['card'];
    if (c.loai === 'khung_long') classes.push(`g-${c.nhom}`);
    else classes.push('support', c.hopNhom ? `g-${c.hopNhom}` : 'g-none');
    if (i === this.selected) classes.push('selected');
    if (!myTurn || c.gia > food) classes.push('dim');
    const title = c.loai === 'khung_long' ? c.bietDanh : c.ten;
    const sub = c.loai === 'khung_long' ? c.tenKhoaHoc : t(`kind.${c.kieu}`);
    const text = c.loai === 'khung_long' ? (c.kyNang ? `${c.kyNang.ten}: ${c.kyNang.moTa}` : '') : c.moTa;
    const group = c.loai === 'khung_long' ? t(`group.${c.nhom}`) : c.hopNhom ? t(`group.${c.hopNhom}`) : '';
    const power = c.loai === 'khung_long' ? `<span class="pw" title="${t('label.power')}">${c.sucManh}</span>` : '';
    const picture = c.loai === 'khung_long' && c.tranh ? ` style="background-image:url('${ART}${c.tranh}')"` : '';
    return (
      `<button class="${classes.join(' ')}" data-act="hand" data-i="${i}">` +
      `<span class="art"${picture}></span>` +
      `<span class="cost" title="${t('label.cost')}">${c.gia}</span>` +
      `<span class="nm">${esc(title)}</span><span class="sub">${esc(sub)}</span>` +
      `<span class="grp">${esc(group)}</span><span class="tx">${esc(text)}</span>${power}</button>`
    );
  }

  private toggleStory(open: boolean): void {
    const dialog = this.root.querySelector<HTMLElement>('#story');
    if (!dialog) return;
    if (open) {
      const chapter = chapters[0];
      const scene = chapter?.canh[0];
      const lines = (scene?.loiThoai ?? [])
        .map((l) => `<p><b>${esc(l.nguoiNoi)}:</b> ${esc(l.loi)}</p>`)
        .join('');
      dialog.querySelector('.body')!.innerHTML = `<h2>${esc(chapter?.tieuDe ?? t('story.title'))}</h2>${lines}`;
    }
    dialog.hidden = !open;
  }
}

/** Khung HTML cố định của màn hình trận đấu. */
export function shell(): string {
  return `
    <div class="bar" id="opp"></div>
    <div class="board">
      <canvas id="stage"></canvas>
      <div id="slots"></div>
    </div>
    <p id="status" role="status" aria-live="polite"></p>
    <p id="log" aria-live="polite"></p>
    <div class="bar" id="me"></div>
    <div id="hand"></div>
    <div class="actions">
      <button class="primary" data-act="end">${t('btn.endTurn')}</button>
      <button data-act="new">${t('btn.newGame')}</button>
      <button data-act="story">${t('btn.story')}</button>
      <span class="build">${t('app.build')}</span>
    </div>
    <div id="story" class="modal" hidden>
      <div class="sheet"><div class="body"></div>
      <button class="primary" data-act="closeStory">${t('btn.close')}</button></div>
    </div>`;
}
