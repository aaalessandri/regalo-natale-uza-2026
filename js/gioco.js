/* ===== PIXEL ART ===== */
// Data di partenza: cambiala qui se vuoi l'orario esatto del volo (ora italiana)
const PARTENZA=new Date('2027-02-22T00:00:00+01:00'),RITORNO=new Date('2027-03-01T00:00:00+01:00');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#2a1420';
const rnd=(a,b)=>a+Math.random()*(b-a);
const hash=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
function pen(c){
  const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
  const P=(f,...a)=>{for(let i=0;i<a.length;i+=2)R(a[i],a[i+1],1,1,f)};
  const E=(cx,cy,rx,ry,f)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++){const w=rx*Math.sqrt(Math.max(0,1-((y-cy)/ry)**2));const a=Math.round(cx-w),b=Math.round(cx+w);R(a,y,b-a+1,1,f)}};
  const L=(x0,y0,x1,y1,f,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,t,t,f)};
  const G=(pts,f)=>{const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],yy=y+.5;if((p[1]<=yy)!==(q[1]<=yy))xs.push(p[0]+(yy-p[1])/(q[1]-p[1])*(q[0]-p[0]))});xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(xs[i],y,Math.round(xs[i+1])-Math.round(xs[i]),1,typeof f=='function'?f(y):f)}};
  return{c,R,P,E,L,G};
}
function mk(w,h,fn,outline){
  const k=document.createElement('canvas');k.width=w;k.height=h;const c=k.getContext('2d');fn(pen(c));
  if(outline){const s=c.getImageData(0,0,w,h),a=s.data,o=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>0;c.fillStyle=outline;const q=[];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!o(x,y)&&(o(x-1,y)||o(x+1,y)||o(x,y-1)||o(x,y+1)))q.push([x,y]);q.forEach(p=>c.fillRect(p[0],p[1],1,1))}
  return k;
}
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function sky(c,w,h,cols){const im=c.createImageData(w,h),k=cols.map(hx),n=k.length-1;for(let y=0;y<h;y++){const t=y/h*n,i=Math.min(n-1,t|0),f=Math.max(0,Math.min(1,(t-i-.5)*1.8+.5));for(let x=0;x<w;x++){const q=k[f*16>BAY[(y&3)*4+(x&3)]+.5?i+1:i],o=(y*w+x)*4;im.data[o]=q[0];im.data[o+1]=q[1];im.data[o+2]=q[2];im.data[o+3]=255}}c.putImageData(im,0,0)}

/* --- Uzo --- */
const uzo=b=>mk(44,64,({R,P,E,L,G})=>{
  const s='#eeb48e',sh='#d9906e',lt='#fbcfaa',h='#33211f',hl='#5a3b30',g='#4d6b4b',gd='#35503a',gl='#6b8a62',k='#302d3a',kl='#4a4657',au='#e6b04a';
  R(14,53,7,8,'#3b4a78');R(23,53,7,8,'#3b4a78');R(14,53,2,8,'#5268a0');R(23,53,2,8,'#5268a0');R(12,60,9,3,'#f3ead8');R(23,60,9,3,'#f3ead8');R(12,62,9,1,'#b8a99a');R(23,62,9,1,'#b8a99a');
  R(10,39,24,14,g);R(8,41,3,11,g);R(33,41,3,11,gd);R(7,43,2,8,gl);R(29,40,4,13,gd);R(11,40,3,12,gl);R(10,52,24,2,'#2c4030');
  R(7,51,4,1,'#2c4030');R(33,51,4,1,'#2c4030');R(7,52,4,3,s);R(33,52,4,3,sh);
  for(let i=0;i<18;i++)P(i%2?gl:gd,10+hash(i,1)*23|0,41+hash(i,2)*10|0);
  G([[14,37],[30,37],[24,53],[19,53]],k);R(20,41,1,11,kl);
  E(21.5,37,10,3,k);E(21.5,36,8,2,kl);P('#f3ead8',16,45,17,50);P('#9aa',27,45);
  // testa
  R(9,14,26,16,s);R(10,30,24,3,s);R(12,33,20,2,s);R(14,35,16,2,s);R(32,15,3,15,sh);R(30,30,4,3,sh);
  R(7,22,2,6,s);R(35,22,2,6,sh);P(sh,8,24,8,25);P(au,7,28,6,29,6,30,7,31,8,30,8,29);
  // barba corta
  R(10,30,24,3,'#d29b7d');R(12,33,20,2,'#bd8a72');R(14,35,16,2,'#b07f6b');for(let y=29;y<36;y++)for(let x=11+Math.max(0,y-31);x<33-Math.max(0,y-31);x++)if((x+y)%2&&hash(x,y)>.45)P('#8f6455',x,y);
  // capelli
  R(9,13,2,8,'#7a5344');R(33,13,2,8,'#694539');R(9,11,2,5,h);R(33,10,2,7,h);
  G([[9,14],[8,9],[12,5],[18,2],[27,1],[33,4],[37,10],[35,16],[32,13],[24,12],[15,13],[11,16]],h);
  L(13,8,20,4,hl);L(16,9,24,4,hl);L(20,9,28,4,hl);L(25,9,31,5,hl);L(29,10,33,7,hl);P(h,20,11,25,11,26,11,30,12);
  R(14,15,7,1,lt);R(9,14,26,1,h);
  // occhi e occhiali
  R(12,17,7,2,h);R(25,17,7,2,h);P(h,11,18,32,18);
  if(b){R(13,24,5,1,INK);R(26,24,5,1,INK)}else for(const x of[13,26]){R(x,22,5,4,'#fff');R(x+1,22,3,4,'#4a2a1e');R(x+2,22,1,2,INK);P('#fff',x+1,22);R(x,21,5,1,h)}
  for(const x of[11,24]){R(x+2,19,6,1,au);R(x+2,28,5,1,au);P(au,x+1,20,x+8,20,x+1,27,x+7,27,x+8,26);R(x,21,1,6,au);R(x+9,21,1,5,au);P('#fff6cc',x+3,19,x,22)}
  R(20,22,4,1,au);R(8,22,3,1,au);R(34,22,2,1,au);
  R(21,26,2,2,sh);P(lt,20,25,20,26);R(20,28,4,1,sh);
  // baffi
  R(17,29,4,1,h);R(23,29,4,1,h);R(15,30,14,1,h);R(14,31,4,1,h);R(26,31,4,1,h);P(h,13,31,12,30,30,31,31,30);
  R(18,32,8,1,'#8f3440');P('#8f3440',17,31,26,31);R(19,33,6,1,'#e07a7c');
},INK);
/* --- Uza --- */
const uza=b=>mk(44,64,({R,P,E,L,G,c})=>{
  const s='#efb890',sh='#d58f6c',h='#40261f',hm='#5f3a2a',hl='#93603c',k='#24222c',kl='#3d3a49',lp='#a01f38';
  R(15,53,6,8,'#5272a8');R(23,53,6,8,'#5272a8');R(15,53,2,8,'#7595c8');R(23,53,2,8,'#7595c8');R(13,60,8,3,'#c8203c');R(23,60,8,3,'#c8203c');R(13,62,8,1,'#fff3dc');R(23,62,8,1,'#fff3dc');
  // chioma riccia
  [[21.5,10,13,8],[10,14,6,7],[33,14,6,7],[7,22,6,7],[36,22,6,7],[6,31,5,7],[37,31,5,7],[7,39,5,6],[36,39,5,6],[9,45,4,4],[34,45,4,4]].forEach(a=>E(...a,h));
  const d=c.getImageData(0,0,44,52).data;for(let y=2;y<50;y++)for(let x=0;x<44;x++)if(d[(y*44+x)*4+3]&&d[(y*44+x)*4]==0x40){const v=Math.sin(x*1.15+2.3*Math.sin(y*.85+x*.2));if(v>.82)P(hl,x,y);else if(v>.25)P(hm,x,y)}
  R(12,40,20,13,k);R(10,42,3,9,k);R(31,42,3,9,k);R(13,41,3,11,kl);R(9,51,4,3,s);R(31,51,4,3,sh);
  P('#fff3dc',18,46,19,45,20,46,21,46,22,45,23,46,24,46,25,45,26,46);R(17,36,10,4,sh);R(16,40,12,1,kl);
  // ricci davanti alle spalle
  for(const[x,y]of[[12,42],[31,42],[11,46],[32,46],[13,38],[30,38]]){E(x,y,2,2,h);P(hl,x,y-1);P(hm,x-1,y,x+1,y+1)}
  // viso
  R(11,16,22,14,s);R(12,30,20,3,s);R(14,33,16,2,s);R(17,35,10,2,s);R(14,12,16,4,s);R(31,17,2,13,sh);R(29,30,3,3,sh);R(17,36,10,1,sh);
  R(13,28,3,2,'#f0958a');R(28,28,3,2,'#e5837b');
  // riga in mezzo e ciocche
  G([[21,8],[21,12],[17,15],[14,20],[11,25],[9,20],[11,11]],h);G([[22,8],[23,12],[27,15],[30,21],[33,26],[35,20],[33,11]],h);
  L(19,11,14,15,hl);L(17,11,11,17,hm);L(13,18,11,22,hl);L(25,11,30,15,hl);L(27,11,33,17,hm);L(31,18,33,23,hl);R(21,7,2,4,'#7a4b34');
  R(14,18,6,1,h);R(24,18,6,1,h);P(h,15,17,16,17,17,17,27,17,28,17,26,17);
  if(b){R(14,25,5,1,INK);R(25,25,5,1,INK)}else for(const x of[14,25]){R(x,22,5,5,'#fff');R(x+1,23,3,4,'#6b3d22');R(x+2,23,1,3,INK);P('#fff',x+1,23)}
  const N='#17131c';for(const x of[12,24]){R(x,20,8,2,N);R(x,22,1,5,N);R(x+7,22,1,5,N);R(x+1,27,6,1,N)}
  R(10,19,4,2,N);R(30,19,4,2,N);R(20,21,4,2,N);P('#7a7488',13,20,14,20,25,20);
  R(21,27,2,3,s);R(20,30,4,1,sh);P('#ffd257',19,29,19,30,24,29,24,30);
  R(18,32,8,1,lp);R(19,33,6,1,lp);R(20,34,4,1,'#c8485a');P(lp,17,31,26,31);P('#f08a92',20,33);
},INK);
const SPR={uzo:[uzo(0),uzo(1)],uza:[uza(0),uza(1)]};
const head=(who)=>mk(32,32,({c})=>c.drawImage(SPR[who][0],6,3,32,34,0,-1,32,34));

