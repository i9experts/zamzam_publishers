const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const pend=[];
function rise(el,t,t0,d=.5,dy=30,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform=extra+' translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
const swing=(u,a=14,k=2.2,w=6)=>u>0?a*Math.exp(-u*k)*Math.cos(u*w):a;
// sparkles (4-point, deterministic)
const SP=[];(function(){let a=11;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.spks');
 for(let i=0;i<16;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=18+r()*34;s.setAttribute('width',z);s.setAttribute('height',z);
  s.innerHTML='<use href="#spk"/>';s.style.left=(r()*680)+'px';s.style.top=(r()*1240)+'px';box.appendChild(s);SP.push({s,ph:r()*6.28,sp:1.5+r()*2.5});}})();
// page camera
const K=600/1400, PX=60, PY=150;
function camFor(b){ if(!b) return [1,0,0]; const [cx,cy,w,dy]=b; const S=560/(w*K); return [S,360-(PX+cx*K)*S,(dy||520)-(PY+cy*K)*S]; }
const BOX={full:null, top:[700,420,1150,470], dua:[410,1430,470], trait:[955,1330,470], deed:[955,1500,470]};
const HL={dua:[190,1195,440,470],trait:[735,1248,440,168],deed:[735,1415,440,170]};

window.renderAt=async function(t){
  pend.length=0; const L=T;
  [['.c1',18,-300],['.c2',-12,500],['.c3',10,300],['.c4',-8,100]].forEach(([s,v,x0])=>{ $(s).style.left=(((x0+t*v)%1100+1100)%1100-280).toFixed(1)+'px'; });
  SP.forEach(o=>{const v=0.35+0.65*Math.abs(Math.sin(t*o.sp+o.ph)); o.s.style.opacity=(v*0.9).toFixed(3); o.s.style.transform='scale('+(0.5+0.6*v).toFixed(3)+') rotate('+(t*20).toFixed(1)+'deg)';});
  show($('.spks'),t<L.out+0.2); show($('.fx'),t<L.out+0.3);

  // S1 intro
  const on1=t<L.zaki+0.3; show($('.s1'),on1);
  if(on1){
    const mp=seg(t,0,0.9); $('.moon').style.opacity=clamp01(mp*3); $('.moon').style.transform='translateY('+lerp(-380,0,eo(mp)).toFixed(1)+'px) rotate('+swing(t-0.5,10,2,5).toFixed(2)+'deg)';
    [['.la1',0.15,1],['.la2',0.3,-1],['.la3',0.45,1]].forEach(([s,d,dir])=>{const p=eob(seg(t,d,d+0.7),1.2); $(s).style.transform='translateY('+lerp(-260,0,p).toFixed(1)+'px) rotate('+(dir*swing(t-d-0.4,12,1.6,4)).toFixed(2)+'deg)';});
    const p1=seg(t,L.intro,L.intro+0.5); $('.u1').style.opacity=clamp01(p1*2); $('.u1').style.transform='scale('+lerp(1.6,1,eob(p1,1.5)).toFixed(3)+')'; $('.u1').style.filter='blur('+((1-eo(p1))*10).toFixed(1)+'px)';
    rise($('.u2'),t,L.ap,0.5,40);
    popS($('.u3'),t,L.sathi,0.5,1.7);
    const out=eio(seg(t,L.zaki-0.2,L.zaki+0.3)); $('.s1').style.opacity=1-out; $('.s1').style.transform='translateY('+(-300*out).toFixed(1)+'px)';
  }
  // S2 kids + title
  const on2=t>=L.zaki-0.2&&t<L.day+0.4; show($('.s2'),on2);
  if(on2){ const u=t-L.zaki;
    const kp=eob(seg(u,0,0.6),1.3); const hop=Math.abs(Math.sin(u*5.5))*14*Math.exp(-Math.max(0,u-0.6)*0.4);
    $('.kids').style.opacity=clamp01(seg(u,0,0.15)); $('.kids').style.transform='translateY('+(lerp(700,0,kp)-hop).toFixed(1)+'px) rotate('+(Math.sin(u*5.5)*1.5).toFixed(2)+'deg)';
    const fade=1-eo(seg(t,L.ram-0.2,L.ram+0.3));
    popS($('.nz'),t,L.zaki+0.1,0.45,1.9,'translateY('+(Math.sin(t*4)*5).toFixed(1)+'px)'); $('.nz').style.opacity=(+$('.nz').style.opacity*fade).toFixed(3);
    popS($('.nmi'),t,L.mimi,0.45,1.9,'translateY('+(Math.sin(t*4+1)*5).toFixed(1)+'px)'); $('.nmi').style.opacity=(+$('.nmi').style.opacity*fade).toFixed(3);
    const tp=seg(t,L.ram,L.ram+0.6); $('.title').style.opacity=clamp01(tp*4); $('.title').style.transform='translateY('+lerp(-800,0,eob(tp,1.3)).toFixed(1)+'px) rotate('+swing(t-L.ram-0.5,5,2.5,7).toFixed(2)+'deg)';
    $('.ring').style.opacity=eo(seg(t,L.ram+0.2,L.ram+0.7)); $('.ring').style.transform='scale('+(lerp(0.3,1,eo(seg(t,L.ram+0.2,L.ram+0.8)))+0.04*Math.sin(t*3)).toFixed(3)+')';
    popS($('.b30'),t,L.tees,0.5,2,'rotate('+((1-eo(seg(t,L.tees,L.tees+0.5)))*-180+Math.sin(t*3)*6).toFixed(1)+'deg)');
    const out=eio(seg(t,L.day-0.25,L.day+0.35)); $('.s2').style.opacity=1-out; $('.s2').style.transform='scale('+(1+0.2*out).toFixed(3)+')';
  }
  // S3 Day page with camera moves
  const on3=t>=L.day-0.25&&t<L.rang+0.4; show($('.s3'),on3);
  if(on3){
    const pt=seg(t,L.day-0.25,L.day+0.5); $('.page').style.transform='perspective(1400px) rotateY('+lerp(-95,0,eo(pt)).toFixed(1)+'deg)'; $('.page').style.opacity=clamp01(pt*5);
    const keys=[[L.day,'full'],[L.story,'top'],[L.dua-0.05,'dua'],[L.adat-0.05,'trait'],[L.nek-0.05,'deed']];
    let i=0; for(let j=0;j<keys.length;j++) if(t>=keys[j][0]) i=j;
    const a=camFor(BOX[keys[Math.max(0,i-1)][1]]), b=camFor(BOX[keys[i][1]]); const p=eio(seg(t,keys[i][0],keys[i][0]+0.55));
    const S=Math.exp(lerp(Math.log(a[0]),Math.log(b[0]),p)), tx=lerp(a[1],b[1],p), ty=lerp(a[2],b[2],p);
    const out=eio(seg(t,L.rang-0.2,L.rang+0.35));
    $('.cam').style.transform='translate('+(tx-900*out).toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+S.toFixed(4)+') rotate('+(-10*out).toFixed(2)+'deg)';
    const h=HL[keys[i][1]]; const hlp=h?eo(seg(t,keys[i][0]+0.3,keys[i][0]+0.6)):0;
    if(h){ const e=$('.hl'); e.style.left=(h[0]*K)+'px'; e.style.top=(h[1]*K)+'px'; e.style.width=(h[2]*K)+'px'; e.style.height=(h[3]*K)+'px'; e.style.borderWidth=(5/S).toFixed(2)+'px'; e.style.borderRadius=(20/S).toFixed(1)+'px'; }
    $('.hl').style.opacity=hlp;
    const sts=[[$('.st0'),L.story,L.dua-0.1],[$('.st1'),L.dua,L.adat-0.1],[$('.st2'),L.adat,L.nek-0.1],[$('.st3'),L.nek,L.rang-0.15]];
    sts.forEach(([e,a0,b0])=>{const pi=eob(seg(t,a0,a0+0.4),1.8), po=eio(seg(t,b0,b0+0.2)); e.style.opacity=(clamp01(seg(t,a0,a0+0.1))*(1-po)).toFixed(3); e.style.transform='translateX(-50%) scale('+(Math.max(0,pi)*(1-0.3*po)).toFixed(3)+') rotate('+((1-clamp01(pi))*-6).toFixed(2)+'deg)';});
    $('.s3').style.opacity=1-out;
  }
  // S4 activities
  const on4=t>=L.rang-0.2&&t<L.purp+0.4; show($('.s4'),on4);
  if(on4){
    const C=[[$('.k1'),L.rang-0.1,-9,-700,0],[$('.k2'),L.draw-0.1,8,700,0],[$('.k3'),L.pah-0.1,-2,0,900]];
    C.forEach(([e,w,r,dx,dy],i)=>{const p=eob(seg(t,w,w+0.5),1.3); e.style.opacity=clamp01(seg(t,w,w+0.1));
      const bob=Math.sin(t*2.2+i)*6; e.style.transform='translate('+(dx*(1-p)).toFixed(1)+'px,'+(dy*(1-p)+bob).toFixed(1)+'px) rotate('+(r+(1-clamp01(p))*r*3).toFixed(2)+'deg)';});
    [[$('.g1'),L.rang,-6],[$('.g2'),L.draw,5],[$('.g3'),L.pah,-4],[$('.g4'),L.bhul,6]].forEach(([e,w,r])=>popS(e,t,w,0.45,2.0,'rotate('+(r+2*Math.sin(t*3+w)).toFixed(2)+'deg)'));
    const rb=eo(seg(t,L.seekh-0.05,L.seekh+0.35)); $('.rib').style.transform='translateX('+lerp(-800,0,rb).toFixed(1)+'px) rotate(-3deg)';
    $('.r1').style.display='inline-block'; rise($('.r1'),t,L.seekh+0.1,0.35,20);
    $('.r2').style.display='inline-block'; popS($('.r2'),t,L.khel,0.45,2.2);
    const out=eio(seg(t,L.purp-0.25,L.purp+0.35)); $('.s4').style.opacity=1-out; $('.s4').style.transform='scale('+(1-0.15*out).toFixed(3)+')';
  }
  // S5 purpose (back cover)
  const on5=t>=L.purp-0.25&&t<L.cta+0.4; show($('.s5'),on5);
  if(on5){ const u=t-L.purp;
    const ir=eio(seg(t,L.purp-0.25,L.purp+0.4)); $('.s5').style.clipPath='circle('+(ir*1500).toFixed(0)+'px at 50% 45%)';
    const k=eio(seg(u,0,4.3)); const S=lerp(0.78,0.95,k); const cx=lerp(700,690,k), cy=lerp(930,980,k);
    $('.bk img').style.transform='translate('+(360-cx*S).toFixed(1)+'px,'+(500-cy*S).toFixed(1)+'px) scale('+S.toFixed(4)+')';
    rise($('.p1'),t,L.purp+0.1,0.5,30); rise($('.p2'),t,L.purp+1.6,0.5,30);
    const al=seg(t,L.allah,L.allah+0.5); $('.p2 span').style.textShadow='0 0 '+(30*eo(al)).toFixed(0)+'px rgba(246,196,69,.9),0 4px 18px rgba(40,20,80,.6)';
    $('.kidsm').style.display='none';
    const out=eio(seg(t,L.cta-0.2,L.cta+0.3)); $('.s5').style.opacity=1-out;
  }
  // S6 CTA book
  const on6=t>=L.cta-0.2&&t<L.out+0.4; show($('.s6'),on6);
  if(on6){
    const bp=seg(t,L.cta-0.2,L.cta+0.6); $('.book').style.opacity=clamp01(bp*4);
    $('.book').style.transform='perspective(1600px) translateY('+(lerp(300,0,eo(bp))+Math.sin(t*2)*6).toFixed(1)+'px) rotateY('+(lerp(80,-14,eob(bp,1.2))+Math.sin(t*1.5)*3).toFixed(2)+'deg) rotateZ('+lerp(-10,0,eo(bp)).toFixed(2)+'deg)';
    $('.shine').style.backgroundPosition=(lerp(120,-60,eio(seg(t,L.cta+0.4,L.cta+1.2))))+'% 0';
    popS($('.cta'),t,L.cta+0.3,0.5,1.9,'translateX(-50%)');
    rise($('.web'),t,L.cta+0.6,0.4,20);
    $$('.chips span').forEach((e,i)=>popS(e,t,L.cta+0.8+i*0.12,0.4,2));
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
