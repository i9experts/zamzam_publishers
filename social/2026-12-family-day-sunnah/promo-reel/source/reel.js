const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const pend=[];
function rise(el,t,t0,d=.5,dy=30,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform=extra+' translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
// jelly: squash & stretch pop
function jelly(el,t,t0,extra=''){const u=t-t0; if(u<0){el.style.opacity=0;return;} const p=seg(t,t0,t0+0.25); const s=eob(p,2);
  const w=u>0.25?Math.exp(-(u-0.25)*6)*Math.sin((u-0.25)*22)*0.12:0;
  el.style.opacity=clamp01(p*3); el.style.transform=extra+' scale('+(s*(1+w)).toFixed(3)+','+(s*(1-w)).toFixed(3)+')';}
const DU=[];(function(){let a=11;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.dust');const cols=['#ff4f9a','#ffc21a','#ffffff','#8a3fd1','#3fb6ff'];
 for(let i=0;i<16;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=16+r()*26;s.setAttribute('width',z);s.setAttribute('height',z);s.innerHTML='<use href="#'+(i%3===0?'hrt':'spk')+'"/>';s.style.color=cols[i%5];box.appendChild(s);DU.push({e:s,x:r()*690,y:r()*1250,v:14+r()*26,ph:r()*6.28});}})();

window.renderAt=async function(t){
  pend.length=0; const L=T;
  $$('.cl').forEach((c,i)=>{const base=[[-40,70,1],[420,220,.7],[300,1100,.9]][i]; const x=((base[0]+t*(18+i*10))%980+980)%980-260; c.style.transform='translate('+x.toFixed(1)+'px,'+(Math.sin(t*0.8+i)*6).toFixed(1)+'px) scale('+base[2]+')'; c.style.top=base[1]+'px';});
  $('.rbow').style.transform='rotate('+(Math.sin(t*0.4)*3).toFixed(2)+'deg)';
  DU.forEach(o=>{const y=((o.y-t*o.v)%1300+1300)%1300-20, k=0.4+0.6*Math.abs(Math.sin(t*1.5+o.ph)); o.e.style.transform='translate('+(o.x+Math.sin(t*1.1+o.ph)*18).toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(Math.sin(t+o.ph)*25).toFixed(0)+'deg) scale('+(0.5+0.5*k).toFixed(2)+')'; o.e.style.opacity=(0.85*k).toFixed(2);});
  show($('.dust'),t<L.out+0.3); show($('.fx'),t<L.out+0.3);

  // S1
  const on1=t<L.our+0.3; show($('.s1'),on1);
  if(on1){ jelly($('.bub'),t,L.dear-0.15); rise($('.q0'),t,L.did-0.1,0.4,30);
    $$('.q1 span').forEach((s,i)=>{const a=L.did+0.5+i*0.07; const p=eob(seg(t,a,a+0.35),2.2); s.style.opacity=clamp01(seg(t,a,a+0.1)); s.style.transform='translateY('+((1-p)*-120).toFixed(1)+'px) rotate('+((1-clamp01(p))*(i%2?20:-20)).toFixed(1)+'deg)';});
    jelly($('.q2'),t,L.hero-0.1,'rotate('+(Math.sin(t*5)*3).toFixed(2)+'deg)');
    const out=eio(seg(t,L.our-0.25,L.our+0.2)); $('.s1').style.opacity=1-out; $('.s1').style.transform='translateY('+(-400*out).toFixed(1)+'px)';
  }
  // S2 Nabi
  const on2=t>=L.our-0.25&&t<L.pres+0.3; show($('.s2'),on2);
  if(on2){ $('.rays').style.transform='rotate('+(t*12).toFixed(1)+'deg)'; $('.rays').style.opacity=eo(seg(t,L.our,L.our+0.8));
    const dp=seg(t,L.our-0.25,L.our+0.5); $('.dome').style.opacity=clamp01(dp*3); $('.dome').style.transform='translateY('+((1-eob(dp,1.2))*700).toFixed(1)+'px) scale('+(1+0.05*seg(t,L.our,L.pres)).toFixed(3)+')';
    rise($('.nb0'),t,L.our-0.1,0.4,-30); jelly($('.nb1'),t,L.muh-0.2); rise($('.nb2'),t,L.saw-0.1,0.5,30);
    $('.nb2').style.textShadow='0 0 '+(18*eo(seg(t,L.saw,L.saw+0.8))).toFixed(0)+'px rgba(255,255,255,.9)';
    const out=eio(seg(t,L.pres-0.25,L.pres+0.2)); $('.s2').style.opacity=1-out; $('.s2').style.transform='scale('+(1+0.35*out).toFixed(3)+')';
  }
  // S3 cover reveal
  const on3=t>=L.pres-0.25&&t<L.join+0.3; show($('.s3'),on3);
  if(on3){ rise($('.presents'),t,L.pres-0.1,0.4,-30);
    const cp=seg(t,L.pres,L.pres+0.9); const ry=lerp(540,0,eo(cp)); $('.cov').style.opacity=clamp01(cp*4);
    $('.cov').style.transform='perspective(1400px) rotateY('+ry.toFixed(1)+'deg) scale('+lerp(0.3,1,eob(cp,1.2)).toFixed(3)+') translateY('+(Math.sin(t*2)*6).toFixed(1)+'px)';
    const pulse=[L.fam,L.spent,L.sunnah,L.way].reduce((m,a)=>m+(t>a?0.03*Math.exp(-(t-a)*9):0),0); $('.cov').style.scale=(1+pulse).toFixed(3);
    $('.cshine').style.backgroundPosition=lerp(120,-30,eio(seg(t,L.sunnah,L.way+0.4)))+'% 0';
    jelly($('.tag'),t,L.way,'translateX(-50%) rotate(-4deg)');
    const out=eio(seg(t,L.join-0.25,L.join+0.2)); $('.s3').style.opacity=1-out; $('.s3').style.transform='translateX('+(-720*out).toFixed(1)+'px) rotate('+(-8*out).toFixed(1)+'deg)';
  }
  // S4 whole day
  const on4=t>=L.join-0.25&&t<L.s1+0.2; show($('.s4'),on4);
  if(on4){ const inp=eo(seg(t,L.join-0.25,L.join+0.3)); $('.s4').style.transform='translateX('+(720*(1-inp)).toFixed(1)+'px)';
    rise($('.j0'),t,L.join,0.4,-30);
    const ap=eio(seg(t,L.join+0.2,L.s1-0.2)); const ang=Math.PI*(1-ap); const cx=360,cy=680,r=300;
    const sx=cx+r*Math.cos(ang)-75, sy=cy-r*Math.sin(ang)-75; const sunA=1-seg(ap,0.55,0.75), moonA=seg(ap,0.55,0.75);
    $('.sunI').style.transform='translate('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px) rotate('+(t*60).toFixed(0)+'deg)'; $('.sunI').style.opacity=sunA*inp;
    $('.moonI').style.transform='translate('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px)'; $('.moonI').style.opacity=moonA;

    jelly($('.j1'),t,L.day-1.2); jelly($('.j2'),t,L.day-0.3,'rotate(-3deg)');
    const out=eio(seg(t,L.s1-0.3,L.s1+0.05)); $('.s4').style.opacity=1-out;
  }
  // S5 sunnah cards
  const on5=t>=L.s1-0.3&&t<L.prac+0.25; show($('.s5'),on5);
  if(on5){ const ss=[L.s1,L.s2,L.s3,L.s4,L.s5,L.s6,L.prac];
    rise($('.track'),t,L.s1-0.3,0.4,-30);
    let idx=0; for(let i=0;i<6;i++) if(t>=ss[i]-0.15) idx=i;
    const prog=clamp01((idx+seg(t,ss[idx],ss[idx+1]))/6); $('.track b').style.width=(lerp(0,100,Math.min(1,idx/5+seg(t,ss[idx]-0.15,ss[idx]+0.2)*0))).toFixed(1)+'%';
    $('.track b').style.width=(idx*20).toFixed(1)+'%';
    $$('.track i').forEach((d,i)=>{d.classList.toggle('on',i<=idx); const pp=t>ss[i]-0.15?0.35*Math.exp(-(t-ss[i]+0.15)*6):0; d.style.transform='scale('+(1+pp).toFixed(3)+')';});
    $$('.card').forEach((c,i)=>{const a=ss[i]-0.18, b=ss[i+1]-0.18; const dir=i%2?-1:1;
      if(t<a-0.01||t>b+0.32){c.style.display='none';return;} c.style.display='block';
      const ip=seg(t,a,a+0.32), op=seg(t,b,b+0.32);
      let x=dir*800*(1-eo(ip)) - dir*900*ei(op), r=dir*14*(1-eo(ip)) - dir*16*ei(op);
      const blur=(1-eo(ip))*14+ei(op)*14; const fl=Math.sin(t*2.2+i)*6;
      c.style.zIndex=i+1; c.style.filter='blur('+blur.toFixed(1)+'px)';
      c.style.transform='translate('+x.toFixed(1)+'px,'+fl.toFixed(1)+'px) rotate('+(r+(i%2?1.5:-1.5)).toFixed(2)+'deg)';
      const img=c.querySelector('img'); img.style.transform='scale('+(1.15-0.12*seg(t,a,b+0.3)).toFixed(3)+')';
      const n=c.querySelector('.num'); n.style.transform='translateX(-50%) scale('+Math.max(0,eob(seg(t,a+0.15,a+0.45),2)).toFixed(3)+')';
      const lb=c.querySelector('.lb'); const lp=eo(seg(t,a+0.2,a+0.5)); lb.style.opacity=lp; lb.style.transform='translateY('+((1-lp)*30).toFixed(1)+'px)';});
    const out=eio(seg(t,L.prac-0.25,L.prac+0.15)); $('.s5').style.opacity=1-out;
  }
  // S6 make Nabi happy
  const on6=t>=L.prac-0.25&&t<L.cta+0.2; show($('.s6'),on6);
  if(on6){ rise($('.pr0'),t,L.prac-0.1,0.4,-30);
    const hp=t-L.nabi+0.4; const beat=hp>0?1+0.08*Math.max(0,Math.sin(hp*7))*Math.exp(-0)*1:0; jelly($('.bigh'),t,L.nabi-0.4); if(hp>0.4) $('.bigh').style.transform='scale('+(1+0.07*Math.pow(Math.max(0,Math.sin(hp*6)),4)).toFixed(3)+')';
    jelly($('.pr1'),t,L.nabi-0.1); rise($('.pr2'),t,L.allah-0.1,0.5,40);
    const out=eio(seg(t,L.cta-0.35,L.cta+0.05)); $('.s6').style.opacity=1-out; $('.s6').style.transform='scale('+(1-0.2*out).toFixed(3)+')';
  }
  // S7 CTA
  const on7=t>=L.cta-0.35; show($('.s7'),on7&&t<L.out+0.4);
  if(on7){ rise($('.ct0'),t,L.cta-0.3,0.45,-30);
    const bp=seg(t,L.cta-0.3,L.cta+0.5); const fl=Math.sin(t*1.8)*8;
    $('.bk3').style.opacity=clamp01(bp*4); $('.bk3').style.transform='translateY('+(lerp(700,0,eob(bp,1.2))+fl).toFixed(1)+'px) rotate('+(lerp(15,0,eo(bp))+Math.sin(t*1.3)*1.2).toFixed(2)+'deg)';
    $('.shine').style.backgroundPosition=lerp(120,-30,eio(seg(t,L.cta+0.5,L.cta+1.4)))+'% 0';
    jelly($('.cta'),t,L.cta+0.25,'translateX(-50%)'); jelly($('.wa'),t,L.cta+0.6); rise($('.web'),t,L.cta+0.8,0.4,16);
    rise($('.zz'),t,L.zz,0.45,20);
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
