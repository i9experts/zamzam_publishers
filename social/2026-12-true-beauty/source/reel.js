// ---------- helpers ----------
const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; // timeline from build
const show=(el,on)=>{el.style.display=on?'block':'none';};
const F=(dir,i,n)=>'fr/'+dir+'/'+String(Math.max(1,Math.min(n,i))).padStart(4,'0')+'.jpg';
const N={books:109,v1cover:73,heart:49,flip:68,core:96,v2cover:49,v2title:55,contents:79,decree:43,baneen:82};
function setSrc(img,src){ if(img.getAttribute('src')!==src){ img.setAttribute('src',src); pending.push(img.decode().catch(()=>{})); } }
let pending=[];
function words(el){ const ws=el.textContent.split(' '); el.textContent=''; return ws.map((w,i)=>{const s=document.createElement('span'); s.className='w'; s.textContent=w+(i<ws.length-1?' ':''); el.append(s); return s;}); }
function rise(sp,t,t0,st=.09,d=.45,dy=26){ sp.forEach((s,i)=>{const p=eo(seg(t,t0+i*st,t0+i*st+d)); s.style.opacity=p; s.style.transform='translateY('+((1-p)*dy).toFixed(1)+'px)';}); }
function wipe(el,t,t0,d){ const p=eio(seg(t,t0,t0+d)); el.style.clipPath='inset(-20% '+((1-p)*105).toFixed(2)+'% -20% -5%)'; }

const S={};
window.addEventListener('DOMContentLoaded',()=>{
  S.w1=words($('.s1-a')); S.w2=words($('.s2-a')); S.w2b=words($('.s2-b'));
  S.w5=words($('.s5-a')); S.cta=words($('.s6-cta'));
});

