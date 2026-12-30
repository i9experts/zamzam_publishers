const { seg, eo, ei, eio, eob, lerp } = kit;
kit.scene('reveal', {
  init(kit) {
    this.dust = W.dust(kit, 18, 3);
    const o = W.LV[0], rip = [0, 1, 2].map(() => '<path class="reveal-rip" d="' + W.arch(o.w, o.s, o.a, W.FOOT) + '" style="fill:none;stroke:var(--gold);stroke-width:3"/>').join('');
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div>' +
      '<div class="reveal-far" style="position:absolute;inset:0;opacity:.55">' + W.field('reveal-lat') + '</div>' +
      '<div class="halo reveal-halo" style="left:40px;top:320px;width:1000px;height:1000px"></div>' +
      '<svg class="art reveal-mid" viewBox="0 0 1080 1920"><g transform="translate(540 820)">' + rip + W.mihrab('reveal-m') + '</g>' + this.dust.markup + '</svg>' +
      '<div class="edge"></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    this.emb = W.emblem(kit, 'reveal-emb', true);
    q('.edge').before(this.emb);
    this.dust.bind(q('.dust'));
    // The arch opens as the last scene left it: drawn whole.
    qa('.reveal-m path').forEach((e) => { e.style.strokeDashoffset = 0; });
    Object.assign(this, { far: q('.reveal-far'), mid: q('.reveal-mid'), halo: q('.reveal-halo'), m: q('.reveal-m'), fill: q('.reveal-m-fill'),
      lv: qa('.reveal-m-lv'), rips: qa('.reveal-rip'), glint: q('.reveal-emb-glint') });
  },
  render(t) {
    this.far.style.transform = 'scale(' + lerp(1.015, 1.03, seg(t, 0, 2.2)) + ') translateY(' + lerp(-10, -19, seg(t, 0, 2.2)).toFixed(1) + 'px)';
    this.mid.style.transformOrigin = '540px 820px';
    this.mid.style.transform = 'scale(1.035)';
    // The arch opens outward like a doorway, its inner arches leading, and fades as it grows.
    const open = eio(seg(t, 0.12, 1.35));
    this.m.setAttribute('transform', 'scale(' + lerp(1, 2.3, open).toFixed(4) + ')');
    this.m.style.opacity = (1 - eo(seg(t, 0.45, 1.35))).toFixed(3);
    this.lv.forEach((g, i) => g.setAttribute('transform', 'scale(' + lerp(1, 1 + i * 0.16, open).toFixed(4) + ')'));
    this.fill.style.opacity = (1 - eo(seg(t, 0.1, 0.6))).toFixed(3);
    // Ripples of the arch go out from the centre, like water from a well.
    this.rips.forEach((r, i) => { const p = seg(t, 0.3 + i * 0.28, 1.7 + i * 0.28); r.setAttribute('transform', 'scale(' + lerp(0.35, 2.0, eo(p)).toFixed(4) + ')'); r.style.opacity = (p > 0 && p < 1 ? (1 - p) * 0.55 : 0).toFixed(3); });
    // The emblem rises into the centre and settles; then a light passes across it once.
    const s = lerp(0.55, 1, eob(seg(t, 0.22, 1.15), 1.5));
    W.place(this.emb, W.C.cx, W.C.cy, s);
    this.emb.style.opacity = eo(seg(t, 0.18, 0.6)).toFixed(3);
    const g = eio(seg(t, 1.15, 1.95));
    this.glint.style.backgroundPosition = lerp(100, 0, g).toFixed(2) + '% 0';
    this.glint.style.opacity = (g > 0 && g < 1 ? 0.75 : 0);
    this.halo.style.transform = 'scale(' + lerp(1, 1.12, eo(seg(t, 0.2, 1.6))).toFixed(4) + ')';
    this.halo.style.opacity = lerp(0.9, 0.7, seg(t, 0.4, 2.2)).toFixed(3);
    this.dust.render(t + 2.4);
  },
});
