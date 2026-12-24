// route-pricing.js - the priced decision at the heart of THE SALT LEDGER.
// Every delivery opens with three priced routes printed on the choice
// buttons themselves. No route chosen = Mara cannot move. Remove this
// choice and the game collapses: it is the core, not a side panel.

export const ROUTE_CHOICES = [
  {
    key: '1', id: 'causeway', name: 'A  CAUSEWAY', sub: 'the high road',
    minutes: 14, salt: -2, stamina: 0, pay: 120, bonus: 0,
    winsWhen: 'Wins when stamina is low: safe, dry, never floods early.',
    color: '#2e6f6a',
  },
  {
    key: '2', id: 'mudcut', name: 'B  MUDCUT', sub: 'shortcut through mud',
    minutes: 9, salt: 0, stamina: -18, pay: 120, bonus: 0,
    winsWhen: 'Wins when the tide is about to drown your destination.',
    color: '#b4482f', floodsIn: 7,
  },
  {
    key: '3', id: 'reed-boat', name: 'C  REED BOAT', sub: 'ferry + extra parcel',
    minutes: 17, salt: -1, stamina: 0, pay: 120, bonus: 15,
    winsWhen: 'Wins when salt is short and time is plentiful: +15 extra.',
    color: '#31597f',
  },
];

export function choiceByKey(key) {
  return ROUTE_CHOICES.find((c) => c.key === key) || null;
}

export function choiceTotalPay(choice) {
  return choice.pay + choice.bonus;
}

// Can Mara afford this route right now? Returns a reason when she cannot.
export function canAfford(choice, state) {
  if (state.salt + choice.salt < 0) return 'not enough salt';
  if (state.stamina + choice.stamina < 5) return 'too tired for the mud';
  return null;
}

// Apply a chosen route: pay its price in salt, stamina and tide minutes,
// bank its bonus, and unlock movement toward the letter's keeper.
export function applyRouteChoice(state, choice) {
  state.salt = Math.max(0, state.salt + choice.salt);
  state.stamina = Math.max(0, Math.min(100, state.stamina + choice.stamina));
  state.routeBonus += choice.bonus;
  state.chosenRoute = choice;
  state.awaitingRoute = false;
  return {
    minutesSpent: choice.minutes,
    message: choice.name + ' chosen: ' + choice.minutes + ' min, ' +
      (choice.salt ? choice.salt + ' salt, ' : '') +
      (choice.stamina ? choice.stamina + ' stamina, ' : '') +
      'pays +' + choiceTotalPay(choice),
  };
}

// The Saltgate decision: Keeper Ansel's toll, priced three ways.
export const GATE_CHOICES = [
  {
    key: '1', id: 'pay-salt', name: 'PAY 4 SALT', sub: 'Ansel opens the gate',
    salt: -4, stamina: 0, pay: 0, note: 'Safe. Costs 4 of your 11 salt.',
    color: '#2e6f6a',
  },
  {
    key: '2', id: 'bridge', name: 'FLOODED BRIDGE', sub: 'carry the last letter over',
    salt: 0, stamina: -22, pay: 60, note: 'Risky. -22 stamina, pays +60 toll saved.',
    color: '#b4482f',
  },
  {
    key: '3', id: 'sing', name: 'RING THE BELL', sub: 'work the tide bell one watch',
    salt: 2, stamina: -8, pay: 30, note: 'Slow. +2 salt, -8 stamina, +30 bell wage.',
    color: '#31597f',
  },
];

export function applyGateChoice(state, choice) {
  state.salt = Math.max(0, state.salt + choice.salt);
  state.stamina = Math.max(0, Math.min(100, state.stamina + choice.stamina));
  state.routeBonus += choice.pay;
  state.gateOpen = true;
  state.atGate = false;
  return choice.name + ': gate open.';
}

// Score ledger lines. Every headline number is the sum of lines like these,
// printed on the same frame, so the arithmetic can be audited by eye.
export function coverLedger() {
  return [
    { label: '4 letters x 120', value: 4 * 120 },
    { label: '6 landmarks x 35', value: 6 * 35 },
    { label: 'route bonus', value: 30 },
  ];
}
export function coverScore() {
  return coverLedger().reduce((sum, line) => sum + line.value, 0); // 720
}

export function trophyLedger() {
  return [
    { label: '6 letters x 120', value: 6 * 120 },
    { label: '9 landmarks x 35', value: 9 * 35 },
    { label: '3 route bonuses x 50', value: 3 * 50 },
    { label: 'tide bonus (home dry)', value: 300 },
  ];
}
export function trophyScore() {
  return trophyLedger().reduce((sum, line) => sum + line.value, 0); // 1485
}
