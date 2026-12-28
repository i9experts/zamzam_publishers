const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const pend=[];
function rise(el,t,t0,d=.5,dy=30,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform=extra+' translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
// slam: big scale -> 1 with a short shake
function slam(el,t,t0,from=2.4,extra=''){const p=seg(t,t0,t0+0.28); const s=lerp(from,1,eo(p)); const u=t-t0-0.28; const sh=u>0?Math.exp(-u*9)*Math.sin(u*70)*6:0;
  el.style.opacity=clamp01(p*3); el.style.transform=extra+' translate('+sh.toFixed(1)+'px,'+(sh*0.5).toFixed(1)+'px) scale('+s.toFixed(3)+')'; el.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)'; return p;}
const DU=[];(function(){let a=5;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.dust');
 for(let i=0;i<12;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=12+r()*22;s.setAttribute('width',z);s.setAttribute('height',z);s.innerHTML='<use href="#spk"/>';box.appendChild(s);DU.push({e:s,x:r()*690,y:r()*1250,v:6+r()*14,ph:r()*6.28});}})();

window.renderAt=async function(t){
  pend.length=0; const L=T;
  $('.stripes').style.transform='translate('+((t*30)%146).toFixed(1)+'px,0)';
  $('.glow').style.transform='scale('+(1+0.08*Math.sin(t*1.7)).toFixed(3)+')';
  const tw=$('.t1').scrollWidth/2||1500; $('.t1').style.transform='translateX('+(-((t*70)%tw)).toFixed(1)+'px)';
  DU.forEach(o=>{const y=((o.y-t*o.v)%1300+1300)%1300-20, k=0.3+0.7*Math.abs(Math.sin(t*1.6+o.ph)); o.e.style.transform='translate('+(o.x+Math.sin(t*0.6+o.ph)*12).toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(t*30).toFixed(0)+'deg) scale('+(0.4+0.6*k).toFixed(2)+')'; o.e.style.opacity=(0.75*k).toFixed(2);});
  show($('.dust'),t<L.out+0.3); show($('.fx'),t<L.out+0.3); show($('.ticker'),t<L.out);

  // S1 hook
  const on1=t<L.pesh+0.35; show($('.s1'),on1);
  if(on1){ slam($('.k0'),t,L.worried-0.1,2.6); slam($('.k1'),t,L.teen-0.1,1.8); slam($('.k2'),t,L.iman-0.08,3.2);
    const gl=t>L.iman+0.25&&t<L.iman+0.45?Math.sin(t*240)*8:0; $('.k2 span').style.transform='translateX('+gl.toFixed(1)+'px) skewX('+(gl*0.8).toFixed(1)+'deg)';
    const out=eio(seg(t,L.pesh-0.15,L.pesh+0.3)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1-0.3*out).toFixed(3)+') rotate('+(-4*out).toFixed(2)+'deg)';
  }
  // S2 title / counter
  const on2=t>=L.pesh-0.1&&t<L.two+0.3; show($('.s2'),on2);
  if(on2){ const cp=seg(t,L.pesh+0.05,L.n200); $('.n200').textContent=Math.round(200*eo(cp));
    const np=seg(t,L.pesh-0.1,L.pesh+0.3); const punch=t>L.n200?0.12*Math.exp(-(t-L.n200)*7):0;
    $('.n200').style.opacity=clamp01(np*3); $('.n200').style.transform='translateY('+lerp(-200,0,eo(np)).toFixed(1)+'px) scale('+(lerp(0.6,1,eob(np,1.3))+punch).toFixed(3)+')';
    const rp=seg(t,L.rem-0.1,L.rem+0.35); $('.trem').style.opacity=clamp01(rp*3); $('.trem').style.clipPath='inset(0 '+((1-eo(rp))*100).toFixed(1)+'% 0 0)'; $('.trem').style.transform='translateX('+((1-eo(rp))*-40).toFixed(1)+'px)';
    rise($('.tfor'),t,L.muslim-0.15,0.45,40);
    rise($('.tby'),t,L.hafsa-0.1,0.45,30); $('.tby b').style.transform='scaleX('+eio(seg(t,L.hafsa+0.2,L.hafsa+0.8)).toFixed(3)+')';
    const out=eio(seg(t,L.two-0.2,L.two+0.25)); $('.s2').style.opacity=1-out; $('.s2').style.transform='translateY('+(-300*out).toFixed(1)+'px)';
  }
  // S3 page cards
  const on3=t>=L.two-0.2&&t<L.c0+0.2; show($('.s3'),on3);
  if(on3){
    [['.pc0',L.two-0.15,-14,-130,-700],['.pc1',L.short-0.1,9,120,700],['.pc2',L.powerful-0.1,-3,0,1000]].forEach(([s,a,r,x,dy],i)=>{const e=$(s); const p=eob(seg(t,a,a+0.5),1.2);
      const fan=eio(seg(t,L.powerful+0.5,L.c0-0.3));
      e.style.opacity=clamp01(seg(t,a,a+0.1)); e.style.zIndex=i;
      e.style.transform='translate('+(x*(1-p)*2+x*fan*0.4).toFixed(1)+'px,'+(dy*(1-p)).toFixed(1)+'px) rotate('+(r*clamp01(p)+(1-clamp01(p))*r*3+r*fan*0.6).toFixed(2)+'deg) scale('+lerp(1,0.92,fan).toFixed(3)+')';});
    slam($('.s3t .w0'),t,L.short,2); slam($('.s3t .w1'),t,L.powerful,2.2);
    const out=eio(seg(t,L.c0-0.35,L.c0+0.1)); $('.s3').style.opacity=1-out; $('.s3').style.transform='scale('+(1+0.4*out).toFixed(3)+')';
  }
  // S4 category grid
  const on4=t>=L.c0-0.35&&t<L.disc+0.2; show($('.s4'),on4);
  if(on4){ const cs=[L.c0,L.c1,L.c2,L.c3,L.c4,L.c5,L.c6,L.c7];
    rise($('.s4h'),t,L.c0-0.35,0.4,-30);
    $$('.tl').forEach((e,i)=>{const a=cs[i]-0.12; const p=eob(seg(t,a,a+0.4),1.8); e.style.opacity=clamp01(seg(t,a,a+0.08));
      e.style.transform='scale('+Math.max(0,p).toFixed(3)+') rotate('+((1-clamp01(p))*(i%2?10:-10)).toFixed(1)+'deg)';
      const next=i<7?cs[i+1]-0.12:L.c7+0.8; e.classList.toggle('on',t>=a&&t<next);});
    if(t>=L.c7+0.8) $$('.tl').forEach((e,i)=>{e.style.transform='scale('+(1+0.04*Math.sin((t-L.c7)*8-i*0.6)).toFixed(3)+')';});
    const out=eio(seg(t,L.disc-0.3,L.disc+0.15)); $('.s4').style.opacity=1-out; $('.s4').style.transform='translateX('+(-720*out).toFixed(1)+'px)';
  }
  // S5 daily routine
  const on5=t>=L.disc-0.3&&t<L.par+0.2; show($('.s5'),on5);
  if(on5){ const inp=eob(seg(t,L.disc-0.3,L.disc+0.3),1.2); $('.s5').style.transform='translateX('+(720*(1-clamp01(inp))).toFixed(1)+'px)';
    const u=Math.max(0,t-(L.disc+0.6)); const k=Math.floor(u/1.3), f=(u%1.3)/1.3; const day=Math.min(199,1+k);
    const fp=eio(seg(f,0.65,1)); const pages=$$('.calp');
    pages[0].querySelector('.cn').textContent=fp>0?day+1:day;
    pages[1].querySelector('.cn').textContent=day; pages[1].style.transform='rotateX('+(fp*-100).toFixed(1)+'deg)'; pages[1].style.opacity=fp<0.98?1:0;
    $('.cal').style.transform='rotate('+(Math.sin(t*1.4)*2).toFixed(2)+'deg)';
    const ss=[L.disc+0.1,L.ask-0.05,L.act-0.6]; $$('.st').forEach((e,i)=>{const p=eob(seg(t,ss[i],ss[i]+0.45),1.4); e.style.opacity=clamp01(seg(t,ss[i],ss[i]+0.1));
      e.style.transform='translateX('+((1-p)*600).toFixed(1)+'px)'; const nx=i<2?ss[i+1]:L.par; e.classList.toggle('on',t>=ss[i]&&t<nx);});
    const out=eio(seg(t,L.par-0.35,L.par+0.05)); $('.s5').style.opacity=1-out; if(out>0) $('.s5').style.transform='scale('+(1-0.2*out).toFixed(3)+')';
  }
  // S6 audience
  const on6=t>=L.par-0.35&&t<L.help+0.2; show($('.s6'),on6);
  if(on6){ rise($('.fh'),t,L.par-0.3,0.4,-30);
    slam($('.a0'),t,L.par-0.15,2.6); slam($('.a1'),t,L.tea-0.1,2.6); slam($('.a2'),t,L.tns-0.15,2.6);
    const out=eio(seg(t,L.help-0.3,L.help+0.1)); $('.s6').style.opacity=1-out; $('.s6').style.transform='scale('+(1+0.5*out).toFixed(3)+')'; $('.s6').style.filter='blur('+(out*6).toFixed(1)+'px)';
  }
  // S7 steadfast + CTA
  const on7=t>=L.help-0.3; show($('.s7'),on7&&t<L.out+0.4);
  if(on7){
    rise($('.sf0'),t,L.help-0.2,0.4,-20); slam($('.sf1'),t,L.stead-0.1,2.2); rise($('.sf2'),t,L.islam-0.1,0.4,20);
    $('.sf1').style.setProperty('--u',eio(seg(t,L.islam,L.islam+0.5)).toFixed(3));
    const so=eio(seg(t,L.cta-0.45,L.cta-0.05)); $('.sf').style.opacity=(1-so).toFixed(3); $('.sf').style.transform='translateY('+(-150*so).toFixed(1)+'px)';
    const bp=seg(t,L.help-0.1,L.help+0.7); const up=eio(seg(t,L.cta-0.45,L.cta+0.15)); const fl=Math.sin(t*1.8)*7;
    $('.bk3').style.opacity=clamp01(bp*4);
    $('.bk3').style.transform='translateY('+(lerp(700,0,eob(bp,1.15))-300*up+fl).toFixed(1)+'px) scale('+(lerp(0.7,1,eo(bp))*lerp(1,1.12,up)).toFixed(3)+') rotate('+(lerp(-10,0,eo(bp))+Math.sin(t*1.2)*0.8).toFixed(2)+'deg)';
    $('.shine').style.backgroundPosition=(lerp(120,-30,eio(seg(t,L.cta+0.2,L.cta+1.1))))+'% 0';
    popS($('.cta'),t,L.cta+0.05,0.45,2,'translateX(-50%)');
    popS($('.wa'),t,L.cta+0.4,0.45,1.9); rise($('.web'),t,L.cta+0.6,0.4,16);
    rise($('.zz'),t,L.zz,0.45,20); $('.zz').style.textShadow='0 0 '+(20*eo(seg(t,L.zz,L.zz+0.6))).toFixed(0)+'px rgba(245,165,27,.8)';
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
