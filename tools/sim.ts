// Máy tự đấu hàng loạt để kiểm tra cân bằng. Chạy: npm run sim -- 2000
// Kết quả mong muốn (GDD mục 11): người đi trước thắng 48–52%.

import cardsJson from '../data/cards.json';
import configJson from '../data/config.json';
import { chooseEasyAction } from '../src/ai/easy';
import { applyAction, createGame } from '../src/rules/engine';
import { Rng } from '../src/rules/rng';
import type { CardFile, Config, PlayerIndex } from '../src/rules/types';

const file = cardsJson as CardFile;
const config = configJson as Config;
const games = Number(process.argv[2] ?? 1000);

let firstWins = 0;
let secondWins = 0;
let draws = 0;
let totalTurns = 0;
let byEggs = 0;
const started = performance.now();

for (let seed = 1; seed <= games; seed++) {
  const rng = new Rng(seed * 7919);
  const start = createGame(file, config, seed);
  let state = start.state;
  const first = (start.events[0] as { first: PlayerIndex }).first;
  let guard = 0;
  while (state.winner === null) {
    if (++guard > 5000) throw new Error(`Ván seed ${seed} không kết thúc`);
    state = applyAction(state, chooseEasyAction(state, rng)).state;
  }
  totalTurns += state.turn;
  if (state.winner === 'draw') draws++;
  else if (state.winner === first) firstWins++;
  else secondWins++;
  if (state.players[0].eggs > 0 && state.players[1].eggs > 0) byEggs++;
}

const pct = (n: number) => `${((100 * n) / games).toFixed(1)}%`;
const ms = performance.now() - started;
console.log(`Số ván:                 ${games}`);
console.log(`Người đi trước thắng:   ${pct(firstWins)}`);
console.log(`Người đi sau thắng:     ${pct(secondWins)}`);
console.log(`Hòa:                    ${pct(draws)}`);
console.log(`Hết 12 lượt mới xong:   ${pct(byEggs)}`);
console.log(`Số lượt trung bình:     ${(totalTurns / games).toFixed(1)} (tính cả hai bên)`);
console.log(`Tốc độ mô phỏng:        ${Math.round(games / (ms / 1000))} ván/giây`);
