// main.js - THE SALT LEDGER game loop, input and frame composition.
// Open world: walk or ride the salt bicycle across 9 districts, choose a
// priced route before every letter, outrun a tide that drowns a road
// every minute. Keyboard + mouse, offline, deterministic scene states.
import { KEEPERS, SCOPE_LINE, districtById } from './world-data.js';
import { createTide, advanceTide, spendMinutes, nextDrowning, formatClock, postHouseFlooded } from './tide-system.js';
import { choiceByKey, canAfford, applyRouteChoice, applyGateChoice, GATE_CHOICES } from './route-pricing.js';
import { createQuestState, currentTarget, taskLine, tryDeliver, checkLandmarks, allDelivered, loseReason, LOSE_TIP } from './delivery-quests.js';
import { createPlayer, movePlayer, toggleBike, createCamera, followCamera } from './player-movement.js';
import { checkSaltgate, nearestKeeperLine } from './keepers.js';
import {
  makeView, drawSky, drawFlats, drawRoutes, drawDistricts, drawLandmarks,
  drawSign, setSignOccluders, INK, BRICK,
} from './render-flats.js';
import { drawMara, drawKeeper, drawSaltBicycle, drawSpeech, drawWaterRoundFeet, drawEnvelope } from './render-people.js';
import {
  drawRuleBanner, drawFooter, drawScorePanel, drawTaskStrip, drawRoutePanel,
  drawRoutePanelWide, drawGatePanel, drawTrophyPanel,
  drawStandings, panel, wrapText,
} from './hud-panels.js';
import { drawMinimap, drawBigMap } from './minimap.js';
import { drawBells, drawForeground } from './render-props.js';
import { drawClimaxChips, drawToast, drawMuteButton, drawHeroCover, drawDrowningLabel } from './hud-extras.js';
import { createAudio, ensureAudio, ringTideBell, splashWater, wheelTick, deliveryChime, routeChosenChime, toggleMute } from './audio-bells.js';
import { sceneFromUrl, applyScene, anselKeeper, ilseKeeper } from './scenes.js';

const W = 1280;
const H = 720;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function freshState() {
  return {
    score: 0, salt: 11, stamina: 82, routeBonus: 0,
    awaitingRoute: true, chosenRoute: null,
    atGate: false, gateOpen: false, rain: false,
    paused: false, over: false, won: false, showMap: false,
    hoverId: null, scene: null, draft: 'a', zoom: 1,
    heroPose: 'stand', speech: null, bellSeconds: 47,
    message: null, messageUntil: 0,
  };
}

let state = freshState();
let quest = createQuestState();
let tide = createTide();
const startDistrict = districtById('saltgate');
let player = createPlayer(startDistrict.x + 130, startDistrict.y + 140);
let camera = createCamera(player.x - W / 2, player.y - H * 0.62);
const audio = createAudio();
const keys = { left: false, right: false, up: false, down: false, run: false };
let buttons = [];
let muteRect = null;
let phase = 1.2;
let lastMs = 0;
let wheelTickAt = 0;

const { scene, draft } = sceneFromUrl(window.location.search);
if (scene) document.body.classList.add('shot');
state.draft = draft;
if (scene) {
  applyScene(scene, state, quest, tide, player, camera);
  state.draft = draft;
}

function resetGame() {
  state = freshState();
  quest = createQuestState();
  tide = createTide();
  player = createPlayer(startDistrict.x + 130, startDistrict.y + 140);
  camera = createCamera(player.x - W / 2, player.y - H * 0.62);
  if (scene) applyScene(scene, state, quest, tide, player, camera);
}

function say(text, nowMs) {
  state.message = text;
  state.messageUntil = nowMs + 3800;
}

function chooseRoute(choice, nowMs) {
  if (!state.awaitingRoute || state.over) return false;
  const problem = canAfford(choice, state);
  if (problem) { say('Cannot take ' + choice.name + ': ' + problem + '.', nowMs); return false; }
  const result = applyRouteChoice(state, choice);
  state.score += choice.bonus;
  const spent = spendMinutes(tide, Math.min(3, choice.minutes / 5), nowMs);
  if (spent.drownedNow.length) ringTideBell(audio, true);
  say(result.message + '  Ride, Mara.', nowMs);
  routeChosenChime(audio);
  return true;
}

