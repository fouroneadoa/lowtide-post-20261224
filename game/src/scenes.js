// scenes.js - deterministic story states rendered by the real game code.
// ?scene=cover|climax|gate|trophy sets a fixed state (same renderer, no
// separate static art) so screenshots reproduce byte-for-byte. Draft
// variants ?scene=cover&draft=a|b|c were dueled; draft A won and ships.
import { LANDMARKS, districtById, keeperByName } from './world-data.js';
import { routesDrowningBy } from './tide-system.js';
import { coverScore, trophyScore } from './route-pricing.js';

export function sceneFromUrl(search) {
  const params = new URLSearchParams(search || '');
  const scene = params.get('scene');
  const draft = params.get('draft') || 'a';
  return { scene: ['cover', 'climax', 'gate', 'trophy'].includes(scene) ? scene : null, draft };
}

function setTide(tide, elapsedMin) {
  tide.elapsedMin = elapsedMin;
  tide.minutesLeft = Math.max(0, 18 - elapsedMin);
  tide.flooded = new Set(routesDrowningBy(elapsedMin).map((r) => r.id));
  tide.lastDrowned = null;
}

// Cover: letter 4 of 6 to Bell Causeway, score 720, salt 11, stamina 64,
// tide 18:00, Mudcut drowning in 7:00. Mara hands a letter to Ansel at
// the half-flooded gate while the priced route panel waits for a choice.
export function applyCoverScene(state, quest, tide, player, camera) {
  state.score = coverScore(); // 720 = 480 + 210 + 30
  state.salt = 11;
  state.stamina = 64;
  state.routeBonus = 30;
  state.awaitingRoute = true;
  state.chosenRoute = null;
  quest.delivered = 4;
  quest.letterIndex = 3; // letter 4 of 6, to Bell Causeway
  quest.discovered = new Set(LANDMARKS.slice(0, 6).map((l) => l.id));
  setTide(tide, 0);
  const gate = districtById('saltgate');
  player.x = gate.x + 120;
  player.y = gate.y + 130;
  player.onBike = false;
  player.facing = 1;
  camera.x = gate.x - 330;
  camera.y = gate.y - 430;
  state.zoom = 1.12;
  state.heroPose = 'hand';
  state.speech = 'Letter four, Ansel - before Mudcut drowns.';
}

// Climax: racing the tide across Mirror Flats, water over the rear wheel,
// tide bell at 0:47, the dying route painted red on the ground.
export function applyClimaxScene(state, quest, tide, player, camera) {
  state.score = coverScore();
  state.salt = 9;
  state.stamina = 41;
  state.routeBonus = 30;
  state.awaitingRoute = false;
  quest.delivered = 4;
  quest.letterIndex = 3;
  quest.discovered = new Set(LANDMARKS.slice(0, 6).map((l) => l.id));
  setTide(tide, 6.216); // Mudcut drowns in 0:47 of game time
  const flats = districtById('mirror-flats');
  player.x = flats.x - 60;
  player.y = flats.y + 90;
  player.onBike = true;
  player.facing = 1;
  player.speedNow = 330;
  camera.x = flats.x - 560;
  camera.y = flats.y - 470;
  state.zoom = 1.18;
  state.heroPose = 'ride';
  state.bellSeconds = 47;
  state.speech = null;
}

// Gate: Saltgate in returning rain. Ansel demands 4 salt, or the last
// letter carried over the flooded bridge. Three priced ways through.
export function applyGateScene(state, quest, tide, player, camera) {
  state.score = coverScore();
  state.salt = 11;
  state.stamina = 64;
  state.routeBonus = 30;
  state.awaitingRoute = false;
  state.atGate = true;
  state.gateOpen = false;
  state.rain = true;
  quest.delivered = 4;
  quest.letterIndex = 3;
  quest.discovered = new Set(LANDMARKS.slice(0, 6).map((l) => l.id));
  setTide(tide, 3);
  const gate = districtById('saltgate');
  player.x = gate.x + 90;
  player.y = gate.y + 140;
  player.onBike = false;
  player.facing = 1;
  camera.x = gate.x - 360;
  camera.y = gate.y - 450;
  state.zoom = 1.14;
  state.heroPose = 'stand';
  state.speech = 'Four salt, Mara - or the flooded bridge.';
}

// Trophy: Post House in full morning light, 1,485, every letter home.
export function applyTrophyScene(state, quest, tide, player, camera) {
  state.score = trophyScore(); // 1485 = 720 + 315 + 150 + 300
  state.salt = 6;
  state.stamina = 58;
  state.routeBonus = 150;
  state.awaitingRoute = false;
  state.over = true;
  state.won = true;
  quest.delivered = 6;
  quest.letterIndex = 6;
  quest.discovered = new Set(LANDMARKS.slice(0, 9).map((l) => l.id));
  setTide(tide, 13);
  const post = districtById('post-house');
  player.x = post.x - 60;
  player.y = post.y + 170;
  player.onBike = false;
  player.facing = 1;
  camera.x = post.x - 640;
  camera.y = post.y - 360;
  state.zoom = 1.05;
  state.heroPose = 'hand';
  state.speech = null;
}

export function applyScene(name, state, quest, tide, player, camera) {
  if (name === 'cover') applyCoverScene(state, quest, tide, player, camera);
  else if (name === 'climax') applyClimaxScene(state, quest, tide, player, camera);
  else if (name === 'gate') applyGateScene(state, quest, tide, player, camera);
  else if (name === 'trophy') applyTrophyScene(state, quest, tide, player, camera);
  state.scene = name;
  return state;
}

export function anselKeeper() {
  return keeperByName('Keeper Ansel');
}
export function ilseKeeper() {
  return keeperByName('Postmistress Ilse');
}