/* --- icone memory 24x24 --- */
const bgc=(f,g)=>({R})=>{R(0,0,28,28,f);R(0,0,28,2,g);R(0,0,2,28,g);R(0,26,28,2,'#0002');R(26,0,2,28,'#0002')};
const icon=(f,g,fn)=>mk(28,28,p=>{bgc(f,g)(p);p.c.drawImage(mk(28,28,fn,INK),0,0)});
const ICO={
 churros:['Churros',icon('#f7a9a0','#ffd0c4',({R,P,E,L})=>{for(const[x,y,a,b]of[[5,4,13,18],[10,3,16,17],[16,3,18,16]]){L(x,y,a,b,'#b8651f',4);L(x,y,a,b,'#e8a04a',3);const n=8;for(let i=0;i<=n;i++)P(i%2?'#fff3dc':'#c97a2c',x+(a-x)*i/n+1,y+(b-y)*i/n)}R(10,14,14,10,'#fff3dc');R(12,24,10,1,'#d8c4a8');R(21,15,3,9,'#d8c4a8');E(16.5,14,7,2,'#fff');E(16.5,14,5,1,'#5a2a18');R(24,16,2,1,'#fff3dc');R(25,17,1,4,'#fff3dc');R(24,21,2,1,'#fff3dc');R(12,17,2,4,'#c8203c')})],
 toro:['Toro',icon('#f2b63c','#ffdb7a',({R,P,E,G})=>{G([[2,3],[4,3],[6,8],[10,9],[9,13],[4,11],[2,7]],'#fff3dc');G([[26,3],[24,3],[22,8],[18,9],[19,13],[24,11],[26,7]],'#e0cfae');E(4.5,13,3,1.5,'#4a2a2a');E(23.5,13,3,1.5,'#3a1f24');G([[8,8],[20,8],[21,14],[18,22],[10,22],[7,14]],'#3f262b');R(9,9,4,7,'#5e3b3c');E(14,21,5,3,'#c98a78');P(INK,11,20,12,20,16,20,17,20);R(12,23,4,1,'#ffc83d');P('#ffc83d',11,22,16,22);R(9,13,3,2,'#fff');R(16,13,3,2,'#fff');P('#c8203c',11,14,16,14);R(12,8,4,3,'#6e4642')})],
 jamon:['Jamón serrano',icon('#8fc4a4','#b9e0c4',({R,P,E,L,G})=>{R(3,23,22,2,'#8a4a24');R(3,23,22,1,'#b56a36');R(20,8,2,15,'#8a4a24');R(6,17,2,6,'#8a4a24');G([[3,14],[6,9],[12,7],[18,8],[24,4],[26,6],[21,11],[17,17],[10,20],[5,19]],'#b8602e');G([[4,14],[7,10],[12,9],[15,11],[13,16],[9,18],[5,18]],'#c8304a');L(6,14,11,11,'#f6b8a8');L(7,17,12,13,'#f6b8a8');R(8,14,2,1,'#fff3dc');L(16,9,22,6,'#de8a4c');R(24,3,2,3,'#33211f')})],
 paella:['Paella',icon('#7db6d8','#abd6ec',({R,P,E,L})=>{E(14,15,12,9,'#3a3540');R(0,13,3,4,'#c8203c');R(25,13,3,4,'#c8203c');E(14,14,10,7,'#f5b62c');for(let i=0;i<34;i++){const a=hash(i,4)*6.28,r=Math.sqrt(hash(i,7));P(['#ffe07a','#d98a1c','#6fae3f','#c8203c'][i%4],14+Math.cos(a)*r*8,14+Math.sin(a)*r*5.5)}L(8,11,11,9,'#f27a5a',2);P('#f27a5a',12,10,13,11);L(16,17,19,15,'#f27a5a',2);P('#f27a5a',20,16,20,17);R(17,9,4,2,'#fff08a');R(18,11,2,1,'#fff08a');E(9.5,17,2,1,'#2a2140');P('#f6a050',9,17,10,17)})],
 arte:['Quadro cubista',icon('#b58ac0','#d6b4de',({R,G,L,E,P})=>{R(3,3,22,22,'#d9962a');R(3,3,22,1,'#ffe08a');R(3,3,1,22,'#ffe08a');R(6,6,16,16,'#f0e2c4');G([[6,6],[15,6],[6,18]],'#e0703a');G([[22,8],[22,22],[13,22]],'#2f7d8c');G([[9,13],[14,11],[15,21],[9,21]],'#8a4a24');G([[14,11],[19,14],[18,21],[14,21]],'#e8b04a');R(13,6,2,9,'#33211f');R(15,7,1,8,'#fff3dc');E(14,17,1.6,1.6,'#2a1420');P('#c8203c',12,7,16,9,12,9)})],
 sangria:['Sangria',icon('#f2d06a','#fff0a6',({R,P,E,G})=>{G([[6,7],[19,7],[20,23],[7,23]],'#d9eef0');G([[7,11],[19,11],[20,23],[7,23]],'#b01838');R(8,12,2,10,'#e0506a');R(20,10,4,2,'#d9eef0');R(23,11,2,8,'#d9eef0');R(20,18,4,2,'#d9eef0');E(12,12,3,2.4,'#f59a2c');E(12,12,1.6,1.2,'#ffd98a');E(17,16,1.8,1.8,'#ffdf5a');P('#fff',11,18,12,18,11,19);R(16,2,2,9,'#c8203c');R(17,2,4,2,'#c8203c');P('#4c9a3e',7,6,8,5,9,6,8,6)})]
};
const back=mk(28,28,({R,E,G,P})=>{R(0,0,28,28,'#17607a');R(1,1,26,26,'#fff3dc');R(2,2,24,24,'#1f86a0');G([[14,2],[26,14],[14,26],[2,14]],'#fff3dc');G([[14,5],[23,14],[14,23],[5,14]],'#c8203c');E(13.5,13.5,5,5,'#ffc83d');E(13.5,13.5,2,2,'#c8203c');for(const[x,y]of[[4,4],[22,4],[4,22],[22,22]]){R(x,y,2,2,'#ffc83d')}});

