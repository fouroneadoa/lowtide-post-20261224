// render-flats.js - painting the salt flats at dawn after rain.
// One light source: low sun at the LEFT, every shadow thrown long to the
// RIGHT. Warm white salt, turquoise shallows, rose-brown mud, brick-red
// roofs, turmeric flags, cream panels with dark brown ink. Hand texture:
// seeded salt grain, uneven shorelines, water stains. Three depth layers:
// foreground salt posts and sea grass, midground road and houses, far
// bell towers and blue-grey hills in atmospheric perspective.
import { DISTRICTS, LANDMARKS, ROUTES, WORLD, seededRng } from './world-data.js';
import { isFlooded, waterLevel } from './tide-system.js';

export const INK = '#3d2417';
export const CREAM = '#fff6e0';
export const TURMERIC = '#e8a81c';
export const TURQUOISE = '#2fa8a0';
export const BRICK = '#b4482f';

// Seeded texture fields, fixed for every render (reproducible screenshots).
const rng = seededRng(20261224);
export const SALT_GRAIN = Array.from({ length: 1100 }, () => ({
  x: rng() * WORLD.w, y: 380 + rng() * (WORLD.h - 400), r: 1 + rng() * 2.6,
  a: 0.12 + rng() * 0.3,
}));
export const POOLS = Array.from({ length: 46 }, () => ({
  x: rng() * WORLD.w, y: 430 + rng() * (WORLD.h - 500),
  rx: 44 + rng() * 120, ry: 13 + rng() * 30, hue: rng(),
}));
export const MUD_PATCHES = Array.from({ length: 34 }, () => ({
  x: rng() * WORLD.w, y: 460 + rng() * (WORLD.h - 540),
  rx: 70 + rng() * 220, ry: 20 + rng() * 52,
}));
export const REEDS = Array.from({ length: 130 }, () => ({
  x: rng() * WORLD.w, y: 440 + rng() * (WORLD.h - 500), h: 26 + rng() * 46, lean: rng() * 10 - 5,
}));

