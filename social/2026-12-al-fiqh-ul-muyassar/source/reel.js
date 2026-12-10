// ---------- helpers ----------
const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL;
const show=(el,on)=>{el.style.display=on?'block':'none';};
const F=(dir,i,n)=>'fr/'+dir+'/'+String(Math.max(1,Math.min(n,i))).padStart(4,'0')+'.jpg';
const N={cover:99,ex:129,map:105};
let pending=[];
function setSrc(img,src){ if(img.getAttribute('src')!==src){ img.setAttribute('src',src); pending.push(img.decode().catch(()=>{})); } }
function words(el){ const ws=el.textContent.split(' '); el.textContent=''; return ws.map((w,i)=>{const s=document.createElement('span'); s.className='w'; s.textContent=w+(i<ws.length-1?' ':''); el.append(s); return s;}); }
function rise(sp,t,t0,st=.09,d=.45,dy=26){ sp.forEach((s,i)=>{const p=eo(seg(t,t0+i*st,t0+i*st+d)); s.style.opacity=p; s.style.transform='translateY('+((1-p)*dy).toFixed(1)+'px)';}); }
function wipe(el,t,t0,d){ const p=eio(seg(t,t0,t0+d)); el.style.clipPath='inset(-20% '+((1-p)*105).toFixed(2)+'% -20% -5%)'; }
const S={};
window.addEventListener('DOMContentLoaded',()=>{ S.n=words($('.lt .n')); S.o=words($('.cta .o')); S.l1=words($('.cap5 .l1')); S.l2=words($('.cap5 .l2')); });