/* --- monumenti e mezzi --- */
const sagrada=mk(100,124,({R,P,E,G})=>{
  const st=['#f0cf98','#d9a86c','#b07a4c','#8a5a3e'];
  const spire=(cx,top,base,hw,tip)=>{for(let y=top;y<base;y++){const t=(y-top)/(base-top),w=Math.max(1,hw*Math.pow(t,.5));const a=Math.round(cx-w),b=Math.round(cx+w);R(a,y,b-a,1,st[1]);R(a,y,Math.ceil((b-a)*.3),1,st[0]);R(b-Math.ceil((b-a)*.28),y,Math.ceil((b-a)*.28),1,st[2]);if(y>top+8&&(y-top)%5<3&&w>2){R(cx-1,y,1,1,st[3]);if(w>4){P(st[3],cx-4,y,cx+2,y)}}}R(cx-1,top-3,2,3,'#fff3dc');E(cx-.5,top-5,1.6,1.6,tip);P(tip,cx-3,top-5,cx+2,top-5,cx-.5,top-8)};
  spire(50,16,96,11,'#ffc83d');R(49,2,2,8,'#fff3dc');R(47,4,6,2,'#fff3dc');
  spire(32,34,100,7,'#c8203c');spire(68,34,100,7,'#c8203c');
  spire(20,48,112,7,'#ffc83d');spire(80,48,112,7,'#ffc83d');spire(40,36,112,7,'#ffc83d');spire(60,36,112,7,'#ffc83d');
  R(8,92,84,30,st[1]);R(8,92,26,30,st[0]);R(74,92,18,30,st[2]);
  for(const[x,w,t]of[[22,13,82],[50,17,68],[78,13,82]]){G([[x-w,100],[x,t],[x+w,100],[x+w,122],[x-w,122]],st[0]);G([[x,t],[x+w,100],[x+w,122],[x+4,122]],st[1]);G([[x-w+4,122],[x-w+4,106],[x,t+13],[x+w-4,106],[x+w-4,122]],st[3]);R(x-3,110,6,12,'#4a2a2a');E(x-.5,t+20,2,2,'#5fc0c8');P('#c8203c',x-1,t+20)}
  for(let i=0;i<70;i++){const x=8+hash(i,3)*84|0,y=94+hash(i,9)*26|0;P(i%2?st[2]:'#ffe4b4',x,y)}R(4,121,92,3,'#8a5a3e');
},INK);
const alcala=mk(124,76,({R,P,E,G})=>{
  const a='#f4e8d2',b='#dcc7a8',d='#b0967c',k='#6b7aa0';
  R(4,30,116,44,b);R(4,30,116,2,a);R(2,26,120,4,a);R(2,29,120,1,d);R(36,18,52,12,b);R(34,16,56,3,a);R(34,18,56,1,d);
  G([[40,16],[62,5],[84,16]],a);G([[46,15],[62,8],[78,15]],d);E(61.5,12,3,2,a);R(48,20,28,5,a);R(50,22,24,1,d);
  for(const x of[37,62,85]){const t=x==62?0:10;R(x-1,t,3,5,a);R(x,t-1,1,1,a)}for(const x of[8,20,102,114]){R(x,20,3,6,a);E(x+1,19,2,1.5,b)}
  for(const x of[38,62,86]){R(x-8,46,16,28,d);E(x-.5,46,8,8,d);R(x-7,47,14,27,k);E(x-.5,46,6.5,6.5,k);R(x-1,37,3,3,a)}
  for(const x of[10,106]){R(x-1,46,10,28,d);R(x,47,8,27,k);R(x-1,38,10,4,a)}
  for(const x of[4,23,27,48,52,70,74,95,99,117]){R(x,32,3,42,a);R(x+2,33,1,41,d);R(x-1,31,5,2,a);R(x-1,71,5,3,a)}
  R(0,73,124,3,'#a58c78');
},INK);
const vesuvio=mk(240,84,({R,G,L,c})=>{
  const pr=[[0,83],[26,72],[48,58],[66,40],[80,24],[88,20],[94,24],[102,29],[114,24],[126,10],[134,5],[142,8],[150,7],[158,14],[170,32],[186,52],[206,68],[239,83]];
  G(pr,'#6a4a78');G([[134,5],[142,8],[150,7],[158,14],[170,32],[186,52],[206,68],[239,83],[150,83],[146,50],[138,24]],'#4c3463');G([[88,20],[94,24],[102,29],[108,50],[112,83],[86,83],[92,50]],'#553b6b');
  for(const[x,y,a,b]of[[130,12,118,44],[136,18,128,54],[82,28,70,52],[78,36,60,62],[122,30,112,52]])L(x,y,a,b,'#8d6892',2);
  for(let x=20;x<220;x+=2){const y=72+hash(x,1)*8;R(x,y,3,14,'#33504e')}
});
const casa=(w,h,f)=>mk(w,h,({R})=>{R(0,2,w,h,f);R(0,1,w,2,'#a8503a');R(w-2,3,2,h,'#0003');for(let y=6;y<h-3;y+=6)for(let x=2;x<w-3;x+=5)R(x,y,2,3,hash(x,y+w)>.4?'#ffd36a':'#4a3a5a')});
const CASE=[casa(13,22,'#f2b36a'),casa(18,16,'#ee8f78'),casa(12,28,'#fbe0b0'),casa(16,20,'#e8a0a0'),casa(20,14,'#f6cf8a')];
const pino=mk(34,40,({R,E,L})=>{L(16,38,17,14,'#6b3d2a',3);L(17,22,8,13,'#6b3d2a',2);L(18,22,26,13,'#6b3d2a',2);E(16.5,9,16,6,'#2c6b4a');E(14,7,12,4,'#4c9a5a');E(22,10,9,3,'#1f5240')},INK);
const palma=mk(30,44,({R,L})=>{for(let y=14;y<44;y++)R(14+Math.sin(y/14)*2,y,3,1,y%3?'#a8703c':'#7a4a28');for(const[x,y]of[[1,16],[4,8],[13,2],[24,6],[29,15],[8,22],[23,22]]){L(15,12,x,y,'#2c6b4a',2);L(15,11,x,y-1,'#5aae5a')}});
const olivo=mk(26,24,({R,E,L})=>{L(12,23,13,12,'#6b4a34',3);E(12.5,9,11,7,'#5c7a4a');E(9,7,6,4,'#8aa860');E(18,8,4,3,'#7a9a58')},INK);
const mulino=mk(26,36,({R,G,E})=>{G([[7,14],[19,14],[21,36],[5,36]],'#fff3dc');G([[15,14],[19,14],[21,36],[16,36]],'#d8c0a8');G([[5,14],[13,5],[21,14]],'#4a5a8a');R(11,28,4,8,'#6b3d2a');R(11,19,3,3,'#4a3a5a')},INK);
const face=(who,g)=>g.drawImage(SPR[who][0],8,8,28,26,0,0,10,10);
const aereo=mk(78,40,({R,E,G,P,c})=>{
  G([[4,4],[13,4],[25,19],[8,19]],'#c8203c');G([[4,4],[8,4],[19,19],[14,19]],'#ffc83d');
  E(40,21,34,8,'#fff3dc');R(6,16,30,8,'#fff3dc');G([[2,16],[10,14],[22,29],[8,22]],'#fff3dc');E(40,25,30,4,'#d5c1b8');R(9,21,62,2,'#c8203c');R(12,23,57,1,'#ffc83d');
  G([[64,15],[70,17],[72,19],[63,19]],'#5fc0d8');
  G([[34,24],[48,24],[30,38],[22,38]],'#b7a6b0');G([[34,24],[42,24],[26,38],[22,38]],'#e6d8d4');R(34,29,8,4,'#7d1030');R(41,29,2,4,'#ffc83d');
  G([[3,17],[13,17],[7,23],[0,23]],'#b7a6b0');
  for(let x=16;x<30;x+=5)R(x,16,3,3,'#5fc0d8');
},INK);
{const c=aereo.getContext('2d');for(const[w,x]of[['uzo',34],['uza',48]]){const p=pen(c);p.R(x-1,11,13,11,INK);p.R(x,12,11,9,'#8fdcea');c.imageSmoothingEnabled=false;c.save();c.beginPath();c.rect(x,12,11,9);c.clip();c.drawImage(SPR[w][0],9,9,26,26,x,11.5,11,11);c.restore()}}
const treno=mk(170,30,({R,G,P,c})=>{
  const w='#f7f2ea',s='#d3c8cc';
  G([[128,4],[142,5],[156,12],[167,20],[168,24],[128,24]],w);G([[128,19],[165,19],[168,24],[128,24]],s);G([[141,8],[148,8],[156,14],[144,14]],'#3a4a6a');R(128,16,34,2,'#c8203c');P('#fff08a',163,20,164,20);
  for(const x of[2,65]){R(x,4,62,20,w);R(x,19,62,5,s);R(x,16,62,2,'#c8203c');R(x+3,7,56,7,'#3a4a6a');for(let i=1;i<5;i++)R(x+3+i*11,7,2,7,w);R(x,3,62,1,'#ffc83d')}
  R(128,7,10,7,'#3a4a6a');R(64,8,1,14,'#444');R(127,8,1,14,'#444');for(const x of[8,46,71,109,134,150])R(x,24,8,3,'#443a4a');
},INK);
{const c=treno.getContext('2d');c.imageSmoothingEnabled=false;for(const[w,x]of[['uzo',85],['uza',98]]){const p=pen(c);p.R(x-1,4,13,12,INK);p.R(x,5,11,10,'#8fdcea');c.save();c.beginPath();c.rect(x,5,11,10);c.clip();c.drawImage(SPR[w][0],9,9,26,26,x,4.5,11,11);c.restore()}}
const nuvola=mk(60,22,({R,E})=>{E(30,15,28,6,'#fff');E(20,10,10,8,'#fff');E(36,9,12,8,'#fff');E(30,18,26,3,'#e8cfe0')});

