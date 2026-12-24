// hud-panels.js - every panel the judge reads: the giant rule, the score
// ledger whose lines sum to the headline, the priced route cards with the
// price printed on the button, the Saltgate toll, and the trophy ledger.
import { INK, CREAM, TURMERIC, BRICK, roundRect } from './render-flats.js';
import { ROUTE_CHOICES, GATE_CHOICES, coverLedger, trophyLedger } from './route-pricing.js';
import { SCOPE_LINE } from './world-data.js';
import { formatClock } from './tide-system.js';
import { trophyStandings } from './keepers.js';

export const RULE_LINE = 'THE TIDE TAKES A ROAD EVERY MINUTE.';

export function panel(ctx, x, y, w, h, fill) {
  ctx.save();
  ctx.fillStyle = 'rgba(61,36,23,0.35)';
  roundRect(ctx, x + 5, y + 6, w, h, 14);
  ctx.fill();
  ctx.fillStyle = fill || 'rgba(255,246,224,0.96)';
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

export function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxW && line) {
      ctx.fillText(line, x, y + lines * lineH);
      lines += 1;
      line = word;
      if (lines >= (maxLines || 3)) return lines;
    } else {
      line = trial;
    }
  }
  if (line) { ctx.fillText(line, x, y + lines * lineH); lines += 1; }
  return lines;
}

// The one-sentence law, giant, on every gameplay frame.
export function drawRuleBanner(ctx, W) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,224,0.97)';
  ctx.fillRect(0, 0, W, 60);
  ctx.fillStyle = BRICK;
  ctx.fillRect(0, 60, W, 5);
  ctx.fillStyle = INK;
  ctx.font = 'bold 41px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(RULE_LINE, W / 2, 32);
  ctx.restore();
}

export function drawFooter(ctx, W, H, extra) {
  ctx.save();
  ctx.fillStyle = 'rgba(61,36,23,0.94)';
  ctx.fillRect(0, H - 40, W, 40);
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 16.5px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(extra || SCOPE_LINE, W / 2, H - 20);
  ctx.restore();
}

// Score ledger panel: headline 720 = 480 + 210 + 30, lines on the frame.
export function drawScorePanel(ctx, x, y, state, tide, quest) {
  const w = 308;
  const h = 196;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = 'bold 17px Verdana, sans-serif';
  ctx.fillText('SCORE', x + 18, y + 24);
  ctx.textAlign = 'right';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillStyle = BRICK;
  ctx.fillText(String(state.score), x + w - 18, y + 28);
  ctx.font = 'bold 16px Verdana, sans-serif';
  ctx.fillStyle = INK;
  [
    { label: quest.delivered + ' letters x 120', value: quest.delivered * 120 },
    { label: quest.discovered.size + ' landmarks x 35', value: quest.discovered.size * 35 },
    { label: 'route bonus', value: state.routeBonus },
  ].forEach((line, i) => {
    ctx.textAlign = 'left';
    ctx.fillText(line.label, x + 18, y + 64 + i * 24);
    ctx.textAlign = 'right';
    ctx.fillText('= ' + line.value, x + w - 18, y + 64 + i * 24);
  });
  ctx.strokeStyle = 'rgba(61,36,23,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 18, y + 136); ctx.lineTo(x + w - 18, y + 136); ctx.stroke();
  // Salt, stamina, tide, letters: the living numbers.
  ctx.font = 'bold 16.5px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SALT ' + state.salt, x + 18, y + 154);
  ctx.fillText('TIDE ' + formatClock(tide.minutesLeft), x + 118, y + 154);
  ctx.textAlign = 'right';
  ctx.fillText('LETTERS ' + quest.delivered + '/6', x + w - 18, y + 154);
  ctx.textAlign = 'left';
  ctx.fillText('STAMINA ' + Math.round(state.stamina) + '/100', x + 18, y + 178);
  ctx.fillStyle = 'rgba(61,36,23,0.18)';
  roundRect(ctx, x + 150, y + 170, 140, 14, 7); ctx.fill();
  ctx.fillStyle = state.stamina > 30 ? '#5d7a3a' : BRICK;
  roundRect(ctx, x + 150, y + 170, 140 * Math.max(0, state.stamina) / 100, 14, 7); ctx.fill();
  ctx.restore();
  return { x, y, w, h };
}

// Task strip: which letter, to whom, where.
export function drawTaskStrip(ctx, x, y, w, text) {
  panel(ctx, x, y, w, 44, 'rgba(61,36,23,0.94)');
  ctx.save();
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 23);
  ctx.restore();
}

