// player-movement.js - Mara on foot and on the salt bicycle.
// Walking is slow and can wade mud; the bicycle is fast but cannot cross
// deep mud or floodwater. Running drains stamina. A flooded route segment
// blocks crossing with a splash. No chosen route = no movement at all.
import { WORLD, ROUTES } from './world-data.js';
import { isFlooded } from './tide-system.js';

export function createPlayer(x, y) {
  return {
    x, y, vx: 0, vy: 0, facing: 1, walkPhase: 0,
    onBike: false, speedNow: 0, splashUntil: 0, blockedBy: null,
  };
}

const WALK_SPEED = 150;
const BIKE_SPEED = 330;
const RUN_MULT = 1.65;

// Distance from a point to a route segment (for flood blocking).
export function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy || 1;
  let t = ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = x1 + t * dx;
  const cy = y1 + t * dy;
  return Math.hypot(px - cx, py - cy);
}

// Is this spot deep mud / floodwater the bicycle cannot cross?
export function groundAt(tide, x, y) {
  for (const route of ROUTES) {
    if (route.kind === 'mudcut' && distanceToSegment(x, y, route.x1, route.y1, route.x2, route.y2) < 46) {
      return isFlooded(tide, route) ? 'flood' : 'mud';
    }
  }
  return 'salt';
}

export function toggleBike(player, tide, nowMs) {
  if (!player.onBike && groundAt(tide, player.x, player.y) !== 'salt') {
    player.splashUntil = nowMs + 700;
    player.blockedBy = 'Too wet for the bicycle - walk it out.';
    return false;
  }
  player.onBike = !player.onBike;
  return true;
}

// Move Mara for dt seconds. keys: {left,right,up,down,run}.
// Returns events: { moved, splashed, drained }.
export function movePlayer(state, player, tide, keys, dt, nowMs) {
  const events = { moved: false, splashed: false, drained: 0 };
  if (state.awaitingRoute || state.atGate || state.paused || state.over) {
    player.speedNow = 0;
    return events; // the priced choice gates the road
  }
  let dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  let dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (dx === 0 && dy === 0) { player.speedNow = 0; return events; }
  const len = Math.hypot(dx, dy);
  dx /= len; dy /= len;

  const running = keys.run && !player.onBike && state.stamina > 1;
  let speed = player.onBike ? BIKE_SPEED : WALK_SPEED;
  if (running) speed *= RUN_MULT;

  const ground = groundAt(tide, player.x, player.y);
  if (ground === 'mud' && !player.onBike) speed *= 0.55;
  if (ground === 'flood') speed *= 0.4;

  const nx = Math.max(40, Math.min(WORLD.w - 40, player.x + dx * speed * dt));
  const ny = Math.max(360, Math.min(WORLD.h - 40, player.y + dy * speed * dt));

  // Flooded routes block the bicycle outright; on foot they splash and slow.
  const nextGround = groundAt(tide, nx, ny);
  if (player.onBike && nextGround !== 'salt' && ground === 'salt') {
    player.splashUntil = nowMs + 800;
    player.blockedBy = nextGround === 'flood'
      ? 'Flooded road - the bicycle cannot cross. Press E to walk.'
      : 'Deep mud - the bicycle cannot cross. Press E to walk.';
    events.splashed = true;
    player.speedNow = 0;
    return events;
  }

  player.x = nx;
  player.y = ny;
  player.facing = dx < -0.05 ? -1 : dx > 0.05 ? 1 : player.facing;
  player.walkPhase += dt * (player.onBike ? 9 : running ? 11 : 7);
  player.speedNow = speed;
  events.moved = true;
  if (running) {
    events.drained = dt * 6;
    state.stamina = Math.max(0, state.stamina - events.drained);
  } else if (state.stamina < 100) {
    state.stamina = Math.min(100, state.stamina + dt * 1.1); // catch breath
  }
  return events;
}

// Smooth camera that frames the distance ahead of Mara.
export function createCamera(x, y) {
  return { x, y };
}
export function followCamera(camera, player, viewW, viewH, dt) {
  const lookX = player.x + player.facing * 90;
  const tx = Math.max(0, Math.min(WORLD.w - viewW, lookX - viewW / 2));
  const ty = Math.max(0, Math.min(WORLD.h - viewH, player.y - viewH * 0.62));
  const k = Math.min(1, dt * 3.2);
  camera.x += (tx - camera.x) * k;
  camera.y += (ty - camera.y) * k;
  return camera;
}