/* ===== SCENARI ===== */
const bg=$('#bg'),B=bg.getContext('2d'),fx=$('#fx'),F=fx.getContext('2d');
let S=2,W=200,H=400,scene='start',cache={},T=0;
function size(){const w=innerWidth,h=innerHeight;S=Math.max(2,Math.round(Math.min(w,h)/(w>h?255:210)));W=Math.ceil(w/S);H=Math.ceil(h/S);for(const k of[bg,fx]){k.width=W;k.height=H;k.style.width=W*S+'px';k.style.height=H*S+'px'}cache={};duo();if(scene=='scr')foil();if(scene=='end')fit()}
const cached=(n,fn,w=W,h=H)=>cache[n]||(cache[n]=mk(w,h,fn));
const di=(c,k,x,y)=>c.drawImage(k,Math.round(x),Math.round(y));
function mare(c,y0,y1,x0,x1,cols){const p=pen(c);p.R(x0,y0,x1-x0,y1-y0,cols[0]);p.R(x0,y0+(y1-y0)*.4,x1-x0,(y1-y0)*.6,cols[1]);for(let y=y0+1;y<y1;y+=3)for(let i=0;i<(x1-x0)/22;i++){const x=x0+((hash(i,y)*(x1-x0)+T*(4+(y-y0)*.2))%(x1-x0));p.R(x,y,3+hash(y,i)*6,1,cols[2])}}
const SC={
 start(){const hz=Math.round(H*.72);
  B.drawImage(cached('st',({c,P,R,E})=>{sky(c,W,hz+2,['#26164a','#4b2065','#9a2f70','#e2556a','#f99a5c','#ffd27a']);for(let i=0;i<70;i++)P(i%3?'#ffd9e0':'#fff',hash(i,1)*W|0,hash(i,2)*hz*.45|0);E(W*.14,18,9,9,'#fff0b8');E(W*.14+4,15,8,8,'#2c1750');di(c,vesuvio,W/2-128,hz-82);
   for(let x=-4,i=0;x<W;i++){const k=CASE[(i*3+1)%5];if(Math.abs(x-W/2)>W*.12||1)di(c,k,x,hz-k.height+4);x+=k.width-1}}),0,0);
  mare(B,hz,H,0,W,['#c4506e','#5b2a66','#ffb27a']);
  for(let i=0;i<8;i++)if((T*2+i*1.7)%5<.6){const x=hash(i,1)*W|0,y=hash(i,2)*hz*.45|0;pen(B).P('#fff',x,y-1,x,y+1,x-1,y,x+1,y)}
 },
 mem(){B.drawImage(cached('me',({c,R,E,G})=>{R(0,0,W,H,'#e9a24a');const n=24;for(let y=0;y<H;y+=n)for(let x=0;x<W;x+=n){const q=(x/n+y/n)%2;R(x,y,n,n,q?'#e39536':'#eeb05a');G([[x+12,y+1],[x+23,y+12],[x+12,y+23],[x+1,y+12]],q?'#eeb05a':'#d98528');E(x+11.5,y+11.5,4,4,q?'#c8503c':'#f6d08a');R(x,y,n,1,'#c97a2c');R(x,y,1,n,'#c97a2c')}
   const a=30;R(0,0,W,a,'#8a2038');for(let x=0;x<W;x+=16){E(x+7.5,a,7.5,6,'#8a2038');E(x+7.5,a-1,5,4,'#c8203c')}}),0,0)},
 quiz(){B.drawImage(cached('qu',({c,R,E,G})=>{R(0,0,W,H,'#5a1030');for(let x=0;x<W;x+=12){R(x,0,5,H,'#8a1838');R(x+5,0,3,H,'#a8243e')}R(0,H*.78,W,H,'#a8603a');for(let y=H*.78|0,i=0;y<H;y+=7+i,i++)R(0,y,W,1,'#7a3c28');R(0,0,W,18,'#7d1030');for(let x=0;x<W;x+=24){E(x+11.5,18,12,9,'#7d1030');E(x+11.5,16,10,8,'#c8203c');R(x-1,14,3,16,'#ffc83d')}}),0,0);
   B.globalAlpha=.18;const a=Math.sin(T)*W*.15;for(const[x,s]of[[W*.15,1],[W*.85,-1]])pen(B).G([[x-3,20],[x+3,20],[W/2+a*s+40,H],[W/2+a*s-40,H]],'#ffe89a');B.globalAlpha=1},
 trip(){trip.draw()},
 scr(){const hz=Math.round(H*.7);B.drawImage(cached('ai',({c,R,E,G})=>{sky(c,W,hz,['#3f2a78','#a83a78','#f2705e','#ffb765','#ffe39a']);E(W*.5,hz-14,22,22,'#fff0b0');R(0,hz-12,W,12,'#6a4a6e');R(0,hz-4,W,4,'#48334f')}),0,0);
   di(B,nuvola,(T*5)%(W+70)-65,H*.14);di(B,aereo,W/2-39,hz-46);
   B.drawImage(cached('ai2',({R})=>{for(let x=0;x<W+60;x+=62){R(x-3,0,6,hz,'#3a2440');R(x-3,0,2,hz,'#5a3a5c')}R(0,hz,W,H-hz,'#7a3a4a');R(0,hz,W,3,'#ffc83d');for(let y=hz+8;y<H;y+=12)for(let x=(y%24)?0:12;x<W;x+=24)R(x,y,12,12,'#8a4854')}),0,0)},
 end(){const hz=H-22;B.drawImage(cached('en',({c,R})=>{sky(c,W,H,['#2f7fb8','#4fa8cf','#8fd0dc','#ffdf9e','#ffb765']);const g=W<260;di(c,sagrada,g?-14:10,hz-122);di(c,alcala,g?W-100:W-134,hz-73);for(let x=-4;x<W;x+=34)di(c,x%3?palma:olivo,x,hz-(x%3?40:21));R(0,hz,W,30,'#c97a3c');R(0,hz,W,2,'#ffd27a')}),0,0);
   for(let i=0;i<4;i++)di(B,nuvola,(T*(4+i*2)+i*90)%(W+80)-70,20+i*H*.13);di(B,aereo,(T*30)%(W+260)-120,H*.06+Math.sin(T*2)*3)}
};
/* ===== VIAGGIO ===== */
const D=1400,trip={leg:0,x:0,v:0,on:false,y:0,
 draw(){const dk=$('#dock').getBoundingClientRect().top/S,gy=Math.round(Math.min(H-20,dk-10)),x=this.x,p=x/D,l=this.leg,q=pen(B);
  B.drawImage(cached('tr'+l,({c})=>sky(c,W,H,l?['#c23a68','#ef6a5a','#ffa45c','#ffd27a','#ffe9b0']:['#2f7fc0','#55a9d8','#8fd3e4','#ffe0b0','#ffc890'])),0,0);
  if(l)q.E(W*.7,gy*.55,20,20,'#fff0b0');
  for(let i=0;i<7;i++){const s=.12+.06*(i%3),z=W+80;di(B,nuvola,((i*83-x*s-T*2)%z+z)%z-70,gy*(.08+.1*(i%5)))}
  const near=g=>{const s=W*.55-40-x;return s+g},end=D+W*.62-x;
  if(!l){ // NAPOLI -> mare -> tappa 1
   mare(B,gy-26,H,0,W,['#3f9fc4','#256a9c','#bfeaf0']);
   const a=W*.95+50-x;if(a>0){di(B,vesuvio,W*.5-128-x*.9,gy-98);q.R(0,gy-16,a,H,'#c98a54');q.R(0,gy-16,a,2,'#f0c890');q.R(a,gy-12,5,H,'#8a5a3e');for(let i=0;i<W/16+4;i++){const k=CASE[(i*3)%5],hx=i*17-40-x;if(hx<a-24)di(B,k,hx,gy-k.height-13)}di(B,pino,W*.72-x,gy-50)}
   const b=D+W*.12-x;if(b<W){q.R(b,gy-16,W,H,'#e6b878');q.R(b,gy-16,W,2,'#ffe4ac');q.R(b-6,gy-10,7,H,'#f4dca0');di(B,palma,b+4,gy-56);di(B,sagrada,end-50,gy-138);di(B,palma,end+52,gy-56);di(B,palma,end+74,gy-54)}
   for(let i=0;i<5;i++){const s=300+i*200-x;if(s>-20&&s<W+20){q.G([[s,gy-3],[s+16,gy-3],[s+12,gy+2],[s+4,gy+2]],'#c8203c');q.G([[s+8,gy-18],[s+8,gy-4],[s+17,gy-4]],'#fff3dc');q.G([[s+7,gy-15],[s+7,gy-4],[s,gy-4]],'#ffd98c')}}
   q.R(0,gy+4,Math.max(0,a),4,'#6a5560');if(b<W)q.R(b,gy+4,W,4,'#6a5560');
  }else{ // meseta
   for(let i=-1;i<W/70+3;i++){const s=i*90-(x*.25)%90;q.E(s+30,gy+4,62,46+((i+Math.floor(x*.25/90))%3)*7,'#c96a4c')}
   for(let i=-1;i<W/60+3;i++){const n=i+Math.floor(x*.5/80),s=i*80-(x*.5)%80;q.E(s+30,gy+8,52,28+(n%2)*8,'#a8743c');if(n%3==1){di(B,mulino,s+18,gy-58);const a=T*1.6+n;for(let k=0;k<4;k++){const an=a+k*1.571;q.L(s+31,gy-46,s+31+Math.cos(an)*15,gy-46+Math.sin(an)*15,'#6b3d2a',2)}}}
   if(x<260)di(B,sagrada,W*.45-50-x,gy-128);
   q.R(0,gy-6,W,H,'#dca24e');q.R(0,gy-6,W,2,'#ffd98c');
   if(end<W+90)di(B,alcala,end-62,gy-80);
   for(let i=0;i<14;i++){const s=230+i*82-x;if(s>-30&&s<W&&s<end-90)di(B,olivo,s,gy-27)}
   for(let y=gy+18;y<H;y+=9)for(let i=0;i<W/18+2;i++)q.R(((i*18+y*7-x*1.2)%(W+18)+W+18)%(W+18)-10,y,8,2,'#c4853a');
   q.R(0,gy+9,W,5,'#8a6a5a');for(let i=-1;i<W/7+1;i++)q.R(i*7-x%7,gy+9,3,4,'#5a3a34');q.R(0,gy+8,W,1,'#d8d0d8');
   for(let i=-1;i<W/90+2;i++){const s=i*90-x%90;q.R(s,gy-48,1,58,'#5a4454');q.R(s,gy-46,12,1,'#5a4454')}q.R(0,gy-43,W,1,'#7a5a64');
  }
  const sp=Math.min(1,this.v/420);
  if(!l){const env=Math.min(1,p/.1,(1-p)/.1),ty=gy-27-Math.max(0,env)*(gy*.32+gy*.22*sp);this.y+=(ty-this.y)*.08;const px=W*.36-39,ang=env>=1?(ty-this.y)*.006:p<.5?-.16*(p>0&&sp>.1):.1*(p<1);
   B.save();B.translate(Math.round(px+39),Math.round(this.y+18+(env>.5?Math.sin(T*3)*2:0)));B.rotate(ang);B.drawImage(aereo,-39,-20);B.restore();this.fx=[px,this.y+24]}
  else{const px=Math.max(-90,W*.42-110);di(B,treno,px,gy-18-(sp>.1&&Math.floor(T*14)%2));this.fx=[px+4,gy+6]}
  if(this.on&&sp>.15&&!calm&&Math.random()<sp){parts.push({x:this.fx[0],y:this.fx[1],vx:-60-120*sp,vy:rnd(-8,8),g:0,l:.5,c:l?'#fff3dc':'#ffffff',s:rnd(1,4)|0});if(sp>.6)parts.push({x:W+5,y:rnd(20,gy),vx:-500,vy:0,g:0,l:.6,c:'#ffffff88',s:1,w:14})}
 },
 step(dt){if(!this.on)return;this.v*=Math.exp(-1.6*dt);if(this.v<3)this.v=0;this.x=Math.min(D,this.x+this.v*dt);$('#bar i').style.width=this.x/D*100+'%';
  const m=this.x/D;if(!this.h&&m>.45){this.h=1;say(this.leg?'Che bei panorami! Uza, guarda fuori dal finestrino!':'Siamo sopra il mare! Continua a premere, non mollare!')}
  if(this.x>=D){this.on=false;this.v=0;win(this.leg)}},
 tap(){if(!this.on)return;this.v=Math.min(620,this.v+62);sfx(this.leg?'train':'jet');burst(this.fx[0],this.fx[1],3,['#ffc83d','#ff7a4a'],50)}
};
function win(l){fan();fireworks(6);say(l?'Ferma tutto, siamo arrivati anche alla seconda tappa!':'Atterraggio perfetto! Che bel posto…');
 setTimeout(()=>l?done('Viaggio completato!','Mare, binari e due città misteriose. Hai già capito dove siamo stati?','Ultima prova',()=>show('scr')):done('Prima tappa!','Quelle guglie altissime… ti dicono qualcosa? Ma il viaggio non è finito: ora si sale in treno.','Sali sul treno',()=>startLeg(1)),1700)}