// ---------- render ----------
window.renderAt=async function(t){
  pending=[];
  const L=T;
  // S1: mirror
  const s1=$('.s1'); show(s1, t<L.s2+0.6);
  if(t<L.s2+0.6){
    const k=lerp(1.08,1.22,eio(seg(t,0,L.s2)));
    $$('.s1 .half img').forEach(im=>im.style.transform='scale('+k.toFixed(4)+')');
    const open=eio(seg(t,L.s2-0.1,L.s2+0.55));
    $('.s1 .hl').style.transform='translateX('+(-open*380)+'px)'; $('.s1 .hr').style.transform='translateX('+(open*380)+'px)';
    $('.s1 .seam').style.opacity=(0.85*(1-open)*eo(seg(t,0.2,0.9))).toFixed(3);
    const sp=lerp(-200,1500,seg(t,0.3,2.6)); $('.s1 .shine').style.transform='translateY('+sp.toFixed(1)+'px) rotate(-18deg)';
    wipe($('.s1-title'),t,0.15,0.9);
    rise(S.w1,t,0.9);
    $('.s1 .txt').style.opacity=1-seg(t,L.s2-0.35,L.s2);
  }
  // S2: heart footage
  const s2=$('.s2'); const on2=t>=L.s2-0.2&&t<L.s3+0.5; show(s2,on2);
  if(on2){
    const u=t-L.s2; const fi=20+Math.floor(seg(t,L.s2,L.s3)*29);
    setSrc($('.s2 img'),F('heart',fi,N.heart));
    const z=lerp(1.05,1.30,eio(seg(t,L.s2,L.s3+0.3)));
    $('.s2 .cam').style.transform='scale('+z.toFixed(4)+')';
    rise(S.w2,t,L.s2+0.35); rise(S.w2b,t,L.s2+0.9,0.12,0.55);
    // whip out to S3
    const wo=ei(seg(t,L.s3-0.25,L.s3+0.15));
    s2.style.transform='translateY('+(-wo*1300).toFixed(1)+'px)'; s2.style.filter='blur('+(wo*14).toFixed(1)+'px)';
  }
  // S3: title + books
  const s3=$('.s3'); const on3=t>=L.s3-0.25&&t<L.s4; show(s3,on3);
  if(on3){
    const wi=eo(seg(t,L.s3-0.25,L.s3+0.2)); s3.style.transform='translateY('+((1-wi)*700).toFixed(1)+'px)'; s3.style.filter='blur('+((1-wi)*10).toFixed(1)+'px)';
    const u=t-L.s3;
    wipe($('.t-a'),u,0.15,0.5); wipe($('.t-b'),u,0.45,0.9); wipe($('.t-c'),u,1.1,0.55); wipe($('.t-d'),u,1.4,0.8);
    const b1=eob(seg(u,0.6,1.5),1.5), b2=eob(seg(u,0.85,1.75),1.5);
    $('.bk1').style.transform='translate('+lerp(-420,0,b1).toFixed(1)+'px,'+(Math.sin(u*1.3)*4).toFixed(1)+'px) perspective(1200px) rotateY('+lerp(40,18,b1).toFixed(2)+'deg) rotate(-6deg)';
    $('.bk2').style.transform='translate('+lerp(420,0,b2).toFixed(1)+'px,'+(Math.cos(u*1.2)*4).toFixed(1)+'px) perspective(1200px) rotateY('+lerp(-40,-18,b2).toFixed(2)+'deg) rotate(6deg)';
    $$('.bok').forEach((b,i)=>{ b.style.transform='translate('+(Math.sin(u*0.6+i)*14).toFixed(1)+'px,'+(-u*(10+i*4)).toFixed(1)+'px)'; });
    $('.s3 .push').style.transform='scale('+lerp(1,1.04,seg(u,0,4)).toFixed(4)+')';
  }
  // S4: four words
  const on4=t>=L.s4&&t<L.s5; show($('.s4'),on4);
  if(on4){
    const C=L.s4cuts; let i=0; while(i<3&&t>=C[i+1]) i++; const u=t-C[i];
    const shots=[['contents',1,N.contents],['decree',1,N.decree],['core',30,N.core],['baneen',10,N.baneen]];
    const sh=shots[i]; setSrc($('.s4 img'),F(sh[0],sh[1]+Math.floor(u*30),sh[2]));
    $('.s4 .cam').style.transform='scale('+lerp(1.22,1.06,eo(seg(u,0,0.45))).toFixed(4)+')';
    const wd=$$('.s4 .word'); wd.forEach((w,j)=>show(w,j===i));
    const w=wd[i]; const p=eob(seg(u,0.05,0.45),1.6);
    w.style.transform='translateX(-50%) scale('+lerp(0.6,1,p).toFixed(4)+')'; w.style.opacity=clamp01(seg(u,0.05,0.25));
    $('.s4 .band').style.background=i%2?'rgba(24,120,140,.82)':'rgba(150,32,90,.82)';
    $('.s4 .band').style.transform='scaleX('+eo(seg(u,0,0.3)).toFixed(4)+')';
    $('.s4 .count').textContent='0'+(i+1)+' / 04';
  }
  // S5: the page, zoom onto the quote
  const on5=t>=L.s5-0.3&&t<L.s6+0.6; show($('.s5'),on5);
  if(on5){
    const u=t-L.s5;
    const wi=eio(seg(u,-0.3,0.15)); $('.s5').style.clipPath='polygon(0 0,'+(wi*140)+'% 0,'+(wi*140-40)+'% 100%,0 100%)';
    const z=eio(seg(u,0.4,2.0));
    // page 1400x1986 drawn at width 720 (s=.514). quote line ~ (x 330..1220, y 270..360 in 1400 space)
    const sc=lerp(1,1.3,z), cx=lerp(700,676,z), cy=lerp(993,380,z);
    const s0=720/1400; $('.s5 .page').style.transform='translate('+(360-cx*s0*sc).toFixed(1)+'px,'+(560-cy*s0*sc).toFixed(1)+'px) scale('+(s0*sc).toFixed(4)+')';
    const hp=eio(seg(u,1.6,2.6)); $('.s5 .hi1').style.transform='scaleX('+clamp01(hp*2).toFixed(3)+')'; $('.s5 .hi2').style.transform='scaleX('+clamp01(hp*2-1).toFixed(3)+')';
    rise(S.w5,t,L.s5+0.5);
    $('.s5 .leak').style.opacity=(0.9*Math.sin(Math.PI*seg(t,L.s6-0.5,L.s6+0.6))).toFixed(3);
    $('.s5').style.opacity=(1-eio(seg(t,L.s6-0.05,L.s6+0.55))).toFixed(3);
  }
  // S6: the two books, real footage + CTA
  const on6=t>=L.s6&&t<L.out+0.2; show($('.s6'),on6);
  if(on6){
    const u=t-L.s6; setSrc($('.s6 img'),F('books',1+Math.floor(u*28),N.books));
    $('.s6 .cam').style.transform='scale('+lerp(1.12,1.0,eo(seg(u,0,1.2))).toFixed(4)+')';
    $$('.s6 .chip').forEach((c,i)=>{const p=eob(seg(u,0.3+i*0.3,0.8+i*0.3),1.5); c.style.transform='translateX('+lerp(-460,0,p).toFixed(1)+'px)';});
    rise(S.cta,t,L.cta,0.08,0.45);
    const ph=eo(seg(t,L.cta+0.5,L.cta+1.0)); $('.s6 .phone').style.opacity=ph; $('.s6 .phone').style.transform='translateY('+((1-ph)*20)+'px)';
    const dip=eio(seg(t,L.out-0.35,L.out)); $('.s6 .dip').style.opacity=dip;
  }
  // OUTRO (original 1080x1920 scenes, timescaled)
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){
    const u=t-L.out, d1=L.o1, d2=L.o2;
    const which=u<d1?0:u<d1+d2?1:2;
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2);
  }
  await Promise.all(pending);
};
