// Máy đối thủ mức "Trứng Non": chọn ngẫu nhiên trong các nước đi không tự hại mình.
// Mức Thợ Săn và Bạo Chúa thuộc việc của luồng Gameplay (docs/luong/gameplay.md).

import { legalActions, previewAttack } from '../rules/engine';
import type { Rng } from '../rules/rng';
import type { Action, GameState } from '../rules/types';

export function chooseEasyAction(state: GameState, rng: Rng): Action {
  const me = state.players[state.active];
  const options = legalActions(state).filter((a) => {
    if (a.type === 'endTurn') return false;
    if (a.type === 'attack') {
      const p = previewAttack(state, a.lane);
      return p !== null && (p.result === 'egg' || p.result === 'attacker');
    }
    // Không đặt đè lên khủng long của chính mình.
    if (a.type === 'place') return me.lanes[a.lane] === null;
    return true;
  });
  if (options.length === 0) return { type: 'endTurn' };
  return rng.pick(options);
}
