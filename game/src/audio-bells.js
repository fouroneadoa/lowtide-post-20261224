// audio-bells.js - WebAudio sound, all synthesised, no audio files.
// Tide bells, flood water, bicycle wheels, the letter hand-over chime.
// Starts on the first key or click (browser autoplay rules); N mutes.

export function createAudio() {
  return { ctx: null, muted: false, master: null };
}

export function ensureAudio(audio) {
  if (audio.ctx || typeof window === 'undefined') return audio;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return audio;
  audio.ctx = new AC();
  audio.master = audio.ctx.createGain();
  audio.master.gain.value = 0.5;
  audio.master.connect(audio.ctx.destination);
  return audio;
}

function tone(audio, freq, dur, type, gain, when) {
  if (!audio.ctx || audio.muted) return;
  const t = audio.ctx.currentTime + (when || 0);
  const osc = audio.ctx.createOscillator();
  const g = audio.ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain || 0.16, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(audio.master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

// A tide bell: low fundamental plus a bright partial, long decay.
export function ringTideBell(audio, deep) {
  const base = deep ? 196 : 262;
  tone(audio, base, 2.4, 'sine', 0.22, 0);
  tone(audio, base * 2.76, 1.4, 'sine', 0.07, 0);
  tone(audio, base * 5.4, 0.6, 'sine', 0.03, 0);
}

// Flood water: filtered noise swell.
export function splashWater(audio) {
  if (!audio.ctx || audio.muted) return;
  const ctx = audio.ctx;
  const len = Math.floor(ctx.sampleRate * 0.7);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 720;
  const g = ctx.createGain();
  g.gain.value = 0.18;
  src.connect(filter).connect(g).connect(audio.master);
  src.start();
}

// Bicycle: soft spoke ticks while riding.
export function wheelTick(audio) {
  tone(audio, 880, 0.05, 'triangle', 0.025, 0);
}

// Letter delivered: two warm notes, paper and bell.
export function deliveryChime(audio) {
  tone(audio, 523, 0.5, 'triangle', 0.16, 0);
  tone(audio, 784, 0.9, 'sine', 0.16, 0.14);
}

export function routeChosenChime(audio) {
  tone(audio, 392, 0.35, 'triangle', 0.14, 0);
  tone(audio, 587, 0.55, 'triangle', 0.12, 0.1);
}

export function toggleMute(audio) {
  audio.muted = !audio.muted;
  return audio.muted;
}
