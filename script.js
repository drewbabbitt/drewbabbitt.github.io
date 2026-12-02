/* Drew B.-IT shared behavior: mobile nav, footer year, valley scene, click to load live previews. */
(function () {
  'use strict';

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Mobile nav */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  /* Valley scene: almond rows, the Modesto water tower, circuit traces. Drawn on a 1600 x 600 canvas, cropped by the viewBox. */
  function scene(el) {
    var seed = 7;
    function rnd() { seed = seed * 16807 % 2147483647; return (seed - 1) / 2147483646; }
    var W = 1600, VY = 392, out = [];
    out.push('<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient></defs>');
    out.push('<rect width="1600" height="600" fill="url(#sky)"/>');
    out.push('<circle cx="430" cy="190" r="64" fill="var(--sun)" opacity=".9"/>');
    out.push('<path d="M520 150q8-7 16 0q8-7 16 0M575 122q6-5 12 0q6-5 12 0" fill="none" stroke="var(--soft)" stroke-width="3" stroke-linecap="round"/>');
    out.push('<path d="M0 360Q180 318 360 344T760 336T1160 330T1600 342V600H0Z" fill="var(--hill)"/>');
    out.push('<path d="M0 384Q260 360 520 376T1060 370T1600 378V600H0Z" fill="var(--hill2)"/>');

    /* rows recede toward a vanishing line at VY */
    var rows = [398, 404, 413, 426, 445, 472, 510, 562];
    function band(i) {
      var y0 = rows[i] - 2, y1 = i + 1 < rows.length ? rows[i + 1] - 2 : 600;
      return '<rect x="0" y="' + y0 + '" width="1600" height="' + (y1 - y0) + '" fill="var(' + (i % 2 ? '--field2' : '--field') + ')"/>';
    }
    function tree(x, y, s) {
      var g = '<g>';
      g += '<ellipse cx="' + (x + 8 * s) + '" cy="' + y + '" rx="' + (36 * s) + '" ry="' + (5 * s) + '" fill="var(--field2)" opacity=".8"/>';
      g += '<path d="M' + x + ' ' + y + 'v' + (-20 * s) + 'l' + (-14 * s) + ' ' + (-14 * s) + 'M' + x + ' ' + (y - 20 * s) + 'l' + (13 * s) + ' ' + (-16 * s) + '" stroke="var(--trunk)" stroke-width="' + Math.max(1.2, 4.5 * s) + '" fill="none" stroke-linecap="round"/>';
      var blobs = [[-28, -36, 15, '--bloom3'], [27, -37, 15, '--bloom3'], [-14, -46, 18, '--bloom2'], [13, -48, 19, '--bloom2'], [0, -40, 19, '--bloom1'], [-27, -46, 12, '--bloom1'], [25, -50, 12, '--bloom1'], [1, -57, 14, '--bloom1']];
      blobs.forEach(function (b) {
        var j = (rnd() - .5) * 5;
        g += '<circle cx="' + (x + (b[0] + j) * s) + '" cy="' + (y + (b[1] + j * .6) * s) + '" r="' + (b[2] * s) + '" fill="var(' + b[3] + ')"/>';
      });
      return g + '</g>';
    }
    function treeRow(i) {
      var y = rows[i], s = Math.max(.12, (y - VY) / 170), gap = 66 * s + 8, r = '';
      for (var x = -40 + (i % 2) * gap / 2; x < W + 60; x += gap) r += tree(x + (rnd() - .5) * 6 * s, y, s);
      return r;
    }
    var i;
    for (i = 0; i < 4; i++) out.push(band(i));
    for (i = 0; i < 4; i++) out.push(treeRow(i));

    /* water tower */
    var t = '<g>';
    t += '<path d="M1068 452L1088 300M1152 452L1132 300M1092 452L1100 300M1128 452L1120 300" stroke="var(--tower-dk)" stroke-width="5" stroke-linecap="round"/>';
    t += '<path d="M1074 416L1146 380M1146 416L1074 380M1080 376L1140 344M1140 376L1080 344" stroke="var(--tower-dk)" stroke-width="2.5"/>';
    t += '<path d="M1072 300H1148" stroke="var(--tower-dk)" stroke-width="5"/>';
    t += '<path d="M1060 236H1160V286Q1110 312 1060 286Z" fill="var(--tower)"/>';
    t += '<path d="M1128 236H1160V286Q1146 294 1128 298Z" fill="var(--tower-dk)" opacity=".55"/>';
    t += '<path d="M1056 238Q1110 178 1164 238Z" fill="var(--tower-roof)"/>';
    t += '<path d="M1110 190V170" stroke="var(--tower-roof)" stroke-width="4"/><circle cx="1110" cy="168" r="4" fill="var(--tower-roof)"/>';
    t += '<path d="M1058 292H1162" stroke="var(--tower-dk)" stroke-width="3"/>';
    t += '<text x="1108" y="270" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="17" letter-spacing="1" fill="#0F2B46">MODESTO</text>';
    t += '</g>';
    out.push(t);

    /* circuit traces leaving the tower, like the badge */
    var traces = ['M1160 252H1250L1290 212H1400', 'M1160 272H1300L1340 312H1470', 'M1110 166V152L1134 128H1250', 'M1060 260H990L950 220H880'];
    var ends = [[1400, 212], [1470, 312], [1250, 128], [880, 220]];
    traces.forEach(function (d) { out.push('<path d="' + d + '" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linejoin="round"/>'); });
    out.push('<path class="pulse" d="' + traces[0] + '" fill="none" stroke="#FFF3E6" stroke-width="4" stroke-linecap="round"/>');
    out.push('<path class="pulse" style="animation-delay:-2.5s" d="' + traces[2] + '" fill="none" stroke="#FFF3E6" stroke-width="4" stroke-linecap="round"/>');
    ends.forEach(function (p) { out.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="var(--sky2)" stroke="var(--orange)" stroke-width="4"/>'); });

    for (i = 4; i < rows.length; i++) out.push(band(i));
    for (i = 4; i < rows.length; i++) out.push(treeRow(i));

    var short = el.classList.contains('scene--short');
    el.innerHTML = '<svg viewBox="' + (short ? '0 170 1600 430' : '0 110 1600 490') + '" preserveAspectRatio="' + (short ? 'xMidYMin' : 'xMidYMax') + ' slice" role="img" aria-label="Almond orchard rows under the Modesto water tower, wired with circuit traces">' + out.join('') + '</svg>';
  }
  document.querySelectorAll('.scene').forEach(scene);

  /* Live previews: the poster button swaps in an iframe; at most two run at once. */
  var live = [];
  function stop(frame) {
    var f = frame.querySelector('iframe');
    if (f) f.remove();
    frame.classList.remove('is-live');
    live.splice(live.indexOf(frame), 1);
  }
  document.querySelectorAll('.frame[data-src]').forEach(function (frame) {
    var poster = frame.querySelector('.poster');
    if (!poster) return;
    poster.addEventListener('click', function () {
      if (live.length >= 2) stop(live[0]);
      var f = document.createElement('iframe');
      f.src = frame.getAttribute('data-src');
      f.title = frame.getAttribute('data-title') || 'Live site preview';
      f.loading = 'lazy';
      f.setAttribute('tabindex', '-1');
      frame.querySelector('.frame__view').appendChild(f);
      frame.classList.add('is-live');
      live.push(frame);
    });
  });
})();
