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
const fadeOut=(el,t,a,d=.3)=>{el.style.opacity=(+el.style.opacity*(1-eo(seg(t,a,a+d)))).toFixed(3);};
// split title letters
['.tq','.tm'].forEach(s=>{const e=$(s);const tx=e.textContent;e.textContent='';[...tx].forEach(c=>{const sp=document.createElement('span');sp.textContent=c===' '?'\u00a0':c;e.appendChild(sp);});});
// dust + sparkles (4-point only)
const DU=[];(function(){let a=7;const r=()=>{a=(a*9301+49297)%233280;return a/233280;};const box=$('.dust');
 for(let i=0;i<34;i++){const e=document.createElement('i');const z=2+r()*5;e.style.width=e.style.height=z+'px';box.appendChild(e);DU.push({e,x:r()*720,y:r()*1280,v:8+r()*26,ph:r()*6.28,k:'d'});}
 for(let i=0;i<10;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');const z=16+r()*26;s.setAttribute('width',z);s.setAttribute('height',z);s.innerHTML='<use href="#spk"/>';box.appendChild(s);DU.push({e:s,x:r()*680,y:r()*1240,v:4+r()*10,ph:r()*6.28,k:'s'});}})();
// page camera (p1 natural 1801px wide)
const BOX={full:[900,1100,1900,640],arabi:[960,862,1050,560],eng:[900,1000,1700,560],brk:[820,798,900,560],mush:[900,1050,1900,520]};
function cam(b){const [cx,cy,w,Y]=b; const S=680/w; return [S,360-cx*S,Y-cy*S];}
const PHL={arabi:[470,818,990,90],brk:[525,770,590,58]};

window.renderAt=async function(t){
  pend.length=0; const L=T;
  // background life
  $('.rays').style.transform='rotate('+(t*6).toFixed(2)+'deg)';
  $('.ghost').style.transform='rotate('+(-t*4).toFixed(2)+'deg)';
  DU.forEach(o=>{const y=((o.y-t*o.v)%1300+1300)%1300-10, x=o.x+Math.sin(t*0.7+o.ph)*14; const tw=o.k==='s'?0.3+0.7*Math.abs(Math.sin(t*1.8+o.ph)):0.35+0.5*Math.abs(Math.sin(t*2.4+o.ph));
    o.e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'+(o.k==='s'?' rotate('+(t*25).toFixed(0)+'deg) scale('+(0.5+0.6*tw).toFixed(2)+')':''); o.e.style.opacity=tw.toFixed(2);});
  show($('.dust'),t<L.out+0.3); show($('.fx'),t<L.out+0.3);
  $('.leak').style.opacity=(0.35+0.3*Math.sin(t*0.9)).toFixed(3);
  // page wall visible during hook + audience
  const wallOn=Math.max(1-eo(seg(t,4.4,5.0)), Math.min(eo(seg(t,L.tal-0.6,L.tal)),1-eo(seg(t,L.kitab-0.3,L.kitab+0.1))));
  $('.wall').style.opacity=wallOn.toFixed(3); show($('.wall'),wallOn>0.001);
  if(wallOn>0.001){ [['.w1',34,0],['.w2',-30,-900],['.w3',38,-300]].forEach(([s,v,o])=>{const y=((o+t*v)%1000+1000)%1000-1000; $(s).style.transform='translateY('+y.toFixed(1)+'px)';}); }

  // S1 hook
  const on1=t<L.pesh+0.3; show($('.s1'),on1);
  if(on1){
    const p1=seg(t,L.hook,L.hook+0.6); const h1=$('.h1'); h1.style.opacity=clamp01(p1*2); h1.style.transform='scale('+lerp(1.7,1,eob(p1,1.2)).toFixed(3)+')'; h1.style.filter='blur('+((1-eo(p1))*12).toFixed(1)+'px)';
    rise($('.h2'),t,L.parh,0.5,40);
    $('.strk').style.setProperty('--s',eo(seg(t,L.samaj-0.35,L.samaj)).toFixed(3));
    const dim=eo(seg(t,L.samaj,L.samaj+0.3)); $('.h2').style.opacity=(+$('.h2').style.opacity*(1-0.45*dim)).toFixed(3);
    popS($('.h3'),t,L.samaj,0.5,2.0,'rotate('+(Math.sin(t*3)*1.5).toFixed(2)+'deg)');
    const w=seg(t,L.samaj+0.05,L.samaj+1.1); $('.wave').style.opacity=(w>0&&w<1?(1-w):0).toFixed(3); const wr=10+eo(w)*900; $('.wave').style.width=$('.wave').style.height=wr+'px'; $('.wave').style.margin=(-wr/2)+'px';
    const out=eio(seg(t,L.pesh-0.3,L.pesh+0.25)); $('.s1').style.opacity=1-out; $('.s1').style.transform='scale('+(1+0.5*out).toFixed(3)+')'; $('.s1').style.filter='blur('+(out*8).toFixed(1)+'px)';
  }
  // S2 reveal
  const on2=t>=L.pesh-0.3&&t<L.arabi+0.2; show($('.s2'),on2);
  if(on2){
    const mp=seg(t,L.pesh-0.3,L.pesh+0.7); const ms=eob(mp,1.1);
    const settle=eio(seg(t,L.qme-0.1,L.qme+0.6)); // move down after title
    const zoom=ei(seg(t,L.arabi-0.75,L.arabi+0.1));
    const sc=lerp(1.25,0.82,settle)*Math.max(0.001,ms)*(1+zoom*9);
    const ty=lerp(0,140,settle)-zoom*180;
    $('.medw').style.opacity=clamp01(mp*3); $('.medw').style.transform='translateY('+ty.toFixed(1)+'px) scale('+sc.toFixed(3)+') rotate('+(lerp(-200,0,eo(mp))+zoom*60+Math.sin(t*0.8)*3).toFixed(2)+'deg)';
    $('.halo').style.opacity=(0.6+0.4*Math.sin(t*2.2)).toFixed(3);
    $$('.tq span').forEach((e,i)=>{const a=L.qme+i*0.07; const p=eob(seg(t,a,a+0.45),1.5); e.style.opacity=clamp01(seg(t,a,a+0.15)); e.style.transform='translateY('+((1-p)*-120).toFixed(1)+'px) rotate('+((1-clamp01(p))*-20).toFixed(1)+'deg)';});
    const mp2=eo(seg(t,L.qme+0.5,L.qme+1.2)); $('.tm').style.opacity=mp2; $('.tm').style.letterSpacing=lerp(40,10,mp2).toFixed(1)+'px';
    const pl=eob(seg(t,L.surah,L.surah+0.5),1.3); $('.pill').style.opacity=clamp01(seg(t,L.surah,L.surah+0.15)); $('.pill').style.transform='translateX(-50%) scaleX('+Math.max(0,pl).toFixed(3)+')';
    rise($('.pu'),t,L.surah+0.3,0.5,26);
    const sp=seg(t,L.mukam,L.mukam+0.45); const st=$('.stamp'); st.style.opacity=clamp01(sp*4); st.style.transform='rotate('+lerp(-40,-12,eo(sp)).toFixed(1)+'deg) scale('+lerp(2.6,1,eob(sp,1.1)).toFixed(3)+')';
    const out=eo(seg(t,L.arabi-0.75,L.arabi-0.35)); $('.t2').style.opacity=(1-out).toFixed(3); ['.pill','.pu','.stamp'].forEach(s=>{$(s).style.opacity=(+$(s).style.opacity*(1-out)).toFixed(3);});
    $('.s2').style.opacity=1-eo(seg(t,L.arabi-0.15,L.arabi+0.2));
  }
  // S3 page camera
  const on3=t>=L.arabi-0.35&&t<L.tarj+0.2; show($('.s3'),on3);
  if(on3){
    const ip=eo(seg(t,L.arabi-0.35,L.arabi+0.35)); $('.s3').style.clipPath='circle('+(ip*1500).toFixed(0)+'px at 50% 42%)';
    const keys=[[L.arabi-0.35,'full'],[L.arabi+0.1,'arabi'],[L.eng-0.05,'eng'],[L.brk-0.05,'brk'],[L.mush-0.05,'mush']];
    let i=0; for(let j=0;j<keys.length;j++) if(t>=keys[j][0]) i=j;
    const a=cam(BOX[keys[Math.max(0,i-1)][1]]), b=cam(BOX[keys[i][1]]); const p=eio(seg(t,keys[i][0],keys[i][0]+0.6));
    const S=Math.exp(lerp(Math.log(a[0]),Math.log(b[0]),p)), tx=lerp(a[1],b[1],p), ty=lerp(a[2],b[2],p);
    const drift=Math.sin(t*0.9)*6;
    $('.pcam').style.transform='translate('+(tx+drift).toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+S.toFixed(4)+')';
    const k=keys[i][1]; const h=PHL[k]; const hp=h?eo(seg(t,keys[i][0]+0.4,keys[i][0]+0.7))*(1-eo(seg(t,(keys[i+1]||[99])[0]-0.15,(keys[i+1]||[99])[0]+0.1))):0;
    if(h){const e=$('.phl'); e.style.left=h[0]+'px'; e.style.top=h[1]+'px'; e.style.width=h[2]+'px'; e.style.height=h[3]+'px'; e.style.borderWidth=(5/S).toFixed(1)+'px'; e.style.borderRadius=(16/S).toFixed(1)+'px';}
    $('.phl').style.opacity=hp.toFixed(3);
    // highlighter sweep on English line during 'eng'
    const mk=$('.mark'); mk.style.left='180px'; mk.style.top='938px'; mk.style.width='740px'; mk.style.height='40px';
    const mkp=eio(seg(t,L.eng+0.45,L.eng+1.2)); mk.style.transform='scaleX('+mkp.toFixed(3)+')'; mk.style.opacity=(t<L.brk-0.1?1:1-eo(seg(t,L.brk-0.1,L.brk+0.2))).toFixed(3);
    [['.l0',L.arabi+0.3,L.eng-0.15],['.l1',L.eng+0.3,L.brk-0.15],['.l2',L.brk+0.3,L.mush-0.15]].forEach(([s,a0,b0])=>{const e=$(s); const pi=eob(seg(t,a0,a0+0.45),1.5), po=eio(seg(t,b0,b0+0.25));
      e.style.opacity=(clamp01(seg(t,a0,a0+0.12))*(1-po)).toFixed(3); e.style.transform='translateX(-50%) translateY('+(po*40).toFixed(1)+'px) scale('+(Math.max(0,pi)).toFixed(3)+')';});
    const ez=$('.easy'); rise($('.e1'),t,L.mush+0.35,0.45,30); popS($('.e2'),t,L.mush+0.9,0.5,1.9);
    ez.style.display=t>L.mush?'block':'none';
    const out=eio(seg(t,L.tarj-0.45,L.tarj+0.05)); $('.s3').style.opacity=1; $('.pcam').style.opacity=1;
    $('.s3').style.transform='translateY('+(-1280*out).toFixed(1)+'px)';
  }
  // S4 credits
  const on4=t>=L.tarj-0.45&&t<L.naya+0.2; show($('.s4'),on4);
  if(on4){ const u=t-L.tarj;
    const inp=eio(seg(t,L.tarj-0.45,L.tarj+0.05)); $('.s4').style.transform='translateY('+(1280*(1-inp)).toFixed(1)+'px)';
    frame($('.vtitle'),'title',u+0.45,0.16);
    const kb=seg(t,L.tarj,L.naya); $('.vtitle').style.transform='scale('+lerp(1.05,1.25,kb).toFixed(3)+')';
    $('.vfr').style.transform='rotate('+(lerp(-4,2,eio(kb))).toFixed(2)+'deg) translateY('+(Math.sin(t*1.3)*6).toFixed(1)+'px)';
    const n1=$('.n1'); const a1=eo(seg(t,L.tarj+0.05,L.tarj+0.55)); n1.style.opacity=a1*(1-eo(seg(t,L.iro-0.3,L.iro))); n1.style.clipPath='inset(0 '+((1-a1)*50).toFixed(1)+'% 0 '+((1-a1)*50).toFixed(1)+'%)';
    const a2=eo(seg(t,L.iro,L.iro+0.5)); const n2=$('.n2'); n2.style.opacity=a2; n2.style.transform='translateX(calc(-50% + '+((1-a2)*-500).toFixed(1)+'px))';
    const a3=eo(seg(t,L.mufti,L.mufti+0.5)); const n3=$('.n3'); n3.style.opacity=a3; n3.style.transform='translateX(calc(-50% + '+((1-a3)*500).toFixed(1)+'px))';
    const out=eio(seg(t,L.naya-0.45,L.naya+0.05)); $('.s4').style.opacity=1-out; if(out>0) $('.s4').style.transform='scale('+(1-0.25*out).toFixed(3)+') rotate('+(-6*out).toFixed(2)+'deg)';
  }
  // S5 features carousel
  const on5=t>=L.naya-0.45&&t<L.tal+0.1; show($('.s5'),on5);
  if(on5){
    frame($('.vcover'),'cover',t-L.naya+0.3,0.5); frame($('.vcont'),'contents',t-L.fehr+0.3,0.5); frame($('.vindex'),'index',t-L.index,0.45); frame($('.vlens'),'index',t-L.index,0.45);
    // carousel position: 0 at naya, 1 at fehr, 2 at index
    const pos=eio(seg(t,L.fehr-0.15,L.fehr+0.45))+eio(seg(t,L.index-0.15,L.index+0.4));
    $$('.cf').forEach((e,i)=>{const d=i-pos; const x=d*470, rz=d*-6, ry=d*-35, z=-Math.abs(d)*260;
      e.style.transform='translateX('+x.toFixed(1)+'px) translateZ('+z.toFixed(0)+'px) rotateY('+ry.toFixed(1)+'deg) rotate('+rz.toFixed(1)+'deg) translateY('+(Math.sin(t*1.6+i)*6).toFixed(1)+'px)';
      e.style.opacity=clamp01(1.4-Math.abs(d)*0.7).toFixed(3); e.style.zIndex=10-Math.round(Math.abs(d)*3);});
    const ent=eob(seg(t,L.naya-0.45,L.naya+0.2),1.2); $('.car').style.transform='translateY('+((1-ent)*900).toFixed(1)+'px)';
    popS($('.rib'),t,L.naya+0.2,0.4,1.8,'rotate(38deg)');
    [['.f0',L.naya+0.15,L.fehr-0.2],['.f1',L.fehr+0.2,L.index-0.2],['.f2',L.index+0.2,L.talash-0.2],['.f3',L.talash+0.2,99]].forEach(([s,a0,b0])=>{const e=$(s); const pi=eob(seg(t,a0,a0+0.45),1.4), po=eio(seg(t,b0,b0+0.25));
      e.style.opacity=(clamp01(seg(t,a0,a0+0.12))*(1-po)).toFixed(3); e.style.transform='translateX(-50%) scale('+Math.max(0,pi).toFixed(3)+') translateY('+(po*-30).toFixed(1)+'px)';});
    // magnifier lens over index card (card 420x747; frame img width 420 -> lens img 2x)
    const lp=seg(t,L.talash,L.tal-0.3); const lo=eo(seg(t,L.talash,L.talash+0.4))*(1-eo(seg(t,L.tal-0.4,L.tal-0.1)));
    const lx=lerp(60,240,0.5+0.5*Math.sin(lp*5.2-1.2)), ly=lerp(140,470,eio(lp));
    const ln=$('.lens'); ln.style.opacity=lo.toFixed(3); ln.style.left=(lx-110)+'px'; ln.style.top=(ly-110)+'px'; ln.style.transform='scale('+(0.6+0.4*lo).toFixed(3)+')';
    $('.vlens').style.left=(110-lx*2).toFixed(1)+'px'; $('.vlens').style.top=(110-ly*2).toFixed(1)+'px';
    const out=eio(seg(t,L.tal-0.45,L.tal)); $('.s5').style.opacity=1-out; $('.s5').style.transform='scale('+(1+0.3*out).toFixed(3)+')';
  }
  // S6 audience
  const on6=t>=L.tal-0.45&&t<L.kitab+0.2; show($('.s6'),on6);
  if(on6){
    rise($('.aud'),t,L.tal-0.35,0.45,30);
    [['.a0',L.tal,-1],['.a1',L.asa,1],['.a2',L.naw,-1]].forEach(([s,a0,dir],i)=>{const e=$(s); const p=eob(seg(t,a0,a0+0.5),1.3);
      e.style.opacity=clamp01(seg(t,a0,a0+0.12)); e.style.transform='translateX('+((1-p)*dir*800).toFixed(1)+'px) rotate('+((1-clamp01(p))*dir*8+Math.sin(t*1.5+i)*1.2).toFixed(2)+'deg)';
      e.querySelector('svg').style.transform='scale('+(1+0.08*Math.sin(t*3+i)).toFixed(3)+')';});
    const out=eio(seg(t,L.kitab-0.35,L.kitab+0.1)); $('.s6').style.opacity=1-out;
  }
  const on6b=t>=L.kitab-0.35&&t<L.samjh+0.2; show($('.s6b'),on6b);
  if(on6b){ const u=t-L.kitab;
    const ip=eo(seg(t,L.kitab-0.35,L.kitab+0.3)); $('.s6b').style.clipPath='inset('+((1-ip)*50).toFixed(1)+'% 0 '+((1-ip)*50).toFixed(1)+'% 0)';
    const kb=seg(t,L.kitab-0.35,L.samjh+0.2); $('.q1r').style.transform='translateY('+lerp(-40,-300,eio(kb)).toFixed(1)+'px) scale('+lerp(1.15,1.02,kb).toFixed(3)+')';
    rise($('.ghar'),t,L.kitab+0.2,0.5,30); popS($('.ghar span'),t,L.kitab+0.9,0.5,1.8);
    $('.s6b').style.opacity=1-eio(seg(t,L.samjh-0.3,L.samjh+0.1));
  }
  // S7 message + CTA
  const on7=t>=L.samjh-0.3&&t<L.out+0.4; show($('.s7'),on7);
  if(on7){
    [['.m0',L.samjh],['.m1',L.amal],['.m2',L.roshan]].forEach(([s,a0],i)=>{const e=$(s); const p=seg(t,a0-0.05,a0+0.45);
      e.style.opacity=clamp01(p*3); e.style.filter='blur('+((1-eo(p))*14).toFixed(1)+'px)'; e.style.transform='scale('+lerp(1.5,1,eob(p,1.2)).toFixed(3)+')';});
    $('.m2 span').style.boxShadow='0 0 '+(30+30*Math.sin(t*3)).toFixed(0)+'px rgba(255,214,120,.6)';
    const mo=eio(seg(t,L.cta-0.5,L.cta)); $('.mw').style.opacity=1-mo; $('.mw').style.transform='translateY('+(-200*mo).toFixed(1)+'px)';
    const bp=seg(t,L.cta-0.35,L.cta+0.6); const fl=Math.sin(t*1.8)*8;
    $('.bk3').style.opacity=clamp01(bp*4);
    $('.bk3').style.transform='translateY('+(lerp(520,0,eob(bp,1.15))+fl).toFixed(1)+'px) scale('+lerp(0.7,1,eo(bp)).toFixed(3)+') rotate('+(lerp(-8,0,eo(bp))+Math.sin(t*1.2)*0.8).toFixed(2)+'deg)';
    $('.bsh').style.transform='scaleX('+(1-fl/80).toFixed(3)+')';
    $('.shine').style.backgroundPosition=(lerp(120,-30,eio(seg(t,L.cta+0.6,L.cta+1.5))))+'% 0';
    popS($('.cta'),t,L.cta+0.25,0.5,2,'translateX(-50%)');
    rise($('.ccta'),t,L.cta+0.45,0.4,20);
    popS($('.wa'),t,L.cta+0.7,0.45,1.9); rise($('.web'),t,L.cta+0.9,0.4,16);
    rise($('.zz'),t,L.zz,0.45,24); $('.zz').style.textShadow='0 0 '+(24*eo(seg(t,L.zz,L.zz+0.6))).toFixed(0)+'px rgba(255,214,120,.8)';
  }
  // OUTRO
  const onO=t>=L.out; show($('.out'),onO);
  if(onO){ const u=t-L.out, d1=L.o1, d2=L.o2; const which=u<d1?0:u<d1+d2?1:2;
    $('.out').style.opacity=eo(seg(u,0,0.35));
    OUT.forEach((sc,i)=>show(sc.root,i===which));
    if(which===0) OUT[0].render(u*2.4/d1); else if(which===1) OUT[1].render((u-d1)*2.2/d2); else OUT[2].render(u-d1-d2); }
  await Promise.all(pend);
};