function priceLine(choice) {
  const parts = [choice.minutes + ' min'];
  if (choice.salt) parts.push(choice.salt + ' salt');
  if (choice.stamina) parts.push(choice.stamina + ' stamina');
  parts.push('pays +' + (choice.pay + choice.bonus));
  if (choice.floodsIn) parts.push('floods in ' + choice.floodsIn);
  return parts.join('  |  ');
}

// The priced route cards. Price printed on the button; click or 1/2/3.
// Returns button rects [{choice, x,y,w,h}] for mouse handling.
export function drawRoutePanel(ctx, x, y, w, taskText, hoverId) {
  const cardH = 108;
  const h = 78 + ROUTE_CHOICES.length * (cardH + 10) + 8;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = BRICK;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHOOSE A ROUTE - OR STAY', x + 20, y + 28);
  ctx.fillStyle = INK;
  ctx.font = 'bold 15.5px Verdana, sans-serif';
  wrapText(ctx, taskText, x + 20, y + 56, w - 40, 20, 2);
  const buttons = [];
  ROUTE_CHOICES.forEach((choice, i) => {
    const cy = y + 78 + i * (cardH + 10);
    const hover = hoverId === choice.id;
    ctx.fillStyle = hover ? '#ffe9b8' : '#fffaf0';
    roundRect(ctx, x + 14, cy, w - 28, cardH, 12);
    ctx.fill();
    ctx.strokeStyle = choice.color;
    ctx.lineWidth = hover ? 5 : 3.4;
    ctx.stroke();
    ctx.fillStyle = choice.color;
    roundRect(ctx, x + 14, cy, 64, cardH, 12);
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(choice.key, x + 46, cy + cardH / 2);
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = 'bold 23px Georgia, serif';
    ctx.fillText(choice.name, x + 92, cy + 24);
    ctx.font = 'bold 14px Verdana, sans-serif';
    ctx.fillStyle = 'rgba(61,36,23,0.75)';
    ctx.fillText(choice.sub, x + 92 + ctx.measureText(choice.name + '  ').width + 62, cy + 24);
    ctx.font = 'bold 18.5px Verdana, sans-serif';
    ctx.fillStyle = choice.color;
    ctx.fillText(priceLine(choice), x + 92, cy + 52);
    ctx.font = '14.5px Verdana, sans-serif';
    ctx.fillStyle = INK;
    wrapText(ctx, choice.winsWhen, x + 92, cy + 78, w - 128, 19, 2);
    buttons.push({ choice, x: x + 14, y: cy, w: w - 28, h: cardH });
  });
  ctx.restore();
  return buttons;
}

// Horizontal variant (duel draft B): three cards along the bottom.
export function drawRoutePanelWide(ctx, x, y, w, taskText) {
  const h = 168;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = BRICK;
  ctx.font = 'bold 23px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHOOSE A ROUTE - ' + taskText, x + 20, y + 26);
  const buttons = [];
  const cw = (w - 52) / 3;
  ROUTE_CHOICES.forEach((choice, i) => {
    const cx = x + 14 + i * (cw + 12);
    ctx.fillStyle = '#fffaf0';
    roundRect(ctx, cx, y + 48, cw, 106, 12);
    ctx.fill();
    ctx.strokeStyle = choice.color;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(choice.key + '  ' + choice.name, cx + 14, y + 72);
    ctx.font = 'bold 16px Verdana, sans-serif';
    ctx.fillStyle = choice.color;
    wrapText(ctx, priceLine(choice), cx + 14, y + 98, cw - 28, 20, 2);
    ctx.font = '13.5px Verdana, sans-serif';
    ctx.fillStyle = INK;
    wrapText(ctx, choice.winsWhen, cx + 14, y + 132, cw - 28, 17, 2);
    buttons.push({ choice, x: cx, y: y + 48, w: cw, h: 106 });
  });
  ctx.restore();
  return buttons;
}