function startLeg(l){Object.assign(trip,{leg:l,x:0,v:0,h:0,on:true,y:H*.4});$('#tap').textContent=l?'CORRI!':'VOLA!';$('#bar i').style.width=0;say(l?'Si riparte da qui, in treno! Premi ancora il tasto a raffica fino alla prossima città.':'Si parte da casa nostra, sotto il Vesuvio! Premi il tasto a raffica per far volare l\'aereo.')}

/* ===== EFFETTI VISIVI ===== */
let parts=[],pend=[];
const CONF=['#ffc83d','#c8203c','#ff7a4a','#3fb8c0','#fff3dc','#8ed16f'];
function burst(x,y,n,cols=CONF,v=110){if(calm)n=Math.min(n,6);for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(.3,1)*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,g:140,l:rnd(.5,1.2),c:cols[Math.random()*cols.length|0],s:Math.random()<.4?3:2})}}
function rain(n=120){if(calm)n=20;for(let i=0;i<n;i++)parts.push({x:rnd(0,W),y:rnd(-H*.6,-5),vx:rnd(-15,15),vy:rnd(40,90),g:12,l:5,c:CONF[i%6],s:2,w:3})}
function fireworks(n){for(let i=0;i<n;i++)pend.push([T+i*.35,()=>{const x=rnd(W*.15,W*.85),y=rnd(H*.12,H*.45);burst(x,y,46);sfx('boom')}])}
function flash(){if(!calm)$('#flash').animate([{opacity:.85},{opacity:0}],{duration:350,easing:'steps(5)'})}
const at=el=>{const r=el.getBoundingClientRect();return[(r.left+r.width/2)/S,(r.top+r.height/2)/S]};
let last=0;
function frame(ms){const dt=Math.min(.05,(ms-last)/1000||0);last=ms;T+=dt;trip.step(scene=='trip'?dt:0);B.imageSmoothingEnabled=false;SC[scene]();
 pend=pend.filter(q=>q[0]>T||(q[1](),0));F.clearRect(0,0,W,H);
 parts=parts.filter(p=>(p.l-=dt)>0&&p.y<H+5);for(const p of parts){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;F.fillStyle=p.c;F.fillRect(p.x|0,p.y|0,p.w&&p.l>1?1+Math.abs(Math.sin(p.l*8))*3:p.w||p.s,p.s)}
 const bl=T%3.4<.14;if(bl!=frame.b){frame.b=bl;duo.draw?.(bl)}
 requestAnimationFrame(frame)}