export function makeView(camera, zoom) {
  return {
    zoom,
    x: (wx) => (wx - camera.x) * zoom,
    y: (wy) => (wy - camera.y) * zoom,
    s: (v) => v * zoom,
  };
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Long shadow thrown to the right by the low left sun.
export function longShadow(ctx, x, y, w, h, alpha) {
  ctx.save();
  ctx.fillStyle = 'rgba(90,52,32,' + (alpha || 0.28) + ')';
  ctx.beginPath();
  ctx.moveTo(x - w * 0.4, y);
  ctx.lineTo(x + w * 1.9, y + h * 0.16);
  ctx.lineTo(x + w * 2.05, y + h * 0.3);
  ctx.lineTo(x + w * 0.4, y + h * 0.22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSky(ctx, W, H, camera, rain) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.46);
  sky.addColorStop(0, '#bfe0ea');
  sky.addColorStop(0.45, '#f7e3bc');
  sky.addColorStop(1, '#f9d9a8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H * 0.48);
  // Low sun, left. One light source for the whole frame.
  const sunX = 452 - (camera.x % 40) * 0.2;
  const sunY = 168;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 240);
  glow.addColorStop(0, 'rgba(255,236,170,0.95)');
  glow.addColorStop(0.25, 'rgba(255,214,130,0.55)');
  glow.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 560, 430);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe9a3';
  ctx.beginPath(); ctx.arc(sunX, sunY, 27, 0, Math.PI * 2); ctx.fill();
  // Dawn clouds, warm undersides.
  ctx.fillStyle = 'rgba(255,244,220,0.85)';
  for (const [cx, cy, cw] of [[330, 92, 210], [760, 66, 260], [1080, 108, 220], [560, 132, 150]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw / 2, 17, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + cw * 0.22, cy + 9, cw / 3, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(244,190,140,0.5)';
  for (const [cx, cy, cw] of [[330, 104, 190], [760, 78, 240], [1080, 120, 200]]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, cw / 2, 8, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Far hills + bell towers, atmospheric blue-grey (background layer).
  ctx.fillStyle = '#9db8c4';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  for (let x = 0; x <= W; x += 80) {
    ctx.lineTo(x, 268 - Math.sin((x + camera.x * 0.24) * 0.004) * 34 - Math.cos(x * 0.002) * 12);
  }
  ctx.lineTo(W, 320); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#87a7b8';
  for (const tx of [210, 640, 1010]) {
    const bx = tx - (camera.x * 0.18) % 90;
    ctx.fillRect(bx, 196, 26, 104);
    ctx.beginPath();
    ctx.moveTo(bx - 6, 198); ctx.lineTo(bx + 13, 158); ctx.lineTo(bx + 32, 198); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7e3bc';
    ctx.beginPath(); ctx.arc(bx + 13, 222, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#87a7b8';
  }
  if (rain) drawRain(ctx, W, H);
}

export function drawRain(ctx, W, H) {
  ctx.save();
  ctx.strokeStyle = 'rgba(120,160,180,0.5)';
  ctx.lineWidth = 1.6;
  const r = seededRng(777);
  ctx.beginPath();
  for (let i = 0; i < 220; i++) {
    const x = r() * W;
    const y = r() * H * 0.8;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 22);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawFlats(ctx, W, H, view, tide) {
  const horizon = Math.max(210, view.y(430));
  const ground = ctx.createLinearGradient(0, horizon, 0, H);
  ground.addColorStop(0, '#f3dfba');
  ground.addColorStop(0.4, '#f7e8c9');
  ground.addColorStop(1, '#ecd3a4');
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, W, H - horizon);
  // Perspective salt pans: pale bands converging to the horizon.
  ctx.strokeStyle = 'rgba(190,150,105,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = horizon + Math.pow(i / 8, 1.7) * (H - horizon);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y - 14); ctx.stroke();
  }
  for (let i = -6; i <= 10; i++) {
    ctx.beginPath();
    ctx.moveTo(W * 0.42 + i * 36, horizon);
    ctx.lineTo(W * 0.42 + i * 190, H);
    ctx.stroke();
  }
  // Rose-brown mud patches with uneven edges.
  for (const m of MUD_PATCHES) {
    const x = view.x(m.x); const y = view.y(m.y);
    if (x < -320 || x > W + 320 || y < horizon - 60 || y > H + 80) continue;
    ctx.fillStyle = 'rgba(176,116,92,0.5)';
    ctx.beginPath();
    ctx.ellipse(x, y, view.s(m.rx), view.s(m.ry), 0, 0, Math.PI * 2);
    ctx.ellipse(x + view.s(m.rx * 0.4), y + view.s(6), view.s(m.rx * 0.55), view.s(m.ry * 0.7), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Turquoise shallows mirroring the dawn sky.
  for (const p of POOLS) {
    const x = view.x(p.x); const y = view.y(p.y);
    if (x < -340 || x > W + 340 || y < horizon - 60 || y > H + 80) continue;
    const grad = ctx.createLinearGradient(x, y - view.s(p.ry), x, y + view.s(p.ry));
    grad.addColorStop(0, p.hue > 0.5 ? '#7fd4cc' : '#5fc4c8');
    grad.addColorStop(1, '#2f9aa8');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, view.s(p.rx), view.s(p.ry), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,224,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x - view.s(p.rx * 0.25), y - view.s(p.ry * 0.3), view.s(p.rx * 0.45), view.s(p.ry * 0.34), 0, Math.PI, Math.PI * 1.85);
    ctx.stroke();
  }
  // Salt grain texture.
  ctx.fillStyle = '#fffaf0';
  for (const g of SALT_GRAIN) {
    const x = view.x(g.x); const y = view.y(g.y);
    if (x < 0 || x > W || y < horizon || y > H) continue;
    ctx.globalAlpha = g.a;
    ctx.fillRect(x, y, g.r * view.zoom, g.r * 0.7 * view.zoom);
  }
  ctx.globalAlpha = 1;
  // The returning tide creeps up from the bottom of the world.
  const lvl = waterLevel(tide);
  if (lvl > 0.04) {
    const wy = H - lvl * (H - horizon) * 0.34;
    ctx.fillStyle = 'rgba(47,168,160,0.34)';
    ctx.beginPath();
    ctx.moveTo(0, wy + 10);
    for (let x = 0; x <= W; x += 64) ctx.lineTo(x, wy + Math.sin(x * 0.02) * 7);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }
  return horizon;
}

// All 54 routes on the ground; flooded ones drowned in turquoise with
// red flags, the chosen route lit in turmeric dashes to the target.
export function drawRoutes(ctx, W, H, view, tide, chosen, player, target) {
  for (const route of ROUTES) {
    const x1 = view.x(route.x1); const y1 = view.y(route.y1);
    const x2 = view.x(route.x2); const y2 = view.y(route.y2);
    if (Math.max(x1, x2) < -80 || Math.min(x1, x2) > W + 80 ||
        Math.max(y1, y2) < 180 || Math.min(y1, y2) > H + 60) continue;
    const flooded = isFlooded(tide, route);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2 - view.s(26);
    ctx.lineCap = 'round';
    // Road bed casing.
    ctx.strokeStyle = flooded ? 'rgba(47,154,168,0.9)' : 'rgba(214,178,128,0.95)';
    ctx.lineWidth = view.s(route.kind === 'causeway' ? 17 : 13);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(midX, midY, x2, y2); ctx.stroke();
    ctx.strokeStyle = flooded ? '#57c4c4' : route.kind === 'boat' ? '#7fc8c0' : '#e9d3a6';
    ctx.lineWidth = view.s(route.kind === 'causeway' ? 11 : 8);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(midX, midY, x2, y2); ctx.stroke();
    if (flooded) drawRedFlag(ctx, midX, midY, view.zoom);
  }
  if (chosen && target) {
    ctx.save();
    ctx.strokeStyle = TURMERIC;
    ctx.lineWidth = 7;
    ctx.setLineDash([18, 13]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(view.x(player.x), view.y(player.y));
    ctx.quadraticCurveTo(
      view.x((player.x + target.x) / 2), view.y((player.y + target.y) / 2) - view.s(70),
      view.x(target.x), view.y(target.y));
    ctx.stroke();
    ctx.restore();
  }
}

export function drawRedFlag(ctx, x, y, scale) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3 * scale;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 44 * scale); ctx.stroke();
  ctx.fillStyle = '#c22e22';
  ctx.beginPath();
  ctx.moveTo(x, y - 44 * scale);
  ctx.lineTo(x + 34 * scale, y - 34 * scale);
  ctx.lineTo(x, y - 23 * scale);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawHouse(ctx, x, y, s, roof, label) {
  longShadow(ctx, x, y, 74 * s, 26 * s, 0.3);
  ctx.fillStyle = '#fff1d6';
  ctx.fillRect(x - 42 * s, y - 52 * s, 84 * s, 52 * s);
  ctx.fillStyle = 'rgba(214,178,128,0.55)';
  ctx.fillRect(x + 12 * s, y - 52 * s, 30 * s, 52 * s); // shaded east wall
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 54 * s, y - 50 * s);
  ctx.lineTo(x, y - 92 * s);
  ctx.lineTo(x + 54 * s, y - 50 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,170,0.5)';
  ctx.beginPath();
  ctx.moveTo(x - 54 * s, y - 50 * s); ctx.lineTo(x, y - 92 * s); ctx.lineTo(x, y - 50 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3420';
  ctx.fillRect(x - 11 * s, y - 34 * s, 22 * s, 34 * s);
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(x - 32 * s, y - 40 * s, 15 * s, 15 * s);
  ctx.fillRect(x + 18 * s, y - 40 * s, 15 * s, 15 * s);
  ctx.strokeStyle = INK; ctx.lineWidth = 2 * s;
  ctx.strokeRect(x - 32 * s, y - 40 * s, 15 * s, 15 * s);
  ctx.strokeRect(x + 18 * s, y - 40 * s, 15 * s, 15 * s);
  if (label) drawSign(ctx, x, y + 16 * s, label, Math.max(13, 15 * s));
}

// Rects (panels, hero figures, speech bubbles, banner, footer) that a
// world sign must never slide under: a sign intersecting one is hidden
// whole rather than shown with its letters cut. Set per scene in main.js.
let signOccluders = [];
export function setSignOccluders(rects) { signOccluders = rects || []; }

export function drawSign(ctx, x, y, text, size) {
  ctx.save();
  ctx.font = 'bold ' + size + 'px Verdana, sans-serif';
  const w = ctx.measureText(text).width + 20;
  const sx = x - w / 2;
  const sy = y - size * 0.85;
  const sh = size * 1.55;
  const clipped = sx < 6 || sx + w > 1274 || sy < 68 || sy + sh > 674 ||
    signOccluders.some((r) => sx < r.x + r.w && sx + w > r.x && sy < r.y + r.h && sy + sh > r.y);
  if (clipped) { ctx.restore(); return; }
  ctx.fillStyle = 'rgba(61,36,23,0.92)';
  roundRect(ctx, x - w / 2, y - size * 0.85, w, size * 1.55, 7);
  ctx.fill();
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawDistricts(ctx, W, H, view) {
  const sorted = [...DISTRICTS].sort((a, b) => a.y - b.y);
  for (const d of sorted) {
    const x = view.x(d.x); const y = view.y(d.y);
    if (x < -220 || x > W + 220 || y < 150 || y > H + 140) continue;
    const s = view.zoom * (d.id === 'post-house' ? 1.05 : 0.84);
    drawHouse(ctx, x - 66 * s, y + 8 * s, s * 0.82, d.roof, null);
    drawHouse(ctx, x + 72 * s, y + 14 * s, s * 0.72, d.roof, null);
    drawHouse(ctx, x, y, s, d.roof, d.name);
    // Turmeric flag on the main roof.
    ctx.strokeStyle = INK; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(x, y - 92 * s); ctx.lineTo(x, y - 126 * s); ctx.stroke();
    ctx.fillStyle = TURMERIC;
    ctx.beginPath();
    ctx.moveTo(x, y - 126 * s); ctx.lineTo(x + 34 * s, y - 116 * s); ctx.lineTo(x, y - 105 * s);
    ctx.closePath(); ctx.fill();
  }
}

export function drawLandmarks(ctx, W, H, view, discovered) {
  for (const lm of LANDMARKS) {
    const x = view.x(lm.x); const y = view.y(lm.y);
    if (x < -140 || x > W + 140 || y < 180 || y > H + 100) continue;
    const s = view.zoom;
    longShadow(ctx, x, y, 34 * s, 16 * s, 0.26);
    if (lm.kind === 'tower') {
      ctx.fillStyle = '#f3e2c2';
      ctx.fillRect(x - 15 * s, y - 96 * s, 30 * s, 96 * s);
      ctx.fillStyle = BRICK;
      ctx.beginPath();
      ctx.moveTo(x - 22 * s, y - 94 * s); ctx.lineTo(x, y - 128 * s); ctx.lineTo(x + 22 * s, y - 94 * s);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd977';
      ctx.beginPath(); ctx.arc(x, y - 72 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
    } else if (lm.kind === 'arch') {
      ctx.fillStyle = '#e8d3ac';
      ctx.fillRect(x - 36 * s, y - 70 * s, 15 * s, 70 * s);
      ctx.fillRect(x + 21 * s, y - 70 * s, 15 * s, 70 * s);
      ctx.fillRect(x - 42 * s, y - 88 * s, 84 * s, 20 * s);
      ctx.fillStyle = TURMERIC;
      ctx.fillRect(x - 42 * s, y - 88 * s, 84 * s, 6 * s);
    } else {
      ctx.fillStyle = '#fff6e0';
      ctx.fillRect(x - 7 * s, y - 78 * s, 14 * s, 78 * s);
      ctx.fillStyle = BRICK;
      ctx.fillRect(x - 7 * s, y - 78 * s, 14 * s, 14 * s);
      ctx.fillStyle = TURMERIC;
      ctx.beginPath();
      ctx.moveTo(x + 7 * s, y - 78 * s); ctx.lineTo(x + 38 * s, y - 69 * s); ctx.lineTo(x + 7 * s, y - 59 * s);
      ctx.closePath(); ctx.fill();
    }
    const done = discovered && discovered.has(lm.id);
    if (s > 0.62 && (done || lm.kind === 'tower')) {
      drawSign(ctx, x, y + 18 * s, (done ? lm.name + ' +35' : lm.name), Math.max(12, 13.5 * s));
    }
  }
}
