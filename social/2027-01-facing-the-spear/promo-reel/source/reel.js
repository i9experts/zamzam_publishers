const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
function rise(el,t,t0,d=.5,dy=30,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform=extra+' translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
function bloom(el,t,t0,d=.6,from=1.3,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.filter='blur('+((1-p)*12).toFixed(1)+'px)'; el.style.transform=extra+' scale('+lerp(from,1,p).toFixed(3)+')'; return p;}
function slam(el,t,t0,from=2.2,extra=''){const p=seg(t,t0,t0+0.28); const s=lerp(from,1,eo(p)); const u=t-t0-0.28; const sh=u>0?Math.exp(-u*9)*Math.sin(u*70)*6:0;
  el.style.opacity=clamp01(p*3); el.style.transform=extra+' translate('+sh.toFixed(1)+'px,'+(sh*0.5).toFixed(1)+'px) scale('+s.toFixed(3)+')'; el.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)'; return p;}
function words(sel,t,ts,dy=60){$$(sel).forEach((s,i)=>{const a=ts[i];const p=eob(seg(t,a-0.08,a+0.3),1.7); s.style.opacity=clamp01(seg(t,a-0.08,a+0.06)); s.style.transform='translateY('+((1-p)*dy).toFixed(1)+'px) scale('+lerp(0.5,1,clamp01(p)).toFixed(3)+')';});}
const DU=[];(function(){let a=7;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.dust');
 for(let i=0;i<14;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=10+r()*20;s.setAttribute('width',z);s.setAttribute('height',z);s.innerHTML='<use href="#spk"/>';box.appendChild(s);DU.push({e:s,x:r()*690,y:r()*1250,v:6+r()*12,ph:r()*6.28});}})();

window.renderAt=async function(t){
  const L=T;
  DU.forEach(o=>{const y=((o.y-t*o.v)%1300+1300)%1300-20, k=0.3+0.7*Math.abs(Math.sin(t*1.5+o.ph)); o.e.style.transform='translate('+(o.x+Math.sin(t*0.6+o.ph)*12).toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(t*25).toFixed(0)+'deg) scale('+(0.4+0.6*k).toFixed(2)+')'; o.e.style.opacity=(0.7*k).toFixed(2);});
  show($('.dust'),t<L.out+0.3); show($('.fx'),t<L.out+0.3);

  // S1 night road + thief
  const on1=t<L.what+0.3; show($('.s1'),on1);
  if(on1){ const kb=seg(t,0,L.what); $('.scn').style.transform='translate('+lerp(0,-140,kb).toFixed(1)+'px,'+lerp(0,-40,kb).toFixed(1)+'px) scale('+lerp(1,1.15,kb).toFixed(3)+')';
    $('.moon').style.opacity=eo(seg(t,0,1)); $('.moon').style.transform='translateY('+lerp(40,0,eo(seg(t,0,2))).toFixed(1)+'px)';
    bloom($('.c1'),t,L.lonely-0.2,0.7,1.2); bloom($('.c2'),t,L.pious-0.15,0.6,1.2);
    const cOut=eio(seg(t,L.armed-0.3,L.armed)); $('.c1').style.opacity=1-cOut; $('.c2').style.opacity=clamp01(seg(t,L.pious-0.15,L.pious+0.3))*(1-cOut);
    const sp=seg(t,L.armed-0.35,L.armed+0.1); $('.spear').style.opacity=clamp01(sp*3);
    const sh=t>L.thief?Math.exp(-(t-L.thief)*6)*Math.sin((t-L.thief)*60)*8:0;
    $('.spear').style.transform='translate('+(lerp(300,0,eo(sp))+sh).toFixed(1)+'px,'+lerp(500,0,eo(sp)).toFixed(1)+'px) rotate('+(lerp(25,-4,eo(sp))+Math.sin(t*3)*1.5).toFixed(2)+'deg)';
    $('.red').style.opacity=(clamp01(seg(t,L.armed,L.armed+0.4))*(0.75+0.25*Math.sin(t*9))).toFixed(3);
    slam($('.d0'),t,L.armed-0.08,2.4); slam($('.d1'),t,L.thief-0.05,2.6);
    if(t>L.life){const z=eo(seg(t,L.life,L.life+0.3)); $('.danger').style.transform='scale('+(1+0.06*z).toFixed(3)+') rotate('+(-3*z).toFixed(2)+'deg)';}
    const out=eio(seg(t,L.what-0.25,L.what+0.15)); $('.s1').style.opacity=1-out; $('.s1').style.filter='blur('+(out*12).toFixed(1)+'px)';
  }
  // S2 question
  const on2=t>=L.what-0.25&&t<L.abu+0.3; show($('.s2'),on2);
  if(on2){ words('.qw span',t,[L.what,L.what+0.18,L.what+0.36,L.do]);
    slam($('.bigq'),t,L.do+0.15,2.8); if(t>L.do+0.45){$('.bigq').style.transform='rotate('+(Math.sin((t-L.do)*7)*6).toFixed(2)+'deg) scale('+(1+0.05*Math.sin((t-L.do)*5)).toFixed(3)+')';}
    const out=eio(seg(t,L.abu-0.25,L.abu+0.15)); $('.s2').style.opacity=1-out; $('.s2').style.transform='scale('+(1+0.3*out).toFixed(3)+')';
  }
  // S3 Abu Mi'laq, one thing, to pray
  const on3=t>=L.abu-0.25&&t<L.four+0.2; show($('.s3'),on3);
  if(on3){ $('.scn3').style.transform='translateX('+lerp(0,-60,seg(t,L.abu,L.four)).toFixed(1)+'px)';
    const np=seg(t,L.abu-0.2,L.abu+0.3); $('.name').style.opacity=clamp01(np*3); $('.name').style.clipPath='inset(0 '+((1-eo(np))*50).toFixed(1)+'% 0 '+((1-eo(np))*50).toFixed(1)+'%)';
    rise($('.ask'),t,L.asked-0.1,0.4,30); slam($('.one b'),t,L.one-0.1,3); rise($('.one span'),t,L.one+0.2,0.4,20);
    bloom($('.pray'),t,L.to-0.15,0.5,1.8); $('.pray').style.letterSpacing=lerp(30,4,eo(seg(t,L.to-0.15,L.to+0.5))).toFixed(1)+'px';
    const out=eio(seg(t,L.four-0.25,L.four+0.15)); $('.s3').style.opacity=1-out; $('.s3').style.transform='translateY('+(-300*out).toFixed(1)+'px)';
  }
  // S4 four rak'ahs + du'a
  const on4=t>=L.four-0.25&&t<L.allah+0.2; show($('.s4'),on4);
  if(on4){ const ip=eo(seg(t,L.four-0.25,L.four+0.15)); $('.s4').style.transform='translateY('+(300*(1-ip)).toFixed(1)+'px)';
    slam($('.rk b'),t,L.four-0.05,2.6); rise($('.rk span'),t,L.rakahs,0.4,30);
    rise($('.hf'),t,L.heartfelt-0.1,0.45,30);
    const dp=seg(t,L.dua-0.2,L.dua+0.4); $('.duab').style.opacity=clamp01(dp*3); $('.duab').style.transform='perspective(900px) rotateX('+lerp(60,0,eo(dp)).toFixed(1)+'deg) scale('+(lerp(0.8,1,eob(dp,1.3))+0.015*Math.sin(t*3)).toFixed(3)+')';
    $('.duab').style.boxShadow='0 0 0 6px rgba(255,213,79,.5),0 0 '+(30+20*Math.sin(t*4)).toFixed(0)+'px rgba(255,213,79,.5),0 20px 50px rgba(0,0,0,.5)';
    slam($('.e0'),t,L.oh-0.05,2.2); slam($('.e1'),t,L.help-0.05,2.4);
    const hp=seg(t,L.help,L.help+0.5); $('.hands').style.opacity=clamp01(hp*2)*0.9; $('.hands').style.transform='translateY('+((1-eo(hp))*60+Math.sin(t*4)*4).toFixed(1)+'px)';
    const out=eio(seg(t,L.allah-0.3,L.allah+0.1)); $('.s4').style.opacity=1-out;
  }
  // S5 help from the heavens
  const on5=t>=L.allah-0.3&&t<L.facing+0.2; show($('.s5'),on5);
  if(on5){ const fl=seg(t,L.allah-0.3,L.allah+0.5); $('.flash').style.opacity=(0.6*(fl<0.3?fl/0.3:1-(fl-0.3)/0.7)).toFixed(3);
    const bp=eo(seg(t,L.allah-0.1,L.heavens+0.3)); $('.beam').style.transform='scaleY('+lerp(0.2,1,bp).toFixed(3)+') rotate('+(Math.sin(t*1.2)*2).toFixed(2)+'deg)'; $('.b2').style.transform='scaleY('+lerp(0.2,1,bp).toFixed(3)+') rotate('+(-Math.sin(t*1.1)*3).toFixed(2)+'deg)';
    $('.beam').style.opacity=(0.75+0.25*Math.sin(t*5)).toFixed(3);
    $('.scn5').style.transform='scale('+lerp(1.1,1,eo(seg(t,L.allah-0.3,L.facing))).toFixed(3)+')';
    slam($('.h5 .w0'),t,L.allah-0.05,2.4); words('.h5 .w1',t,[L.sent],50); bloom($('.h5b'),t,L.heavens-0.25,0.6,1.4);
    const out=eio(seg(t,L.facing-0.3,L.facing+0.1)); $('.s5').style.opacity=(eio(seg(t,L.allah-0.3,L.allah+0.2))*(1-out)).toFixed(3);
  }
  // S6 title reveal
  const on6=t>=L.facing-0.3&&t<L.teach+0.2; show($('.s6'),on6);
  if(on6){ $('.s6 .rays').style.transform='rotate('+(t*8).toFixed(1)+'deg)'; $('.s6').style.opacity=eo(seg(t,L.facing-0.3,L.facing));
    const bp=seg(t,L.facing-0.2,L.facing+0.5); const fl=Math.sin(t*1.8)*8;
    $('.bk').style.opacity=clamp01(bp*3); $('.bk').style.transform='translateY('+(lerp(800,0,eob(bp,1.15))+fl).toFixed(1)+'px) rotate('+(lerp(-14,0,eo(bp))+Math.sin(t*1.3)*1).toFixed(2)+'deg)';
    $('.bk .shine').style.backgroundPosition=lerp(120,-30,eio(seg(t,L.spear+0.2,L.spear+1.2)))+'% 0';
    slam($('.l0'),t,L.facing-0.05,2.3); slam($('.l1'),t,L.facing+0.25,2.3); slam($('.l2'),t,L.spear-0.05,2.6);
    popS($('.tru'),t,L.true-0.1,0.45,2,'translateX(-50%)');
    const bd=seg(t,L.dolphin-0.2,L.dolphin+0.35); $('.badge').style.opacity=clamp01(bd*3); $('.badge').style.transform='rotate('+(lerp(-180,0,eo(bd))+Math.sin(t*2)*3).toFixed(1)+'deg) scale('+Math.max(0,eob(bd,1.6)).toFixed(3)+')';
    rise($('.by'),t,L.moulana-0.1,0.45,30);
    const out=eio(seg(t,L.teach-0.3,L.teach+0.1)); $('.s6').style.transform='translateX('+(-720*out).toFixed(1)+'px)';
  }
  // S7 teach children
  const on7=t>=L.teach-0.3&&t<L.order+0.2; show($('.s7'),on7);
  if(on7){ const ip=eo(seg(t,L.teach-0.3,L.teach+0.1)); $('.s7').style.transform='translateX('+(720*(1-ip)).toFixed(1)+'px)';
    words('.tc',t,[L.teach],40);
    const fp=eob(seg(t,L.children-0.2,L.children+0.5),1.3);
    [['.p0',-16,-150],['.p1',0,0],['.p2',16,150]].forEach(([q,r,x],i)=>{const e=$(q); const a=clamp01(seg(t,L.teach+0.1*i,L.teach+0.3+0.1*i)); e.style.opacity=a; e.style.transform='translateX('+(x*fp).toFixed(1)+'px) translateY('+((1-a)*200+Math.sin(t*1.5+i)*6).toFixed(1)+'px) rotate('+(r*fp).toFixed(2)+'deg)'; e.style.zIndex=i===1?3:1;});
    popS($('.q0'),t,L.power-0.15,0.45,1.9,'translateX(-50%)'); popS($('.q1'),t,L.trust-0.15,0.45,1.9,'translateX(-50%)');
    const out=eio(seg(t,L.order-0.3,L.order+0.1)); $('.s7').style.opacity=1-out;
  }
  // S8 CTA
  const on8=t>=L.order-0.3; show($('.s8'),on8&&t<L.out+0.4);
  if(on8){ $('.r8').style.transform='rotate('+(t*8).toFixed(1)+'deg)'; const bp=seg(t,L.order-0.3,L.order+0.5); const fl=Math.sin(t*1.8)*7;
    $('.bk8').style.opacity=clamp01(bp*4); $('.bk8').style.transform='translateY('+(lerp(700,0,eob(bp,1.15))+fl).toFixed(1)+'px) rotate('+(lerp(-10,0,eo(bp))+Math.sin(t*1.2)*0.8).toFixed(2)+'deg)';
    $('.bk8 .shine').style.backgroundPosition=lerp(120,-30,eio(seg(t,L.order+0.5,L.order+1.4)))+'% 0';
    popS($('.cta'),t,L.order-0.05,0.45,2,'translateX(-50%)'); if(t>L.order+0.6) $('.cta').style.transform='translateX(-50%) scale('+(1+0.03*Math.sin((t-L.order)*6)).toFixed(3)+')';
    popS($('.wa'),t,L.order+0.35,0.45,1.9); rise($('.web'),t,L.order+0.55,0.4,16);
    rise($('.zz'),t,L.zz-0.1,0.45,20);
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
};