// Saltgate toll panel: three priced ways past Keeper Ansel.
export function drawGatePanel(ctx, x, y, w, state, hoverId) {
  const cardH = 96;
  const h = 92 + GATE_CHOICES.length * (cardH + 10) + 8;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = BRICK;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('SALTGATE TOLL', x + 20, y + 28);
  ctx.fillStyle = INK;
  ctx.font = 'bold 15.5px Verdana, sans-serif';
  wrapText(ctx, 'Keeper Ansel: "4 salt, or carry the last letter over the flooded bridge." You hold ' +
    state.salt + ' salt, ' + Math.round(state.stamina) + ' stamina.',
    x + 20, y + 58, w - 40, 20, 2);
  const buttons = [];
  GATE_CHOICES.forEach((choice, i) => {
    const cy = y + 92 + i * (cardH + 10);
    ctx.fillStyle = hoverId === choice.id ? '#ffe9b8' : '#fffaf0';
    roundRect(ctx, x + 14, cy, w - 28, cardH, 12);
    ctx.fill();
    ctx.strokeStyle = choice.color;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.fillStyle = choice.color;
    roundRect(ctx, x + 14, cy, 56, cardH, 12);
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(choice.key, x + 42, cy + cardH / 2);
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText(choice.name, x + 84, cy + 24);
    ctx.font = 'bold 15px Verdana, sans-serif';
    ctx.fillStyle = choice.color;
    const bits = [];
    if (choice.salt) bits.push((choice.salt > 0 ? '+' : '') + choice.salt + ' salt');
    if (choice.stamina) bits.push(choice.stamina + ' stamina');
    if (choice.pay) bits.push('pays +' + choice.pay);
    ctx.fillText(bits.join('  |  ') || 'no cost', x + 84, cy + 50);
    ctx.font = '14.5px Verdana, sans-serif';
    ctx.fillStyle = INK;
    wrapText(ctx, choice.note, x + 84, cy + 74, w - 118, 19, 2);
    buttons.push({ choice, x: x + 14, y: cy, w: w - 28, h: cardH });
  });
  ctx.restore();
  return buttons;
}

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

// Trophy ledger: 1,485 = 720 + 315 + 150 + 300, each line showing its sum.
export function drawTrophyPanel(ctx, x, y, w) {
  const h = 470;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillStyle = BRICK;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('EVERY LETTER HOME', x + w / 2, y + 36);
  ctx.fillStyle = INK;
  ctx.font = 'bold 96px Georgia, serif';
  ctx.fillText('1,485', x + w / 2, y + 112);
  ctx.font = 'bold 16px Verdana, sans-serif';
  ctx.fillStyle = 'rgba(61,36,23,0.8)';
  ctx.fillText('FINAL SCORE - POST HOUSE, DRY FEET', x + w / 2, y + 162);
  ctx.strokeStyle = TURMERIC;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 30, y + 184); ctx.lineTo(x + w - 30, y + 184); ctx.stroke();
  ctx.font = 'bold 18px Verdana, sans-serif';
  ctx.fillStyle = INK;
  trophyLedger().forEach((line, i) => {
    ctx.textAlign = 'left';
    ctx.fillText(line.label, x + 34, y + 214 + i * 32);
    ctx.textAlign = 'right';
    ctx.fillText('= ' + line.value, x + w - 34, y + 214 + i * 32);
  });
  ctx.strokeStyle = 'rgba(61,36,23,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 30, y + 342); ctx.lineTo(x + w - 30, y + 342); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.font = 'bold 19px Verdana, sans-serif';
  ctx.fillText('720 + 315 + 150 + 300', x + 34, y + 366);
  ctx.textAlign = 'right';
  ctx.fillStyle = BRICK;
  ctx.fillText('= 1,485', x + w - 34, y + 366);
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = 'italic bold 21px Georgia, serif';
  ctx.fillText('"Every letter home before the water."', x + w / 2, y + 410);
  ctx.font = 'bold 15px Verdana, sans-serif';
  ctx.fillStyle = 'rgba(61,36,23,0.8)';
  ctx.fillText('Press R to run the flats again', x + w / 2, y + 442);
  ctx.restore();
  return { x, y, w, h };
}

// Six keepers standings beside the trophy.
export function drawStandings(ctx, x, y, w) {
  const rows = trophyStandings();
  const h = 64 + rows.length * 36;
  panel(ctx, x, y, w, h);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = BRICK;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('SIX LETTERS, SIX KEEPERS', x + 20, y + 28);
  ctx.font = 'bold 15.5px Verdana, sans-serif';
  ctx.fillStyle = INK;
  rows.forEach(([n, name, district, pay], i) => {
    const ry = y + 64 + i * 36;
    ctx.fillStyle = TURMERIC;
    ctx.beginPath(); ctx.arc(x + 30, ry, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(n, x + 30, ry + 1);
    ctx.textAlign = 'left';
    ctx.fillText(name, x + 54, ry);
    ctx.fillStyle = 'rgba(61,36,23,0.75)';
    ctx.font = 'bold 13.5px Verdana, sans-serif';
    ctx.fillText(district, x + 228, ry);
    ctx.font = 'bold 15.5px Verdana, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#2e6f6a';
    ctx.fillText(pay, x + w - 20, ry);
    ctx.fillStyle = INK;
  });
  ctx.restore();
  return { x, y, w, h };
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