function chooseGate(choice, nowMs) {
  if (!state.atGate) return false;
  if (state.salt + choice.salt < 0) { say('Not enough salt for the toll.', nowMs); return false; }
  say(applyGateChoice(state, choice), nowMs);
  state.score += choice.pay;
  ringTideBell(audio, false);
  return true;
}

function update(dt, nowMs) {
  if (scene || state.paused || state.over) return;
  phase += dt * (player.onBike ? 2.4 : 1.6);
  const tideResult = advanceTide(tide, dt, nowMs);
  if (tideResult.drownedNow.length) {
    ringTideBell(audio, true);
    splashWater(audio);
    const drowned = tideResult.drownedNow[tideResult.drownedNow.length - 1];
    say('THE TIDE TOOK ' + drowned.name.toUpperCase() + '.', nowMs);
  }
  const moved = movePlayer(state, player, tide, keys, dt, nowMs);
  if (moved.splashed) { splashWater(audio); say(player.blockedBy, nowMs); }
  if (moved.moved && player.onBike && nowMs - wheelTickAt > 260) {
    wheelTick(audio);
    wheelTickAt = nowMs;
  }
  checkSaltgate(state, player);
  const delivered = tryDeliver(state, quest, player, nowMs);
  if (delivered) {
    deliveryChime(audio);
    if (allDelivered(quest)) {
      state.over = true;
      state.won = true;
      applyScene('trophy', state, quest, tide, player, camera);
      state.scene = null;
    }
  }
  checkLandmarks(state, quest, player, nowMs);
  if (postHouseFlooded(tide) && !state.won) {
    state.over = true;
    state.won = false;
  }
  followCamera(camera, player, W / state.zoom, H / state.zoom, dt);
}

function drawWorld() {
  const view = makeView(camera, state.zoom);
  drawSky(ctx, W, H, camera, state.rain);
  drawFlats(ctx, W, H, view, tide);
  const target = currentTarget(quest);
  drawRoutes(ctx, W, H, view, tide, state.chosenRoute, player, target);
  drawDistricts(ctx, W, H, view);
  drawLandmarks(ctx, W, H, view, quest.discovered);
  drawBells(ctx, W, H, view, state.scene === 'climax' ? 900 : 0);
  // Keepers standing in the world (hero keepers are drawn large below).
  if (!state.scene) {
    for (const keeper of KEEPERS) {
      const x = view.x(keeper.x);
      const y = view.y(keeper.y);
      if (x < -80 || x > W + 80 || y < 190 || y > H + 60) continue;
      drawKeeper(ctx, x, y, state.zoom * 0.62, keeper, phase, false);
    }
  }
  return { view, target };
}

// Panels, hero figures and bubbles each scene paints over the world:
// world signs intersecting these rects are hidden whole (drawSign), so
// no landmark or district label is ever shown with its letters cut.
function sceneOccluders() {
  const base = [
    { x: 0, y: 0, w: W, h: 66 }, // rule banner
    { x: 0, y: 632, w: W, h: 88 }, // foreground strip + footer
  ];
  if (state.scene === 'cover') return base.concat([
    { x: 16, y: 76, w: 332, h: 196 }, { x: 16, y: 470, w: 300, h: 196 },
    { x: 848, y: 76, w: 416, h: 444 }, { x: 415, y: 116, w: 370, h: 58 },
    { x: 385, y: 246, w: 390, h: 86 }, // speech bubble + bell post
    { x: 425, y: 330, w: 165, h: 335 }, // Mara
    { x: 695, y: 398, w: 145, h: 267 }, // Keeper Ansel
    { x: 320, y: 498, w: 205, h: 168 }, // salt bicycle
  ]);
  if (state.scene === 'climax') return base.concat([
    { x: 16, y: 76, w: 620, h: 64 }, { x: 16, y: 152, w: 620, h: 44 },
    { x: 948, y: 452, w: 316, h: 214 }, { x: 660, y: 296, w: 480, h: 76 },
    { x: 262, y: 256, w: 350, h: 68 }, // speech bubble
    { x: 330, y: 300, w: 335, h: 365 }, // Mara on the bicycle
    { x: 0, y: 428, w: 265, h: 125 }, // foreground houses, bottom left
    { x: 1075, y: 382, w: 205, h: 72 }, // foreground houses, bottom right
  ]);
  if (state.scene === 'gate') return base.concat([
    { x: 16, y: 76, w: 332, h: 196 }, { x: 16, y: 452, w: 308, h: 214 },
    { x: 848, y: 76, w: 416, h: 420 },
    { x: 370, y: 298, w: 345, h: 84 }, // speech bubble + tail
    { x: 372, y: 358, w: 165, h: 307 }, // Mara
    { x: 560, y: 382, w: 155, h: 283 }, // Keeper Ansel
    { x: 855, y: 492, w: 425, h: 140 }, // foreground roofs, bottom right
  ]);
  if (state.scene === 'trophy' || (state.over && state.won)) return base.concat([
    { x: 30, y: 82, w: 400, h: 280 }, { x: 30, y: 404, w: 400, h: 236 },
    { x: 806, y: 82, w: 444, h: 470 },
    { x: 472, y: 382, w: 180, h: 288 }, // Mara
    { x: 632, y: 428, w: 135, h: 242 }, // Postmistress Ilse
  ]);
  return base.concat([
    { x: 16, y: 76, w: 332, h: 196 }, { x: 340, y: 76, w: 600, h: 44 },
    { x: 948, y: 452, w: 316, h: 214 },
  ]);
}

