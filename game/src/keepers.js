// keepers.js - the 18 named keepers who stand in the world and speak.
// Keeper Ansel also works the Saltgate toll: reaching her gate opens the
// three-way priced decision (pay salt / flooded bridge / ring the bell).
import { KEEPERS, keeperByName } from './world-data.js';

export const ANSEL = () => keeperByName('Keeper Ansel');

export function keepersNear(player, radius) {
  return KEEPERS.filter((k) => Math.hypot(k.x - player.x, k.y - player.y) < radius);
}

// The nearest keeper's spoken line, for the speech bubble.
export function nearestKeeperLine(player) {
  let best = null;
  let bestD = 170;
  for (const k of KEEPERS) {
    const d = Math.hypot(k.x - player.x, k.y - player.y);
    if (d < bestD) { bestD = d; best = k; }
  }
  return best ? { keeper: best, line: best.line } : null;
}

// Walking into Ansel's gate before it is open starts the toll decision.
export function checkSaltgate(state, player) {
  if (state.gateOpen || state.atGate || state.awaitingRoute) return false;
  const ansel = ANSEL();
  if (Math.hypot(player.x - ansel.x, player.y - ansel.y) < 120) {
    state.atGate = true;
    return true;
  }
  return false;
}

// Standings for the trophy ledger: the six letter keepers, in order.
export function trophyStandings() {
  return [
    ['1', 'Marta Brine', 'Brine Row', '+120'],
    ['2', 'Sister Gull', 'Gull Steps', '+120'],
    ['3', 'Boatman Rusk', 'Reed Market', '+120'],
    ['4', 'Bell Keeper Odo', 'Bell Causeway', '+120'],
    ['5', 'Widow Sarr', "Widow's Bend", '+120'],
    ['6', 'Postmistress Ilse', 'Post House', '+120'],
  ];
}

export function keeperCount() {
  return KEEPERS.length;
}
