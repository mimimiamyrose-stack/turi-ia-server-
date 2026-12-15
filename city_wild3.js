/* MEGASTRUCTURE · mundo exterior BLAME+: escadarias colossais que descem, salões gigantescos e arcos monumentais.
   Só age em chunks selvagens (fora do muro). Tudo que já existia lá continua; isto é acrescentado. */
(()=>{
const C=CITY,CS=44;
/* decisões determinísticas por chunk (ver hooks em city_wild.js) */
C.wildGS=(cx,cz)=>{if(C.RN(cx,cz,4242)()>.3)return null;return C.RN(cx,cz,4243)()<.5?{x0:5,x1:39,z0:3,z1:41,dir:0}:{x0:3,x1:41,z0:5,z1:39,dir:1}};
C.wildHall=(cx,cz)=>{const q=C.RN(cx,cz,4242)();if(q<.3||q>.64)return null;return{v:Math.floor(C.RN(cx,cz,4244)()*3),H:72+Math.floor(C.RN(cx,cz,4245)()*40)}};
C.wildExtra=W=>{
 const{c,B,M,lb,glow,rr,GS,HL,LV,ox,oz,solids,rowC,colC,gate,WHr,WHc,mob,GLc,tn,mp,ST,RU,BO}=W,pk=a=>a[rr()*a.length|0];
 const GL=pk;
 /* ================= ESCADARIA COLOSSAL (rua gigante que desce até o andar de baixo) ================= */
 if(GS){const d=GS.dir,XZ=(u,v)=>d?[u,v]:[v,u];
  const bb=(mt,u,y,v,du,h,dv,col,sol,o)=>{const[x,z]=XZ(u,v);d?lb(mt,x,y,z,du,h,dv,col,sol,o):lb(mt,x,y,z,dv,h,du,col,sol,o)};
  const gg=(u,y,v,du,h,dv,col,halo)=>{const[x,z]=XZ(u,v);d?glow(x,y,z,du,h,dv,col,halo):glow(x,y,z,dv,h,du,col,halo)};
  const N=36,SHt=.5,TR=.85,U0=3,U1=41,VA=13.25,VB=30.75,WA=15.5,HW=52,uE=U0+N*TR;
  c.name='Escadaria Colossal · Megaestrutura';
  const topA=u=>-(Math.floor((u-U0)/TR)+1)*SHt,topB=u=>-18-(Math.floor((uE-u)/TR)+1)*SHt;
  for(let i=0;i<N;i++){const u=U0+i*TR+TR/2;bb(M.metal,u,-(i+1)*SHt-.3,VA,TR+.02,.3,WA,0x4a4d54,1,{ao:1});
   if(i%6==2){gg(u,-(i+1)*SHt+.05,5.9,.3,.25,.3,pk(GLc),mob?0:4);gg(u,-(i+1)*SHt+.05,20.6,.3,.25,.3,pk(GLc),0)}}
  bb(M.plain,(uE+U1)/2,-18.6,22,U1-uE,.6,33.2,0x474a50,1);
  for(let j=0;j<N;j++){const u=uE-j*TR-TR/2;bb(M.metal,u,-18-(j+1)*SHt-.3,VB,TR+.02,.3,WA,0x4a4d54,1,{ao:1});
   if(j%6==2){gg(u,-18-(j+1)*SHt+.05,22.9+.3,.3,.25,.3,pk(GLc),0);gg(u,-18-(j+1)*SHt+.05,38.1,.3,.25,.3,pk(GLc),mob?0:4)}}
  /* divisória central, paredes do cânion, parede do fundo */
  bb(M.plain,(U0+uE)/2,LV,22,uE-U0,-LV,2,0x2a2c31,1);
  bb(M.plain,(U1+2)/2,LV,4.7,U1-2,HW-LV,1.6,0x2e3136,1);bb(M.plain,(U1+2)/2,LV,39.3,U1-2,HW-LV,1.6,0x2e3136,1);
  bb(M.plain,U1+.4,LV,22,1.6,HW-LV,36.6,0x2a2d32,1);
  /* costelas, luzes e vigas do cânion */
  for(let u=8;u<U1-2;u+=mob?14:10){bb(M.plain,u,0,6.3,1.5,HW-4,1.3,0x23252a,0);bb(M.plain,u,0,37.7,1.5,HW-4,1.3,0x23252a,0);
   gg(u,1.1,7.1,.3,3,.3,pk(GLc),0);gg(u,1.1,36.9,.3,3,.3,pk(GLc),0)}
  for(let u=7;u<U1;u+=12)bb(M.metal,u,HW-6,22,1.8,1.8,37,0x2a2c30,0);
  for(const v of[12,32])bb(M.metal,22,HW-12,v,U1,2.2,2.2,0x34373c,0);
  /* pilares de sustentação sob os lances */
  for(const u of[10,18,26,32]){for(const v of[8.5,19]){const h=topA(u)-LV-.3;if(h>.5)bb(M.plain,u,LV,v,1.8,h,1.8,0x34373c,1)}
   for(const v of[26,36.5]){const h=topB(u)-LV-.3;if(h>.5)bb(M.plain,u,LV,v,1.8,h,1.8,0x34373c,1)}}
  /* portal monumental na entrada */
  bb(M.plain,1.2,0,2.2,3.2,46,3.2,0x34373c,1);bb(M.plain,1.2,0,41.8,3.2,46,3.2,0x34373c,1);
  bb(M.metal,1.2,44,22,3.6,3.4,43.4,0x2a2c30,0);
  for(const v of[6,12,32,38])gg(1.2,43.4,v,.5,.4,3,pk(GLc),0);
  gg(1.4,40,22,.6,.6,.6,0xff3a2f,mob?0:10);
  if(!mob)for(let k=0;k<3;k++)gg(U0+6+k*10,6,22,.5,.5,.5,pk(GLc),9);
 }
 /* ================= SALÃO COLOSSAL (sala de um chunk inteiro, teto altíssimo) ================= */
 if(HL){const H=HL.H,wc=0x2e3136;c.name='Salão Colossal · Megaestrutura';
  const G=[0,13],G2=[31,44];
  for(const[a,b]of[G,G2]){const L=b-a,m=(a+b)/2;
   lb(M.plain,m,0,1,L,H,2,wc,1);lb(M.plain,m,0,43,L,H,2,wc,1);lb(M.plain,1,0,m,2,H,L,wc,1);lb(M.plain,43,0,m,2,H,L,wc,1)}
  /* vergas sobre as passagens (alinhadas aos corredores vizinhos) */
  lb(M.metal,22,34,1,18,H-34,2.4,0x2a2c30,0);lb(M.metal,22,34,43,18,H-34,2.4,0x2a2c30,0);lb(M.metal,1,34,22,2.4,H-34,18,0x2a2c30,0);lb(M.metal,43,34,22,2.4,H-34,18,0x2a2c30,0);
  for(const k of[6,9.5,34.5,38]){for(const w of[2.2,41.8]){lb(M.plain,k,0,w,1.8,H-4,1.6,0x23252a,0);lb(M.plain,w,0,k,1.6,H-4,1.8,0x23252a,0)}}
  for(const k of[13,31])for(const w of[2.6,41.4]){glow(k,1.1,w,.4,4,.4,pk(GLc),0);glow(w,1.1,k,.4,4,.4,pk(GLc),0)}
  /* teto + painéis de luz virados para baixo */
  lb(M.plain,22,H,22,44,3,44,0x25272b,0,{bot:true});
  for(const x of[8,22,36])for(const z of[8,22,36]){const col=pk([0x6a5a22,0x1f5560,0x5a2a30]);B.quad(M.glow,[x-3,H-.05,z-3],[x+3,H-.05,z-3],[x+3,H-.05,z+3],[x-3,H-.05,z+3],col)}
  const pil=(x,z,w,col)=>{lb(M.metal,x,0,z,w+2,2.5,w+2,0x2a2c30,1);lb(M.plain,x,2.5,z,w,H-2.5,w,col,1);lb(M.metal,x,H-7,z,w+2.5,3,w+2.5,0x23252a,0);
   for(let y=14;y<H-10;y+=16)lb(M.metal,x,y,z,w+1,.8,w+1,0x23252a,0);solids.push([x-w/2-3,z-w/2-3,x+w/2+3,z+w/2+3])};
  const stairsZ=(cx_,z0,y0,w,n,tr)=>{for(let k=0;k<n;k++)lb(M.metal,cx_,y0,z0+(n-1-k)*tr+tr/2,w,(k+1)*SHh,tr,0x55585f,1,{ao:1})};
  const SHh=.5;
  if(HL.v==0){ /* hipóstilo + zigurate central */
   for(const x of[10,34])for(const z of[10,34])pil(x,z,5,pk(ST));
   lb(M.plain,22,0,22,25,3,25,0x3a3d44,1);lb(M.plain,22,3,22,16,3,16,0x40434a,1);lb(M.plain,22,6,22,8,3,8,0x474a50,1);
   const sx=(xc,z0,y0,w,n)=>{for(let k=0;k<n;k++)lb(M.metal,xc,y0,z0+(n-1-k)*.7+.35,w,(k+1)*.5,.7,0x55585f,1,{ao:1})};
   sx(22,34.5,0,6,6);sx(22,30,3,5,6);sx(22,26,6,4,6);
   lb(M.metal,22,9,22,6,40,6,0x34373c,1);for(let y=14;y<48;y+=8)glow(22,y,22+3.05,3.4,.35,.2,pk(GLc),mob?0:5);
   solids.push([8,8,36,40]);
  }else if(HL.v==1){ /* nave de dutos + passarela alta com escada */
   for(const[x,z]of[[8,8],[36,8],[8,36],[36,36]]){const rad=3;B.cyl(mp(M.metal),x,0,z,rad,H,8,tn(pk(ST)),{ao:.8});c.bx.push({x0:ox+x-rad,x1:ox+x+rad,y0:0,y1:H,z0:oz+z-rad,z1:oz+z+rad});solids.push([x-5,z-5,x+5,z+5])}
   lb(M.metal,22,38,12,44,5,5,pk(RU),0);lb(M.metal,22,54,33,44,6,6,pk(RU),0);lb(M.metal,12,46,22,5,5,44,pk(ST),0);
   for(let k=4;k<44;k+=8){glow(k,40.6,12,.5,.5,5.2,pk(GLc),0);glow(k,57,33,.5,.5,6.2,pk(GLc),0)}
   for(let k=0;k<20;k++)lb(M.metal,5+k*.85+.425,0,22,.85,(k+1)*.5,6,0x55585f,1,{ao:1});
   lb(M.metal,31.5,9.6,22,19,.4,6,0x4a4d54,1);for(const s of[-1,1]){lb(M.metal,31.5,10,22+s*2.9,19,1.1,.12,0x2a2c30,1,{ao:1})}
   for(const x of[26,32,38])lb(M.plain,x,0,22,.8,9.6,.8,0x2a2c30,0);glow(41,11.2,22,.3,.3,.3,pk(GLc),mob?0:6);
   solids.push([3,19,42,25]);
  }else{ /* corredor de monólitos */
   const sl=(x,z,w,d)=>{lb(M.plain,x,0,z,w,H-12,d,pk(ST),1);for(let k=-w/2+1.5;k<w/2;k+=3)glow(k+x,3,z+d/2+.06,.25,H*.5,.1,pk(GLc),0);solids.push([x-w/2-2,z-d/2-2,x+w/2+2,z+d/2+2])};
   sl(11,6.5,16,4);sl(33,6.5,16,4);sl(11,37.5,16,4);sl(33,37.5,16,4);
   sl(6.5,11,4,10);sl(37.5,11,4,10);sl(6.5,33,4,10);sl(37.5,33,4,10);
   lb(M.metal,22,0,22,7,H*.55,7,0x34373c,1);for(let y=8;y<H*.5;y+=10)glow(22,y,22+3.55,3,.3,.12,pk(GLc),0);solids.push([16,16,28,28]);
  }
  if(!mob)for(let i=0;i<3;i++)B.halo(8+rr()*28,10+rr()*(H-20),8+rr()*28,10,pk(GLc),false,.3);
 }
 /* ================= ARCO MONUMENTAL nos corredores gigantes ================= */
 if(!gate&&(rowC!=colC)){const alongX=rowC,Hh=alongX?WHr:WHc,pc=0x23252a;
  const b=(mt,u,y,v,du,h,dv,col,sol)=>alongX?lb(mt,u,y,v,du,h,dv,col,sol):lb(mt,v,y,u,dv,h,du,col,sol);
  const g=(u,y,v,du,h,dv,col,halo)=>alongX?glow(u,y,v,du,h,dv,col,halo):glow(v,y,u,dv,h,du,col,halo);
  for(const s of[-1,1]){b(M.plain,22,0,22+s*11.6,4.2,Hh-6,2.2,pc,1);g(22,1.1,22+s*10.4,.4,Hh*.6,.3,pk(GLc),0)}
  b(M.metal,22,Hh-10,22,3.4,3.6,31,0x2a2c30,0);g(22,Hh-12,22,1,.8,10,0xff3a2f,mob?0:8)}
};
})();
