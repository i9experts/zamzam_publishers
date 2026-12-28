// Zam Zam outro: one world, a deep-green field of small pointed arches. Scenes stage these; none redraws one.
window.W = {
  // Where the emblem lives, so every scene opens it in the same framing.
  C: { cx: 540, cy: 820 },
  // Half of a pointed arch, from the foot (y = b) up the side to the springline (s), then curving to the apex (a). side -1 left, 1 right.
  half(w, s, a, b, side) {
    const x = side * w;
    return 'M' + x + ' ' + b + 'V' + s + 'C' + x + ' ' + (s - (s - a) * 0.55).toFixed(1) + ' ' + (side * w * 0.42).toFixed(1) + ' ' + (a + (s - a) * 0.12).toFixed(1) + ' 0 ' + a;
  },
  // The whole arch as one closed outline.
  arch(w, s, a, b) {
    return 'M' + (-w) + ' ' + b + 'V' + s + 'C' + (-w) + ' ' + (s - (s - a) * 0.55).toFixed(1) + ' ' + (-w * 0.42).toFixed(1) + ' ' + (a + (s - a) * 0.12).toFixed(1) + ' 0 ' + a +
      'C' + (w * 0.42).toFixed(1) + ' ' + (a + (s - a) * 0.12).toFixed(1) + ' ' + w + ' ' + (s - (s - a) * 0.55).toFixed(1) + ' ' + w + ' ' + s + 'V' + b + 'Z';
  },
  // The background: an arcade of small arches, one pattern tile paints the whole field.
  lattice(id) {
    const tw = 120, th = 170, st = 'fill:none;stroke:var(--lat);stroke-width:2';
    return '<defs><pattern id="' + id + '" width="' + tw + '" height="' + th + '" patternUnits="userSpaceOnUse">' +
      '<g transform="translate(60 0)"><path d="' + W.arch(40, 70, 18, 150) + '" style="' + st + '"/><path d="' + W.arch(26, 78, 40, 150) + '" style="' + st + ';opacity:.5"/></g>' +
      '<path d="M0 150H120M0 162H120" style="' + st + ';opacity:.7"/></pattern></defs>';
  },
  // The field itself, oversized so a slow push never shows an edge.
  field(id) {
    return '<svg class="art" viewBox="0 0 1080 1920">' + W.lattice(id) +
      '<rect x="-400" y="-400" width="1880" height="2720" fill="url(#' + id + ')"/></svg>';
  },
  // The three nested arches the emblem is revealed from, at rest, centred on 0,0.
  LV: [{ w: 340, s: -110, a: -520 }, { w: 292, s: -96, a: -450 }, { w: 244, s: -82, a: -380 }],
  FOOT: 440,
  mihrab(cls) {
    const b = W.FOOT, o = W.LV[0];
    let s = '<g class="' + cls + '">' +
      '<path class="' + cls + '-fill" d="' + W.arch(o.w, o.s, o.a, b) + '" style="fill:color-mix(in srgb, var(--main) 34%, transparent)"/>';
    W.LV.forEach((l, i) => {
      const sw = i === 0 ? 6 : i === 1 ? 3 : 2, col = i === 0 ? 'var(--accent)' : 'var(--gold)';
      s += '<g class="' + cls + '-lv">' + [-1, 1].map((d) => '<path d="' + W.half(l.w, l.s, l.a, b, d) + '" pathLength="1" style="fill:none;stroke:' + col + ';stroke-width:' + sw + ';stroke-dasharray:1;stroke-linecap:round"/>').join('') + '</g>';
    });
    s += '<path class="' + cls + '-floor" d="M-420 ' + b + 'H420" pathLength="1" style="fill:none;stroke:var(--gold);stroke-width:3;stroke-dasharray:1;stroke-linecap:round"/>';
    [[-o.w, o.s], [o.w, o.s], [0, o.a], [-o.w, b], [o.w, b]].forEach((p) => { s += '<circle class="' + cls + '-dot" cx="' + p[0] + '" cy="' + p[1] + '" r="9" style="fill:var(--accent)"/>'; });
    return s + '</g>';
  },
  // Fine gold motes rising through the light. Each has its own seed, so any frame comes from t alone.
  dust(kit, n, seed) {
    const r = kit.rng(seed), list = Array.from({ length: n }, () => ({ at: r() * 7, x: 160 + r() * 760, y: 1100 + r() * 400, up: 500 + r() * 500, sw: 10 + r() * 24, s: 1.6 + r() * 3.2, f: 0.4 + r() * 0.6 }));
    return {
      markup: '<g class="dust">' + list.map(() => '<circle style="fill:var(--accent)"/>').join('') + '</g>',
      bind(g) { list.forEach((p, i) => { p.el = g.children[i]; }); },
      render(t) {
        for (const p of list) {
          const q = (((t + p.at) / 7) % 1 + 1) % 1;
          p.el.setAttribute('cx', (p.x + p.sw * Math.sin((t + p.at) * p.f * 2)).toFixed(1));
          p.el.setAttribute('cy', (p.y - p.up * q).toFixed(1));
          p.el.setAttribute('r', p.s.toFixed(1));
          p.el.style.opacity = (Math.sin(q * Math.PI) * 0.55).toFixed(3);
        }
      },
    };
  },
  // The real emblem, as an image, in a box centred on its own middle, with a glint masked to its shape.
  emblem(kit, cls, glint) {
    const url = kit.assets.url('emblem.svg');
    const box = kit.el('div', { class: 'emb-box ' + cls }, [kit.el('img', { attrs: { src: url, alt: 'Zam Zam Publishers' } })]);
    if (glint) box.append(kit.el('div', { class: 'emb-glint ' + cls + '-glint', style: 'mask:url(' + url + ') center/contain no-repeat;-webkit-mask:url(' + url + ') center/contain no-repeat' }));
    return box;
  },
  // Place the emblem box: centre x, y and scale.
  place(box, x, y, s) { box.style.transform = 'translate(' + (x - 540).toFixed(2) + 'px,' + (y - 820).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')'; },
  // Split a line into words once, in init, so it can rise word by word.
  words(el) {
    const ws = el.textContent.split(' ');
    el.textContent = '';
    return ws.map((w, i) => { const s = document.createElement('span'); s.className = 'w-rise'; s.textContent = w + (i < ws.length - 1 ? ' ' : ''); el.append(s); return s; });
  },
  rise(spans, t, t0, ease) {
    spans.forEach((s, i) => { const p = ease(Math.min(1, Math.max(0, (t - t0 - i * 0.11) / 0.55))); s.style.opacity = p; s.style.transform = 'translateY(' + ((1 - p) * 30).toFixed(1) + 'px)'; });
  },
};