function drawFrame(nowMs) {
  buttons = [];
  setSignOccluders(sceneOccluders());
  const { view, target } = drawWorld();
  const task = taskLine(quest);

  if (state.scene === 'cover') {
    drawHeroCover(ctx, state, phase);
    drawForeground(ctx, W, H, camera, 1);
    drawRuleBanner(ctx, W);
    if (state.draft === 'b') {
      drawScorePanel(ctx, 16, 76, state, tide, quest);
      drawMinimap(ctx, { x: 872, y: 76, w: 392, h: 252 }, tide, player, target);
      buttons = drawRoutePanelWide(ctx, 16, 486, 848, task);
      drawDrowningLabel(ctx, 1030, 420, 'MUDCUT DROWNS IN 7:00', -0.04);
    } else if (state.draft === 'c') {
      drawScorePanel(ctx, 16, 76, state, tide, quest);
      buttons = drawRoutePanel(ctx, 540, 76, 424, task, state.hoverId);
      drawMinimap(ctx, { x: 980, y: 452, w: 284, h: 214 }, tide, player, target);
      drawDrowningLabel(ctx, 1120, 396, 'MUDCUT DROWNS IN 7:00', -0.04);
    } else {
      drawScorePanel(ctx, 16, 76, state, tide, quest);
      drawMinimap(ctx, { x: 16, y: 470, w: 300, h: 196 }, tide, player, target);
      buttons = drawRoutePanel(ctx, 848, 76, 416, task, state.hoverId);
      drawDrowningLabel(ctx, 598, 146, 'MUDCUT DROWNS IN 7:00', -0.03);
    }
    drawFooter(ctx, W, H,
      'Mara Venn carries 6 letters, each named for its keeper  |  ' +
      '9 districts | 27 landmarks | 54 routes | 18 keepers');
    return;
  }

  if (state.scene === 'climax') {
    // Floodwater chasing the rear wheel across Mirror Flats.
    ctx.fillStyle = 'rgba(47,168,160,0.55)';
    ctx.beginPath();
    ctx.moveTo(0, 470);
    for (let x = 0; x <= 620; x += 52) ctx.lineTo(x, 470 + Math.sin(x * 0.03 + phase) * 16 + x * 0.1);
    ctx.lineTo(620, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,224,0.9)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = 0; x <= 620; x += 52) {
      const y = 470 + Math.sin(x * 0.03 + phase) * 16 + x * 0.1;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawSaltBicycle(ctx, 498, 640, 1.28, phase * 2.2, 1);
    drawMara(ctx, 512, 640, 1.3, 'ride', phase * 2.2, 1);
    drawWaterRoundFeet(ctx, 420, 642, 1.25, phase * 3);
    drawSpeech(ctx, 438, 288, 'Mirror Flats - do not stop, Mara!', 512, 392, 21);
    drawForeground(ctx, W, H, camera, 1);
    drawRuleBanner(ctx, W);
    drawClimaxChips(ctx, 16, 76, state, player, state.bellSeconds);
    drawTaskStrip(ctx, 16, 152, 620, task + '  |  TIDE ' + formatClock(tide.minutesLeft));
    drawDrowningLabel(ctx, 902, 336, 'MIRROR MUDCUT DROWNS IN 0:47', -0.05);
    drawMinimap(ctx, { x: 948, y: 452, w: 316, h: 214 }, tide, player, target);
    drawFooter(ctx, W, H);
    return;
  }

  if (state.scene === 'gate') {
    // The Saltgate arch, half drowned, Ansel barring the way.
    ctx.fillStyle = '#e8d3ac';
    ctx.fillRect(300, 250, 44, 400);
    ctx.fillRect(640, 250, 44, 400);
    ctx.fillRect(272, 206, 440, 56);
    ctx.fillStyle = BRICK;
    ctx.fillRect(272, 206, 440, 14);
    drawSign(ctx, 492, 234, 'SALTGATE', 26);
    ctx.fillStyle = 'rgba(47,168,160,0.5)';
    ctx.fillRect(272, 560, 440, 110);
    drawSaltBicycle(ctx, 300, 660, 1.05, phase, 1);
    drawMara(ctx, 452, 656, 1.3, 'stand', phase, 1);
    drawKeeper(ctx, 640, 656, 1.24, anselKeeper(), phase, true);
    drawWaterRoundFeet(ctx, 540, 658, 1.2, phase);
    drawEnvelope(ctx, 560, 500, 1.15, 0.1, '#d99a1f');
    drawSpeech(ctx, 540, 330, state.speech, 620, 430, 20);
    drawForeground(ctx, W, H, camera, 1);
    drawRuleBanner(ctx, W);
    drawScorePanel(ctx, 16, 76, state, tide, quest);
    drawMinimap(ctx, { x: 16, y: 452, w: 308, h: 214 }, tide, player, target);
    buttons = drawGatePanel(ctx, 848, 76, 416, state, state.hoverId);
    drawFooter(ctx, W, H);
    return;
  }

  if (state.scene === 'trophy' || (state.over && state.won)) {
    drawSaltBicycle(ctx, 520, 668, 0.95, phase, 1);
    drawMara(ctx, 560, 668, 1.08, 'hand', phase, 1);
    drawKeeper(ctx, 712, 668, 1.02, ilseKeeper(), phase, true);
    drawForeground(ctx, W, H, camera, 1);
    drawRuleBanner(ctx, W);
    drawStandings(ctx, 30, 82, 400);
    drawMinimap(ctx, { x: 30, y: 404, w: 400, h: 236 }, tide, player, null,
      'THE JOURNEY - ALL 9 DISTRICTS');
    drawTrophyPanel(ctx, 806, 82, 444);
    drawFooter(ctx, W, H);
    return;
  }

  // Normal play.
  const px = view.x(player.x);
  const py = view.y(player.y);
  if (player.onBike) drawSaltBicycle(ctx, px, py, state.zoom * 0.72, phase * 2.2, player.facing);
  drawMara(ctx, px, py, state.zoom * 0.74, player.onBike ? 'ride' : (player.speedNow > 180 ? 'run' : 'stand'),
    phase, player.facing);
  if (nowMs < player.splashUntil) drawWaterRoundFeet(ctx, px, py, 0.8, phase * 3);
  const near = nearestKeeperLine(player);
  if (near && !state.awaitingRoute && !state.atGate) {
    drawSpeech(ctx, px, py - 210, near.keeper.name + ': ' + near.line, px, py - 160, 16);
  }
  drawForeground(ctx, W, H, camera, state.zoom);
  drawRuleBanner(ctx, W);
  drawScorePanel(ctx, 16, 76, state, tide, quest);
  drawTaskStrip(ctx, 340, 76, 600, task);
  const next = nextDrowning(tide);
  if (next) {
    drawDrowningLabel(ctx, 640, 150,
      next.name.toUpperCase() + ' DROWNS IN ' + formatClock(Math.max(0, next.drownAt - tide.elapsedMin)), -0.02);
  }
  drawMinimap(ctx, { x: 948, y: 452, w: 316, h: 214 }, tide, player, target);
  muteRect = drawMuteButton(ctx, W, audio.muted);
  if (state.awaitingRoute) {
    buttons = drawRoutePanel(ctx, 848, 122, 416, task + ' - no route chosen, no road taken.', state.hoverId);
  } else if (state.atGate) {
    buttons = drawGatePanel(ctx, 848, 122, 416, state, state.hoverId);
  }
  if (quest.toast && nowMs < quest.toast.until) drawToast(ctx, W, quest.toast.text);
  else if (state.message && nowMs < state.messageUntil) drawToast(ctx, W, state.message);
  if (state.paused) drawToast(ctx, W, 'PAUSED - P to ride on');
  if (state.showMap) drawBigMap(ctx, W, H, tide, player, target);
  if (state.over && !state.won) {
    panel(ctx, 340, 190, 600, 300);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = BRICK;
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText('THE WATER WON', 640, 248);
    ctx.fillStyle = INK;
    ctx.font = 'bold 19px Verdana, sans-serif';
    wrapText(ctx, loseReason(tide), 640, 300, 520, 26, 2);
    ctx.font = '16px Verdana, sans-serif';
    wrapText(ctx, LOSE_TIP, 640, 368, 520, 23, 3);
    ctx.font = 'bold 20px Verdana, sans-serif';
    ctx.fillText('Score ' + state.score + ' - letters ' + quest.delivered + '/6 - press R', 640, 448);
    ctx.restore();
  }
  drawFooter(ctx, W, H, SCOPE_LINE + '  |  WASD walk, E bicycle, M map');
}

