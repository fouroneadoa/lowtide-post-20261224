/* THE SALT LEDGER — the 24 keepers in the world.
   Each keeper stands by their landmark, speaks one true line when Mara
   comes near, and signs the ledger when a task for them is delivered.
   Meeting a keeper restores a little stamina: tea, shade, gossip. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.resetKeepers = function () {
    SL.KEEPERS.forEach(function (k) { k.met = false; k.greetedAt = -999; });
  };

  SL.updateKeepers = function (state) {
    var p = state.player;
    SL.KEEPERS.forEach(function (k) {
      var d = Math.hypot(k.x - p.x, k.y - p.y);
      if (d < 150 && state.minutes - k.greetedAt > 25) {
        k.greetedAt = state.minutes;
        if (!k.met) {
          k.met = true;
          state.stamina = Math.min(100, state.stamina + 6);
          state.keepersMet++;
        }
        SL.toast(state, k.name + ', ' + k.role, SL.keeperWarning(k, state.minutes));
        SL.audio.bell(false);
      }
    });
  };

  SL.keeperAtLandmark = function (landmarkName) {
    var lm = SL.landmarkByName(landmarkName);
    if (!lm) return null;
    var best = null, bestD = 1e9;
    SL.KEEPERS.forEach(function (k) {
      if (k.district !== lm.district) return;
      var d = Math.hypot(k.x - lm.x, k.y - lm.y);
      if (d < bestD) { bestD = d; best = k; }
    });
    return best;
  };

  /* Second lines: what each keeper says when Mara returns with the
     tide higher — warnings that are mechanically true. */
  SL.KEEPER_WARNINGS = {
    'Old Tomas Brine': 'The step floods at 12:40. I have swept it twice already.',
    'Pell Brine': 'Well water turns brackish when the channels fill. Fill up now.',
    'Sister Anselma': 'Late riders pay double. The gate does not haggle with water.',
    'Bram Toll': 'Hear that? The bell sounds lower when the crust is wet.',
    'Keeper Ysolde': 'Low note on the causeway means get off. I mean it, Mara.',
    'Fen Marlow': 'Eels are moving. That means the mud is about to move too.',
    'Dyer Maud': 'Flags fly straighter before a flood. Watch mine.',
    'Kip Ochre': 'Pink mud takes boots, then carts, then pride. In that order.',
    'Boatman Ruel': 'Channel moved again. My pole knows before my eyes do.',
    'Nessa Reed': 'Soup is on. Sit. The tide can wait four minutes.',
    'Kilnmaster Aldo': 'Kiln smoke bends east: flood wind. Finish your round.',
    'Sella Kiln': 'Stacked tiles sing when water is under the yard.',
    'Market Mother Ivo': 'We pack the stalls when the gulls go quiet. Listen.',
    'Gull-boy Tam': 'Gulls stopped screaming. That is never good.',
    'Miller Petter': 'Wheel is turning the wrong way already. Hurry.',
    'Lina Mill': 'Sluice is open. Salt price at the gate just went up.',
    'Pan Keeper Wren': 'White pan is shining wet. Cross on the causeway only.',
    'Old Mirage': 'The mirage house has a boat now. Even it is leaving.',
    'Ferryman Cole': 'Black sand is soup. One crossing left, maybe none.',
    'Ash Widow Rhea': 'I lit the ash bell. Do not make me ring it for you.',
    'Widow Sabel': 'You came back over dissolving roads. Sit by my fire.',
    'Chaplain Noor': 'We face the water together until your last letter lands.',
    'Mere Keeper Ilya': 'The mere is rising to meet you, Mara. Almost there.',
    'Jetty Girl Uma': 'Tie up high. The mere keeps what it catches.'
  };
  SL.keeperWarning = function (keeper, minutesUsed) {
    if (minutesUsed < 180) return keeper.line;
    return SL.KEEPER_WARNINGS[keeper.name] || keeper.line;
  };

  /* Keeper services: what each district's keepers will do for a rider
     who stops — rest, salt, a dry pair of socks, a boat. Priced like
     everything on the flats; nothing is free, some things are kind. */
  SL.KEEPER_SERVICES = {
    brinewick: { name: 'well water and a bench', salt: 0, stamina: 10 },
    saltgate: { name: 'a stamped dry sock', salt: 1, stamina: 6 },
    bellmarsh: { name: 'causeway listening lesson', salt: 0, stamina: 8 },
    ochre: { name: 'a turmeric flag, dyed fresh', salt: 1, stamina: 4 },
    reedhaven: { name: 'soup and a poled channel', salt: 1, stamina: 12 },
    kilnshore: { name: 'warmth by the kiln mouth', salt: 0, stamina: 10 },
    gullmarket: { name: 'rope, gossip and dried fish', salt: 2, stamina: 8 },
    tidemill: { name: 'flour cakes, still warm', salt: 1, stamina: 12 },
    amberpan: { name: 'shade and amber well water', salt: 0, stamina: 9 },
    cinderford: { name: 'a plank and a warning', salt: 1, stamina: 5 },
    lowchapel: { name: 'a candle and a dry pew', salt: 0, stamina: 11 },
    postmere: { name: 'the jetty ledger, read aloud', salt: 0, stamina: 7 }
  };
  SL.keeperService = function (keeper) {
    return SL.KEEPER_SERVICES[keeper.district] || null;
  };
  /* Resting with a keeper: pay the salt, gain the stamina, spend time.
     The tide does not pause for tea. */
  SL.restWithKeeper = function (state, keeper) {
    var svc = SL.keeperService(keeper);
    if (!svc) return false;
    if (state.salt < svc.salt) {
      SL.toast(state, keeper.name,
        'No salt, no ' + svc.name + '. The flats price everything, Mara.');
      return false;
    }
    state.salt -= svc.salt;
    state.stamina = Math.min(100, state.stamina + svc.stamina);
    state.minutes += 6;
    SL.toast(state, keeper.name,
      svc.name + ': +' + svc.stamina + ' stamina, 6 min gone. ' +
      SL.minutesToFloodText(state.minutes) + '.');
    SL.audio.bell(false);
    return true;
  };
  SL.nearestKeeper = function (x, y, maxDist) {
    var best = null, bestD = maxDist || 1e9;
    SL.KEEPERS.forEach(function (k) {
      var d = Math.hypot(k.x - x, k.y - y);
      if (d < bestD) { bestD = d; best = k; }
    });
    return best ? { keeper: best, dist: bestD } : null;
  };

  SL.drawKeepers = function (ctx, state, project) {
    SL.KEEPERS.forEach(function (k) {
      var pt = project(k.x, k.y);
      if (pt[0] < -80 || pt[0] > 1360 || pt[1] < -120 || pt[1] > 840) return;
      SL.draw.keeper(ctx, pt[0], pt[1], 74, k.hue, 'welcome');
      if (Math.hypot(k.x - state.player.x, k.y - state.player.y) < 340) {
        ctx.font = '800 13px Georgia, serif';
        var tw = ctx.measureText(k.name).width + 16;
        ctx.fillStyle = 'rgba(255,248,230,0.94)';
        SL.draw.rr(ctx, pt[0] - tw / 2, pt[1] - 108, tw, 22, 8); ctx.fill();
        SL.draw.text(ctx, k.name, pt[0], pt[1] - 96, 13, '#5f3c1f', 'center', '800');
      }
    });
  };
})();
