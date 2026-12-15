const { seg, eo, eio, eob, lerp } = kit;
kit.scene('star', {
  init(kit) {
    this.dust = W.dust(kit, 18, 3);
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div>' +
      '<div class="star-far" style="position:absolute;inset:0;opacity:.55">' + W.field('star-lat') + '</div>' +
      '<div class="halo star-halo" style="left:40px;top:320px;width:1000px;height:1000px"></div>' +
      '<svg class="art star-mid" viewBox="0 0 1080 1920"><g transform="translate(540 820)">' + W.mihrab('star-m') + '</g>' + this.dust.markup + '</svg>' +
      '<div class="edge"></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    this.dust.bind(q('.dust'));
    Object.assign(this, { far: q('.star-far'), mid: q('.star-mid'), halo: q('.star-halo'), m: q('.star-m'), fill: q('.star-m-fill'), floor: q('.star-m-floor'),
      lv: qa('.star-m-lv').map((g) => [...g.querySelectorAll('path')]), dots: qa('.star-m-dot') });
  },
  render(t) {
    // A slow push in; the arcade behind moves less than the arch, and that is the depth.
    this.far.style.transform = 'scale(' + lerp(1.0, 1.015, eio(seg(t, 0, 2.4))) + ') translateY(' + lerp(0, -10, seg(t, 0, 2.4)).toFixed(1) + 'px)';
    this.mid.style.transformOrigin = '540px 820px';
    this.mid.style.transform = 'scale(' + lerp(1.0, 1.035, eio(seg(t, 0, 2.4))) + ')';
    // The floor line runs out from the centre, then each arch climbs both sides at once and meets at its point.
    this.floor.style.strokeDashoffset = (1 - eio(seg(t, -0.5, 1.0))).toFixed(4);
    this.lv.forEach((pair, i) => {
      const p = eio(seg(t, -0.3 + i * 0.22, 1.5 + i * 0.22));
      pair.forEach((path) => { path.style.strokeDashoffset = (1 - p).toFixed(4); });
    });
    // Light fills the arch; its corners and its point catch one after another.
    this.fill.style.opacity = eo(seg(t, 1.3, 2.1)).toFixed(3);
    this.dots.forEach((d, i) => { const p = eob(seg(t, 1.35 + i * 0.08, 1.8 + i * 0.08), 1.7); d.setAttribute('r', (9 * p).toFixed(2)); });
    this.m.setAttribute('transform', 'translate(0 ' + lerp(24, 0, eo(seg(t, -0.5, 2.0))).toFixed(2) + ')');
    this.halo.style.opacity = lerp(0.35, 0.9, eo(seg(t, 0.3, 2.2))).toFixed(3);
    this.dust.render(t);
  },
});
