const clamp01=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>clamp01((t-a)/(b-a)), lerp=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=(x,o=1.4)=>{const c=o, c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=window.TL; const show=(el,on)=>{el.style.display=on?'block':'none';};
const F=(dir,i,n)=>'fr/'+dir+'/'+String(Math.max(1,Math.min(n,i))).padStart(4,'0')+'.jpg';
const N={verse:78};
let pending=[];
function setSrc(img,src){ if(img.getAttribute('src')!==src){ img.setAttribute('src',src); pending.push(img.decode().catch(()=>{})); } }
function words(el){ const ws=el.textContent.split(' '); el.textContent=''; return ws.map((w,i)=>{const s=document.createElement('span'); s.style.display='inline-block'; s.style.whiteSpace='pre'; s.textContent=w+(i<ws.length-1?' ':''); el.append(s); return s;}); }
function rise(sp,t,t0,st=.09,d=.45,dy=26){ sp.forEach((s,i)=>{const p=eo(seg(t,t0+i*st,t0+i*st+d)); s.style.opacity=p; s.style.transform='translateY('+((1-p)*dy).toFixed(1)+'px)';}); }
function blurIn(el,t,t0,d=.6){ const p=eo(seg(t,t0,t0+d)); el.style.opacity=p; el.style.filter='blur('+((1-p)*12).toFixed(1)+'px)'; el.style.transform='scale('+lerp(1.08,1,p).toFixed(4)+')'; }
const S={};
window.addEventListener('DOMContentLoaded',()=>{ S.a=words($('.t1 .a')); S.b=words($('.t1 .b')); S.o=words($('.cta .o')); });

window.renderAt=async function(t){
  pending=[]; const L=T;
  // S1: letters assemble into a word
  const on1=t<L.s2+0.3; show($('.s1'),on1);
  if(on1){
    const Ls=$$('.L'); const merge=eio(seg(t,2.35,2.85));
    Ls.forEach((l,i)=>{ const t0=0.95+i*0.3; const p=eob(seg(t,t0,t0+0.45),1.6);
      l.style.opacity=clamp01(seg(t,t0,t0+0.15))*(1-merge); l.style.transform='translateY('+lerp(-90,0,p).toFixed(1)+'px) scale('+(lerp(0.5,1,p)*(1-merge*0.4)).toFixed(3)+')';
      l.style.filter='blur('+(merge*8).toFixed(1)+'px)'; });
    const w=$('.word'); w.style.opacity=merge; w.style.filter='blur('+((1-merge)*14).toFixed(1)+'px)'; w.style.transform='scale('+lerp(0.8,1,merge).toFixed(3)+') translateY('+(-Math.sin(t*1.2)*4).toFixed(1)+'px)';
    rise(S.a,t,0.95,0.08,0.45); rise(S.b,t,2.45,0.1,0.5);
    $('.glow').style.transform='scale('+(1+0.08*Math.sin(t*2)+merge*0.3).toFixed(3)+')';
    const out=eio(seg(t,L.s2-0.2,L.s2+0.3)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+out*0.3)+')';
  }
  // S2: cover reveal + "rasm"
  const on2=t>=L.s2-0.2&&t<L.s3+0.3; show($('.s2'),on2);
  if(on2){
    const u=t-L.s2; const ir=eio(seg(u,-0.2,0.4));
    $('.s2').style.clipPath='inset('+((1-ir)*40)+'% '+((1-ir)*30)+'% '+((1-ir)*40)+'% '+((1-ir)*30)+'% round 30px)';
    const z=eio(seg(u,-0.2,3.2)); $('.s2 .cam').style.transform='scale('+lerp(2.1,1.08,z).toFixed(4)+') translateY('+lerp(150,0,z).toFixed(1)+'px)';
    const k=eo(seg(t,5.55,5.95)); $('.plate .k').style.opacity=k; $('.plate .k').style.letterSpacing=lerp(20,8,k)+'px';
    blurIn($('.plate .en'),t,6.75,0.5); blurIn($('.plate .ar'),t,7.0,0.5);
    $('.plate .d').style.opacity=eo(seg(t,7.1,7.5));
  }
  // S3: why spelled this way (sin -> sad)
  const on3=t>=L.s3-0.3&&t<L.s4+0.3; show($('.s3'),on3);
  if(on3){
    const u=t-L.s3; const wi=eio(seg(u,-0.3,0.15)); $('.s3').style.transform='translateY('+((1-wi)*1280).toFixed(1)+'px)';
    const q=eo(seg(u,0,0.4)); $('.q').style.opacity=q; $('.q').style.transform='translateY('+((1-q)*30)+'px)';
    const c=eob(seg(u,0.1,0.6),1.3); $('.card').style.transform='translateY('+lerp(260,0,c).toFixed(1)+'px) scale('+lerp(.9,1,c).toFixed(3)+')';
    $('.w1').style.opacity=eo(seg(u,0.35,0.7));
    const ar=eo(seg(u,0.85,1.15)); $('.arrow').style.opacity=ar; $('.arrow').style.transform='translateX('+((1-ar)*30)+'px)';
    const w2=eob(seg(u,1.05,1.5),1.8); $('.w2').style.opacity=clamp01(seg(u,1.05,1.2)); $('.w2').style.transform='scale('+lerp(1.6,1,w2).toFixed(3)+')';
    $('.ex').style.opacity=eo(seg(t,9.4,9.8)); $('.ln').style.opacity=eo(seg(t,9.8,10.2));
    $('.pbg').style.transform='scale('+lerp(1.05,1.15,seg(u,0,3.4))+')';
  }
  // S4: verse footage + poem title
  const on4=t>=L.s4-0.3&&t<L.s5+0.3; show($('.s4'),on4);
  if(on4){
    const u=t-L.s4; const ir=eio(seg(u,-0.3,0.2)); $('.s4').style.clipPath='circle('+(ir*95).toFixed(2)+'% at 50% 50%)';
    setSrc($('.s4 img'),F('verse',1+Math.floor(Math.max(0,u)*30),N.verse));
    $('.s4 .cam').style.transform='scale('+lerp(1.2,1.04,eo(seg(u,-0.3,1.0))).toFixed(4)+')';
    $('.t4 .k').style.opacity=eo(seg(t,11.1,11.5));
    blurIn($('.t4 .ar'),t,11.55,0.7); $('.t4 .tr').style.opacity=eo(seg(t,12.2,12.6));
  }
  // S5: page, line by line
  const on5=t>=L.s5-0.3&&t<L.s6+0.3; show($('.s5'),on5);
  if(on5){
    const u=t-L.s5; const wi=eio(seg(u,-0.3,0.15)); $('.s5').style.clipPath='polygon(0 0,'+(wi*150)+'% 0,'+(wi*150-50)+'% 100%,0 100%)';
    const fA=837,fE=988,fC=1248; const y=lerp(lerp(fA,fE,eio(seg(t,14.35,14.75))),fC,eio(seg(t,15.0,15.4)));
    const sc=lerp(0.62,0.7,seg(u,0,4)); $('.page').style.transform='translate('+(360-710*sc).toFixed(1)+'px,'+(660-y*sc).toFixed(1)+'px) scale('+sc.toFixed(4)+')';
    $('.hA').style.transform='scaleX('+eo(seg(t,13.5,13.9))+')'; $('.hE').style.transform='scaleX('+eo(seg(t,14.4,14.8))+')'; $('.hC').style.transform='scaleX('+eo(seg(t,15.05,15.45))+')';
    [[$('.tg1'),13.55,14.35],[$('.tg2'),14.45,15.0],[$('.tg3'),15.1,99]].forEach(([e,a,b])=>{ show(e,t>=a&&t<b); const p=eob(seg(t,a,a+0.35),1.5); e.style.top='470px'; e.style.transform='translateX('+lerp(320,0,p).toFixed(1)+'px)';});
    const t5=eo(seg(u,0,0.4)); $('.t5').style.transform='translateY('+((1-t5)*-200)+'px)';
    const st=eob(seg(t,15.6,16.0),1.4); $('.stud').style.opacity=clamp01(seg(t,15.6,15.7)); $('.stud').style.transform='translateY('+lerp(120,0,st)+'px)';
  }
  // S6: book + CTA
  const on6=t>=L.s6-0.3&&t<L.out+0.1; show($('.s6'),on6);
  if(on6){
    const u=t-L.s6; const wi=eio(seg(u,-0.3,0.15)); $('.s6').style.clipPath='circle('+(wi*95).toFixed(2)+'% at 50% 30%)';
    const bk=eob(seg(u,0.0,0.9),1.2); $('.bk').style.transform='rotateY('+lerp(60,-22,bk).toFixed(2)+'deg) translateY('+(Math.sin(u*1.5)*6).toFixed(1)+'px)';
    blurIn($('.ttl .n'),t,17.45,0.6); const by=eo(seg(t,18.55,18.95)); $('.ttl .by').style.opacity=by; $('.ttl .by').style.transform='translateY('+((1-by)*16)+'px)';
    const pb=eo(seg(t,20.2,20.6)); $('.pub').style.opacity=pb; $('.pub').style.letterSpacing=lerp(14,7,pb)+'px';
    rise(S.o,t,L.cta,0.09,0.45); const ph=eo(seg(t,L.cta+0.4,L.cta+0.85)); $('.cta .ph').style.opacity=ph; $('.cta .ph').style.transform='translateY('+((1-ph)*20)+'px)';
    $('.s6 .dip').style.opacity=eio(seg(t,L.out-0.3,L.out));
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pending);
};
