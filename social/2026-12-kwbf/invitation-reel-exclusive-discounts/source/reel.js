const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const CLIPN=window.CLIPN;
const pend=[];
function frame(img,clip,u,speed=1){const n=CLIPN[clip];let i=Math.floor(Math.max(0,u)*30*speed)+1;i=Math.max(1,Math.min(n,i));
  const src='v/'+clip+'/'+String(i).padStart(3,'0')+'.jpg'; if(img.dataset.cur!==src){img.dataset.cur=src;img.src=src;pend.push(img.decode().catch(()=>{}));}}
function rise(el,t,t0,d=.5,dy=30){const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.transform='translateY('+((1-p)*dy).toFixed(1)+'px)'; return p;}
function popS(el,t,t0,d=.45,o=1.6,extra=''){const p=eob(seg(t,t0,t0+d),o); el.style.opacity=clamp01(seg(t,t0,t0+d*.4)); el.style.transform=extra+' scale('+Math.max(0,p).toFixed(3)+')'; return p;}
const punch=(t,ws,a=.07,k=6)=>ws.reduce((s,w)=>s+(t>=w?a*Math.exp(-(t-w)*k):0),0);
const LAB=[['قرآنِ مجید','HOLY QURAN'],['تفاسیر','TAFASEER'],['احادیث','AHADITH'],['بچوں کی کتابیں',"CHILDREN'S BOOKS"]];
const MCLIP=['quran','tafsir','hadith','kids'];

const BL=[];(function(){const b=document.querySelector('.blinds');for(let i=0;i<8;i++){const e=document.createElement('b');e.style.top=(i*161-4)+'px';b.appendChild(e);BL.push(e);}})();

