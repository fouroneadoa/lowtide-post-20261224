/* THE SALT LEDGER — sound, generated, no files.
   Bells for the causeway, a low thud for dissolving crust, water noise
   for the tide, a stamp knock at the gate. WebAudio oscillators and
   filtered noise only; everything starts after the first key or click,
   as browsers require. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var ctx = null, master = null, tideGain = null;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    startTide();
    return true;
  }

  function tone(freq, dur, type, gain, slideTo) {
    if (!ensure()) return;
    var t = ctx.currentTime;
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain || 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(master);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  function noise(dur, filterFreq, gain) {
    if (!ensure()) return;
    var t = ctx.currentTime;
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterFreq;
    var g = ctx.createGain(); g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }

  function startTide() {
    var len = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
    tideGain = ctx.createGain(); tideGain.gain.value = 0.05;
    src.connect(f); f.connect(tideGain); tideGain.connect(master);
    src.start();
  }

  SL.audio = {
    unlock: ensure,
    setTide: function (fraction) {
      if (tideGain) tideGain.gain.value = 0.04 + fraction * 0.16;
    },
    bell: function (high) { tone(high ? 1320 : 880, 1.1, 'sine', 0.16); tone(high ? 1980 : 1320, 0.7, 'sine', 0.06); },
    stamp: function () { noise(0.12, 900, 0.5); tone(140, 0.18, 'triangle', 0.3, 70); },
    dissolve: function () { noise(0.7, 500, 0.4); tone(220, 0.8, 'sine', 0.14, 55); },
    splash: function () { noise(0.35, 1400, 0.3); },
    coin: function () { tone(1568, 0.25, 'square', 0.05); tone(2093, 0.4, 'square', 0.04); },
    letter: function () { tone(784, 0.5, 'triangle', 0.16); tone(1175, 0.8, 'triangle', 0.12); },
    wet: function () { tone(392, 0.7, 'sine', 0.18, 196); noise(0.5, 700, 0.25); },
    step: function () { noise(0.06, 600, 0.08); },
    cart: function () { noise(0.2, 350, 0.18); tone(98, 0.3, 'triangle', 0.12, 65); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) {
      setTimeout(function () { tone(f, 0.9, 'triangle', 0.16); }, i * 160); }); },
    lose: function () { tone(330, 1.4, 'sine', 0.18, 110); noise(1.2, 400, 0.2); }
  };

  /* District bell pitches: each district's bell has its own note, so a
     rider can navigate by ear. Played when a landmark is sighted. */
  SL.DISTRICT_BELLS = {
    brinewick: 523, saltgate: 587, bellmarsh: 659, ochre: 698,
    reedhaven: 784, kilnshore: 880, gullmarket: 988, tidemill: 1047,
    amberpan: 1175, cinderford: 1319, lowchapel: 1397, postmere: 1568
  };
  SL.audio.districtBell = function (districtId) {
    var f = SL.DISTRICT_BELLS[districtId] || 880;
    tone(f, 1.3, 'sine', 0.15);
    tone(f * 1.5, 0.9, 'sine', 0.06);
    tone(f * 2, 0.6, 'sine', 0.04);
  };
  /* A short morning motif for the title moment: five bell notes. */
  SL.audio.morningMotif = function () {
    [523, 659, 784, 659, 1047].forEach(function (f, i) {
      setTimeout(function () { tone(f, 1.0, 'triangle', 0.12); }, i * 210);
    });
  };
  /* Crust creaks: random short cracks while standing on a mudcut. */
  SL.audio.creak = function () {
    noise(0.09, 1800, 0.10);
    tone(180 + Math.random() * 120, 0.12, 'sawtooth', 0.02, 90);
  };
})();
