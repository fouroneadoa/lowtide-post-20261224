// tide-system.js - the antagonist. The tide takes a road every minute.
// Fixed drowning schedule (seeded by the route table) so screenshots and
// replays reproduce exactly. One game minute = 12 real seconds of play.
import { ROUTES } from './world-data.js';

export const TIDE_TOTAL_MIN = 18;
export const SECONDS_PER_GAME_MIN = 12;

export function createTide() {
  return {
    minutesLeft: TIDE_TOTAL_MIN, // 18:00 at dawn
    elapsedMin: 0,
    flooded: new Set(),          // route ids already drowned
    lastDrowned: null,           // route object, for the banner + bell
    bannerUntil: 0,
  };
}

// Routes drowning at or before a given elapsed minute, lowest first.
export function routesDrowningBy(elapsedMin) {
  return ROUTES.filter((r) => r.drownAt <= elapsedMin)
    .sort((a, b) => a.drownAt - b.drownAt);
}

export function nextDrowning(tide) {
  const upcoming = ROUTES.filter((r) => !tide.flooded.has(r.id))
    .sort((a, b) => a.drownAt - b.drownAt);
  return upcoming.length ? upcoming[0] : null;
}

export function isFlooded(tide, route) {
  return tide.flooded.has(route.id);
}

// Advance the tide. Returns the list of routes drowned by this step so the
// caller can ring bells and splash. Post House floods at minute 18: defeat.
export function advanceTide(tide, dtSeconds, nowMs) {
  const before = tide.elapsedMin;
  tide.elapsedMin += dtSeconds / SECONDS_PER_GAME_MIN;
  tide.minutesLeft = Math.max(0, TIDE_TOTAL_MIN - tide.elapsedMin);
  const drownedNow = [];
  for (const route of routesDrowningBy(tide.elapsedMin)) {
    if (!tide.flooded.has(route.id)) {
      tide.flooded.add(route.id);
      tide.lastDrowned = route;
      tide.bannerUntil = nowMs + 4200;
      drownedNow.push(route);
    }
  }
  return { drownedNow, crossedMinute: Math.floor(tide.elapsedMin) > Math.floor(before) };
}

// Spend game minutes at once (a chosen route costs travel time).
export function spendMinutes(tide, minutes, nowMs) {
  return advanceTide(tide, minutes * SECONDS_PER_GAME_MIN, nowMs);
}

export function formatClock(minutesLeft) {
  const total = Math.max(0, Math.round(minutesLeft * 60));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m + ':' + String(s).padStart(2, '0');
}

// Minutes until a named route drowns (for labels painted on the road).
export function minutesUntilDrown(tide, route) {
  return Math.max(0, route.drownAt - tide.elapsedMin);
}

export function mudcutRoute() {
  return ROUTES.find((r) => r.name === 'Mudcut');
}

export function postHouseFlooded(tide) {
  return tide.minutesLeft <= 0;
}

// Water height 0..1 for drawing the flood creeping over the flats.
export function waterLevel(tide) {
  return Math.min(1, tide.elapsedMin / TIDE_TOTAL_MIN);
}
