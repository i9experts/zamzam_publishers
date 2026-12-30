const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const pend=[];
function frame(img,clip,u,speed=1){const n=CLIPN[clip];let i=Math.floor(Math.max(0,u)*30*speed)+1;i=((i-1)%(2*n-2)+(2*n-2))%(2*n-2);i=i<n?i+1:2*n-1-i;
  const src='v/'+clip+'/'+String(i).padStart(3,'0')+'.jpg'; if(img.dataset.cur!==src){img.dataset.cur=src;img.src=src;pend.push(img.decode().catch(()=>{}));}}
function rise(el,t,t0,d=.5,dy=30,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform=extra+' translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
// blur-in reveal: scale down + unblur
function bloom(el,t,t0,d=.6,from=1.3,extra=''){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.filter='blur('+((1-p)*12).toFixed(1)+'px)'; el.style.transform=extra+' scale('+lerp(from,1,p).toFixed(3)+')'; return p;}
function slam(el,t,t0,from=2.2,extra=''){const p=seg(t,t0,t0+0.28); const s=lerp(from,1,eo(p)); const u=t-t0-0.28; const sh=u>0?Math.exp(-u*9)*Math.sin(u*70)*6:0;
  el.style.opacity=clamp01(p*3); el.style.transform=extra+' translate('+sh.toFixed(1)+'px,'+(sh*0.5).toFixed(1)+'px) scale('+s.toFixed(3)+')'; el.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)'; return p;}
const DU=[];(function(){let a=3;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.dust');
 for(let i=0;i<12;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=10+r()*20;s.setAttribute('width',z);s.setAttribute('height',z);s.innerHTML='<use href="#spk"/>';box.appendChild(s);DU.push({e:s,x:r()*690,y:r()*1250,v:6+r()*12,ph:r()*6.28});}})();

window.renderAt=async function(t){
  pend.length=0; const L=T;
  $('.bgmed').style.transform='rotate('+(t*4).toFixed(2)+'deg)';
  DU.forEach(o=>{const y=((o.y-t*o.v)%1300+1300)%1300-20, k=0.3+0.7*Math.abs(Math.sin(t*1.5+o.ph)); o.e.style.transform='translate('+(o.x+Math.sin(t*0.6+o.ph)*12).toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(t*25).toFixed(0)+'deg) scale('+(0.4+0.6*k).toFixed(2)+')'; o.e.style.opacity=(0.7*k).toFixed(2);});
  show($('.dust'),t<L.out+0.3); show($('.fx'),t<L.out+0.3);

  // S1 Quran
  const on1=t<L.magar+0.3; show($('.s1'),on1);
  if(on1){ $('.halo').style.opacity=eo(seg(t,0,1))*(0.7+0.3*Math.sin(t*2)); $('.halo').style.transform='scale('+(0.8+0.25*eo(seg(t,0,2))).toFixed(3)+')';
    bloom($('.qm1'),t,L.quran-0.3,0.9,1.5); rise($('.u1'),t,L.allah-0.1,0.5,40); rise($('.u2'),t,L.dil-0.15,0.5,40);
    const out=eio(seg(t,L.magar-0.25,L.magar+0.2)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+0.25*out).toFixed(3)+')';
  }
  // S2 question
  const on2=t>=L.magar-0.25&&t<L.pesh+0.3; show($('.s2'),on2);
  if(on2){ frame($('.vbg'),'flip',t-L.magar,1.4);
    const ws=[L.magar,L.magar+0.25,L.magar+0.5,L.magar+0.75,L.samajh,L.parhte,L.parhte+0.3]; $$('.qq span').forEach((s,i)=>{const p=eob(seg(t,ws[i]-0.08,ws[i]+0.3),1.6); s.style.opacity=clamp01(seg(t,ws[i]-0.08,ws[i]+0.05)); s.style.transform='translateY('+((1-p)*50).toFixed(1)+'px) scale('+lerp(0.6,1,clamp01(p)).toFixed(3)+')';});
    const q=slam($('.bigq'),t,L.parhte+0.5,2.6); if(t>L.parhte+0.8) $('.bigq').style.transform='scale('+(1+0.06*Math.sin((t-L.parhte)*6)).toFixed(3)+')';
    const out=eio(seg(t,L.pesh-0.25,L.pesh+0.2)); $('.s2').style.opacity=1-out; $('.s2').style.filter='blur('+(out*10).toFixed(1)+'px)';
  }
  // S3 reveal
  const on3=t>=L.pesh-0.25&&t<L.maulana+0.3; show($('.s3'),on3);
  if(on3){ $('.rays').style.transform='rotate('+(t*10).toFixed(1)+'deg)'; $('.rays').style.opacity=eo(seg(t,L.pesh,L.pesh+0.8));
    const mp=seg(t,L.pesh-0.2,L.pesh+0.7); $('.med3').style.opacity=clamp01(mp*3); $('.med3').style.transform='rotate('+lerp(-200,0,eo(mp)).toFixed(1)+'deg) scale('+(lerp(0.2,1,eob(mp,1.2))+0.03*Math.sin(t*2)).toFixed(3)+')';
    rise($('.pesh'),t,L.pesh-0.1,0.4,-30);
    slam($('.ttl .w0'),t,L.asan-0.08,2); slam($('.ttl .w1'),t,L.tafseer-0.08,2); bloom($('.ttl2'),t,L.qm-0.1,0.6,1.6);
    const out=eio(seg(t,L.maulana-0.25,L.maulana+0.2)); $('.s3').style.opacity=1-out; $('.s3').style.transform='translateY('+(-400*out).toFixed(1)+'px)';
  }
  // S4 author
  const on4=t>=L.maulana-0.25&&t<L.fatiha+0.2; show($('.s4'),on4);
  if(on4){ frame($('.v4'),'cover',t-L.maulana+0.3,0.6);
    const vp=seg(t,L.maulana-0.25,L.maulana+0.35); $('.vid4').style.opacity=clamp01(vp*3); $('.vid4').style.transform='translateY('+((1-eob(vp,1.2))*-600).toFixed(1)+'px) rotate('+lerp(-8,-2,eo(vp)).toFixed(2)+'deg)';
    rise($('.by'),t,L.maulana,0.4,20);
    const pp=seg(t,L.maulana+0.05,L.maulana+0.45); $('.plate').style.opacity=clamp01(pp*3); $('.plate').style.clipPath='inset(0 '+((1-eo(pp))*50).toFixed(1)+'% 0 '+((1-eo(pp))*50).toFixed(1)+'% round 70px)';
    const sp=seg(t,L.mustanad-0.1,L.mustanad+0.25); const ss=lerp(3,1,eo(sp)); $('.stamp').style.opacity=clamp01(sp*3); $('.stamp').style.transform='rotate(-12deg) scale('+ss.toFixed(3)+')';
    const shk=t>L.mustanad+0.15?Math.exp(-(t-L.mustanad-0.15)*10)*Math.sin((t-L.mustanad)*80)*7:0; $('.vid4').style.translate=shk.toFixed(1)+'px 0';
    const out=eio(seg(t,L.fatiha-0.3,L.fatiha+0.1)); $('.s4').style.opacity=1-out; $('.s4').style.transform='translateX('+(720*out).toFixed(1)+'px)';
  }
  // S5 Fatiha to Naas, 1880 pages
  const on5=t>=L.fatiha-0.3&&t<L.asan2+0.2; show($('.s5'),on5);
  if(on5){ frame($('.v5'),'flip',t-L.fatiha,1.2);
    const ip=eo(seg(t,L.fatiha-0.3,L.fatiha+0.2)); $('.s5').style.transform='translateX('+(-720*(1-ip)).toFixed(1)+'px)';
    popS($('.sp0'),t,L.fatiha,0.4,1.8); popS($('.sp1'),t,L.nas-0.1,0.4,1.8); $('.arr').style.setProperty('--u',eio(seg(t,L.fatiha+0.4,L.nas-0.1)).toFixed(3));
    slam($('.jild'),t,L.mukammal-0.05,2);
    const cp=seg(t,L.ek-0.1,L.safhat); $('.cnt b').textContent=Math.round(1880*eo(cp)); $('.cnt').style.opacity=clamp01(seg(t,L.ek-0.2,L.ek)*3);
    const pu=t>L.safhat?0.12*Math.exp(-(t-L.safhat)*7):0; $('.cnt').style.transform='scale('+(1+pu).toFixed(3)+')';
    $('.phone').style.transform='rotate('+(Math.sin(t*1.3)*2).toFixed(2)+'deg) scale('+(1-0.04*seg(t,L.mukammal,L.safhat)).toFixed(3)+')';
    const out=eio(seg(t,L.asan2-0.3,L.asan2+0.1)); $('.s5').style.opacity=1-out;
  }
  // S6 features
  const on6=t>=L.asan2-0.3&&t<L.ghar+0.2; show($('.s6'),on6);
  if(on6){ const gp=seg(t,L.asan2-0.3,L.asan2+0.3); $('.pg').style.opacity=clamp01(gp*3); $('.pg').style.transform='perspective(1200px) rotateX('+lerp(40,0,eo(gp)).toFixed(1)+'deg) translateY('+((1-eo(gp))*200).toFixed(1)+'px)';
    const cam=eio(seg(t,L.asan2,L.wazeh+0.5)); const s=lerp(1,1.9,cam); $('.pg img').style.transform='translate('+lerp(0,-430,cam).toFixed(1)+'px,'+lerp(0,-300,cam).toFixed(1)+'px) scale('+s.toFixed(3)+')';
    $('.mark').style.display='none';
    [['.f0',L.asan2],['.f1',L.mustanad2],['.f2',L.ayat]].forEach(([q,a],i)=>{const p=eob(seg(t,a-0.1,a+0.35),1.4); const e=$(q); e.style.opacity=clamp01(seg(t,a-0.1,a)); e.style.transform='translateX('+((1-p)*(i%2?-700:700)).toFixed(1)+'px)';});
    const out=eio(seg(t,L.ghar-0.3,L.ghar+0.1)); $('.s6').style.opacity=1-out; $('.s6').style.transform='scale('+(1-0.15*out).toFixed(3)+')';
  }
  // S7 audience
  const on7=t>=L.ghar-0.3&&t<L.aaj+0.2; show($('.s7'),on7);
  if(on7){ [['.i0',L.ghar],['.i1',L.masjid],['.i2',L.madrasa]].forEach(([q,a],i)=>{const e=$(q); popS(e,t,a-0.15,0.45,1.9); if(t>a+0.4) e.style.transform='translateY('+(Math.sin(t*2+i)*6).toFixed(1)+'px)';});
    slam($('.hj'),t,L.harjagah-0.1,2);
    const out=eio(seg(t,L.aaj-0.3,L.aaj+0.1)); $('.s7').style.opacity=1-out;
  }
  // S8 CTA
  const on8=t>=L.aaj-0.3; show($('.s8'),on8&&t<L.out+0.4);
  if(on8){ const bp=seg(t,L.aaj-0.3,L.aaj+0.5); const fl=Math.sin(t*1.8)*7;
    $('.bk3').style.opacity=clamp01(bp*4); $('.bk3').style.transform='translateY('+(lerp(700,0,eob(bp,1.15))+fl).toFixed(1)+'px) rotate('+(lerp(-10,0,eo(bp))+Math.sin(t*1.2)*0.8).toFixed(2)+'deg)';
    $('.shine').style.backgroundPosition=lerp(120,-30,eio(seg(t,L.aaj+0.5,L.aaj+1.4)))+'% 0';
    popS($('.cta'),t,L.mangwa,0.45,2,'translateX(-50%)'); popS($('.wa'),t,L.mangwa+0.35,0.45,1.9); rise($('.web'),t,L.mangwa+0.55,0.4,16);
    rise($('.zz'),t,L.zz,0.45,20); $('.zz').style.textShadow='0 0 '+(20*eo(seg(t,L.zz,L.zz+0.6))).toFixed(0)+'px rgba(233,196,106,.8)';
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