function duo(){const k=Math.max(2,Math.floor(Math.min(innerWidth/86,innerHeight/170)));const all=[];$$('[data-duo]').forEach(d=>{const z=d.dataset.duo?2:k;d.style.setProperty('--k',z);d.innerHTML='';for(const w of['uzo','uza']){const c=mk(44,64,()=>{});c.style.cssText=`width:${44*z}px;height:${64*z}px;margin:0 ${-1*z}px`;c.setAttribute('role','img');c.setAttribute('aria-label',w=='uzo'?'Uzo':'Uza');d.append(c);all.push([c,w])}});duo.draw=b=>all.forEach(([c,w])=>{const g=c.getContext('2d');g.clearRect(0,0,44,64);g.drawImage(SPR[w][b?1:0],0,0)});duo.draw(0)}

/* ===== AUDIO: brano originale in stile andaluso ===== */
let AC,master,mus,sf,echo,noise,sound=true,song=null,stepN=0,nextT=0;
function audio(){if(AC){if(AC.state!='running')AC.resume();return}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;AC=new X();master=AC.createDynamicsCompressor();const out=AC.createGain();audio.out=out;out.gain.value=sound?.8:0;master.connect(out).connect(AC.destination);mus=AC.createGain();mus.gain.value=.5;mus.connect(master);sf=AC.createGain();sf.gain.value=.75;sf.connect(master);echo=AC.createDelay(1);echo.delayTime.value=.23;const fb=AC.createGain();fb.gain.value=.28;echo.connect(fb).connect(echo);const eg=AC.createGain();eg.gain.value=.3;echo.connect(eg).connect(mus);
 noise=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AC.resume();setInterval(sched,40)}
