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
const LAB=[['قرآنِ مجید','HOLY QURAN'],['تفاسیر','TAFASEER'],['احادیث','AHADITH'],['فقہ','FIQH'],['بچوں کی کتابیں',"CHILDREN'S BOOKS"],['بچوں کی کتابیں',"CHILDREN'S BOOKS"]];
const MCLIP=['quran','tafsir','hadith','fiqh','kids','kids2'];

window.renderAt=async function(t){
  pend.length=0; const L=T;
  // FX
  $('.l1').style.left=(-380+260*Math.sin(t*0.5))+'px'; $('.l1').style.top=(-320+420*Math.sin(t*0.33+1))+'px'; $('.l1').style.opacity=(0.30+0.12*Math.sin(t*1.3)).toFixed(3);
  $('.l2').style.left=(180+250*Math.sin(t*0.42+2))+'px'; $('.l2').style.top=(640+300*Math.sin(t*0.37))+'px'; $('.l2').style.opacity=(0.22+0.1*Math.sin(t*1.1+1)).toFixed(3);
  const f=Math.round(t*30); $('.grain').style.transform='translate('+((f*73)%256)+'px,'+((f*151)%256)+'px)';
  show($('.fx'),t<L.out+0.3);

  // S1 Salaam
  const on1=t<L.s2+0.35; show($('.s1'),on1);
  if(on1){
    const r=eio(seg(t,0.05,0.85)); $('.salam').style.clipPath='inset(0 0 0 '+((1-r)*100).toFixed(1)+'%)';
    $('.salam').style.transform='scale('+lerp(1.12,1,eo(seg(t,0,1.2))).toFixed(3)+')';
    popS($('.emb'),t,0.0,0.55,1.6);
    $('.sweep').style.left=lerp(760,-200,eio(seg(t,0.7,1.35)))+'px';
    $('.s1 .glow').style.transform='scale('+(1+0.1*Math.sin(t*3)).toFixed(3)+')';
    $('.s1 .arc').style.transform='translateY('+(-t*14).toFixed(1)+'px)';
    const out=eio(seg(t,L.s2-0.15,L.s2+0.35)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+out*0.6).toFixed(3)+')';
  }
  // S2 Invitation card
  const on2=t>=L.s2-0.15&&t<L.s3+0.2; show($('.s2'),on2);
  if(on2){ const u=t-L.s2;
    frame($('.s2 .vbg'),'front',u*0.6);
    $('.s2 .arc').style.transform='translateY('+(-u*16).toFixed(1)+'px)';
    const fl=eob(seg(u,-0.1,0.75),1.15);
    const out=eio(seg(t,L.s3-0.4,L.s3+0.15));
    $('.card').style.transform='translateY('+lerp(260,0,fl).toFixed(1)+'px) rotateY('+(lerp(-95,0,fl)+2.5*Math.sin(u*1.6)*(1-out)).toFixed(2)+'deg) rotateX('+(1.5*Math.sin(u*1.2)).toFixed(2)+'deg) scale('+(1+out*3.8).toFixed(3)+')';
    $('.card').style.opacity=(clamp01(seg(u,-0.1,0.2))*(1-seg(out,0.55,1))).toFixed(3);
    popS($('.cemb'),t,L.s2+0.35,0.5,1.8);
    rise($('.c-ur'),t,L.s2+0.5,0.55,24); rise($('.c-en'),t,L.s2+0.75); $('.c-en').style.letterSpacing=lerp(22,9,eo(seg(t,L.s2+0.75,L.s2+1.4)))+'px';
    $('.c-rule').style.transform='scaleX('+eo(seg(t,L.s2+0.9,L.s2+1.4)).toFixed(3)+')';
    rise($('.c-from'),t,L.s2+1.0); rise($('.c-to'),t,L.s2+1.5);
    const ev=popS($('.c-ev'),t,L.s2+2.65,0.55,1.5);
    $('.s2').style.opacity=eo(seg(u,-0.15,0.25));
  }
  // S3 Kinetic KWBF over stall front
  const on3=t>=L.s3-0.4&&t<L.s4+0.3; show($('.s3'),on3);
  if(on3){ const u=t-L.s3;
    frame($('.s3 .vfull'),'front',u+0.2);
    const pz=punch(t,[L.w1,L.w2,L.w3,L.w4],0.06,5);
    $('.s3 .vfull').style.transform='scale('+(1.04+pz+0.02*u).toFixed(4)+')';
    [[$('.k1'),L.w1],[$('.k2'),L.w2],[$('.k3'),L.w3],[$('.k4'),L.w4]].forEach(([e,w],i)=>{
      const p=seg(t,w,w+0.35); const s=lerp(1.9,1,eo(p)); e.style.opacity=clamp01(p*2.5);
      const sh=t>w?Math.sin((t-w)*60)*6*Math.exp(-(t-w)*10):0;
      e.style.transform='translateX('+sh.toFixed(1)+'px) scale('+s.toFixed(3)+')'; e.style.filter='blur('+((1-eo(p))*8).toFixed(1)+'px)';});
    rise($('.k-ur'),t,L.w1+0.35,0.5,20);
    $('.s3').style.opacity=eo(seg(u,-0.4,0.1))*(1-eio(seg(t,L.s4-0.2,L.s4+0.3)));
    $('.s3').style.transform='scale('+(1+0.25*eio(seg(t,L.s4-0.2,L.s4+0.3))).toFixed(3)+')';
  }
  // S4 Dates + location
  const on4=t>=L.s4-0.25&&t<L.s5+0.2; show($('.s4'),on4);
  if(on4){ const u=t-L.s4;
    frame($('.s4 .vbg'),'shelf',u);
    $('.s4 .vbg').style.transform='scale('+(1.05+0.03*u).toFixed(3)+')';
    $('.s4 .arc').style.transform='translateY('+(-u*16).toFixed(1)+'px)';
    rise($('.dl'),t,L.s4,0.4,-20);
    const a=eob(seg(u,0.02,0.5),1.3), b=eob(seg(u,0.6,1.08),1.3);
    $('.d17').style.opacity=clamp01(seg(u,0.02,0.2)); $('.d17').style.transform='translateX('+lerp(-420,0,a).toFixed(1)+'px)';
    $('.d21').style.opacity=clamp01(seg(u,0.6,0.8)); $('.d21').style.transform='translateX('+lerp(420,0,b).toFixed(1)+'px)';
    $('.ddash').style.transform='scaleX('+eo(seg(u,0.45,0.75)).toFixed(3)+')';
    const m=eo(seg(u,0.9,1.4)); $('.dmon').style.opacity=m; $('.dmon').style.letterSpacing=lerp(30,8,m)+'px';
    rise($('.dur'),t,L.s4+1.15,0.5,20);
    const lc=eob(seg(t,L.loc,L.loc+0.55),1.3); $('.loc').style.opacity=clamp01(seg(t,L.loc,L.loc+0.15)); $('.loc').style.transform='translateY('+lerp(420,0,lc).toFixed(1)+'px)';
    const pn=eob(seg(t,L.loc+0.25,L.loc+0.7),2); $('.pin').style.transform='translateY('+((1-pn)*-120).toFixed(1)+'px)'; $('.pin').style.opacity=clamp01(seg(t,L.loc+0.25,L.loc+0.35));
    const wp=eio(seg(t,L.s5-0.3,L.s5+0.15));
    $('.s4').style.opacity=eo(seg(u,-0.25,0.15)); $('.s4').style.transform='translateX('+(-720*wp).toFixed(1)+'px)'; $('.s4').style.filter=wp>0&&wp<1?'blur('+(Math.sin(wp*Math.PI)*10).toFixed(1)+'px)':'none';
  }
  // S5 Hall / Stall on real stall photo
  const on5=t>=L.s5-0.3&&t<L.cuts[0]+0.3; show($('.s5'),on5);
  if(on5){ const u=t-L.s5;
    const wp=eio(seg(t,L.s5-0.3,L.s5+0.15)); $('.s5').style.transform='translateX('+(720*(1-wp)).toFixed(1)+'px)'; $('.s5').style.filter=wp>0&&wp<1?'blur('+(Math.sin(wp*Math.PI)*10).toFixed(1)+'px)':'none';
    const k=eio(seg(u,0,3.3)); const s=lerp(1.0,1.14,k), fx=lerp(800,1500,k), fy=lerp(640,380,k);
    let tx=360-fx*s, ty=640-fy*s; tx=Math.min(0,Math.max(720-1600*s,tx)); ty=Math.min(0,Math.max(1280-1281*s,ty));
    $('.kb img').style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+s.toFixed(4)+')';
    popS($('.hall'),t,L.hall,0.5,1.8);
    popS($('.stall'),t,L.stall,0.5,1.6);
    $('.num').textContent=Math.round(lerp(1,58,eo(seg(t,L.stall,L.stall+0.85))));
    rise($('.s5ur'),t,L.hall+0.4,0.5,20);
    popS($('.welcome'),t,13.36,0.5,1.7);
  }
  // S6 Montage
  const on6=t>=L.cuts[0]-0.05&&t<L.s7+0.35; show($('.s6'),on6);
  if(on6){ const C=L.cuts; let k=0; for(let i=0;i<C.length;i++) if(t>=C[i]) k=i;
    const imgs=[$('.mimg.a'),$('.mimg.b')];
    const cur=imgs[k%2], prev=imgs[(k+1)%2];
    cur.style.zIndex=2; prev.style.zIndex=1;
    const u=t-C[k]; frame(cur,MCLIP[k],u);
    const dir=k%2?-1:1; const sl=eo(seg(u,0,0.24));
    const pz=1.0+0.12*Math.exp(-u*4);
    cur.style.transform='translateX('+(dir*720*(1-sl)).toFixed(1)+'px) scale('+pz.toFixed(3)+')';
    cur.style.filter=sl<1?'blur('+((1-sl)*12).toFixed(1)+'px)':'none';
    if(k>0){ const up=t-C[k-1]; frame(prev,MCLIP[k-1],up); prev.style.transform='translateX('+(-dir*160*sl).toFixed(1)+'px) scale('+(1.0+0.12*Math.exp(-up*4)).toFixed(3)+')'; prev.style.filter='brightness('+(1-0.35*sl).toFixed(2)+')'; prev.style.display='block'; }
    else prev.style.display='none';
    cur.style.display='block';
    const fin=eo(seg(t,C[0],C[0]+0.3)); $('.grad3').style.opacity=fin; $('.mframe').style.opacity=fin;
    $('.mframe').style.transform='scale('+(1+0.03*Math.exp(-u*6)).toFixed(4)+')';
    const ch=$('.chip'); const lk=Math.min(k,4); const lt=C[lk];
    $('.cu').textContent=LAB[k][0]; $('.ce').textContent=LAB[k][1];
    const cp=eob(seg(t,lt+0.05,lt+0.4),1.7); ch.style.opacity=clamp01(seg(t,lt+0.05,lt+0.15));
    ch.style.transform='translateX(-50%) scale('+cp.toFixed(3)+') rotate('+((1-clamp01(cp))*(k%2?4:-4)).toFixed(2)+'deg)';
  }
  // S7 Grid "all in one place"
  const on7=t>=L.s7-0.05&&t<L.s8+0.3; show($('.s7'),on7);
  if(on7){ const u=t-L.s7; const out=eio(seg(t,L.s8-0.25,L.s8+0.2));
    $('.s7').style.opacity=eo(seg(u,-0.05,0.15))*(1-out*0.0);
    const dx=[-1,1,-1,1], dy=[-1,-1,1,1];
    $$('.s7 .tile').forEach((tl,i)=>{ frame(tl.firstChild,'g'+(i+1),u);
      const p=eob(seg(u,0.0+i*0.07,0.35+i*0.07),1.5);
      tl.style.opacity=clamp01(seg(u,i*0.07,i*0.07+0.1));
      tl.style.transform='translate('+(dx[i]*out*500).toFixed(1)+'px,'+(dy[i]*out*700).toFixed(1)+'px) scale('+(Math.max(0,p)).toFixed(3)+') rotate('+((1-clamp01(p))*dx[i]*8).toFixed(2)+'deg)';});
    const op=eob(seg(t,19.58,19.98),1.6); $('.one').style.opacity=clamp01(seg(t,19.58,19.7))*(1-out); $('.one').style.transform='translateX(-50%) scale('+(op*(1+out*0.4)).toFixed(3)+')';
  }
  // S8 Family + info strip
  const on8=t>=L.s8-0.2&&t<L.out+0.4; show($('.s8'),on8);
  if(on8){ const u=t-L.s8;
    $('.s8').style.opacity=eo(seg(u,-0.2,0.2));
    const k=eio(seg(u,0,2.6)); $('.kids img').style.transform='translateY('+lerp(-40,-300,k).toFixed(1)+'px) scale('+lerp(1.08,1.0,k).toFixed(3)+')';
    rise($('.f-ur'),t,L.s8+0.05,0.55,30);
    const fe=eo(seg(u,0.7,1.2)); $('.f-en').style.opacity=fe; $('.f-en').style.letterSpacing=lerp(24,10,fe)+'px';
    const sp=eo(seg(u,0.6,1.0)); $('.strip').style.transform='translateX('+lerp(-720,0,sp).toFixed(1)+'px)';
    $('.sx').style.transform='translateX('+(-u*38).toFixed(1)+'px)';
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.3));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
