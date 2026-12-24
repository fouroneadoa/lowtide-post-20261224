// render-props.js - tide bell frames and the foreground layer of salt
// posts and sea grass that frames Mara in the midground.
import { TIDE_BELLS } from './world-data.js';
import { INK, BRICK, longShadow, drawSign, REEDS } from './render-flats.js';

export function drawBells(ctx, W, H, view, ringing) {
  for (const bell of TIDE_BELLS) {
    const x = view.x(bell.x); const y = view.y(bell.y);
    if (x < -90 || x > W + 90 || y < 170 || y > H + 80) continue;
    const s = view.zoom;
    longShadow(ctx, x, y, 26 * s, 13 * s, 0.26);
    ctx.strokeStyle = '#5a3420';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(x - 24 * s, y); ctx.lineTo(x - 16 * s, y - 74 * s);
    ctx.moveTo(x + 24 * s, y); ctx.lineTo(x + 16 * s, y - 74 * s);
    ctx.moveTo(x - 24 * s, y - 74 * s); ctx.lineTo(x + 24 * s, y - 74 * s);
    ctx.stroke();
    const swing = ringing ? Math.sin(ringing * 0.012) * 0.24 : 0.06;
    ctx.save();
    ctx.translate(x, y - 74 * s);
    ctx.rotate(swing);
    ctx.fillStyle = '#d99a1f';
    ctx.beginPath();
    ctx.moveTo(-13 * s, 30 * s);
    ctx.quadraticCurveTo(-12 * s, 2 * s, 0, 0);
    ctx.quadraticCurveTo(12 * s, 2 * s, 13 * s, 30 * s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f4c542';
    ctx.fillRect(-15 * s, 28 * s, 30 * s, 6 * s);
    ctx.restore();
    if (s > 0.85 && x > 100 && x < W - 100 && (bell.name.includes('Mudcut') || bell.name.includes('Last'))) drawSign(ctx, x, y + 16 * s, bell.name, 12.5 * s);
  }
}

// Foreground layer: big salt posts and sea grass framing the bottom.
export function drawForeground(ctx, W, H, camera, zoom) {
  const off = (camera.x * 1.35) % 360;
  for (let i = -1; i < 5; i++) {
    const x = i * 360 - off + 60;
    if (x > W * 0.3 && x < W * 0.72) continue; // keep the centre clear
    const s = zoom;
    longShadow(ctx, x, H - 26, 44 * s, 20 * s, 0.3);
    ctx.fillStyle = '#fff6e0';
    ctx.fillRect(x - 13 * s, H - 128 * s, 26 * s, 104 * s);
    ctx.fillStyle = BRICK;
    ctx.fillRect(x - 13 * s, H - 128 * s, 26 * s, 20 * s);
    ctx.fillStyle = 'rgba(214,178,128,0.6)';
    ctx.fillRect(x + 3 * s, H - 128 * s, 10 * s, 104 * s);
    // Sea grass blades.
    ctx.strokeStyle = '#5d7a3a';
    ctx.lineWidth = 4 * s;
    ctx.lineCap = 'round';
    for (let b = 0; b < 7; b++) {
      const gx = x + 34 * s + b * 9 * s;
      ctx.beginPath();
      ctx.moveTo(gx, H - 8);
      ctx.quadraticCurveTo(gx + (b - 3) * 7 * s, H - 62 * s, gx + (b - 3) * 15 * s, H - (86 + b * 7) * s);
      ctx.stroke();
    }
  }
  // Reed clumps in the midground.
  ctx.strokeStyle = 'rgba(93,122,58,0.8)';
  ctx.lineWidth = 3;
  for (const reed of REEDS) {
    const x = (reed.x - camera.x) * zoom;
    const y = (reed.y - camera.y) * zoom;
    if (x < 0 || x > W || y < 240 || y > H) continue;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + reed.lean, y - reed.h * zoom * 0.6, x + reed.lean * 2, y - reed.h * zoom);
    ctx.stroke();
  }
}