const hz=m=>440*2**((m-69)/12);
function note(m,t,d,v,type='square',to=mus,ec){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(hz(m),t);if(d>.35){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(hz(m)*.012,t+.3);l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+d+.1)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(Math.max(.001,v*.35),t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(to);if(ec)g.connect(echo);o.start(t);o.stop(t+d+.02)}
function nz(t,d,v,f,type='bandpass',to=mus,f2){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=1.2;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(to);s.start(t,Math.random()*.5);s.stop(t+d)}
const _=-1;// -1 = tieni la nota, 0 = pausa
const MEL=[[76,_,77,76,74,72,71,72],[74,_,76,74,72,71,69,71],[72,_,74,72,71,69,68,69],[71,_,68,_,64,_,_,0],[69,72,76,_,81,_,79,77],[79,_,77,76,74,_,_,0],[77,76,74,72,74,72,71,69],[68,69,71,_,64,_,_,0],
 [81,_,79,77,_,_,72,_],[77,79,77,76,77,_,_,0],[80,_,77,76,_,_,71,_],[76,77,76,74,76,_,_,0],[77,76,77,_,74,_,69,_],[76,74,76,_,72,_,69,_],[69,71,72,74,72,71,69,_],[68,_,71,_,74,_,77,76]];
const CH={A:[45,57,60,64],G:[43,55,59,62],F:[41,53,57,60],E:[40,56,59,64],D:[38,57,62,65]};
const PRG='AGFEAGFEFFEEDAFE';
const SONGS={start:{b:104,l:.5},mem:{b:112,l:.8},quiz:{b:124,l:.8},trip:{b:152,l:1},scr:{b:118,l:.8},end:{b:136,l:1}};
function sched(){if(!song||AC.state!='running')return;if(nextT<AC.currentTime-.2)nextT=AC.currentTime+.05;const sp=60/song.b/2;while(nextT<AC.currentTime+.15){const n=stepN%128,bar=n>>3,i=n&7,t=nextT,ch=CH[PRG[bar]],m=MEL[bar][i];
  if(m>0){let L=1;while(i+L<8&&MEL[bar][i+L]==_)L++;note(m,t,sp*L*.95,.17*song.l,'square',mus,1);note(m-12,t,sp*L*.6,.09*song.l,'triangle');if(L>=3&&song.l>.6){note(m+1,t,.05,.1);}}
  if(i==0||i==4)note(ch[0]-(i?-7:0),t,sp*1.7,.34,'triangle');
  if([0,3,4,6,7].includes(i)){const up=i%2;ch.slice(1).forEach((c,k)=>note(c,t+(up?2-k:k)*.014,sp*(i==0||i==4?1.2:.6),i==0||i==4?.075:.05,'sawtooth'))}
  if(song.l>.6){const c=(o,v)=>nz(t+o,.035,v,2600);if([0,2,3,4,6].includes(i))c(0,.3);if(i==3||i==7){c(sp/3,.2);c(sp*2/3,.2)}if(i==2||i==6)nz(t,.1,.22,1300)}
  if(i==0||i==4)nz(t,.09,.4,120,'lowpass');
  stepN++;nextT+=sp}}
function play(n){song=SONGS[n];stepN=0;if(AC)nextT=AC.currentTime+.08}
function sfx(n){if(!AC||!sound||AC.state!='running')return;const t=AC.currentTime,N=(m,o,d=.12,v=.22,y='square')=>note(m,t+o,d,v,y,sf);
 ({flip(){N(76,0,.05,.12);N(83,.04,.06,.12)},ok(){[76,80,83,88].forEach((m,i)=>N(m,i*.07,.14))},no(){N(53,0,.14,.2,'sawtooth');N(52,.13,.24,.2,'sawtooth')},click(){N(81,0,.06,.16);N(88,.06,.1,.16)},
 jet(){nz(t,.22,.22,500,'bandpass',sf,1600);N(60+trip.x/D*24,0,.07,.07)},train(){nz(t,.06,.35,900,'bandpass',sf);nz(t+.08,.06,.25,600,'bandpass',sf);N(48+trip.x/D*24,0,.07,.08)},scratch(){nz(t,.07,.16,rnd(3000,5500),'bandpass',sf)},boom(){nz(t,.45,.4,900,'lowpass',sf,80)},
 start(){[64,68,71,76,80,83,88].forEach((m,i)=>N(m,i*.06,.16))},blip(){N(72,0,.025,.035)},fan(){[[64,0],[64,.12],[64,.24],[69,.36],[73,.54],[76,.72],[81,.9]].forEach(([m,o],i)=>{const d=i==6?.8:.16;N(m,o,d,.2);N(m-5,o,d,.12,'triangle')});for(let i=0;i<10;i++)nz(t+.9+i*.05,.04,.35,2600,'bandpass',sf)}}[n])()}
function fan(){sfx('fan');flash()}
function sndIcon(){const b=$('#snd');b.replaceChildren(mk(16,16,({R,G,L})=>{R(2,6,3,4,INK);G([[5,6],[9,2],[9,14],[5,10]],INK);if(sound){R(11,6,1,4,'#c8203c');R(13,4,1,8,'#c8203c')}else{L(11,5,15,10,'#c8203c');L(15,5,11,10,'#c8203c')}}));b.setAttribute('aria-pressed',sound)}
$('#snd').onclick=()=>{sound=!sound;audio();if(AC)audio.out.gain.value=sound?.8:0;sndIcon()};
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
addEventListener('pointerup',()=>{if(AC&&AC.state!='running'&&!document.hidden)AC.resume()});

/* ===== FLUSSO ===== */
let capT;
$$('[data-cap]').forEach(d=>{d.append(head('uzo'));const p=document.createElement('p');p.setAttribute('aria-live','polite');d.append(p)});
function say(t){const p=$('.scr.on .cap p');if(!p)return;clearInterval(capT);let i=0;const a=document.createElement('span'),b=document.createElement('span');b.style.opacity=0;b.textContent=t;p.replaceChildren(a,b);if(calm){a.textContent=t;b.textContent='';return}capT=setInterval(()=>{i++;a.textContent=t.slice(0,i);b.textContent=t.slice(i);if(i%3==0)sfx('blip');if(i>=t.length)clearInterval(capT)},22)}
const LV={start:'',mem:'Livello 1/4',quiz:'Livello 2/4',trip:'Livello 3/4',scr:'Livello 4/4',end:''};
function show(n){scene=n;$$('.scr').forEach(s=>s.classList.toggle('on',s.id=='s-'+n));$('#lvl').textContent=LV[n];play(n);parts=[];pend=[];({start(){},mem:memory,quiz(){qi=0;quiz()},trip(){startLeg(0)},scr(){foil();say('Ultima prova! Gratta il biglietto col dito o col mouse e scopri il tuo regalo.')},end(){fit();document.fonts?.ready.then(fit);fan();rain(160);fireworks(5);tick()}})[n]()}
function done(h,p,b,next){const o=$('#ov');o.querySelector('h2').textContent=h;o.querySelector('p').textContent=p;const k=o.querySelector('button');k.textContent=b;o.classList.add('on');k.focus({preventScroll:true});rain(90);k.onclick=()=>{sfx('click');o.classList.remove('on');k.blur();next()}}
$('#go').onclick=()=>{audio();sfx('start');flash();burst(...at($('#go')),50);setTimeout(()=>show('mem'),650)};
$('#again').onclick=()=>{sfx('click');show('start')};

/* 1. memory */
const FACT={churros:'Fritti, zuccherati e pericolosi: uno tira l\'altro!',toro:'Olé! Meglio non sventolargli davanti niente di rosso.',jamon:'Va tagliato sottile sottile… e sparisce in un attimo.',paella:'Porzione per due? Io ne vedo una a testa.',arte:'Chi l\'ha fatto aveva litigato con le curve.',sangria:'Sembra succo di frutta… sembra. Cin cin, Uza!'};
function memory(){let open=[],lock=0,n=0;const ks=[...Object.keys(ICO),...Object.keys(ICO)];for(let i=ks.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[ks[i],ks[j]]=[ks[j],ks[i]]}
 say('Trova tutte le coppie! Ogni carta nasconde un piccolo indizio goloso… o quasi.');
 const cp=k=>mk(28,28,({c})=>c.drawImage(k,0,0));
 $('#cards').replaceChildren(...ks.map((k,i)=>{const b=document.createElement('button');b.className='card';b.dataset.k=k;b.setAttribute('aria-label','Carta '+(i+1)+' coperta');const f=document.createElement('i');f.append(cp(back),cp(ICO[k][1]));b.append(f);
  b.onclick=()=>{if(lock||b.classList.contains('up'))return;sfx('flip');b.classList.add('up');b.setAttribute('aria-label',ICO[k][0]);open.push(b);if(open.length<2)return;const[p,q]=open;open=[];lock=1;
   if(p.dataset.k==q.dataset.k)setTimeout(()=>{lock=0;n++;sfx('ok');[p,q].forEach(e=>{e.classList.add('ok');burst(...at(e),22)});say(FACT[k]);if(n==6)setTimeout(()=>{fan();fireworks(4);done('Livello completato!','Memoria di ferro, Uza! Ti sta venendo fame… o un sospetto?','Continua',()=>show('quiz'))},1500)},320);
   else setTimeout(()=>{sfx('no');[p,q].forEach(e=>e.classList.add('no'));setTimeout(()=>{[p,q].forEach(e=>{e.classList.remove('up','no');e.setAttribute('aria-label','Carta coperta')});lock=0},420)},620)};return b}))}

/* 2. quiz */
let qi=0;
const Q=[
 ['Se Uza avesse un dolcetto fritto, ancora caldo, in cosa lo inzupperebbe?',['Nel ragù della domenica','Nel cioccolato','Nella marmellata di fragole'],1,'Ovviamente! E guai a chi le chiede un morso.'],
 ['La Troncone ti chiede: quale museo espone capolavori di Velázquez e Goya?',['Il Museo del Louvre','Il Museo ferroviario di Pietrarsa','Il Museo del Prado'],2,'Brava, la Troncone approva! Puoi tornare al posto.'],
 ['Qual è l\'ultima cosa che Uza vorrebbe visitare?',['Uno degli stadi di calcio più famosi al mondo','Un mercato pieno di cose da mangiare','Un museo pieno di quadri'],0,'Ti conosco troppo bene! Prometto: niente cori da curva. Forse.']];
function quiz(){const[q,o,a,ex]=Q[qi],z=$('#qz');z.innerHTML='<h2></h2><p></p>';z.querySelector('h2').textContent=`Domanda ${qi+1} di 3`;z.querySelector('p').textContent=q;say(['Tre domande per la concorrente Uza! Se sbagli puoi riprovare.','Seconda domanda: attenzione, questa è un\'interrogazione!','Ultima domanda! Questa la so pure io.'][qi]);let ok=0;
 o.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(ok||b.className)return;if(i!=a){b.className='n';sfx('no');say('Acqua! Riprova, puoi farcela.');return}ok=1;b.className='y';sfx('ok');flash();burst(...at(b),50);say(ex);const n=document.createElement('button');n.className='btn';n.textContent=qi<2?'Avanti':'Fine quiz';n.onclick=()=>{if(++qi<3){sfx('click');quiz()}else{fan();fireworks(4);done('Livello completato!','Tre su tre! Dolcetti, quadri e uno stadio da evitare. Adesso allacciati la cintura…','Continua',()=>show('trip'))}};z.append(n);n.scrollIntoView({block:'nearest'})};z.append(b)})}