window.renderAt=async function(t){
  pend.length=0; const L=T;
  $('.l1').style.left=(-380+260*Math.sin(t*0.5))+'px'; $('.l1').style.top=(-320+420*Math.sin(t*0.33+1))+'px'; $('.l1').style.opacity=(0.30+0.12*Math.sin(t*1.3)).toFixed(3);
  $('.l2').style.left=(180+250*Math.sin(t*0.42+2))+'px'; $('.l2').style.top=(640+300*Math.sin(t*0.37))+'px'; $('.l2').style.opacity=(0.22+0.1*Math.sin(t*1.1+1)).toFixed(3);
  const f=Math.round(t*30); $('.grain').style.transform='translate('+((f*73)%256)+'px,'+((f*151)%256)+'px)';
  show($('.fx'),t<L.out+0.3);
  // S1 Salaam
  const on1=t<L.ex+0.35; show($('.s1'),on1);
  if(on1){
    const r=eio(seg(t,0.05,0.8)); $('.salam').style.clipPath='inset(0 0 0 '+((1-r)*100).toFixed(1)+'%)';
    $('.salam').style.transform='scale('+lerp(1.12,1,eo(seg(t,0,1.2))).toFixed(3)+')';
    popS($('.emb'),t,0.0,0.5,1.6);
    $('.sweep').style.left=lerp(760,-200,eio(seg(t,0.6,1.3)))+'px';
    $('.s1 .glow').style.transform='scale('+(1+0.1*Math.sin(t*3)).toFixed(3)+')';
    $('.s1 .arc').style.transform='translateY('+(-t*14).toFixed(1)+'px)';
    const out=eio(seg(t,L.ex-0.15,L.ex+0.35)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+out*0.6).toFixed(3)+')';
  }

  // OFFER: Expo special, selected books, swinging 60% tag, EXCLUSIVE stamp
  const onO2=t>=L.ex-0.15&&t<L.date+0.05; show($('.offer'),onO2);
  let shk=0;
  if(onO2){ const u=t-L.ex;
    $('.stripes').style.transform='translateX('+((t*40)%107).toFixed(1)+'px)';
    $('.offer .arc').style.transform='translateY('+(-u*14).toFixed(1)+'px)';
    rise($('.o-top'),t,L.ex,0.4,-20);
    const ur=eio(seg(t,L.ex+0.05,L.ex+0.6)); $('.o-ur').style.clipPath='inset(0 0 0 '+((1-ur)*100).toFixed(1)+'%)';
    popS($('.o-kp'),t,L.pk,0.5,1.8);
    const rb=eo(seg(t,L.sel,L.sel+0.4)); $('.ribbon').style.transform='rotate(-4deg) scaleX('+rb.toFixed(3)+')'; $('.ribbon').style.opacity=rb>0?1:0;
    $('.rb-ur').style.opacity=$('.rb-en').style.opacity=seg(t,L.sel+0.25,L.sel+0.45);
    // tag drop + damped swing
    const tu=t-L.sixty; const dp=eob(seg(tu,0,0.45),1.2);
    const ang=tu>0?22*Math.exp(-tu*2.2)*Math.cos(tu*7.5):0;
    $('.ptag').style.opacity=clamp01(seg(tu,0,0.1)); $('.ptag').style.transform='translateY('+lerp(-900,0,dp).toFixed(1)+'px) rotate('+ang.toFixed(2)+'deg)';
    // stamp
    const sp=seg(t,L.exc,L.exc+0.22); $('.stamp').style.opacity=clamp01(sp*4);
    $('.stamp').style.transform='translateX(-50%) rotate(-9deg) scale('+lerp(3.2,1,ei(sp)).toFixed(3)+')';
    if(t>L.exc+0.22) shk=Math.sin((t-L.exc)*60)*10*Math.exp(-(t-L.exc-0.22)*9);
    rise($('.o-riy'),t,L.riy,0.5,24);
    const dim=eo(seg(t,L.exc-0.4,L.exc)); $('.o-kp').style.opacity=1-0.0*dim;
    $('.offer').style.transform='translate('+shk.toFixed(1)+'px,'+(shk*0.4).toFixed(1)+'px)';
    $('.offer').style.opacity=eo(seg(u,-0.15,0.2));
  }
  // BLINDS transition offer -> date
  const bt=t-L.date; const onB=bt>-0.4&&bt<0.4; show($('.blinds'),onB);
  if(onB){ BL.forEach((b,i)=>{const d=i*0.025; const a=eio(seg(bt,-0.4+d,-0.1+d)), c=eio(seg(bt,0.0+d,0.3+d));
    b.style.transformOrigin=(c>0?'100% 50%':'0 50%'); b.style.transform='scaleX('+(c>0?1-c:a).toFixed(3)+')';}); }
  // DATE: flip calendars
  const onD=t>=L.date-0.05&&t<L.kw+0.3; show($('.date'),onD);
  if(onD){ const u=t-L.date;
    $('.date .pbg').style.transform='scale('+(1.05+0.03*u).toFixed(3)+')';
    $('.date .arc').style.transform='translateY('+(-u*16).toFixed(1)+'px)';
    popS($('.today'),t,L.juma-0.2,0.5,1.7,'translateX(-50%)');
    $('.today i').style.opacity=(0.4+0.6*Math.abs(Math.sin(t*5))).toFixed(2);
    const a=seg(t,L.d18-0.05,L.d18+0.5); $('.c18').style.opacity=clamp01(a*4); $('.c18').style.transform='perspective(900px) rotateX('+((1-eob(a,1.3))*-95).toFixed(1)+'deg)';
    const b=seg(t,L.d21-0.05,L.d21+0.5); $('.c21').style.opacity=clamp01(b*4); $('.c21').style.transform='perspective(900px) rotateX('+((1-eob(b,1.3))*-95).toFixed(1)+'deg)';
    $('.arrow').style.transform='scaleX('+eo(seg(t,L.d21-0.3,L.d21)).toFixed(3)+')';
    const m=eo(seg(t,L.dec,L.dec+0.5)); $('.date .dmon').style.opacity=m; $('.date .dmon').style.letterSpacing=lerp(30,8,m)+'px';
    rise($('.date .dur'),t,L.d21+0.3,0.5,20);
    const out=eio(seg(t,L.kw-0.2,L.kw+0.3)); $('.date').style.opacity=1-out; $('.date').style.transform='scale('+(1-0.15*out).toFixed(3)+')';
  }
  // KWBF: photo-in-letters, zoom through to the photo
  const onK=t>=L.kw-0.2&&t<L.zz+0.1; show($('.kw'),onK);
  if(onK){ const u=t-L.kw;
    $('.kw').style.opacity=eo(seg(u,-0.2,0.15));
    [[$('.k1'),L.w1],[$('.k2'),L.w2],[$('.k3'),L.w3]].forEach(([e,w])=>{const p=seg(t,w,w+0.35); e.style.opacity=clamp01(p*2.5);
      e.style.transform='scale('+lerp(1.8,1,eo(p)).toFixed(3)+')'; e.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)';});
    const z=ei(seg(t,L.loc-0.3,L.loc+0.15)); $('.kt').style.transform='scale('+lerp(1,14,z).toFixed(3)+')'; $('.kt').style.opacity=1-seg(t,L.loc,L.loc+0.15);
    const ph=seg(t,L.loc-0.2,L.loc+0.15); $('.kph').style.opacity=eo(ph); $('.kph').style.transform='scale('+(lerp(1.5,1.08,eo(ph))+0.02*Math.max(0,t-L.loc)).toFixed(4)+')';
    $('.kw .grad').style.opacity=eo(ph);
    rise($('.kw .k-ur'),t,L.w3+0.2,0.4,20);
    const lc=eob(seg(t,L.loc+0.1,L.loc+0.6),1.3); $('.kw .loc').style.opacity=clamp01(seg(t,L.loc+0.1,L.loc+0.25)); $('.kw .loc').style.transform='translateY('+lerp(420,0,lc).toFixed(1)+'px)';
    const pn=eob(seg(t,L.loc+0.35,L.loc+0.8),2); $('.kw .pin').style.transform='translateY('+((1-pn)*-120).toFixed(1)+'px)'; $('.kw .pin').style.opacity=clamp01(seg(t,L.loc+0.35,L.loc+0.45));
    const out=eio(seg(t,L.zz-0.3,L.zz+0.1)); if(out>0){$('.kw').style.transform='translateY('+(-1280*out).toFixed(1)+'px)';}else $('.kw').style.transform='none';
  }
  // S5 visitors photo + hall / stall
  const on5=t>=L.zz-0.3&&t<L.look+0.35; show($('.s5'),on5);
  if(on5){ const u=t-L.zz;
    const k=eo(seg(u,0,2.9)); $('.s5 .kb img').style.transform='scale('+lerp(1.75,1.04,k).toFixed(4)+')';
    const sin=eio(seg(t,L.zz-0.3,L.zz+0.1)); $('.s5').style.top=(1280*(1-sin)).toFixed(1)+'px';
    const zp=seg(t,L.zz+0.1,L.zz+0.6); $('.zz').style.opacity=eo(zp); $('.zz').style.letterSpacing=lerp(18,3,eo(zp))+'px';
    const out=eio(seg(t,L.look-0.15,L.look+0.3)); $('.s5').style.transform='rotate('+(out*-8).toFixed(2)+'deg) scale('+(1+out*0.5).toFixed(3)+')'; $('.s5').style.opacity=(eo(seg(u,-0.3,0.15))*(1-out)).toFixed(3);
    popS($('.hall'),t,L.hall,0.5,1.8);
    popS($('.stall'),t,L.stall,0.5,1.6);
    $('.num').textContent=Math.round(lerp(1,58,eo(seg(t,L.stall,L.stall+0.8))));
    rise($('.s5ur'),t,L.hall+0.4,0.5,20);
  }

  // CROWD: polaroids + your turn
  const onC=t>=L.look-0.15&&t<L.cuts[0]+0.05; show($('.crowd'),onC);
  if(onC){ const u=t-L.look;
    $('.crowd').style.opacity=eo(seg(u,-0.15,0.2));
    $('.crowd .pbg').style.transform='scale('+(1.05+0.03*u).toFixed(3)+')';
    rise($('.c-ur'),t,L.look,0.5,24);
    const P=[[$('.p1'),L.look+0.15,-9],[$('.p2'),L.look+0.75,7],[$('.p3'),L.look+1.35,-3]]; let fl=0;
    P.forEach(([e,w,r],i)=>{const p=seg(t,w,w+0.4); e.style.opacity=clamp01(p*4); const s=lerp(2.2,1,eo(p));
      e.style.transform='rotate('+(r+(1-eo(p))*(i%2?-25:25)).toFixed(2)+'deg) scale('+s.toFixed(3)+')'; if(t>=w+0.3) fl=Math.max(fl,0.22*Math.exp(-(t-w-0.3)*10));
      const dimP=seg(t,L.turn-0.2,L.turn+0.2); e.style.filter='brightness('+(1-0.35*dimP).toFixed(2)+')';});
    $('.flash').style.opacity=fl.toFixed(3);
    const tp=eob(seg(t,L.turn,L.turn+0.45),1.8); $('.turn').style.opacity=clamp01(seg(t,L.turn,L.turn+0.12));
    $('.turn').style.transform='translateX(-50%) rotate('+((1-clamp01(tp))*-6).toFixed(2)+'deg) scale('+(Math.max(0,tp)*(1+0.03*Math.sin(t*8)*seg(t,L.turn+0.5,L.turn+0.7))).toFixed(3)+')';
  }
  // S6 montage with iris reveals
  const on6=t>=L.cuts[0]-0.05&&t<L.price+0.35; show($('.s6'),on6);
  if(on6){ const C=L.cuts; let k=0; for(let i=0;i<C.length;i++) if(t>=C[i]) k=i;
    const imgs=[$('.mimg.a'),$('.mimg.b')]; const cur=imgs[k%2], prev=imgs[(k+1)%2];
    cur.style.zIndex=2; prev.style.zIndex=1;
    const u=t-C[k]; frame(cur,MCLIP[k],u); const ir=eio(seg(u,0,0.32));
    const cx=k%2?'70%':'30%', cy=k%2?'38%':'62%';
    cur.style.clipPath=k===0?'none':'circle('+(ir*1500).toFixed(0)+'px at '+cx+' '+cy+')';
    cur.style.transform='scale('+(1.0+0.15*Math.exp(-u*4)).toFixed(3)+') rotate('+((1-ir)*(k%2?3:-3)).toFixed(2)+'deg)';
    cur.style.display='block'; cur.style.filter='none';
    if(k>0){ const up=t-C[k-1]; frame(prev,MCLIP[k-1],up); prev.style.clipPath='none'; prev.style.transform='scale('+(1.0+0.15*Math.exp(-up*4)+0.1*ir).toFixed(3)+')'; prev.style.filter='brightness('+(1-0.4*ir).toFixed(2)+')'; prev.style.display='block'; }
    else prev.style.display='none';
    const fin=eo(seg(t,C[0],C[0]+0.3)); $('.s6').style.opacity=eo(seg(t,C[0]-0.05,C[0]+0.15)); $('.grad3').style.opacity=fin; $('.mframe').style.opacity=fin;
    $('.mframe').style.transform='scale('+(1+0.03*Math.exp(-u*6)).toFixed(4)+')';
    const tg=eob(seg(t,C[0]+0.2,C[0]+0.7),1.8); $('.tag').style.opacity=clamp01(seg(t,C[0]+0.2,C[0]+0.35));
    $('.tag').style.transform='rotate('+(-12+3*Math.sin(t*4)).toFixed(2)+'deg) scale('+(tg*(1+0.05*Math.sin(t*6))).toFixed(3)+')';
    const ch=$('.chip'); const lt=C[k];
    $('.cu').textContent=LAB[k][0]; $('.ce').textContent=LAB[k][1];
    const cp=eob(seg(t,lt+0.05,lt+0.4),1.7); ch.style.opacity=clamp01(seg(t,lt+0.05,lt+0.15));
    ch.style.transform='translateX(-50%) scale('+cp.toFixed(3)+') rotate('+((1-clamp01(cp))*(k%2?4:-4)).toFixed(2)+'deg)';
  }
  // S7 grid "prices slashed"
  const on7=t>=L.price-0.05&&t<L.visit+0.3; show($('.s7'),on7);
  if(on7){ const u=t-L.price; const out=eio(seg(t,L.visit-0.25,L.visit+0.2));
    $('.s7').style.opacity=eo(seg(u,-0.05,0.15));
    const dx=[-1,1,-1,1], dy=[-1,-1,1,1];
    $$('.s7 .tile').forEach((tl,i)=>{ frame(tl.firstChild,'g'+(i+1),u);
      const p=eob(seg(u,0.0+i*0.07,0.35+i*0.07),1.5);
      tl.style.opacity=clamp01(seg(u,i*0.07,i*0.07+0.1));
      tl.style.transform='translate('+(dx[i]*out*500).toFixed(1)+'px,'+(dy[i]*out*700).toFixed(1)+'px) scale('+(Math.max(0,p)).toFixed(3)+') rotate('+((1-clamp01(p))*dx[i]*8).toFixed(2)+'deg)';});
    const op=eob(seg(t,L.price+0.1,L.price+0.5),1.6); const kam=t>L.price+0.3?0.06*Math.exp(-(t-L.price+0.3)*6):0;
    $('.one').style.opacity=clamp01(seg(t,L.price+0.1,L.price+0.2))*(1-out); $('.one').style.transform='translateX(-50%) scale('+(op*(1+out*0.4)+kam).toFixed(3)+')';
  }
  // S8 urgency
  const on8=t>=L.visit-0.2&&t<L.out+0.4; show($('.s8'),on8);
  if(on8){ const u=t-L.visit;
    $('.s8').style.opacity=eo(seg(u,-0.2,0.2));
    const k=eio(seg(u,0,1.6)); $('.s8 .kids img').style.transform='scale('+lerp(1.15,1.0,k).toFixed(3)+')';
    rise($('.f-ur'),t,L.visit+0.05,0.5,30);
    const fe=eo(seg(u,0.25,0.7)); $('.s8 .f-en').style.opacity=fe; $('.s8 .f-en').style.letterSpacing=lerp(24,10,fe)+'px';
    const bg=eob(seg(u,0.3,0.75),1.8); $('.badge60').style.opacity=clamp01(seg(u,0.3,0.45)); $('.badge60').style.transform='rotate('+(-10+4*Math.sin(t*4)).toFixed(2)+'deg) scale('+(bg*(1+0.04*Math.sin(t*7))).toFixed(3)+')';
    const sp=eo(seg(u,0.15,0.5)); $('.strip').style.transform='translateX('+lerp(-720,0,sp).toFixed(1)+'px)';
    $('.sx').style.transform='translateX('+(-u*60).toFixed(1)+'px)';
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.3));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
