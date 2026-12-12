/* ASCII Eye to Heart: adaptación Canvas del original en Python bajo licencia MIT.
   Copyright (c) 2026 ASCII Eye to Heart contributors. Véase LICENSE.txt. */
(() => {
'use strict';
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d', {alpha:false});
if (!ctx) return;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
const mix = (a,b,x) => a+(b-a)*x;
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const ss=(a,b,x)=>ease((x-a)/(b-a));
const sq=x=>x*x, PI=Math.PI, TAU=2*PI;
const wrap=(x,n)=>((x%n)+n)%n;
const hash=n=>{n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967296;};
const T_OPEN=.9, T_OPEN_D=2.2, T_BLINK=4, T_Z0=5.4, T_ZD=28, ZEND=14;
// La interferencia de entrada conserva su duración, independientemente del párpado.
const T_INTRO_SLIP_D=2.4;
const T_SPACE=T_Z0+T_ZD, T_HEART=T_Z0+3.5, HEART_D=26;
const T_FORM=T_HEART+HEART_D;
const rate=Number(document.documentElement.dataset.storyRate)||1;
const rampTime=.75, boost=rate-1;
// Solo se acelera la secuencia de cámara y transformación. La velocidad
// cambia gradualmente en ambos extremos, sin saltos.
const wallSpan=(T_FORM-T_Z0+boost*rampTime)/rate;
const gained=T_FORM-T_Z0-wallSpan;
const integral=u=>u*u*u*(1-.5*u);
function storyTime(real){
 if(!boost||real<=T_Z0)return real;
 const d=real-T_Z0;
 if(d>=wallSpan)return real+gained;
 if(d<rampTime)return real+boost*rampTime*integral(d/rampTime);
 if(d>wallSpan-rampTime){
  const q=(wallSpan-d)/rampTime;
  return real+gained-boost*rampTime*integral(q);
 }
 return real+boost*(d-rampTime*.5);
}
const zoomAt=(t,progress)=>Math.exp(Math.log(ZEND)*progress)*(1+.05*ease(t/T_Z0)+.004*Math.sin(t*.9));
const WO=.78, HU=.30, HL=.20, RI=.27, RP0=.098;
const ramp=" .'^`\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const chips="./:;1xv";
let ww=1,hh=1,cellW=1,cellH=1, cols=0,rows=0,worldH=1,offsetY=0,dpr=1;
const touchLayout=matchMedia('(hover:none) and (pointer:coarse)');
let mobile=false, portrait=false, designRows=0, halfY=.5, eyeStart=0,eyeEnd=0;
let xs,ys,grains,vr,vc,portraitFade;
let activeTouch=null;
let targetX=0,targetY=0, gazeX=0,gazeY=0;
let t=0, paused=false,lastFrame,drawAt=-Infinity,lastPhase=-1;
// Eleva sombras y tonos medios sin elevar el negro ni mover el punto blanco.
// Ambas curvas usan el mismo índice RGB cuantizado y aplican un único factor
// a los tres canales para conservar el tono. Las partículas usan la curva más suave.
const AMBIENT_INK=1<<15;
const rgbTable=new Array(AMBIENT_INK*2);
const hexByte=Array.from({length:256},(_,i)=>i.toString(16).padStart(2,'0'));
for(let r=0;r<32;r++)for(let g=0;g<32;g++)for(let b=0;b<32;b++){
 const id=(r<<10)|(g<<5)|b, peak=Math.max(r,g,b)/31;
 const lift=(1-peak)/(1+1.9*peak);
 for(let mode=0;mode<2;mode++){
  const scale=(255/31)*(1+(mode ? .62 : 1.65)*lift);
  rgbTable[id|(mode*AMBIENT_INK)]='#'+hexByte[Math.round(r*scale)]+hexByte[Math.round(g*scale)]+hexByte[Math.round(b*scale)];
 }
}
let lastInk=-1;
function ink(r,g,b,palette){
 const id=palette|(Math.min(31,Math.max(0,r*31|0))<<10)|(Math.min(31,Math.max(0,g*31|0))<<5)|Math.min(31,Math.max(0,b*31|0));
 if(id!==lastInk){ctx.fillStyle=rgbTable[id];lastInk=id;}
}
function glyph(ch,x,y,r,g,b,palette=0){ink(r,g,b,palette);ctx.fillText(ch,x,y);}
function resize(){
 const b=canvas.getBoundingClientRect();
 if(!b.width||!b.height)return;
 const nextDpr=Math.min(devicePixelRatio||1,2), nextMobile=touchLayout.matches;
 if(b.width===ww&&b.height===hh&&nextDpr===dpr&&nextMobile===mobile&&cols)return;
 ww=b.width; hh=b.height; dpr=nextDpr; mobile=nextMobile;
 portrait=mobile&&hh>ww;
 canvas.width=Math.round(ww*dpr); canvas.height=Math.round(hh*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 // Conserva la cámara y la rejilla de escritorio. En pantallas táctiles,
 // ajusta el ojo al ancho en vertical y extiende la rejilla del cielo en altura.
 worldH=mobile?Math.min(hh*(portrait?1:.94),ww/(portrait?1.68:1.75)):Math.min(hh,ww/1.75);
 designRows=mobile?(portrait?Math.max(24,Math.min(34,Math.round(worldH/10.5))):Math.round(clamp(worldH/10,24,34))):(ww<490?24:34);
 cellH=worldH/designRows;
 rows=portrait?Math.max(designRows,Math.floor(hh/cellH)):designRows;
 offsetY=portrait?(hh-rows*cellH)/2:(hh-worldH)/2;
 halfY=portrait?rows/(2*designRows):.5;
 eyeStart=portrait?Math.max(0,Math.floor(rows/2-.66*designRows)):0;
 eyeEnd=rows-eyeStart;
 cellW=cellH*.565;
 cols=Math.ceil(ww/cellW);
 cellW=ww/cols;
 xs=Float32Array.from({length:cols},(_,i)=>((i+.5)*cellW-ww/2)/worldH);
 ys=Float32Array.from({length:rows},(_,i)=>((i+.5)*cellH-(portrait?rows*cellH:worldH)/2)/worldH);
 portraitFade=portrait?Float32Array.from(ys,y=>1-ss(.50,.65,Math.abs(y))):null;
 grains=Float32Array.from({length:cols*rows},(_,i)=>hash(1001+i*19));
 vr=new Float32Array(rows*cols);
 vc=new Uint8Array(rows*cols);
 ctx.font='600 '+(cellH*.92)+'px "DejaVu Sans Mono", Consolas, monospace';
 ctx.textAlign='center'; ctx.textBaseline='middle';
 drawAt=-Infinity;
}
function noiseFactory(seed){
 const n=128, data=new Float32Array(n*n), gridSizes=[8,24,64,128];
 for(let k=0;k<gridSizes.length;k++){
  const m=gridSizes[k], mul=.61**k;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*m/n,y=j*m/n,xi=x|0,yi=y|0,a=ease(x-xi),b=ease(y-yi);
   const at=(xx,yy)=>hash(seed+k*2399+((yy%m)*m+xx%m)*37);
   data[j*n+i]+=mix(mix(at(xi,yi),at(xi+1,yi),a),mix(at(xi,yi+1),at(xi+1,yi+1),a),b)*mul;
  }
 }
 const avg=data.reduce((a,b)=>a+b,0)/data.length;
 const sd=Math.sqrt(data.reduce((a,b)=>a+sq(b-avg),0)/data.length);
 for(let i=0;i<data.length;i++)data[i]=clamp(.5+(data[i]-avg)/(4*sd));
 return (x,y)=>{
  const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;
  const x0=a&127,y0=(b&127)*128,x1=(a+1)&127,y1=((b+1)&127)*128;
  return mix(mix(data[y0+x0],data[y0+x1],u),mix(data[y1+x0],data[y1+x1],u),v);
 };
}
const skinNoise=noiseFactory(23), gasNoise=noiseFactory(277), detailNoise=noiseFactory(1492);
const fibresA=Float32Array.from({length:1024},(_,i)=>.14+.74*hash(i*33+42));
const fibresB=Float32Array.from({length:1024},(_,i)=>.10+.80*hash(i*21+84));
const stars=Array.from({length:630},(_,i)=>({x:hash(i*31+3)*2-1,y:hash(i*31+4)*2-1,
 d:hash(i*31+5),b:.08+.92*hash(i*31+6)**4,f:1+2.5*hash(i*31+7),p:hash(i*31+8)*TAU,warm:hash(i*31+9)}));
const flecks=Array.from({length:310},(_,i)=>({angle:hash(i*61+5)*TAU,rad:hash(i*61+6),
 at:hash(i*61+7), drift:hash(i*61+8)*2-1, j:hash(i*61+9), ch:chips[i%chips.length]}));
const gazes=[[0,0,0],[1.7,-.030,-.012],[2.9,.041,.006],[4.15,-.018,.005],[5.25,.026,-.011],[6.8,0,0]];
function blink(t){
 const d=t-T_BLINK;
 return d<0||d>.36?0:d<.09?ease(d/.09):d<.12?1:1-ease((d-.12)/.24);
}
function eyeGaze(t){
 let i=1;while(i<gazes.length-1&&t>=gazes[i+1][0])i++;
 const f=ss(gazes[i][0],gazes[i][0]+.22,t), a=gazes[i-1], b=gazes[i];
 const amp=1-ss(T_Z0,T_Z0+3.2,t);
 return [(mix(a[1],b[1],f)+.003*Math.sin(t*1.3)+gazeX*.107)*amp,
         (mix(a[2],b[2],f)+.002*Math.cos(t*1.1)-blink(t)*.03+gazeY*.056)*amp];
}
function heartBeat(t){
 const k=ss(T_HEART+HEART_D-2,T_HEART+HEART_D+1,t);
 const p=wrap(t-(T_HEART+HEART_D),1.4);
 return 1+k*(.10*Math.exp(-sq((p-.16)/.09))+.06*Math.exp(-sq((p-.42)/.12)));
}
// La nebulosa pasa gradualmente de un círculo a la forma implícita del corazón original.
let sr=0,sg=0,sb=0;
function nebula(x,y,t,hm,size,amount){
 if(amount<.003||Math.abs(x)>size*2.4||Math.abs(y)>size*2.1){sr=.002;sg=.002;sb=.004;return;}
 const hx=x/(size*(1+.13*hm)), hy=-y/size, wob=1-.65*hm;
 const a=gasNoise(hx*30+36,hy*30+16+t*.8)-.5;
 const u=hx+wob*.40*(gasNoise(hx*16+80,hy*16+20)-.5)+.05*a;
 const v=hy+wob*.40*(gasNoise(hx*16+45,hy*16+55)-.5)+.05*a;
 const q0=Math.hypot(u,v)/.80-1, h=v+.12;
 const q1=.5*Math.cbrt((u*u+h*h-1)**3-u*u*h**3);
 // Conserva el campo de distancia y profundiza la hendidura en la rejilla móvil.
 const cleft=hm*.19*Math.exp(-sq(u/.255))*ss(.37,.84,h);
 const q=mix(q0,q1,hm)+cleft,inside=clamp(-q/(.80-.35*hm));
 const body=q<0?.50+.50*Math.sqrt(inside):.50*Math.exp(-q*(3+5.4*hm));
 const tex=.78+.43*detailNoise(hx*52+10,hy*52+40);
 const rim=Math.exp(-sq((q+.04)/.14))*(.10+.15*Math.max(0,a))*amount;
 const halo=q>0?.13*Math.exp(-q*1.85)*amount:0;
 const k=body*tex*amount, hlt=inside**.65;
 sr=.003+k*mix(.92,1,hlt)+rim+halo*.78;
 sg=.003+k*mix(.14,.61,hlt)+rim*.14+halo*.08;
 sb=.007+k*mix(.37,.81,hlt)+rim*.42+halo*.32;
}
// El original muestra su primera estela breve antes de la fase espacial.
// Empieza mientras se forma el corazón y deja un intervalo entre pasadas.
const SHOOT_START=T_HEART+7.6, SHOOT_PERIOD=3.25;
// Dos entradas izquierdas, dos centrales y una derecha, con variaciones de ángulo y posición.
const SHOOT_LANES=[-1,0,-1,1,0];
function shootingStar(t,cx,cy){
 const slot=Math.floor((t-SHOOT_START)/SHOOT_PERIOD);
 if(slot<0)return null;
 const seed=slot*331+101;
 const start=SHOOT_START+slot*SHOOT_PERIOD+(slot===0?.45:.74)*hash(seed);
 const life=1.44+.16*hash(seed+45), q=(t-start)/life;
 if(q<=0||q>=1)return null;
 const lane=SHOOT_LANES[slot%SHOOT_LANES.length];
 const lean=hash(seed+10);
 const angle=lane===0?(.30+.20*lean)*(hash(seed+14)<.5?-1:1):
             -lane*(.75+.31*lean);
 const bend=-.12+.24*hash(seed+97);
 const limit=portrait?Math.min(halfY,.96,(ww/(2*worldH)-.09)/Math.max(.72,Math.abs(angle))):Math.min(.66,hh/(2*worldH));
 const y=mix(-limit+.03,limit+.025,mix(q,ease(q),.22));
 const d=y-cy, slope=angle+2*bend*d, norm=1/Math.hypot(1,slope);
 const x=cx-.054+.108*hash(seed+51)+angle*d+bend*d*d;
 const alpha=ss(0,.27,q)*(1-ss(.60,1,q));
 return {x,y,slope,bend,norm,alpha,width:Math.max(.046,1.55*cellW/worldH)};
}
// Proyecta la misma trayectoria curva hacia atrás para la cola y la perturbación.
function streakX(shot,back){return shot.x-back*(shot.slope-shot.bend*back);}
function screen(v){return 1-Math.exp(-2*Math.max(0,v));}
function draw(real){
 const t=storyTime(real);
 if(!cols)return;
 ctx.fillStyle='#000';ctx.fillRect(0,0,ww,hh);lastInk=-1;
 vr.fill(0);vc.fill(0);
 const progress=ss(T_Z0,T_SPACE,t),z=zoomAt(t,progress),iz=1/z;
 const open=ss(T_OPEN,T_OPEN+T_OPEN_D,t)*(1-.985*blink(t));
 const [gx,gy]=eyeGaze(t), px=gx*z,py=gy*z;
 const rp=RP0*(.76+.24*ss(1.8,5.3,t))*(1+.025*Math.sin(1.9*t))*(1+.30*progress);
 const rs=rp*z, near=z<3.4, close=z<2.6, full=rs*.72>1.03;
 const hm=ss(T_HEART,T_HEART+HEART_D,t), beat=heartBeat(real+gained);
 // Amplía el corazón de forma proporcional en vertical, sin cambiar su formación ni latido.
 const heartSize=.17*Math.min(1.15,.085*z**1.25)*beat*(portrait?1+.66*ss(.07,.90,hm):1);
 const nebAmount=1.25*ss(T_HEART,T_HEART+8,t)**1.3;
 const pLose=.65*ss(T_HEART,T_HEART+15,t)+.35*ss(.14,.9,rs);
 const loseOn=ss(T_HEART,T_HEART+1.4,t);
 const warmUp=ease(t/1.2);
 const drift=.03*ss(T_SPACE,T_SPACE+20,real)*Math.sin(real*.07);
 const shot=shootingStar(real,px+drift,py);
 const feather=Math.max(.008,iz/designRows*.82);
 const edgeFalloff=1/(2.25*feather);
 // Atenúa el realce del párpado con las máscaras de acercamiento y parpadeo.
 const lidGrade=close?open*(1-ss(2.05,2.6,z)):0;
 const introSlip=!reduced.matches&&t>=T_OPEN&&t<=T_OPEN+T_INTRO_SLIP_D&&(t-T_OPEN)%.58<.125;
 const slipSeed=Math.floor((t-T_OPEN)/.58);
 for(let row=full?0:eyeStart,end=full?rows:eyeEnd;row<end;row++){
  const y=ys[row],v=y*iz,yy=offsetY+(row+.55)*cellH;
  // El fondo negro fuera de la nebulosa no dibuja glifos. Su luminancia
  // queda por debajo de los umbrales de estrellas y estela: se omiten esas celdas.
  if(portrait&&full&&Math.abs(y-py)>heartSize*2.1)continue;
  const rowInk=portrait&&!full?portraitFade[row]:1;
  if(!rowInk)continue;
  // La perturbación decae mediante una fórmula: no depende de fotogramas anteriores.
  const ageY=shot?shot.y-y:0;
  const wake=shot&&ageY>-.046&&ageY<.20?ss(-.046,.024,ageY)*(1-ss(.035,.20,ageY))*shot.alpha:0;
  const pathX=wake>0?streakX(shot,ageY):0;
  const sh=introSlip&&hash(slipSeed*43+row*313)>.916 ? (hash(row*61)> .5?2:-2):0;
  for(let col=0;col<cols;col++){
   const i=row*cols+col, x=xs[col],u=x*iz,gr=grains[i];
   if(portrait&&full&&Math.abs(x-px-drift)>heartSize*2.4)continue;
   const ax=u-gx,ay=v-gy,r=Math.hypot(ax,ay), vp=v+.055*(u/WO);
   const dist=Math.hypot(x,y);
   let R=.003,G=.003,B=.006, detailGain=0, backdrop=0, char='', starAllowed=full, nebulaShare=full?1:0;
   nebula(x-px-drift,y-py,real,hm,heartSize,nebAmount);
   if(full){R=sr;G=sg;B=sb;}
   else{
    const s=u/WO, wu=s<-.12?.88:1.12;
    const cu=near?Math.max(0,1-sq((s+.12)/wu))**.8:0;
    const cl=near?Math.max(0,1-sq(s-.08))**.9:0;
    const lower=.03*cl+(HL*cl-.03*cl)*(.35+.65*open);
    const upper=mix(lower,-HU*cu,open);
    const du=vp-upper,dl=lower-vp, minD=Math.min(du,dl);
    const inside=near?clamp(.5+minD/feather):1;
    const rim=lidGrade>0?Math.max(0,1-Math.abs(minD)*edgeFalloff):0;
    const edge=rim*lidGrade;
    const pupil=clamp(.5+(rp-r)/feather);
    const limbus=clamp(.5+(RI-r)/feather);
    const az=Math.atan2(ay,ax), ai=((az/TAU*1024)|0)&1023;
    const rn=clamp((r-rp)/(RI-rp),0,1.3), rb=rn*14, q=rb|0;
    const f=.55*fibresA[ai]+.45*mix(fibresB[(ai+131*q)&1023],fibresB[(ai+131*(q+1))&1023],rb-q);
    const ring=.34+.13*Math.sin(az*6)+.028*Math.sin(az*31);
    const band=ss(-.10,.22,rn-ring);
    const mask=(.48+1.05*f)*(1-.82*ss(.62,1,rn))*(.55+.45*ss(0,.07,rn))*(near?.32+.68*ss(0,.16,du):1);
    const pocket=.83+.26*gasNoise(ax*96,ay*96)+.10*Math.sin(az*3+f*4);
    const highlight=Math.exp(-sq((rn-ring)/.07))*(.2+f);
    const ir=mix(.35,.12,band)*mask*pocket+.10*highlight;
    const ig=mix(.20,.075,band)*mask*pocket+.055*highlight;
    const ib=mix(.14,.055,band)*mask*pocket+.035*highlight;
    const side=ss(.40,.95,Math.abs(s));
    const shd=(.38+.62*ss(0,.22,du))*(.72+.28*ss(0,.10,dl))*(1-.30*side);
    const capillary=ss(.93,1,1-Math.abs(2*skinNoise(u*80+40,v*80+70)-1))*(.22+.56*side)*ss(.12,.32,Math.abs(ax));
    const scR=mix(.80*shd,.48,capillary*.50),scG=mix((.82-.12*side)*shd,.15,capillary*.50),scB=mix((.86-.15*side)*shd,.14,capillary*.50);
    let er=near?mix(scR,ir,limbus):ir, eg=near?mix(scG,ig,limbus):ig, eb=near?mix(scB,ib,limbus):ib;
    const vig=.25+.75*ss(0,.30*rs,rs-dist);
    er=mix(er,sr*vig,pupil);eg=mix(eg,sg*vig,pupil);eb=mix(eb,sb*vig,pupil);
    starAllowed=pupil>.49&&inside>.52;
    nebulaShare=pupil*inside;
    // Separa las fibras restantes del iris sin aclarar el centro de la pupila.
    detailGain=(1-pupil)*inside*(limbus*(1.08*f+.45*highlight+.54*pupil)+
                  (near?(1-limbus)*(.37*(1-shd)+.70*edge):0));
    if(z<4){
     const sx=Math.hypot(ax-.075,ay+.040),sy=Math.hypot(ax+.045,ay-.050);
     const shine=(clamp(1-(sx-.028)/(feather+.003))+.42*clamp(1-(sy-.008)/(feather+.003)))*clamp(1-(z-1.6)/2.4)*1.15;
     er+=shine;eg+=shine*.98;eb+=shine*.95;
    }
    if(close&&inside<.999){
     const dd=vp<(upper+lower)*.5?Math.max(0,-du):Math.max(0,-dl);
     const tx=skinNoise(u*95+100,v*95+60);
     const brow=Math.exp(-sq((vp+.41+.10*s*s)/.047));
     const crease=Math.exp(-sq((Math.max(0,-du)-.087)/.026))*(vp<upper?1:0);
     const lowerLine=Math.exp(-sq((Math.max(0,-dl)-.014)/.012))*(vp>lower?1:0);
     const lidScale=(.43+.34*ss(0,.29,dd))*(.65+.55*tx)*(1-.83*brow)*(1-.42*crease);
     const vignette=(1-.88*ss(.15,.96,Math.sqrt(sq(u/.95)+sq(v/.69))));
     // Realza por separado el borde, el pliegue y los laterales de la ceja,
     // sin reforzar la textura del fondo. Suaviza la transición en las esquinas.
     const span=Math.min(1,2*(cu+cl));
     const arch=brow*(3.70-3.40*brow);
     const contours=span*Math.max(.99*rim,.86*crease,.88*lowerLine,arch);
     const outer=lidGrade*(1-inside);
     backdrop=outer*(1-contours);
     detailGain+=1.85*outer*contours;
     const seam=Math.exp(-sq(Math.min(Math.abs(du),Math.abs(dl))/.012))*(1-open)*cu;
     const texture=(.64+.56*gr)*vignette;
     R=mix((.49*lidScale+.21*lowerLine*open+.095*seam)*texture,er,inside);
     G=mix((.30*lidScale+.09*lowerLine*open+.059*seam)*texture,eg,inside);
     B=mix((.23*lidScale+.065*lowerLine*open+.055*seam)*texture,eb,inside);
    }else{R=er;G=eg;B=eb;}
    if(r>rp*1.02&&r<RI&&inside>.52&&loseOn>0){
     const th=.53*rn+.47*(.58*gr+.42*skinNoise(ax*90+12,ay*90+8))+.07*Math.sin(az*3+.8)+.04*Math.sin(az*7-1.2);
     const lost=ss(-.12,.17,pLose-th)*loseOn;
     detailGain*=1-lost;
     R=mix(R,sr*.66,lost);G=mix(G,sg*.66,lost);B=mix(B,sb*.66,lost);
     if(lost>.55&&gr>.34)char=chips[Math.floor(gr*chips.length)];
     if(lost>.93)starAllowed=true;
    }
   }
   if(starAllowed)vc[i]=1;
   const vig2=(1-.39*ss(.37,1.02,dist))*warmUp*rowInk;
   R=screen(R)*vig2;G=screen(G)*vig2;B=screen(B)*vig2;
   const lum=.30*R+.60*G+.10*B, n=clamp(Math.floor((lum**.76+(gr-.5)*.08)*(ramp.length-1)),0,ramp.length-1);
   vr[i]=lum;
   const peak=Math.max(R,G,B);
   if(peak<.042||(!n&&!char))continue;
   const xx=(col+.5+(col>cols*.12&&col<cols*.83?sh:0))*cellW;
   // Ajuste solo de color: el glifo, las máscaras y la oclusión de estrellas
   // conservan la luminancia original. Se reserva margen para los brillos.
   const lift=detailGain>0?Math.min(.95,detailGain)*Math.max(0,1-peak*1.19):0;
   const inkGain=1.19*(1+lift-.29*backdrop);
   let shift=0;
   if(wake>0&&nebulaShare>0&&sr>.045){
    const across=(x-pathX)*shot.norm;
    const room=shot.width-Math.abs(across);
    if(room>0){
     // Desplaza los caracteres de la nebulosa junto a la trayectoria sin mover
     // los fragmentos del iris ni cambiar el corazón, la paleta o la máscara estelar.
     shift=(across<0?-1:1)*room*wake*nebulaShare*ss(.045,.21,sr)*shot.norm*worldH*.72;
    }
   }
   glyph(char||ramp[n],xx+shift,shift===0?yy:yy-shift*shot.slope,R*inkGain,G*inkGain,B*inkGain);
  }
 }
 if(close&&open>.1)lashes(t,z,open);
 // El ambiente conserva su ritmo de aparición, parpadeo, movimiento e intervalos.
 // La cámara acelerada sigue definiendo la proyección y la oclusión de la pupila.
 particleField(real,px,py,rs);
 const ambientProgress=t===real?progress:ss(T_Z0,T_SPACE,real);
 const ambientZoom=t===real?z:zoomAt(real,ambientProgress);
 starscape(real,ambientProgress,ambientZoom,px,py,rs,full,shot);
}
function lashes(t,z,open){
 const strength=ss(.12,.62,open)*(1-ss(1.6,2.6,z))*ease(t/1.2);
 const lashInk=1.28*strength;
 const upperChars="|/\\'";
 for(let i=0;i<42;i++){
  const s=-.91+1.82*i/41,u=s*WO,w=s<-.12?.88:1.12;
  const cu=Math.max(0,1-sq((s+.12)/w))**.8,cl=Math.max(0,1-sq(s-.08))**.9;
  const low=.03*cl+.17*cl*(.35+.65*open), up=mix(low,-HU*cu,open)-.055*s;
  const x=ww/2+u*worldH*z,y=hh/2+up*worldH*z;
  const lean=(s*.055+(hash(i*509)-.5)*.027)*worldH*z, len=(.042+.026*cu)*worldH*z*strength;
  const c=s<-.25?'\\':s>.24?'/':upperChars[0];
  if(x<0||x>ww||y<offsetY||y>hh-offsetY)continue;
  glyph(c,x+lean*.32,y-len*.40,.31*lashInk,.198*lashInk,.14*lashInk);
  if(i%2===0)glyph("'",x+lean*.9,y-len*.83,.35*lashInk,.217*lashInk,.162*lashInk);
 }
}
function particleField(t,px,py,rs){
 const reveal=ss(9.1,13,t)*(1-ss(27,34.5,t));
 if(reveal<=.003)return;
 for(const p of flecks){
  const u=ss(9.3+p.at*11.6,18.4+p.at*13.5,t);
  if(u<=0||u>=1)continue;
  const k=Math.sin(PI*u)**.8*reveal, spin=p.angle+p.drift*u*.92;
  const origin=Math.min(.91,Math.max(.13,rs+.035+p.rad*.24));
  const end=.018+.146*Math.sqrt(p.rad);
  const rad=mix(origin,end,u)*(.86+.24*Math.sin(u*PI));
  const x=Math.cos(spin)*rad+px*(1-u),y=Math.sin(spin)*rad*.72+py*(1-u);
  if(Math.abs(x)*worldH>ww*.49||Math.abs(y)>.47)continue;
  const a=k*(.28+.51*p.j), hot=ss(.25,.84,u);
  glyph(p.ch,ww/2+x*worldH,hh/2+y*worldH,mix(.83,1,hot)*a,mix(.48,.22,hot)*a,mix(.33,.50,hot)*a,AMBIENT_INK);
 }
}
function starscape(t,progress,z,px,py,rs,full,shot){
 const amount=ss(T_Z0+1.5,T_Z0+6,t);
 if(amount<.001)return;
 const span=Math.min(4.5,.085*(t<T_SPACE?z:ZEND*Math.exp(.012*(t-T_SPACE)))**1.25);
 const fly=.008*t+.034*progress+.012*Math.max(0,t-T_SPACE);
 let big=0;
 const place=(x,y,ch,b,w,cross=0)=>{
  const c=Math.floor((ww/2+x*worldH)/cellW),j=Math.floor(y*designRows+rows/2);
  if(j<0||j>=rows||c<0||c>=cols)return false;
  const i=j*cols+c;
  if((!full&&!vc[i])||vr[i]>b*.72)return false;
  const xx=(c+.5)*cellW, yy=offsetY+(j+.55)*cellH, pow=clamp(.19+.95*b);
  const r=mix(.68,1,w)*pow,g=mix(.79,.86,w)*pow,bl=mix(1,.64,w)*pow;
  glyph(ch,xx,yy,r,g,bl,AMBIENT_INK); vr[i]=Math.max(vr[i],b);
  if(cross&&big++<16){
   for(let n=1;n<=cross;n++){
    const f=(1-n/(cross+1))*.67;
    glyph('-',xx+n*cellW,yy,r*f,g*f,bl*f,AMBIENT_INK);glyph('-',xx-n*cellW,yy,r*f,g*f,bl*f,AMBIENT_INK);
    if(n===1){glyph('|',xx,yy-cellH,r*f,g*f,bl*f,AMBIENT_INK);glyph('|',xx,yy+cellH,r*f,g*f,bl*f,AMBIENT_INK);}
   }
  }
  return true;
 };
 for(const a of stars){
  const d=.13+.87*wrap(a.d-fly,1),spread=Math.min(1.1,span*.52);
  const x=a.x*spread/d+px,y=a.y*spread*.68/d+py;
  const vig=full?1:.25+.75*ss(0,.30*rs,rs-Math.hypot(x,y));
  const scint=.35+.65*ss(.14,.81,.5+.5*Math.sin(t*a.f+a.p));
  const b=a.b*scint*(1-ss(.80,1,d))*amount*vig;
  if(b<.047)continue;
  place(x,y,b>.56?'*':b>.25?'+':'.',b,a.warm,b>.53?2+Math.floor(b*2):0);
 }
 if(shot){
  // El campo de estrellas y los fragmentos mantienen su profundidad y máscaras.
  // La estrella fugaz sigue la misma trayectoria que abre paso en el corazón.
  const step=cellH*.70/worldH;
  const trail=shot.slope>.48?'\\':shot.slope<-.48?'/':'|';
  for(let k=7;k>=0;k--){
   const back=k*step, y=shot.y-back,x=streakX(shot,back);
   const xx=ww/2+x*worldH, yy=hh/2+y*worldH;
   if(xx<0||xx>ww||yy<0||yy>hh)continue;
   const r=Math.floor(y*designRows+rows/2),c=Math.floor(xx/cellW);
   const blocked=!full&&r>=0&&r<rows&&c>=0&&c<cols&&!vc[r*cols+c];
   const depth=blocked?1-.65*ss(.12,.68,vr[r*cols+c]):1;
   const fade=sq(1-k/8)*shot.alpha*depth;
   const inkLevel=(k===0?.87:.65)*fade;
   glyph(k===0?'*':k<=3?trail:'.',xx,yy,.90*inkLevel,.95*inkLevel,inkLevel,AMBIENT_INK);
  }
 }
}
function phase(t){
 const n=t<T_Z0?1:t<T_HEART?2:t<27?3:t<T_HEART+HEART_D?4:5;
 if(n!==lastPhase){canvas.dataset.phase=String(n);lastPhase=n;}
}
function tick(now){
 const dt=lastFrame===undefined?0:Math.min(.05,(now-lastFrame)/1000);
 lastFrame=now;
 if(!paused)t+=dt;
 const a=1-Math.exp(-9*dt);gazeX=mix(gazeX,targetX,a);gazeY=mix(gazeY,targetY,a);
 if(now-drawAt>=31&&(!paused||drawAt===-Infinity||Math.abs(gazeX-targetX)+Math.abs(gazeY-targetY)>.004)){
  draw(t); drawAt=now;phase(storyTime(t));
 }
 requestAnimationFrame(tick);
}
function move(e){
 if(e.pointerType==='touch'){
  if(e.type==='pointerdown'){
   if(!e.isPrimary)return;
   activeTouch=e.pointerId;
   canvas.setPointerCapture(e.pointerId);
  }else if(activeTouch!==e.pointerId)return;
 }
 const b=canvas.getBoundingClientRect();
 targetX=clamp(2*(e.clientX-b.left)/b.width-1,-1,1);
 targetY=mobile?clamp(2*(e.clientY-b.top-b.height/2)/worldH,-1,1):clamp(2*(e.clientY-b.top)/b.height-1,-1,1);
 if(paused)drawAt=-Infinity;
}
function center(){targetX=targetY=0;if(paused)drawAt=-Infinity;}
for(const type of ['pointerdown','pointermove'])canvas.addEventListener(type,move,{passive:true});
function endPointer(e){
 if(e.pointerType==='touch'){
  if(e.pointerId!==activeTouch)return;
  activeTouch=null;
 }
 center();
}
for(const type of ['pointerleave','pointercancel','lostpointercapture'])canvas.addEventListener(type,endPointer);
canvas.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')endPointer(e);});
touchLayout.addEventListener('change',resize);
function togglePause(){paused=!paused;drawAt=-Infinity;}
function replay(){t=0;paused=false;targetX=targetY=gazeX=gazeY=0;lastFrame=undefined;drawAt=-Infinity;}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||/^(INPUT|BUTTON|A)$/.test(e.target.tagName))return;
 if(e.key.toLowerCase()==='r'){replay();}
 else if(e.code==='Space'){e.preventDefault();togglePause();}
});
document.addEventListener('visibilitychange',()=>{lastFrame=undefined;});
new ResizeObserver(resize).observe(canvas);
resize();requestAnimationFrame(tick);
})();