/* 3. viaggio: tocco ovunque, spazio o invio */
$('#s-trip').addEventListener('pointerdown',e=>{if(e.button>0)return;$('#tap').classList.add('d');setTimeout(()=>$('#tap').classList.remove('d'),70);trip.tap()});
addEventListener('keydown',e=>{if(scene=='trip'&&!$('#ov').classList.contains('on')&&(e.code=='Space'||e.key=='Enter')){e.preventDefault();if(!e.repeat)trip.tap()}});
$('#tap').addEventListener('click',e=>{if(e.detail===0)trip.tap()});

/* 4. gratta e scopri */
let fo,fc,fin,lp;
function foil(){const f=$('#foil'),r=$('#sc').getBoundingClientRect();if(fin&&$('#sc').classList.contains('won'))return;fo=f;f.width=Math.round(r.width/3);f.height=Math.round(r.height/3);f.style.opacity=1;f.style.pointerEvents='auto';fin=0;fc=f.getContext('2d');const w=f.width,h=f.height,{R,P,E,G}=pen(fc);
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4)R(x,y,4,4,((x+y)/4)%6<2?'#c9c3d6':((x+y)/4)%6<4?'#b4adc6':'#a49cb8');
 for(let i=0;i<60;i++)P('#fff',hash(i,1)*w|0,hash(i,2)*h|0);
 for(let i=0;i<Math.ceil(w/34);i++)for(let j=0;j<Math.ceil(h/30);j++){const x=i*34+(j%2)*17+8,y=j*30+12;G([[x,y-7],[x+2,y-2],[x+7,y-2],[x+3,y+1],[x+5,y+7],[x,y+3],[x-5,y+7],[x-3,y+1],[x-7,y-2],[x-2,y-2]],'#8a80a4')}
 $('#sc').classList.add('rdy')}
function scr(x,y){fc.globalCompositeOperation='destination-out';const l=lp||[x,y],n=Math.max(1,Math.hypot(x-l[0],y-l[1])/3|0),{E}=pen(fc);for(let i=0;i<=n;i++)E(l[0]+(x-l[0])*i/n,l[1]+(y-l[1])*i/n,8,8,'#000');fc.globalCompositeOperation='source-over';lp=[x,y];
 const r=fo.getBoundingClientRect();if(Math.random()<.6){burst((r.left+x*3)/S,(r.top+y*3)/S,2,['#c9c3d6','#fff','#8a80a4'],50);sfx('scratch')}
 const d=fc.getImageData(0,0,fo.width,fo.height).data;let c=0,k=0;for(let i=3;i<d.length;i+=36){k++;if(!d[i])c++}if(!fin&&c/k>.55){fin=1;$('#sc').classList.add('won');fo.style.opacity=0;fo.style.pointerEvents='none';fan();rain(150);fireworks(9);say('Sì, hai letto bene! Buon Natale, Uza!');setTimeout(()=>{const b=document.createElement('button');b.className='btn';b.textContent='Ritira la carta d\'imbarco';b.style.cssText='margin:16px auto 4px;display:block';b.onclick=()=>{sfx('click');show('end');b.remove();$('#sc').classList.remove('won','rdy');fin=0};$('#tk').append(b);b.scrollIntoView({block:'nearest'})},1900)}}
{const f=$('#foil'),xy=e=>{const r=f.getBoundingClientRect();return[(e.clientX-r.left)/r.width*f.width,(e.clientY-r.top)/r.height*f.height]};let dn=0;
 f.addEventListener('pointerdown',e=>{dn=1;lp=null;try{f.setPointerCapture(e.pointerId)}catch{}scr(...xy(e))});f.addEventListener('pointermove',e=>{if(dn&&!fin)scr(...xy(e))});for(const k of['pointerup','pointercancel'])f.addEventListener(k,()=>{dn=0;lp=null});
 f.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&!fin){e.preventDefault();lp=[0,rnd(0,f.height)];scr(f.width,rnd(0,f.height));lp=null}})}

/* finale */
function fit(){const f=$('#fit');f.style.zoom=1;const h=f.offsetHeight;f.style.zoom=Math.min(1,innerHeight/h)}
function tick(){const n=Date.now(),b=$$('#cd b');let s=Math.floor((PARTENZA-n)/1000);if(s<=0){$('#cdt').textContent=n<RITORNO?'Siamo in viaggio! ¡Vámonos!':'Che viaggio, Uza! Dove andiamo la prossima volta?';$('#cd').style.display='none';return}
 [s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>{const x=String(Math.floor(v)).padStart(i?2:1,'0');if(b[i].textContent!=x)b[i].textContent=x})}
setInterval(()=>scene=='end'&&tick(),250);
{const p=$('#ipl').getContext('2d'),t=$('#itr').getContext('2d');p.imageSmoothingEnabled=t.imageSmoothingEnabled=false;
 const a=pen(p);a.G([[2,2],[5,2],[9,7],[4,8]],'#c8203c');a.E(17,8,13,2.4,'#c8203c');a.G([[14,8],[20,8],[12,16],[9,16]],'#7d1030');a.G([[14,7],[19,7],[13,1],[11,1]],'#7d1030');
 const b=pen(t);b.G([[1,3],[21,3],[28,7],[31,11],[31,12],[1,12]],'#17808a');b.R(3,5,4,3,'#fff3dc');b.R(9,5,4,3,'#fff3dc');b.R(15,5,4,3,'#fff3dc');b.R(3,12,4,2,INK);b.R(20,12,4,2,INK);b.R(0,15,32,1,INK);
 const c=pen($('#bc').getContext('2d'));for(let x=0,i=0;x<100;i++){const w=1+(hash(i,5)*3|0);if(i%2)c.R(x,0,w,19,INK);x+=w}}
addEventListener('resize',size);
sndIcon();size();
const boot=d=>{show(LV[d?.s]!==undefined?d.s:'start');requestAnimationFrame(frame)};
boot();