window.renderAt=async function(t){
  pending=[]; const L=T;
  // ---- S1: chaos of pages -> "Fiqh, made simple."
  const on1=t<L.s2+0.25; show($('.s1'),on1);
  if(on1){
    const cards=$$('.s1 .card'); const base=[[-150,-260,-16],[170,-200,12],[-170,260,9],[160,300,-13]];
    const out=ei(seg(t,0.95,1.35));
    cards.forEach((c,i)=>{ const b=base[i]; const sw=Math.sin(t*3+i*1.7);
      const inn=eo(seg(t,0,0.45+i*0.05));
      const x=b[0]*lerp(0.2,1,inn)*(1+out*3.2)+sw*14, y=b[1]*lerp(0.2,1,inn)*(1+out*3.2)+Math.cos(t*2.5+i)*10;
      const r=b[2]+sw*6+out*b[2]*2; const s=lerp(0.6,1,inn)*(1+0.12*Math.sin(t*4+i));
      c.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+r.toFixed(2)+'deg) scale('+s.toFixed(3)+')';
      c.style.filter='blur('+((1-out)*1.2+out*8).toFixed(1)+'px)'; c.style.opacity=(1-out*0.6).toFixed(3); });
    const fq=eob(seg(t,0.45,0.85),1.8); const big=$('.s1 .big'); big.style.opacity=clamp01(seg(t,0.45,0.6)); big.style.transform='scale('+lerp(1.6,1,fq).toFixed(4)+')';
    const shake=(1-out)*clamp01(seg(t,0.45,0.6))*3; $('.s1txt').style.transform='translate('+(Math.sin(t*40)*shake).toFixed(1)+'px,0)';
    wipe($('.s1 .ms'),t,1.0,0.5); $('.s1 .uline').style.transform='scaleX('+eio(seg(t,1.3,1.75)).toFixed(4)+')';
  }
  // ---- S2: title (iris in)
  const on2=t>=L.s2-0.15&&t<L.s3+0.35; show($('.s2'),on2);
  if(on2){
    const ir=eio(seg(t,L.s2-0.15,L.s2+0.25)); $('.s2').style.clipPath='circle('+(ir*95).toFixed(2)+'% at 50% 45%)';
    const u=t-L.s2; const path=$$('.s2 path');
    path.forEach((p,i)=>{const len=2400; p.style.strokeDasharray=len; p.style.strokeDashoffset=(len*(1-eio(seg(u,0.0+i*0.1,1.0+i*0.1)))).toFixed(1);});
    const ap=eo(seg(u,0.0,0.55)); const ar=$('.s2 .ar'); ar.style.opacity=ap; ar.style.transform='scale('+lerp(1.25,1,ap).toFixed(4)+')'; ar.style.filter='blur('+((1-ap)*10).toFixed(1)+'px)';
    $$('.s2 .en span').forEach((s,i)=>{const p=eo(seg(u,0.1+i*0.18,0.6+i*0.18)); s.style.opacity=p; s.style.letterSpacing=lerp(26,0,p).toFixed(1)+'px';});
    const sp=eo(seg(u,0.75,1.15)); $('.s2 .sub').style.opacity=sp; $('.s2 .sub2').style.opacity=eo(seg(u,0.9,1.3));
    // push-through into S3
    const pz=ei(seg(t,L.s3-0.2,L.s3+0.3)); $('.s2 .zoom').style.transform='scale('+(1+pz*2.4).toFixed(4)+')'; $('.s2').style.opacity=(1-seg(t,L.s3-0.05,L.s3+0.3)).toFixed(3);
  }
  // ---- S3: cover footage + author
  const on3=t>=L.s3-0.25&&t<L.s4+0.4; show($('.s3'),on3);
  if(on3){
    const u=t-L.s3; setSrc($('.s3 img'),F('cover',1+Math.floor(Math.max(0,u)*30),N.cover));
    $('.s3 .cam').style.transform='scale('+lerp(1.25,1.02,eo(seg(u,-0.25,0.8))).toFixed(4)+')';
    const k=eo(seg(u,0.1,0.5)); $('.lt .k').style.opacity=k; $('.lt .k').style.transform='translateX('+((1-k)*-40)+'px)';
    rise(S.n,t,4.7,0.12,0.5);
  }
  // ---- S4: English / Arabic split
  const on4=t>=L.s4&&t<L.s5+0.4; show($('.s4'),on4);
  if(on4){
    const u=t-L.s4;
    const a=eo(seg(u,0,0.45)); $('.pane.top').style.transform='translateX('+((1-a)*-720).toFixed(1)+'px)';
    const b=eo(seg(t,L.s4b-0.1,L.s4b+0.35)); $('.pane.bot').style.transform='translateX('+((1-b)*720).toFixed(1)+'px)';
    $('.pane.top').style.height=lerp(1280,637,b).toFixed(1)+'px';
    $('.divider').style.transform='scaleX('+eio(seg(t,L.s4b-0.2,L.s4b+0.3)).toFixed(4)+')';
    // pan pages
    $('.top .pg').style.transform='translateY('+lerp(-20,-150,seg(u,0,3.2)).toFixed(1)+'px)';
    $('.bot .pg').style.transform='translateY('+lerp(-60,-200,seg(t,L.s4b,L.s5)).toFixed(1)+'px)';
    const l1=eob(seg(t,6.5,6.95),1.5); $('.top .lab').style.transform='translateX('+lerp(-460,0,l1).toFixed(1)+'px)';
    const l2=eob(seg(t,8.2,8.65),1.5); $('.bot .lab').style.transform='translateX('+lerp(560,0,l2).toFixed(1)+'px)';
    // wipe out to S5 (diagonal)
  }
  // ---- S5: contents pages, purification -> prayer
  const on5=t>=L.s5-0.35&&t<L.s6+0.3; show($('.s5'),on5);
  if(on5){
    const wi=eio(seg(t,L.s5-0.35,L.s5+0.1)); $('.s5').style.clipPath='polygon(0 0,'+(wi*150)+'% 0,'+(wi*150-50)+'% 100%,0 100%)';
    const s0=640/1400;
    const place=(el,t0,t1,fy)=>{ const z=eio(seg(t,t0,t1)); const sc=lerp(s0,0.78,z); const cx=lerp(700,1020,z), cy=lerp(985,fy,z);
      return 'translate('+(360-cx*sc).toFixed(1)+'px,'+(lerp(640,600,z)-cy*sc).toFixed(1)+'px) scale('+sc.toFixed(4)+')'; };
    const fl=eio(seg(t,L.s5b-0.2,L.s5b+0.25));
    $('.pA').style.transform=place(null,L.s5+0.05,L.s5+0.7,654)+' rotateY('+(-fl*100).toFixed(2)+'deg)';
    $('.pA').style.display=fl<0.98?'block':'none';
    $('.pB').style.transform=place(null,L.s5b+0.1,L.s5b+0.7,1556)+' translateX('+((1-fl)*1400).toFixed(1)+'px)';
    $('.pB').style.display=fl>0.02?'block':'none';
    $('.pA .hl').style.transform='scaleX('+eo(seg(t,9.85,10.25)).toFixed(3)+')';
    $('.pB .hl').style.transform='scaleX('+eo(seg(t,10.9,11.3)).toFixed(3)+')';
    const tA=$('.tA'), tB=$('.tB'); show(tA,t<L.s5b); show(tB,t>=L.s5b);
    tA.style.transform='translateX('+lerp(-520,0,eob(seg(t,9.9,10.3),1.5)).toFixed(1)+'px)';
    tB.style.transform='translateX('+lerp(-520,0,eob(seg(t,10.85,11.25),1.5)).toFixed(1)+'px)';
    const cp=eo(seg(t,L.s5c-0.1,L.s5c+0.3)); $('.cap5').style.opacity=cp; $('.cap5').style.transform='translateY('+((1-cp)*40)+'px)';
    rise(S.l1,t,L.s5c,0.08,0.4); rise(S.l2,t,13.2,0.1,0.45);
  }
  // ---- S6: exercises footage
  const on6=t>=L.s6-0.3&&t<L.s7+0.3; show($('.s6'),on6);
  if(on6){
    const wi=eio(seg(t,L.s6-0.3,L.s6+0.1)); $('.s6').style.transform='translateX('+((1-wi)*720).toFixed(1)+'px)';
    const u=t-L.s6; setSrc($('.s6 img'),F('ex',1+Math.floor(Math.max(0,u)*30),N.ex));
    $('.s6 .cam').style.transform='scale('+lerp(1.15,1.03,eo(seg(u,0,1.5))).toFixed(4)+')';
    const k=eo(seg(t,14.55,14.95)); $('.t6 .k').style.opacity=k; $('.t6 .k').style.transform='translateY('+((1-k)*20)+'px)';
    const st=$('.stamp'); const sp=eob(seg(t,15.7,16.05),2.2); st.style.opacity=clamp01(seg(t,15.7,15.8)); st.style.transform='scale('+lerp(2.2,1,sp).toFixed(4)+') rotate('+lerp(-8,-3,sp).toFixed(2)+'deg)';
    const m1=$('.m1'), ar=$('.arrow'), m2=$('.m2');
    const a=eo(seg(t,16.95,17.3)); m1.style.opacity=a; m1.style.transform='translateY('+((1-a)*24)+'px)';
    const mv=eio(seg(t,17.55,18.0)); m1.style.transform+=' translateX('+(-mv*40)+'px)'; m1.style.opacity=a*(1-mv);
    ar.style.left=lerp(300,0,mv)+'px'; ar.style.opacity=a*(1-mv)*0+clamp01(seg(t,17.2,17.4))*(1-mv);
    m2.style.opacity=mv; m2.style.transform='translateX('+((1-mv)*60)+'px)';
  }
  // ---- S7: ideal for
  const on7=t>=L.s7-0.25&&t<L.s8+0.3; show($('.s7'),on7);
  if(on7){
    const ir=eio(seg(t,L.s7-0.25,L.s7+0.2)); $('.s7').style.clipPath='inset('+((1-ir)*50).toFixed(2)+'% 0 '+((1-ir)*50).toFixed(2)+'% 0)';
    const u=t-L.s7; setSrc($('.s7 img'),F('map',1+Math.floor(Math.max(0,u)*30),N.map));
    $('.s7 .cam').style.transform='scale('+lerp(1.08,1.2,seg(u,0,3.4)).toFixed(4)+')';
    const h=eo(seg(t,18.4,18.8)); $('.t7').style.opacity=h; $('.t7').style.transform='translateY('+((1-h)*30)+'px)';
    [[19.0,'.p1'],[19.75,'.p2'],[20.7,'.p3']].forEach(([t0,c])=>{const p=eob(seg(t,t0,t0+0.4),1.6); const e=$(c); e.style.opacity=clamp01(seg(t,t0,t0+0.1)); e.style.transform='translateX('+lerp(-560,0,p).toFixed(1)+'px)';});
  }
  // ---- S8: book + CTA
  const on8=t>=L.s8-0.3&&t<L.out+0.1; show($('.s8'),on8);
  if(on8){
    const wi=eio(seg(t,L.s8-0.3,L.s8+0.15)); $('.s8').style.clipPath='circle('+(wi*95).toFixed(2)+'% at 50% 30%)';
    const u=t-L.s8;
    const pn=eo(seg(u,-0.1,0.5)); $('.panel').style.transform='translateY('+((1-pn)*80)+'px)';
    const bk=eob(seg(u,0.05,0.8),1.3); $('.book').style.transform='rotateY('+lerp(70,-14,bk).toFixed(2)+'deg) rotate('+(Math.sin(u*1.4)*1.2).toFixed(2)+'deg)';
    $('.bookwrap').style.transform='translateY('+(Math.sin(u*1.6)*6).toFixed(1)+'px)';
    $('.gloss').style.transform='translateX('+lerp(-380,380,seg(u,0.7,1.7)).toFixed(1)+'px)';
    [['.sp1',0.5],['.sp2',0.7],['.sp3',0.9]].forEach(([c,d])=>{const p=eob(seg(u,d,d+0.35),2); const e=$(c); e.style.opacity=clamp01(seg(u,d,d+0.08)); e.style.transform='scale('+p.toFixed(3)+')';});
    const pb=eo(seg(t,21.75,22.2)); $('.pub').style.opacity=pb; $('.pub').style.letterSpacing=lerp(16,6,pb)+'px';
    rise(S.o,t,L.cta,0.09,0.45);
    const ph=eo(seg(t,L.cta+0.4,L.cta+0.85)); $('.cta .ph').style.opacity=ph; $('.cta .ph').style.transform='translateY('+((1-ph)*20)+'px)';
    $('.s8 .dip').style.opacity=eio(seg(t,L.out-0.3,L.out));
  }
  // ---- OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){
    const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2);
  }
  await Promise.all(pending);
};
