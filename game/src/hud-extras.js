// hud-extras.js - climax chips, trophy standings, toasts, the mute button,
// the painted drowning warning and the cover hero composition.
import { INK, CREAM, TURMERIC, roundRect, drawRedFlag } from './render-flats.js';
import { panel, wrapText } from './hud-panels.js';
import { trophyStandings } from './keepers.js';
import { drawMara, drawKeeper, drawSaltBicycle, drawSpeech, drawWaterRoundFeet } from './render-people.js';
import { anselKeeper } from './scenes.js';

// Climax chips: live speed, stamina, salt, and the bell countdown.
export function drawClimaxChips(ctx, x, y, state, player, bellSeconds) {
  ctx.save();
  ctx.textBaseline = 'middle';
  const chips = [
    ['SPEED', Math.round(player.speedNow / 6) + ' km/h'],
    ['STAMINA', Math.round(state.stamina) + '/100'],
    ['SALT', String(state.salt)],
    ['TIDE BELL', '0:' + String(bellSeconds).padStart(2, '0')],
  ];
  let cx = x;
  for (const [label, value] of chips) {
    const w = label === 'TIDE BELL' ? 168 : 138;
    panel(ctx, cx, y, w, 64, label === 'TIDE BELL' ? 'rgba(180,72,47,0.96)' : undefined);
    ctx.fillStyle = label === 'TIDE BELL' ? CREAM : 'rgba(61,36,23,0.75)';
    ctx.font = 'bold 13.5px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, cx + w / 2, y + 18);
    ctx.fillStyle = label === 'TIDE BELL' ? '#ffd977' : INK;
    ctx.font = 'bold 27px Georgia, serif';
    ctx.fillText(value, cx + w / 2, y + 44);
    cx += w + 12;
  }
  ctx.restore();
}

export function drawToast(ctx, W, text) {
  ctx.save();
  ctx.font = 'bold 20px Verdana, sans-serif';
  const w = ctx.measureText(text).width + 48;
  panel(ctx, (W - w) / 2, 76, w, 50, 'rgba(61,36,23,0.95)');
  ctx.fillStyle = '#ffd977';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, 102);
  ctx.restore();
}

export function drawMuteButton(ctx, W, muted) {
  const rect = { x: W - 118, y: 70, w: 102, h: 40 };
  panel(ctx, rect.x, rect.y, rect.w, rect.h);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(muted ? 'SOUND OFF' : 'SOUND ON', rect.x + rect.w / 2, rect.y + 21);
  ctx.restore();
  return rect;
}

// Painted warning on the dying road itself, not just a timer.
export function drawDrowningLabel(ctx, x, y, text, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || -0.06);
  ctx.font = 'bold 25px Verdana, sans-serif';
  const w = ctx.measureText(text).width + 36;
  ctx.fillStyle = 'rgba(194,46,34,0.96)';
  roundRect(ctx, -w / 2, -24, w, 48, 10);
  ctx.fill();
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
  drawRedFlag(ctx, x - w / 2 + 8, y - 18, 1.1);
}


export function drawHeroCover(ctx, state, phase) {
  // Mara large at centre-left, handing letter four to Keeper Ansel at the
  // half-flooded gate; the salt bicycle beside her, wheels in the water.
  const draftMode = state.draft;
  const maraX = draftMode === 'c' ? 300 : 470;
  const maraY = draftMode === 'b' ? 468 : 656;
  const s = draftMode === 'b' ? 1.02 : 1.2;
  drawSaltBicycle(ctx, maraX - 118 * s, maraY + 4, s * 0.92, phase, 1);
  drawWaterRoundFeet(ctx, maraX + 60 * s, maraY, s, phase);
  drawMara(ctx, maraX, maraY, s, 'hand', phase, 1);
  drawKeeper(ctx, maraX + 252 * s, maraY, s * 0.98, anselKeeper(), phase, true);
  drawWaterRoundFeet(ctx, maraX + 252 * s, maraY, s * 0.9, phase + 2);
  drawSpeech(ctx, maraX + 118 * s, maraY - 318 * s,
    'Letter four, Ansel - before Mudcut drowns.', maraX + 30 * s, maraY - 238 * s, 20);
}

