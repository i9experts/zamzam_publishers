const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const URL_TXT='zamzampublishers.com.pk';
function pop(el,t,t0,d=.45,o=1.6){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); return p;}

window.renderAt=async function(t){
  const L=T;
  // S1 Alhamdulillah
  const on1=t<L.s2+0.3; show($('.s1'),on1);
  if(on1){
    const a=eo(seg(t,0.05,0.9)); const h=$('.hamd'); h.style.opacity=a; h.style.filter='blur('+((1-a)*14).toFixed(1)+'px)'; h.style.transform='scale('+lerp(1.25,1,a).toFixed(3)+')';
    const e=eo(seg(t,0.6,1.1)); $('.hamd-en').style.opacity=e; $('.hamd-en').style.letterSpacing=lerp(20,8,e)+'px';
    const m=eob(seg(t,0.2,0.8),1.5); $('.emb').style.opacity=clamp01(seg(t,0.2,0.4)); $('.emb').style.transform='scale('+m.toFixed(3)+')';
    $('.s1 .glow').style.transform='scale('+(1+0.1*Math.sin(t*2.5)).toFixed(3)+')';
    $('.s1 .arc').style.transform='translateY('+(-t*10).toFixed(1)+'px)';
    const out=eio(seg(t,L.s2-0.2,L.s2+0.3)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+out*0.25)+')';
  }
  // S2 Headline + laptop
  const on2=t>=L.s2-0.2&&t<L.s3+0.3; show($('.s2'),on2);
  if(on2){
    const u=t-L.s2; $('.s2').style.opacity=eo(seg(u,-0.2,0.25));
    const lp=pop($('.live'),t,L.s2+0.1,0.5,1.8); $('.live').style.transform='translateX(-50%) scale('+lp.toFixed(3)+')';
    $$('.h2 .w').forEach((w,i)=>{const t0=L.s2+0.25+i*0.22+(i>=3?0.25:0); const p=eob(seg(t,t0,t0+0.45),1.3);
      w.style.display='inline-block'; w.style.opacity=clamp01(seg(t,t0,t0+0.2)); w.style.transform='translateY('+((1-p)*50).toFixed(1)+'px)';});
    const lap=eo(seg(u,0.2,1.1)); $('.lap').style.transform='translateY('+lerp(520,0,lap).toFixed(1)+'px) rotateX('+lerp(30,0,lap).toFixed(1)+'deg)';
    $('.s2 .arc').style.transform='translateY('+(-u*12).toFixed(1)+'px)';
    const out=eio(seg(t,L.s3-0.25,L.s3+0.3)); $('.s2 .lap').style.transform+=' scale('+(1+out*0.5)+')'; $('.s2').style.opacity*= (1-out);
  }
  // S3 phone
  const on3=t>=L.s3-0.3&&t<L.s4+0.3; show($('.s3'),on3);
  if(on3){
    const u=t-L.s3; $('.s3').style.opacity=eo(seg(u,-0.3,0.2))*(1-eio(seg(t,L.s4-0.25,L.s4+0.3)));
    const ph=eob(seg(u,-0.1,0.7),1.2); $('.phone').style.transform='translateY('+lerp(700,0,ph).toFixed(1)+'px) rotate('+lerp(8,0,ph).toFixed(2)+'deg)';
    const sy=lerp(0,1060,eio(seg(t,L.c1+0.3,L.c3-0.1)));
    $('.pscr img').style.transform='translateY('+(-sy).toFixed(1)+'px)';
    const cap=eo(seg(u,0.1,0.6)); $('.cap3').style.opacity=cap; $('.cap3').style.transform='translateY('+((1-cap)*-40)+'px)';
    [[$('.c1'),L.c1,L.c2],[$('.c2'),L.c2,L.c3],[$('.c3'),L.c3,99]].forEach(([c,a,b],i)=>{
      const pin=eob(seg(t,a,a+0.45),1.4), po=eio(seg(t,b-0.15,b+0.2));
      c.style.top='1080px'; c.style.left='50%';
      c.style.opacity=clamp01(seg(t,a,a+0.15))*(1-po);
      c.style.transform='translateX(-50%) translateX('+(lerp(i%2?-700:700,0,pin)).toFixed(1)+'px) translateY('+(-po*60).toFixed(1)+'px)';
    });
    // tap on "Add to cart"
    const tp=seg(t,L.tap,L.tap+0.6); const tap=$('.tap'); tap.style.left=(283-45)+'px'; tap.style.top=(531-45)+'px';
    tap.style.opacity=(tp>0&&tp<1)?(1-tp):0; tap.style.transform='scale('+lerp(0.3,1.6,eo(tp)).toFixed(3)+')';
  }
  // S4 delivery
  const on4=t>=L.s4-0.3&&t<L.s5+0.3; show($('.s4'),on4);
  if(on4){
    const u=t-L.s4; const wi=eio(seg(u,-0.3,0.25)); $('.s4').style.clipPath='circle('+(wi*95).toFixed(2)+'% at 50% 55%)';
    const h=eo(seg(u,0.1,0.6)); $('.dl-h').style.opacity=h; $('.dl-h').style.transform='translateY('+((1-h)*40)+'px)';
    const sp=$('.dl-h span'); const s2=eo(seg(t,L.s4+1.2,L.s4+1.7)); sp.style.opacity=s2;
    const bx=eob(seg(u,0.3,0.9),1.6); $('.box').style.opacity=clamp01(seg(u,0.3,0.45));
    const drive=eio(seg(u,1.0,3.0));
    // move box along route
    const path=document.getElementById('rt'); const len=path.getTotalLength(); const pt=path.getPointAtLength(len*lerp(0.05,0.86,drive));
    $('.box').style.left=(pt.x-180+ (1-drive)*140).toFixed(1)+'px'; $('.box').style.top=(500+pt.y-300).toFixed(1)+'px';
    $('.box').style.transform='scale('+(bx*lerp(1,0.6,drive)).toFixed(3)+') rotate('+(Math.sin(u*9)*2*(drive>0&&drive<1?1:0)).toFixed(2)+'deg)';
    path.style.strokeDashoffset=(-u*40).toFixed(1);
    const pn=eob(seg(u,0.5,1.0),1.8); $('.pin').style.opacity=clamp01(seg(u,0.5,0.6)); $('.pin').style.transform='translateY('+((1-pn)*-80)+'px)';
    const am=eob(seg(t,L.amt,L.amt+0.5),1.6); $('.amt').style.opacity=clamp01(seg(t,L.amt,L.amt+0.15)); $('.amt').style.transform='translateX(-50%) scale('+am.toFixed(3)+')';
  }
  // S5 CTA
  const on5=t>=L.s5-0.3&&t<L.out+0.1; show($('.s5'),on5);
  if(on5){
    const u=t-L.s5; const wi=eio(seg(u,-0.3,0.25)); $('.s5').style.clipPath='inset('+((1-wi)*50)+'% 0 '+((1-wi)*50)+'% 0)';
    $('.cta-k').style.opacity=eo(seg(u,0.1,0.5));
    const b=eob(seg(u,0.1,0.6),1.3); $('.bar').style.transform='scale('+b.toFixed(3)+')';
    const n=Math.round(URL_TXT.length*seg(t,L.url0,L.url1)); $('.ut').textContent=URL_TXT.slice(0,n);
    $('.caret').style.opacity=(Math.floor(t*3)%2||n<URL_TXT.length)?1:0;
    const sh=eob(seg(t,L.url1-0.2,L.url1+0.3),1.6); $('.shop').style.opacity=clamp01(seg(t,L.url1-0.2,L.url1)); $('.shop').style.transform='translateX(-50%) scale('+sh.toFixed(3)+')';
    const p=eo(seg(u,0.5,1.0)); $('.ph').style.opacity=p; $('.ph').style.transform='translateY('+((1-p)*30)+'px)';
    const ur=eo(seg(u,0.9,1.4)); $('.ur').style.opacity=ur; $('.pw').style.opacity=eo(seg(u,1.2,1.6));
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.25));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
};