function frame(nowMs) {
  const dt = Math.min(0.05, lastMs ? (nowMs - lastMs) / 1000 : 0.016);
  lastMs = nowMs;
  update(dt, nowMs);
  drawFrame(nowMs);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.addEventListener('keydown', (event) => {
  ensureAudio(audio);
  const key = event.key.toLowerCase();
  const nowMs = performance.now();
  if (key === 'arrowleft' || key === 'a') keys.left = true;
  if (key === 'arrowright' || key === 'd') keys.right = true;
  if (key === 'arrowup' || key === 'w') keys.up = true;
  if (key === 'arrowdown' || key === 's') keys.down = true;
  if (key === 'shift') keys.run = true;
  if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].includes(key)) event.preventDefault();
  if (state.awaitingRoute && ['1', '2', '3'].includes(key)) chooseRoute(choiceByKey(key), nowMs);
  else if (state.atGate && ['1', '2', '3'].includes(key)) {
    chooseGate(GATE_CHOICES.find((c) => c.key === key), nowMs);
  }
  if (key === 'e' && !scene) {
    if (toggleBike(player, tide, nowMs)) say(player.onBike ? 'On the salt bicycle.' : 'Walking the flats.', nowMs);
    else { splashWater(audio); say(player.blockedBy, nowMs); }
  }
  if (key === 'm') state.showMap = !state.showMap;
  if (key === 'p') state.paused = !state.paused;
  if (key === 'n') say(toggleMute(audio) ? 'Tide bells muted.' : 'Tide bells on.', nowMs);
  if (key === 'r') resetGame();
});
window.addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'arrowleft' || key === 'a') keys.left = false;
  if (key === 'arrowright' || key === 'd') keys.right = false;
  if (key === 'arrowup' || key === 'w') keys.up = false;
  if (key === 'arrowdown' || key === 's') keys.down = false;
  if (key === 'shift') keys.run = false;
});

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}
canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(event);
  const hit = buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  state.hoverId = hit ? hit.choice.id : null;
});
canvas.addEventListener('click', (event) => {
  ensureAudio(audio);
  const p = canvasPoint(event);
  const nowMs = performance.now();
  if (muteRect && p.x >= muteRect.x && p.x <= muteRect.x + muteRect.w &&
      p.y >= muteRect.y && p.y <= muteRect.y + muteRect.h) {
    toggleMute(audio);
    return;
  }
  const hit = buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (!hit) return;
  if (state.atGate) chooseGate(hit.choice, nowMs);
  else chooseRoute(hit.choice, nowMs);
});

// Handle for headless play tests (route choice, tide, win/lose).
window.__saltLedger = {
  get state() { return state; },
  get quest() { return quest; },
  get tide() { return tide; },
  get player() { return player; },
  chooseRoute: (key) => chooseRoute(choiceByKey(key), performance.now()),
  chooseGate: (key) => chooseGate(GATE_CHOICES.find((c) => c.key === key), performance.now()),
  teleport: (x, y) => { player.x = x; player.y = y; },
  reset: resetGame,
};
window.__lowtide = window.__saltLedger; // legacy test handle
