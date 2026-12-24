// render-people.js - Mara Venn and the keepers, drawn large and warm.
// Mara: turmeric raincoat, red scarf in the wind, letter basket, salt
// bicycle with spoked wheels. The human moment is the centre of every
// frame: a letter changing hands while the water rises round their feet.
import { INK, CREAM, TURMERIC, longShadow, roundRect } from './render-flats.js';

export function drawWheel(ctx, x, y, r, phase) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2.4, r * 0.09);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(61,36,23,0.75)';
  ctx.lineWidth = Math.max(1.4, r * 0.045);
  for (let i = 0; i < 8; i++) {
    const a = phase + (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.fillStyle = '#d99a1f';
  ctx.beginPath(); ctx.arc(x, y, r * 0.14, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// The salt bicycle: turquoise frame, basket of letters, salt sacks.
export function drawSaltBicycle(ctx, x, y, s, phase, facing) {
  const f = facing || 1;
  longShadow(ctx, x, y, 120 * s, 30 * s, 0.34);
  const rearX = x - 78 * s * f;
  const frontX = x + 82 * s * f;
  const wheelY = y - 42 * s;
  drawWheel(ctx, rearX, wheelY, 42 * s, phase);
  drawWheel(ctx, frontX, wheelY, 42 * s, phase * 1.02);
  ctx.strokeStyle = '#1f7a76';
  ctx.lineWidth = 8 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(rearX, wheelY);
  ctx.lineTo(x - 8 * s * f, y - 108 * s);   // seat tube
  ctx.lineTo(frontX - 10 * s * f, y - 104 * s); // top tube
  ctx.lineTo(frontX, wheelY);               // fork
  ctx.moveTo(x - 8 * s * f, y - 108 * s);
  ctx.lineTo(x + 4 * s * f, y - 52 * s);    // down to pedals
  ctx.lineTo(rearX, wheelY);
  ctx.moveTo(x + 4 * s * f, y - 52 * s);
  ctx.lineTo(frontX - 10 * s * f, y - 104 * s);
  ctx.stroke();
  // Saddle and handlebar.
  ctx.strokeStyle = '#5a3420';
  ctx.lineWidth = 7 * s;
  ctx.beginPath();
  ctx.moveTo(x - 30 * s * f, y - 116 * s);
  ctx.lineTo(x + 8 * s * f, y - 116 * s);
  ctx.moveTo(frontX - 26 * s * f, y - 122 * s);
  ctx.quadraticCurveTo(frontX - 6 * s * f, y - 132 * s, frontX + 12 * s * f, y - 120 * s);
  ctx.stroke();
  // Pedals.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5 * s;
  const pa = phase * 1.6;
  ctx.beginPath();
  ctx.moveTo(x + 4 * s * f + Math.cos(pa) * 20 * s, y - 52 * s + Math.sin(pa) * 20 * s);
  ctx.lineTo(x + 4 * s * f - Math.cos(pa) * 20 * s, y - 52 * s - Math.sin(pa) * 20 * s);
  ctx.stroke();
  // Letter basket on the front, envelopes sticking out.
  const bx = frontX + 6 * s * f;
  const by = y - 118 * s;
  ctx.fillStyle = '#a86a34';
  ctx.beginPath();
  ctx.moveTo(bx - 30 * s, by);
  ctx.lineTo(bx + 34 * s, by);
  ctx.lineTo(bx + 26 * s, by + 42 * s);
  ctx.lineTo(bx - 22 * s, by + 42 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,52,32,0.7)';
  ctx.lineWidth = 2.4 * s;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(bx - 28 * s + i * 4 * s, by + (12 + i * 12) * s);
    ctx.lineTo(bx + 32 * s - i * 4 * s, by + (12 + i * 12) * s);
    ctx.stroke();
  }
  drawEnvelope(ctx, bx - 8 * s, by - 16 * s, s * 0.9, -0.22, '#b4482f');
  drawEnvelope(ctx, bx + 16 * s, by - 10 * s, s * 0.8, 0.18, '#31597f');
  // Salt sacks over the rear wheel.
  ctx.fillStyle = '#f3e2c2';
  ctx.beginPath();
  ctx.ellipse(rearX + 6 * s, y - 96 * s, 34 * s, 24 * s, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b98d55';
  ctx.lineWidth = 3 * s;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold ' + Math.round(17 * s) + 'px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SALT', rearX + 6 * s, y - 90 * s);
}

export function drawEnvelope(ctx, x, y, s, angle, seal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || 0);
  ctx.fillStyle = '#fffaf0';
  ctx.fillRect(-26 * s, -17 * s, 52 * s, 34 * s);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4 * s;
  ctx.strokeRect(-26 * s, -17 * s, 52 * s, 34 * s);
  ctx.beginPath();
  ctx.moveTo(-26 * s, -17 * s); ctx.lineTo(0, 4 * s); ctx.lineTo(26 * s, -17 * s);
  ctx.stroke();
  ctx.fillStyle = seal || '#b4482f';
  ctx.beginPath(); ctx.arc(0, 6 * s, 7 * s, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Mara Venn, 17, letter carrier. pose: 'ride' | 'hand' | 'stand' | 'run'.
// Drawn about 240 units tall at s=1 so she can fill 40% of the cover.
export function drawMara(ctx, x, y, s, pose, phase, facing) {
  const f = facing || 1;
  const bob = pose === 'ride' ? Math.sin(phase * 2) * 3 * s : Math.sin(phase) * 2 * s;
  const hipY = y - 118 * s + bob;
  longShadow(ctx, x, y, 66 * s, 24 * s, 0.34);
  // Legs: dark trousers, brown boots, pedalling or standing in the water.
  ctx.strokeStyle = '#31597f';
  ctx.lineWidth = 17 * s;
  ctx.lineCap = 'round';
  if (pose === 'ride') {
    const pa = phase * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, hipY);
    ctx.lineTo(x + (16 + Math.cos(pa) * 22) * s * f, y - 78 * s + Math.sin(pa) * 16 * s);
    ctx.lineTo(x + (6 + Math.cos(pa) * 24) * s * f, y - 50 * s + Math.sin(pa) * 20 * s);
    ctx.stroke();
    ctx.strokeStyle = '#274a6b';
    ctx.beginPath();
    ctx.moveTo(x, hipY);
    ctx.lineTo(x + (10 - Math.cos(pa) * 22) * s * f, y - 80 * s - Math.sin(pa) * 16 * s);
    ctx.lineTo(x + (2 - Math.cos(pa) * 24) * s * f, y - 52 * s - Math.sin(pa) * 20 * s);
    ctx.stroke();
  } else {
    const step = pose === 'run' ? Math.sin(phase * 2) * 26 * s : 12 * s;
    ctx.beginPath();
    ctx.moveTo(x, hipY); ctx.lineTo(x + step * f, y - 56 * s); ctx.lineTo(x + (step + 8 * s) * f, y - 4 * s);
    ctx.stroke();
    ctx.strokeStyle = '#274a6b';
    ctx.beginPath();
    ctx.moveTo(x, hipY); ctx.lineTo(x - step * f, y - 56 * s); ctx.lineTo(x - (step + 4 * s) * f, y - 4 * s);
    ctx.stroke();
    // Boots in the shallows.
    ctx.fillStyle = '#5a3420';
    ctx.fillRect(x + step * f - 6 * s, y - 12 * s, 30 * s * f, 12 * s);
    ctx.fillRect(x - step * f - 24 * s * f, y - 12 * s, 30 * s * f, 12 * s);
  }
  // Turmeric raincoat, sunlit left edge, shaded right.
  const coat = ctx.createLinearGradient(x - 44 * s, hipY, x + 48 * s, hipY);
  coat.addColorStop(0, '#f4bc2e');
  coat.addColorStop(0.55, TURMERIC);
  coat.addColorStop(1, '#c07f10');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 30 * s, hipY - 74 * s);
  ctx.quadraticCurveTo(x, hipY - 92 * s, x + 32 * s, hipY - 74 * s);
  ctx.lineTo(x + 46 * s, hipY + 34 * s);
  ctx.quadraticCurveTo(x, hipY + 48 * s, x - 46 * s, hipY + 34 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(122,74,16,0.8)';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x + 2 * s, hipY - 80 * s); ctx.lineTo(x + 4 * s, hipY + 40 * s);
  ctx.stroke();
  ctx.fillStyle = '#7a4a10';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(x + 12 * s, hipY - 52 * s + i * 30 * s, 4 * s, 0, Math.PI * 2); ctx.fill();
  }
  // Letter satchel at her hip.
  ctx.fillStyle = '#8c5a2a';
  roundRect(ctx, x - 52 * s, hipY + 2 * s, 40 * s, 34 * s, 6 * s);
  ctx.fill();
  drawEnvelope(ctx, x - 32 * s, hipY + 2 * s, s * 0.62, -0.14, '#d99a1f');
  // Arms. 'hand' reaches forward with the letter; 'ride' holds the bars.
  ctx.strokeStyle = '#d99a1f';
  ctx.lineWidth = 15 * s;
  const shoulderY = hipY - 62 * s;
  if (pose === 'hand') {
    ctx.beginPath();
    ctx.moveTo(x + 22 * s * f, shoulderY);
    ctx.lineTo(x + 74 * s * f, shoulderY + 26 * s);
    ctx.stroke();
    ctx.fillStyle = '#f2c49b';
    ctx.beginPath(); ctx.arc(x + 80 * s * f, shoulderY + 28 * s, 10 * s, 0, Math.PI * 2); ctx.fill();
    drawEnvelope(ctx, x + 104 * s * f, shoulderY + 22 * s, s * 1.05, 0.08 * f, '#d99a1f');
    ctx.strokeStyle = '#c07f10';
    ctx.beginPath();
    ctx.moveTo(x - 24 * s * f, shoulderY);
    ctx.lineTo(x - 44 * s * f, shoulderY + 52 * s);
    ctx.stroke();
  } else if (pose === 'ride') {
    ctx.beginPath();
    ctx.moveTo(x + 22 * s * f, shoulderY);
    ctx.lineTo(x + 72 * s * f, shoulderY + 44 * s);
    ctx.stroke();
    ctx.fillStyle = '#f2c49b';
    ctx.beginPath(); ctx.arc(x + 76 * s * f, shoulderY + 46 * s, 9 * s, 0, Math.PI * 2); ctx.fill();
  } else {
    const swing = Math.sin(phase * 2) * 18 * s;
    ctx.beginPath();
    ctx.moveTo(x + 24 * s * f, shoulderY);
    ctx.lineTo(x + (40 * f + swing) * s, shoulderY + 56 * s);
    ctx.stroke();
    ctx.strokeStyle = '#c07f10';
    ctx.beginPath();
    ctx.moveTo(x - 24 * s * f, shoulderY);
    ctx.lineTo(x + (-40 * f - swing) * s, shoulderY + 56 * s);
    ctx.stroke();
  }
  // Head: warm skin, dark hair bun, determined face.
  const headY = hipY - 112 * s;
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(x + 4 * s * f, headY, 27 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2418';
  ctx.beginPath();
  ctx.arc(x + 2 * s * f, headY - 8 * s, 28 * s, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(x + 30 * s * f, headY + 6 * s, x + 18 * s * f, headY + 12 * s);
  ctx.quadraticCurveTo(x - 10 * s, headY - 2 * s, x - 26 * s * f, headY + 10 * s);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 20 * s * f, headY - 26 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
  // Eye, brow, smile.
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x + 16 * s * f, headY + 2 * s, 3.4 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x + 8 * s * f, headY - 7 * s); ctx.lineTo(x + 22 * s * f, headY - 8 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 14 * s * f, headY + 11 * s, 8 * s, 0.15, Math.PI * 0.75);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,130,90,0.55)';
  ctx.beginPath(); ctx.arc(x + 8 * s * f, headY + 12 * s, 7 * s, 0, Math.PI * 2); ctx.fill();
  // Red scarf streaming behind her, against the wind.
  ctx.fillStyle = '#c22e22';
  ctx.beginPath();
  ctx.moveTo(x - 6 * s * f, headY + 26 * s);
  ctx.quadraticCurveTo(x - 74 * s * f, headY + 14 * s + Math.sin(phase * 3) * 7 * s,
    x - 118 * s * f, headY + 38 * s + Math.sin(phase * 3 + 1) * 9 * s);
  ctx.quadraticCurveTo(x - 66 * s * f, headY + 44 * s, x - 4 * s * f, headY + 42 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a8231a';
  ctx.beginPath();
  ctx.ellipse(x + 2 * s * f, headY + 30 * s, 24 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

// A named keeper standing in the flats. Ansel gets grey bun, shawl, cane.
export function drawKeeper(ctx, x, y, s, keeper, phase, reaching) {
  const isAnsel = keeper && keeper.name === 'Keeper Ansel';
  longShadow(ctx, x, y, 52 * s, 20 * s, 0.32);
  const coat = keeper ? keeper.coat : '#7a4a8c';
  // Long skirt / coat to the waterline.
  const grad = ctx.createLinearGradient(x - 36 * s, y, x + 38 * s, y);
  grad.addColorStop(0, coat);
  grad.addColorStop(1, 'rgba(40,24,16,0.85)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x - 24 * s, y - 132 * s);
  ctx.quadraticCurveTo(x, y - 146 * s, x + 24 * s, y - 132 * s);
  ctx.lineTo(x + 42 * s, y - 2 * s);
  ctx.quadraticCurveTo(x, y + 8 * s, x - 42 * s, y - 2 * s);
  ctx.closePath(); ctx.fill();
  // Shawl.
  ctx.fillStyle = isAnsel ? '#8c2f3a' : 'rgba(255,246,224,0.85)';
  ctx.beginPath();
  ctx.moveTo(x - 28 * s, y - 128 * s);
  ctx.lineTo(x + 28 * s, y - 128 * s);
  ctx.lineTo(x, y - 66 * s);
  ctx.closePath(); ctx.fill();
  // Arms: reaching for the letter, or resting on a cane.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 13 * s;
  ctx.lineCap = 'round';
  if (reaching) {
    ctx.beginPath();
    ctx.moveTo(x - 20 * s, y - 118 * s);
    ctx.lineTo(x - 66 * s, y - 92 * s);
    ctx.stroke();
    ctx.fillStyle = '#e8b98d';
    ctx.beginPath(); ctx.arc(x - 72 * s, y - 90 * s, 9 * s, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(x + 22 * s, y - 118 * s);
    ctx.lineTo(x + 40 * s, y - 66 * s);
    ctx.stroke();
  }
  if (isAnsel) {
    ctx.strokeStyle = '#5a3420';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(x + 44 * s, y - 74 * s);
    ctx.lineTo(x + 52 * s, y - 2 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 38 * s, y - 78 * s, 10 * s, Math.PI, Math.PI * 2.1);
    ctx.stroke();
  }
  // Head.
  const headY = y - 158 * s;
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath(); ctx.arc(x, headY, 24 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isAnsel ? '#d8d2c8' : '#3a2418';
  ctx.beginPath();
  ctx.arc(x, headY - 7 * s, 25 * s, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(x + 24 * s, headY + 8 * s, x + 14 * s, headY + 12 * s);
  ctx.quadraticCurveTo(x - 12 * s, headY, x - 24 * s, headY + 10 * s);
  ctx.closePath(); ctx.fill();
  if (isAnsel) {
    ctx.beginPath(); ctx.arc(x + 16 * s, headY - 24 * s, 11 * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x - 9 * s, headY + 2 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 9 * s, headY + 2 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6 * s;
  ctx.beginPath();
  ctx.arc(x, headY + 9 * s, 8 * s, 0.2, Math.PI * 0.8);
  ctx.stroke();
  if (isAnsel) {
    // Spectacles.
    ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.arc(x - 9 * s, headY + 2 * s, 8 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 9 * s, headY + 2 * s, 8 * s, 0, Math.PI * 2); ctx.stroke();
  }
  // Name label above the head.
  if (keeper && s > 0.4) {
    ctx.save();
    const size = Math.max(13, Math.round(16 * s));
    ctx.font = 'bold ' + size + 'px Verdana, sans-serif';
    const w = ctx.measureText(keeper.name).width + 18;
    ctx.fillStyle = 'rgba(255,246,224,0.94)';
    roundRect(ctx, x - w / 2, headY - 52 * s, w, size + 12, 8);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(keeper.name, x, headY - 52 * s + (size + 12) / 2 + 1);
    ctx.restore();
  }
}

// Speech bubble with a tail, cream paper and brown ink.
export function drawSpeech(ctx, x, y, text, tailX, tailY, size) {
  ctx.save();
  const fs = size || 19;
  ctx.font = 'bold ' + fs + 'px Georgia, serif';
  const w = ctx.measureText(text).width + 34;
  const h = fs + 26;
  ctx.fillStyle = 'rgba(61,36,23,0.35)';
  roundRect(ctx, x - w / 2 + 5, y - h / 2 + 6, w, h, 14);
  ctx.fill();
  ctx.fillStyle = CREAM;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 16, y + h / 2 - 2);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(x + 20, y + h / 2 - 2);
  ctx.closePath();
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
  return { w, h };
}

// Floodwater round feet and wheels: turquoise rings and splashes.
export function drawWaterRoundFeet(ctx, x, y, s, phase) {
  ctx.save();
  ctx.strokeStyle = 'rgba(47,168,160,0.85)';
  ctx.lineWidth = 3.4 * s;
  for (let i = 0; i < 3; i++) {
    const r = (34 + i * 26 + Math.sin(phase * 2 + i) * 5) * s;
    ctx.beginPath();
    ctx.ellipse(x, y + 4 * s, r, r * 0.3, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(127,212,204,0.8)';
  for (let i = 0; i < 9; i++) {
    const a = i * 0.8 + phase;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 52 * s, y - Math.abs(Math.sin(a * 2)) * 20 * s, 3.4 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
