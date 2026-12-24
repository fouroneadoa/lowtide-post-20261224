// delivery-quests.js - the 6 letters, landmark discovery, win and lose.
// A delivery is: choose a priced route (route-pricing.js), cross the world
// to the named keeper, hand over the letter (+120), choose again.
import { LETTERS, LANDMARKS, keeperByName, districtById } from './world-data.js';

export function createQuestState() {
  return {
    letterIndex: 0,        // next letter to deliver (0-based)
    delivered: 0,
    discovered: new Set(), // landmark ids already paid +35
    toast: null,           // { text, until }
    lastDelivery: null,
  };
}

export function currentLetter(quest) {
  return quest.letterIndex < LETTERS.length ? LETTERS[quest.letterIndex] : null;
}

export function currentTarget(quest) {
  const letter = currentLetter(quest);
  if (!letter) return null;
  const keeper = keeperByName(letter.to);
  const district = districtById(letter.district);
  return { letter, keeper, district, x: keeper.x, y: keeper.y };
}

export function taskLine(quest) {
  const t = currentTarget(quest);
  if (!t) return 'ALL 6 LETTERS HOME';
  return 'LETTER ' + t.letter.n + ' OF 6: ' + t.district.name.toUpperCase() +
    ' - ' + t.keeper.name.toUpperCase();
}

// Hand over the letter when Mara stands beside its keeper.
export function tryDeliver(state, quest, player, nowMs) {
  const t = currentTarget(quest);
  if (!t || state.awaitingRoute) return null;
  const dx = player.x - t.x;
  const dy = player.y - t.y;
  if (dx * dx + dy * dy > 86 * 86) return null;
  quest.delivered += 1;
  quest.letterIndex += 1;
  state.score += 120;
  quest.lastDelivery = t;
  quest.toast = {
    text: '+120  Letter ' + t.letter.n + ' to ' + t.keeper.name + ', ' + t.district.name,
    until: nowMs + 3600,
  };
  if (quest.letterIndex < LETTERS.length) {
    state.awaitingRoute = true;   // the next priced choice gates movement
    state.chosenRoute = null;
  }
  return t;
}

// Landmarks pay +35 the first time Mara walks up to them.
export function checkLandmarks(state, quest, player, nowMs) {
  const found = [];
  for (const lm of LANDMARKS) {
    if (quest.discovered.has(lm.id)) continue;
    const dx = player.x - lm.x;
    const dy = player.y - lm.y;
    if (dx * dx + dy * dy < 92 * 92) {
      quest.discovered.add(lm.id);
      state.score += lm.pay;
      quest.toast = { text: '+35  ' + lm.name + ' discovered', until: nowMs + 3200 };
      found.push(lm);
    }
  }
  return found;
}

export function allDelivered(quest) {
  return quest.delivered >= LETTERS.length;
}

// Final score when the last letter lands: letters + landmarks + route
// bonuses + a tide bonus for every minute still dry.
export function finalScore(state, quest, tide) {
  const letters = quest.delivered * 120;
  const landmarks = quest.discovered.size * 35;
  const tideBonus = Math.round(tide.minutesLeft) * 20;
  return {
    letters, landmarks, routeBonus: state.routeBonus, tideBonus,
    total: letters + landmarks + state.routeBonus + tideBonus,
  };
}

export function loseReason(tide) {
  return tide.minutesLeft <= 0
    ? 'The tide took the Post House road. The last letters are wet.'
    : 'The flats closed over the road home.';
}

export const LOSE_TIP =
  'Tip: the Mudcut is fast but floods first - spend stamina there only ' +
  'when the destination is about to drown, and bank salt for the causeway.';
