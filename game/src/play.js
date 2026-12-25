/* THE SALT LEDGER v3 — playable loop + screenshot scenes.
   ?scene=cover|climax|gate|trophy renders that frame from the same
   engine. No param: ride with WASD/arrows, choose a priced route
   with 1/2/3 or a click, beat the tide, deliver six letters. */
(function () {
  'use strict';
  var G = window.SL3;
  var canvas = document.getElementById('game');
  var c = canvas.getContext('2d');
  var params = new URLSearchParams(location.search);
  var scene = params.get('scene');

  var ROUTES = {
    A: { pay: 120, salt: 2, stam: 0, mins: 14, name: 'Causeway',
         curve: [[535, 602], [592, 452], [655, 320]] },
    B: { pay: 90, salt: 0, stam: 18, mins: 9, name: 'Mudcut (letter wet −60)',
         curve: [[561, 610], [772, 512], [812, 332]] },
    C: { pay: 135, salt: 1, stam: 0, mins: 17, name: 'Reed Boat',
         curve: [[505, 608], [300, 478], [388, 340]] }
  };
  var KEEPERS = ['Sister Anselma', 'Keeper Ysolde', 'Boatman Ruel',
                 'Market Mother Ivo', 'Widow Sabel', 'Mere Keeper Ilya'];

  var S = {
    mode: 'choose', mx: 375, phase: 0.7, keys: {},
    letter: 5, score: 980, salt: 3, stam: 21, tideMins: 104,
    selected: null, travel: 0, msg: 'Choose a road: 1 Causeway +120 · 2 Mudcut +150−60 · 3 Reed Boat +135',
    delivered: 4, last: 0, paused: false
  };
  window.__saltLedger = S;

  function beep(freq, dur) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      beep.ctx = beep.ctx || new AC();
      var o = beep.ctx.createOscillator(), g = beep.ctx.createGain();
      o.frequency.value = freq; o.type = 'sine';
      g.gain.setValueAtTime(0.08, beep.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, beep.ctx.currentTime + dur);
      o.connect(g); g.connect(beep.ctx.destination);
      o.start(); o.stop(beep.ctx.currentTime + dur);
    } catch (e) { /* sound is optional */ }
  }

  function choose(k) {
    if (S.mode !== 'choose') return;
    var r = ROUTES[k];
    if (!r) return;
    if (S.salt < r.salt) { S.msg = 'Not enough salt for the ' + r.name + ' — pick another road.'; beep(180, 0.2); return; }
    if (S.stam < r.stam) { S.msg = 'Stamina too low for the Mudcut — the causeway asks salt instead.'; beep(180, 0.2); return; }
    S.selected = k; S.mode = 'travel'; S.travel = 0;
    S.salt -= r.salt; S.stam -= r.stam; S.tideMins -= r.mins;
    S.msg = 'Riding the ' + r.name + '… the road dissolves behind her.';
    beep(k === 'B' ? 320 : 520, 0.25);
  }

  function arrive() {
    var r = ROUTES[S.selected];
    S.score += r.pay; S.delivered += 1;
    var keeper = KEEPERS[Math.min(5, S.letter - 1)];
    S.msg = 'Delivered to ' + keeper + ' +' + r.pay + '. ' +
      (S.delivered >= 6 ? 'All six letters home — the ledger is signed. Press R to ride again.'
                        : 'Next letter waits. Choose again — no road back.');
    beep(760, 0.35);
    S.letter = Math.min(6, S.letter + 1);
    S.mode = S.delivered >= 6 ? 'done' : 'choose';
    S.selected = null; S.mx = 375;
    if (S.salt < 3) S.salt += 1;
    if (S.stam < 30) S.stam += 9;
  }

  function restart() {
    S.mode = 'choose'; S.mx = 375; S.letter = 5; S.score = 980;
    S.salt = 3; S.stam = 21; S.tideMins = 104; S.delivered = 4;
    S.selected = null;
    S.msg = 'A new morning. Choose a road: 1 · 2 · 3.';
  }

  function drawPlay() {
    var state = { phase: S.phase, selected: S.selected, mx: S.mx };
    if (S.mode === 'travel') {
      var r = ROUTES[S.selected];
      var p = G.qp(r.curve[0], r.curve[1], r.curve[2], S.travel);
      state.mx = p[0] - 160 * (1 - S.travel * 0.55);
    }
    G.sceneCover(c, state);
    /* live HUD over the cover's */
    var hh = 12 - Math.floor(Math.max(0, S.tideMins) / 60);
    var mm = 40 - (Math.floor(Math.max(0, S.tideMins)) % 60);
    if (mm < 0) { mm += 60; hh -= 1; }
    var clock = hh + ':' + (mm < 10 ? '0' : '') + mm;
    G.hud(c, {
      left: 'Letter ' + S.letter + ' of 6 · ' + clock,
      mid: S.msg.length > 44 ? S.msg.slice(0, 44) + '…' : S.msg,
      right: 'score ' + S.score + ' · salt ' + S.salt + ' · stam ' + S.stam +
             ' · tide ' + Math.floor(Math.max(0, S.tideMins)) + ' min'
    });
    if (S.tideMins <= 0 && S.mode !== 'done') {
      G.stamp(c, 470, 360, 'THE TIDE TOOK THE ROAD — R to retry', '#a63d2c', -0.06);
    }
  }

  function frame(ts) {
    var dt = Math.min(0.05, (ts - S.last) / 1000 || 0.016);
    S.last = ts;
    if (!S.paused) {
      S.phase += dt * (S.mode === 'travel' ? 7 : 2.2);
      if (S.mode === 'choose') {
        var sp = (S.keys.shift ? 260 : 150) * dt;
        if (S.keys.left) S.mx -= sp;
        if (S.keys.right) S.mx += sp;
        S.mx = Math.max(215, Math.min(560, S.mx));
        if (S.keys.shift && (S.keys.left || S.keys.right)) S.stam = Math.max(0, S.stam - dt * 2);
      } else if (S.mode === 'travel') {
        S.travel += dt / 3.2;
        if (S.travel >= 1) arrive();
      }
      if (S.mode !== 'done') S.tideMins -= dt * 0.25;
    }
    drawPlay();
    requestAnimationFrame(frame);
  }

  if (scene === 'cover') G.sceneCover(c, {});
  else if (scene === 'climax') G.sceneClimax(c);
  else if (scene === 'gate') G.sceneGate(c);
  else if (scene === 'trophy') G.sceneTrophy(c);
  else {
    addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') S.keys.left = true;
      if (k === 'arrowright' || k === 'd') S.keys.right = true;
      if (k === 'arrowup' || k === 'w') S.mx = Math.min(560, S.mx + 14);
      if (k === 'arrowdown' || k === 's') S.mx = Math.max(215, S.mx - 14);
      if (k === 'shift') S.keys.shift = true;
      if (k === '1') choose('A');
      if (k === '2') choose('B');
      if (k === '3') choose('C');
      if (k === 'r') restart();
      if (k === 'p') S.paused = !S.paused;
      if (k === 'm') S.msg = 'The flats: 12 districts, 48 landmarks, 144 priced routes — red dashed is dissolved.';
    });
    addEventListener('keyup', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') S.keys.left = false;
      if (k === 'arrowright' || k === 'd') S.keys.right = false;
      if (k === 'shift') S.keys.shift = false;
    });
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var x = (e.clientX - rect.left) * 1280 / rect.width;
      var y = (e.clientY - rect.top) * 720 / rect.height;
      var p = G.PANEL;
      if (x >= p.x && x <= p.x + p.w && y >= p.y + 62 && y <= p.y + p.h - 40) {
        var idx = Math.floor((y - p.y - 62) / ((p.h - 102) / 3));
        choose(['A', 'B', 'C'][Math.max(0, Math.min(2, idx))]);
      } else if (x < 640) {
        S.mx = Math.max(215, Math.min(560, x));
      }
    });
    requestAnimationFrame(frame);
  }
})();
