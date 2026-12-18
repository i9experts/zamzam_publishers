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
const LAB=[['قرآنِ مجید','HOLY QURAN'],['تفاسیر','TAFASEER'],['احادیث','AHADITH'],['بچوں کی کتابیں',"CHILDREN'S BOOKS"],['بچوں کی کتابیں',"CHILDREN'S BOOKS"]];
const MCLIP=['quran','tafsir','hadith','kids','kids2'];
// confetti (deterministic)
const CONF=[];(function(){let a=7;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=document.querySelector('.conf');
  const cols=['#fff685','#f4c430','#faf7ef','#a9cfc5','#f4c430'];
  for(let i=0;i<46;i++){const b=document.createElement('b');const w=8+r()*10,h=14+r()*14;b.style.width=w+'px';b.style.height=h+'px';b.style.background=cols[i%5];box.appendChild(b);
    const ang=-Math.PI/2+(r()-0.5)*2.6;const sp=700+r()*900;CONF.push({b,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,rot:r()*720-360,d:r()*0.15});}})();

window.renderAt=async function(t){
  pend.length=0; const L=T;
  // FX
  $('.l1').style.left=(-380+260*Math.sin(t*0.5))+'px'; $('.l1').style.top=(-320+420*Math.sin(t*0.33+1))+'px'; $('.l1').style.opacity=(0.30+0.12*Math.sin(t*1.3)).toFixed(3);
  $('.l2').style.left=(180+250*Math.sin(t*0.42+2))+'px'; $('.l2').style.top=(640+300*Math.sin(t*0.37))+'px'; $('.l2').style.opacity=(0.22+0.1*Math.sin(t*1.1+1)).toFixed(3);
  const f=Math.round(t*30); $('.grain').style.transform='translate('+((f*73)%256)+'px,'+((f*151)%256)+'px)';
  show($('.fx'),t<L.out+0.3);

  // S1 Salaam
  const on1=t<L.sale+0.35; show($('.s1'),on1);
  if(on1){
    const r=eio(seg(t,0.05,0.8)); $('.salam').style.clipPath='inset(0 0 0 '+((1-r)*100).toFixed(1)+'%)';
    $('.salam').style.transform='scale('+lerp(1.12,1,eo(seg(t,0,1.2))).toFixed(3)+')';
    popS($('.emb'),t,0.0,0.5,1.6);
    $('.sweep').style.left=lerp(760,-200,eio(seg(t,0.6,1.3)))+'px';
    $('.s1 .glow').style.transform='scale('+(1+0.1*Math.sin(t*3)).toFixed(3)+')';
    $('.s1 .arc').style.transform='translateY('+(-t*14).toFixed(1)+'px)';
    const out=eio(seg(t,L.sale-0.15,L.sale+0.35)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+out*0.6).toFixed(3)+')';
  }
  // SALE burst
  const onS=t>=L.sale-0.15&&t<L.date+0.3; show($('.sale'),onS);
  if(onS){ const u=t-L.sale;
    $('.sale').style.opacity=eo(seg(u,-0.15,0.25));
    $('.rays').style.transform='rotate('+(t*14).toFixed(2)+'deg) scale('+(1+0.08*Math.exp(-Math.max(0,t-L.sixty)*3)).toFixed(3)+')';
    $('.sale .arc').style.transform='translateY('+(-u*16).toFixed(1)+'px)';
    [[$('.r1'),L.kh],[$('.r2'),L.sixty]].forEach(([r,w])=>{const p=seg(t,w,w+1.1);const s=lerp(1,150,eo(p));r.style.transform='translate(-50%,-50%) scale('+s.toFixed(2)+')';r.style.opacity=(p>0&&p<1)?(1-p)*0.8:0;r.style.borderWidth=(3/Math.max(1,s/20)).toFixed(2)+'px';});
    const kh=popS($('.khush'),t,L.kh,0.5,1.8);
    const kshake=t>L.kh?Math.sin((t-L.kh)*50)*5*Math.exp(-(t-L.kh)*7):0;
    $('.khush').style.transform+=' translateX('+kshake.toFixed(1)+'px)';
    const dim=eio(seg(t,L.sixty-0.3,L.sixty)); $('.khush').style.top=lerp(390,190,eo(seg(t,L.from-0.2,L.from+0.4)))+'px';
    rise($('.from'),t,L.from,0.5,16);
    rise($('.upto'),t,L.sixty-0.15,0.4,-30); $('.upto').style.letterSpacing=lerp(30,14,eo(seg(t,L.sixty-0.15,L.sixty+0.4)))+'px';
    const ps=seg(t,L.sixty,L.sixty+0.4); const pz=lerp(3.2,1,eo(ps)); $('.pct').style.opacity=clamp01(ps*3);
    const psh=t>L.sixty+0.25?Math.sin((t-L.sixty)*55)*8*Math.exp(-(t-L.sixty-0.25)*8):0;
    $('.pct').style.transform='translateX('+psh.toFixed(1)+'px) scale('+(pz*(1+0.02*Math.sin(t*5)*seg(t,L.sixty+0.5,L.sixty+0.8))).toFixed(3)+')'; $('.pct').style.filter='blur('+((1-eo(ps))*10).toFixed(1)+'px)';
    popS($('.off'),t,L.sixty+0.35,0.45,1.8,'translateX(-50%)');
    rise($('.pur'),t,L.riayat-0.1,0.5,24);
    CONF.forEach((c,i)=>{const tt=t-L.sixty-0.3-c.d; if(tt<0||tt>2.2){c.b.style.opacity=0;return;}
      const x=360+c.vx*tt*0.55, y=720+c.vy*tt*0.55+900*tt*tt; c.b.style.opacity=clamp01(1.6-tt*0.8);
      c.b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(c.rot*tt).toFixed(1)+'deg) rotateX('+(tt*600).toFixed(0)+'deg)';});
    const out=eio(seg(t,L.date-0.25,L.date+0.3)); $('.sale').style.transform='scale('+(1+out*0.35).toFixed(3)+')'; $('.sale').style.opacity=eo(seg(u,-0.15,0.25))*(1-out);
  }
  // DATE: Today Friday 18–21 Dec
  const onD=t>=L.date-0.25&&t<L.kw+0.25; show($('.date'),onD);
  if(onD){ const u=t-L.date;
    $('.date').style.opacity=eo(seg(u,-0.25,0.2));
    frame($('.date .vbg'),'visit',u*0.8);
    $('.date .vbg').style.transform='scale('+(1.05+0.03*u).toFixed(3)+')';
    $('.date .arc').style.transform='translateY('+(-u*16).toFixed(1)+'px)';
    popS($('.today'),t,L.juma-0.25,0.5,1.7,'translateX(-50%)');
    $('.today i').style.opacity=(0.4+0.6*Math.abs(Math.sin(t*5))).toFixed(2);
    const a=eob(seg(t,L.d18,L.d18+0.45),1.3), b=eob(seg(t,L.d21,L.d21+0.45),1.3);
    $('.date .d17').style.opacity=clamp01(seg(t,L.d18,L.d18+0.15)); $('.date .d17').style.transform='translateX('+lerp(-420,0,a).toFixed(1)+'px)';
    $('.date .d21').style.opacity=clamp01(seg(t,L.d21,L.d21+0.15)); $('.date .d21').style.transform='translateX('+lerp(420,0,b).toFixed(1)+'px)';
    $('.date .ddash').style.transform='scaleX('+eo(seg(t,L.d21-0.3,L.d21)).toFixed(3)+')';
    const m=eo(seg(t,L.dec,L.dec+0.5)); $('.date .dmon').style.opacity=m; $('.date .dmon').style.letterSpacing=lerp(30,8,m)+'px';
    rise($('.date .dur'),t,L.d21+0.3,0.5,20);
    const wp=eio(seg(t,L.kw-0.25,L.kw+0.15)); $('.date').style.transform='translateX('+(-720*wp).toFixed(1)+'px)'; $('.date').style.filter=wp>0&&wp<1?'blur('+(Math.sin(wp*Math.PI)*10).toFixed(1)+'px)':'none';
  }
  // KWBF kinetic over today's visitor clip + Expo Centre card
  const onK=t>=L.kw-0.25&&t<L.s5+0.3; show($('.kw'),onK);
  if(onK){ const u=t-L.kw;
    const wp=eio(seg(t,L.kw-0.25,L.kw+0.15)); $('.kw').style.transform='translateX('+(720*(1-wp)).toFixed(1)+'px)'; $('.kw').style.filter=wp>0&&wp<1?'blur('+(Math.sin(wp*Math.PI)*10).toFixed(1)+'px)':'none';
    frame($('.kw .vfull'),'visit',u+0.3);
    const pz=punch(t,[L.w1,L.w2,L.w3],0.06,5);
    $('.kw .vfull').style.transform='scale('+(1.04+pz+0.02*u).toFixed(4)+')';
    [[$('.kw .k1'),L.w1],[$('.kw .k2'),L.w2],[$('.kw .k3'),L.w3]].forEach(([e,w])=>{
      const p=seg(t,w,w+0.35); const s=lerp(1.9,1,eo(p)); e.style.opacity=clamp01(p*2.5);
      const sh=t>w?Math.sin((t-w)*60)*6*Math.exp(-(t-w)*10):0;
      e.style.transform='translateX('+sh.toFixed(1)+'px) scale('+s.toFixed(3)+')'; e.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)';});
    rise($('.kw .k-ur'),t,L.w3+0.2,0.5,20);
    const lc=eob(seg(t,L.loc,L.loc+0.55),1.3); $('.kw .loc').style.opacity=clamp01(seg(t,L.loc,L.loc+0.15)); $('.kw .loc').style.transform='translateY('+lerp(420,0,lc).toFixed(1)+'px)';
    const pn=eob(seg(t,L.loc+0.25,L.loc+0.7),2); $('.kw .pin').style.transform='translateY('+((1-pn)*-120).toFixed(1)+'px)'; $('.kw .pin').style.opacity=clamp01(seg(t,L.loc+0.25,L.loc+0.35));
    const out=eio(seg(t,L.s5-0.2,L.s5+0.3)); $('.kw').style.opacity=1-out; if(out>0)$('.kw').style.transform='scale('+(1+0.25*out).toFixed(3)+')';
  }
  // S5 visitors photo + hall / stall
  const on5=t>=L.s5-0.2&&t<L.cuts[0]+0.3; show($('.s5'),on5);
  if(on5){ const u=t-L.s5;
    $('.s5').style.opacity=eo(seg(u,-0.2,0.25));
    const k=eio(seg(u,0,3.2)); const s=lerp(1.34,1.6,k);
    let tx=lerp(-60,-300,k), ty=lerp(-30,-160,k); tx=Math.min(0,Math.max(720-720*s,tx)); ty=Math.min(0,Math.max(1280-957*s,ty));
    $('.s5 .kb img').style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+s.toFixed(4)+')';
    popS($('.hall'),t,L.hall,0.5,1.8);
    popS($('.stall'),t,L.stall,0.5,1.6);
    $('.num').textContent=Math.round(lerp(1,58,eo(seg(t,L.stall,L.stall+0.8))));
    rise($('.s5ur'),t,L.hall+0.4,0.5,20);
    popS($('.welcome'),t,L.welcome,0.5,1.7);
  }
  // S6 montage with 60% tag
  const on6=t>=L.cuts[0]-0.05&&t<L.s7+0.35; show($('.s6'),on6);
  if(on6){ const C=L.cuts; let k=0; for(let i=0;i<C.length;i++) if(t>=C[i]) k=i;
    const imgs=[$('.mimg.a'),$('.mimg.b')];
    const cur=imgs[k%2], prev=imgs[(k+1)%2];
    cur.style.zIndex=2; prev.style.zIndex=1;
    const u=t-C[k]; frame(cur,MCLIP[k],u);
    const dir=k%2?-1:1; const sl=eo(seg(u,0,0.24));
    cur.style.transform='translateX('+(dir*720*(1-sl)).toFixed(1)+'px) scale('+(1.0+0.12*Math.exp(-u*4)).toFixed(3)+')';
    cur.style.filter=sl<1?'blur('+((1-sl)*12).toFixed(1)+'px)':'none'; cur.style.display='block';
    if(k>0){ const up=t-C[k-1]; frame(prev,MCLIP[k-1],up); prev.style.transform='translateX('+(-dir*160*sl).toFixed(1)+'px) scale('+(1.0+0.12*Math.exp(-up*4)).toFixed(3)+')'; prev.style.filter='brightness('+(1-0.35*sl).toFixed(2)+')'; prev.style.display='block'; }
    else prev.style.display='none';
    const fin=eo(seg(t,C[0],C[0]+0.3)); $('.grad3').style.opacity=fin; $('.mframe').style.opacity=fin;
    $('.mframe').style.transform='scale('+(1+0.03*Math.exp(-u*6)).toFixed(4)+')';
    const tg=eob(seg(t,C[0]+0.2,C[0]+0.7),1.8); $('.tag').style.opacity=clamp01(seg(t,C[0]+0.2,C[0]+0.35));
    $('.tag').style.transform='rotate('+(-12+3*Math.sin(t*4)).toFixed(2)+'deg) scale('+(tg*(1+0.05*Math.sin(t*6))).toFixed(3)+')';
    const ch=$('.chip'); const lk=Math.min(k,3); const lt=C[lk];
    $('.cu').textContent=LAB[k][0]; $('.ce').textContent=LAB[k][1];
    const cp=eob(seg(t,lt+0.05,lt+0.4),1.7); ch.style.opacity=clamp01(seg(t,lt+0.05,lt+0.15));
    ch.style.transform='translateX(-50%) scale('+cp.toFixed(3)+') rotate('+((1-clamp01(cp))*(k%2?4:-4)).toFixed(2)+'deg)';
  }
  // S7 grid "prices slashed"
  const on7=t>=L.s7-0.05&&t<L.s8+0.3; show($('.s7'),on7);
  if(on7){ const u=t-L.s7; const out=eio(seg(t,L.s8-0.25,L.s8+0.2));
    $('.s7').style.opacity=eo(seg(u,-0.05,0.15));
    const dx=[-1,1,-1,1], dy=[-1,-1,1,1];
    $$('.s7 .tile').forEach((tl,i)=>{ frame(tl.firstChild,'g'+(i+1),u);
      const p=eob(seg(u,0.0+i*0.07,0.35+i*0.07),1.5);
      tl.style.opacity=clamp01(seg(u,i*0.07,i*0.07+0.1));
      tl.style.transform='translate('+(dx[i]*out*500).toFixed(1)+'px,'+(dy[i]*out*700).toFixed(1)+'px) scale('+(Math.max(0,p)).toFixed(3)+') rotate('+((1-clamp01(p))*dx[i]*8).toFixed(2)+'deg)';});
    const op=eob(seg(t,L.s7+0.1,L.s7+0.5),1.6); const kam=t>L.kam?0.06*Math.exp(-(t-L.kam)*6):0;
    $('.one').style.opacity=clamp01(seg(t,L.s7+0.1,L.s7+0.2))*(1-out); $('.one').style.transform='translateX(-50%) scale('+(op*(1+out*0.4)+kam).toFixed(3)+')';
  }
  // S8 urgency
  const on8=t>=L.s8-0.2&&t<L.out+0.4; show($('.s8'),on8);
  if(on8){ const u=t-L.s8;
    $('.s8').style.opacity=eo(seg(u,-0.2,0.2));
    const k=eio(seg(u,0,2.3)); $('.kids img').style.transform='translateY('+lerp(-40,-300,k).toFixed(1)+'px) scale('+lerp(1.08,1.0,k).toFixed(3)+')';
    rise($('.f-ur'),t,L.s8+0.05,0.5,30);
    const fe=eo(seg(u,0.5,1.0)); $('.s8 .f-en').style.opacity=fe; $('.s8 .f-en').style.letterSpacing=lerp(24,10,fe)+'px';
    const bg=eob(seg(u,0.6,1.1),1.8); $('.badge60').style.opacity=clamp01(seg(u,0.6,0.75)); $('.badge60').style.transform='rotate('+(-10+4*Math.sin(t*4)).toFixed(2)+'deg) scale('+(bg*(1+0.04*Math.sin(t*7))).toFixed(3)+')';
    const sp=eo(seg(u,0.4,0.8)); $('.strip').style.transform='translateX('+lerp(-720,0,sp).toFixed(1)+'px)';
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
