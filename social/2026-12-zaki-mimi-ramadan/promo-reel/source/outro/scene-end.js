const { seg, eo, eio, lerp } = kit;
kit.scene('end', {
  init(kit) {
    this.dust = W.dust(kit, 18, 3);
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div>' +
      '<div class="end-far" style="position:absolute;inset:0;opacity:.55">' + W.field('end-lat') + '</div>' +
      '<div class="halo end-halo" style="left:40px;top:320px;width:1000px;height:1000px"></div>' +
      '<svg class="art end-mid" viewBox="0 0 1080 1920">' + this.dust.markup + '</svg>' +
      '<div class="words end-words" style="left:60px;top:1000px;width:960px">' +
        '<h2 class="line name end-name">Zam Zam Publishers</h2>' +
        '<p class="tag end-tag">Islamic books since 1992</p>' +
        '<svg class="end-rule" width="420" height="40" viewBox="-210 -20 420 40" style="overflow:visible;margin:8px 0"><path class="end-l" d="M-30 0H-200" style="stroke:var(--gold);stroke-width:2.5"/><path class="end-r" d="M30 0H200" style="stroke:var(--gold);stroke-width:2.5"/><g class="end-st"><path d="M0 -11L11 0L0 11L-11 0Z" style="fill:var(--accent)"/></g></svg>' +
        '<p class="url end-url">zamzampublishers.com.pk</p>' +
      '</div><div class="edge"></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.emb = W.emblem(kit, 'end-emb', false);
    q('.end-words').before(this.emb);
    this.dust.bind(q('.dust'));
    Object.assign(this, { far: q('.end-far'), halo: q('.end-halo'), l: q('.end-l'), r: q('.end-r'), st: q('.end-st'),
      name: W.words(q('.end-name')), tag: W.words(q('.end-tag')), url: q('.end-url'), rule: q('.end-rule') });
  },
  render(t) {
    this.far.style.transform = 'scale(' + lerp(1.03, 1.05, seg(t, 0, 3.4)) + ') translateY(' + lerp(-19, -34, seg(t, 0, 3.4)).toFixed(1) + 'px)';
    // The emblem opens where the reveal left it, then lifts to make room for the name, and breathes while it holds.
    const up = eio(seg(t, 0, 0.9)), y = lerp(W.C.cy, 690, up), br = 1 + 0.01 * Math.sin(Math.max(0, t - 0.9) * 2 * Math.PI / 3);
    W.place(this.emb, W.C.cx, y, lerp(1, 0.86, up) * br);
    this.halo.style.transform = 'translateY(' + (y - W.C.cy).toFixed(1) + 'px) scale(' + lerp(1.12, 1.0, up).toFixed(4) + ')';
    this.halo.style.opacity = '0.7';
    // The words rise in, one after another, from the same direction.
    W.rise(this.name, t, 0.5, eo);
    W.rise(this.tag, t, 0.95, eo);
    const ru = eio(seg(t, 1.2, 1.8));
    this.l.style.transform = this.r.style.transform = 'scaleX(' + ru.toFixed(4) + ')';
    this.l.style.transformOrigin = '-30px 0px'; this.r.style.transformOrigin = '30px 0px';
    this.st.setAttribute('transform', 'scale(' + eo(seg(t, 1.15, 1.6)).toFixed(4) + ')');
    const u = eo(seg(t, 1.45, 2.0));
    this.url.style.opacity = u.toFixed(3);
    this.url.style.transform = 'translateY(' + ((1 - u) * 30).toFixed(1) + 'px)';
    this.dust.render(t + 4.6);
  },
});
