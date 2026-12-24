// minimap.js - the map that matches the world: same 9 districts, same
// 54 routes, flooded segments turning turquoise/red as the tide takes
// them, Mara as a turmeric dot, the letter target ringed in brick red.
import { DISTRICTS, ROUTES, WORLD } from './world-data.js';
import { isFlooded } from './tide-system.js';
import { INK, CREAM, TURMERIC, roundRect } from './render-flats.js';

function project(x, y, rect) {
  return [
    rect.x + 14 + (x / WORLD.w) * (rect.w - 28),
    rect.y + 30 + (y / WORLD.h) * (rect.h - 44),
  ];
}

export function drawMinimap(ctx, rect, tide, player, target, title) {
  ctx.save();
  ctx.fillStyle = 'rgba(61,36,23,0.35)';
  roundRect(ctx, rect.x + 5, rect.y + 6, rect.w, rect.h, 14);
  ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 14);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title || 'SALT FLATS MAP - M', rect.x + 14, rect.y + 16);
  // Shallows wash.
  ctx.fillStyle = 'rgba(95,196,200,0.35)';
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.w * 0.62, rect.y + rect.h * 0.72, rect.w * 0.34, rect.h * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  // 54 routes, flooded ones drowned.
  for (const route of ROUTES) {
    const [x1, y1] = project(route.x1, route.y1, rect);
    const [x2, y2] = project(route.x2, route.y2, rect);
    const flooded = isFlooded(tide, route);
    ctx.strokeStyle = flooded ? '#c22e22' : route.kind === 'mudcut' ? '#c98a5a' : route.kind === 'boat' ? '#5fc4c8' : '#a87c4a';
    ctx.lineWidth = flooded ? 3.4 : 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    if (flooded) {
      ctx.fillStyle = '#2fa8a0';
      ctx.beginPath();
      ctx.arc((x1 + x2) / 2, (y1 + y2) / 2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Districts with names (small map: dots + initials; big map: full names).
  const big = rect.w > 520;
  for (const d of DISTRICTS) {
    const [x, y] = project(d.x, d.y, rect);
    ctx.fillStyle = d.roof;
    ctx.beginPath(); ctx.arc(x, y, big ? 8 : 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = CREAM; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold ' + (big ? 16 : 11.5) + 'px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(247,236,210,0.9)';
    ctx.lineWidth = 3.5;
    // Journey map: Widow's label shifts right so Mara's dot at Post
    // House never covers its first letter.
    const labelX = (rect.w >= 380 && d.id === 'widows-bend') ? x + 36 : x;
    ctx.strokeText(big ? d.name : d.name.split(' ')[0], labelX, y - (big ? 16 : 11));
    ctx.fillText(big ? d.name : d.name.split(' ')[0], labelX, y - (big ? 16 : 11));
  }
  if (target) {
    const [tx, ty] = project(target.x, target.y, rect);
    ctx.strokeStyle = '#c22e22';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(tx, ty, big ? 17 : 12, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#c22e22';
    ctx.font = 'bold ' + (big ? 17 : 13) + 'px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LETTER', tx, ty + (big ? 30 : 22));
  }
  const [px, py] = project(player.x, player.y, rect);
  ctx.fillStyle = TURMERIC;
  ctx.beginPath(); ctx.arc(px, py, big ? 10 : 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold ' + (big ? 16 : 12) + 'px Verdana, sans-serif';
  ctx.strokeStyle = 'rgba(247,236,210,0.95)';
  ctx.lineWidth = 4;
  // On the right half of the map (trophy: Mara at Post House beside
  // Widow's Bend) the name goes left of the dot so it never collides
  // with the neighbouring district label; elsewhere it sits below.
  if (rect.w >= 380 && px > rect.x + rect.w * 0.35) {
    // Journey map: name up-left of the dot, clear of Widow's label.
    ctx.textAlign = 'right';
    ctx.strokeText('MARA', px - 16, py - 10);
    ctx.fillText('MARA', px - 16, py - 10);
  } else if (px > rect.x + rect.w * 0.35) {
    ctx.textAlign = 'right';
    ctx.strokeText('MARA', px - 13, py + 4);
    ctx.fillText('MARA', px - 13, py + 4);
  } else {
    ctx.textAlign = 'center';
    ctx.strokeText('MARA', px, py + (big ? 24 : 18));
    ctx.fillText('MARA', px, py + (big ? 24 : 18));
  }
  ctx.restore();
}

// Full-screen big map (M key): every district named, flood state legible.
export function drawBigMap(ctx, W, H, tide, player, target) {
  ctx.save();
  ctx.fillStyle = 'rgba(61,36,23,0.55)';
  ctx.fillRect(0, 0, W, H);
  drawMinimap(ctx, { x: 90, y: 84, w: W - 180, h: H - 168 }, tide, player, target,
    'THE SALT FLATS - 9 DISTRICTS, 54 ROUTES - red = drowned - M to close');
  ctx.restore();
}
