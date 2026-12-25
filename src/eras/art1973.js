/* ART 1973: one landmark per city, 176x150, base line y=146 */
ART[1973]=(()=>{const L=LMK;
const slab=(g,x,w,h,c,s=1)=>{WALL.concrete(g,x,B-h,w,h,s,c);const R=ramp(c);r_(g,x+w-5,B-h,5,h,R[3]);r_(g,x-1,B-h-3,w+2,3,R[1])};
const panes=(g,x,y,nx,ny,dx,dy,w=5,h=5)=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){r_(g,x+i*dx,y+j*dy,w,h,'#3f6488');r_(g,x+i*dx,y+j*dy,w,1,'#a8dcf0')}};
return{
hongkong(g){/* Connaught Centre with its round windows, hill behind */
poly(g,[[6,B],[6,112],[30,78],[52,92],[60,88],[60,B]],(x,y)=>ramp('#5a9a68')[vn(x/7,y/6,2)>.6?1:vn(x/7,y/6,2)<.35?3:2]);
poly(g,[[116,B],[116,84],[134,70],[158,100],[170,96],[170,B]],(x,y)=>ramp('#5a9a68')[vn(x/7,y/6,5)>.6?1:x>150?3:2]);
slab(g,22,30,48,'#e0b898',2);panes(g,26,B-42,3,3,8,12);slab(g,126,28,58,'#a8ccc0',3);panes(g,130,B-52,3,4,8,12);
r_(g,62,B-136,52,120,'#d8d4cc');r_(g,62,B-136,4,120,'#f4f0e8');r_(g,104,B-136,10,120,'#a8a4a4');
for(let j=0;j<15;j++)for(let i=0;i<6;i++){const x=68+i*8,y=B-130+j*7.6|0,c=i>4?'#2a4460':'#3f6488';r_(g,x+1,y,3,1,c);r_(g,x,y+1,5,3,c);r_(g,x+1,y+4,3,1,c);r_(g,x+1,y+1,2,1,'#a8dcf0')}
r_(g,66,B-142,44,6,'#8a8a90');r_(g,87,B-150,2,8,'#5a5a64');
r_(g,54,B-18,68,18,'#c8c0b4');r_(g,52,B-21,72,3,'#f4f0e8');for(const x of[58,68,100,110])r_(g,x,B-14,6,14,'#4a5a70');L.gate(g,80,16,17)},
tokyo(g){/* Tokyo Tower */
const band=y=>Math.floor((B-y)/22)%2?'#f4ece0':'#e8552c';
const hw=y=>{const t=(B-y)/110;return 4+46*Math.pow(1-t,2.1)};
for(let y=B-108;y<B;y++){const w=hw(y),c=ramp(band(y));r_(g,88-w,y,5,1,c[1]);r_(g,88+w-5,y,5,1,c[3]);const k=(B-y)%12,p=k/12;r_(g,88-w+4+(2*w-10)*p,y,2,1,c[2]);r_(g,88+w-6-(2*w-10)*p,y,2,1,c[2]);if(k==0)r_(g,88-w,y,w*2,2,c[2])}
const deck=(y,w,h)=>{r_(g,88-w,y,w*2,h,'#f4ece0');r_(g,88-w,y,w*2,2,'#fff');r_(g,88-w,y+h-2,w*2,2,'#b8b0a8');for(let x=88-w+3;x<88+w-3;x+=5)r_(g,x,y+3,3,h-6,'#3f6488')};
deck(B-58,27,13);deck(B-112,12,10);
for(let y=B-146;y<B-112;y++){const w=y<B-132?1:3;r_(g,88-w,y,w*2,1,Math.floor((B-y)/9)%2?'#f4ece0':'#e8552c')}
WALL.concrete(g,62,B-24,52,24,2,'#c0bcb4');r_(g,60,B-27,56,3,'#e8e4dc');panes(g,66,B-19,2,1,7,8,5,9);panes(g,99,B-19,2,1,7,8,5,9);L.gate(g,80,16,20)},
taipei(g){/* Grand Hotel: red columns, golden double roof */
WALL.stone(g,14,B-20,148,20,4,'#d8d0c0');r_(g,12,B-23,152,3,'#f4eee0');
const floor=(y,x,w,h)=>{r_(g,x,y,w,h,'#f0d8b0');for(let i=x+3;i<x+w-4;i+=10){r_(g,i+4,y+3,4,h-4,'#5a3430');r_(g,i,y,3,h,'#d0402c');r_(g,i,y,1,h,'#f07050')}r_(g,x+w-4,y,3,h,'#d0402c');r_(g,x,y+h-3,w,1,'#c8a878')};
for(let k=0;k<4;k++)floor(B-23-(k+1)*16,24,128,16);
ROOF.curve(g,16,B-101,144,16,'#e8a828',3);
floor(B-116,44,88,15);
ROOF.curve(g,34,B-134,108,20,'#f0b430',5);r_(g,62,B-139,52,3,'#c87820');
for(const x of[62,110]){r_(g,x,B-144,4,6,'#c87820')}
L.gate(g,80,16,22);r_(g,76,B-27,24,4,'#e8a828')},
singapore(g){/* Merlion */
const W1='#ece8dc',R=ramp(W1);
for(let x=8;x<170;x++){const y=B-12+Math.round(Math.sin(x/6)*3);r_(g,x,y,1,B-y,(x>>2)%3?'#3f8ab8':'#5aa8d0');r_(g,x,y,1,2,'#d8f0f8')}
WALL.stone(g,70,B-30,56,30,3,'#b8b0a4');
poly(g,[[78,B-30],[80,B-60],[86,B-82],[118,B-82],[126,B-58],[120,B-30]],(x,y)=>{const u=(x+(Math.floor(y/6)%2)*4)%8,v=y%6;return R[v==5||(v==4&&(u<2||u>5))?3:x<90?1:x>114?3:2]});
poly(g,[[118,B-36],[130,B-46],[138,B-70],[146,B-78],[158,B-74],[146,B-68],[150,B-54],[136,B-36],[124,B-30]],(x,y)=>R[y%5==4?3:x>142?3:2]);
ball(g,104,B-98,27,28,'#d8c8a4',{n:.5});for(let a=0;a<18;a++){const t=a/18*6.28;line(g,104+Math.cos(t)*18,B-98+Math.sin(t)*19,104+Math.cos(t+.25)*27,B-98+Math.sin(t+.25)*28,'#a89470',2)}
ball(g,97,B-96,17,19,W1);ball(g,84,B-92,11,8,W1);
for(const x of[96,116])poly(g,[[x-6,B-118],[x,B-132],[x+5,B-117]],'#d8c8a4');
r_(g,88,B-106,6,4,'#1a1430');r_(g,89,B-106,2,1,'#fff');r_(g,86,B-110,11,2,'#a89470');r_(g,73,B-97,6,5,'#8a7a70');
r_(g,74,B-86,14,5,'#6a2a30');r_(g,76,B-87,3,3,'#fff');r_(g,83,B-87,3,3,'#fff');
for(let t=0;t<=1;t+=.012){const x=76-62*t,y=B-84-22*t+92*t*t;r_(g,x,y,3+t*5,3+t*4,t*30%3<1?'#e8f8ff':'#8ad0f0')}
for(const[x,y]of[[8,B-18],[20,B-20],[28,B-14],[4,B-12]])ball(g,x+4,y,3,2,'#e8f8ff');
L.gate(g,81,14,20)},
kuwait(g){/* Kuwait Towers, still being built */
const spike=(x,h,w)=>poly(g,[[x-w,B],[x-1,B-h],[x+1,B-h],[x+w,B]],(a,b)=>ramp('#e0d8c8')[a<x-1?1:a<x+2?2:3]);
const orb=(x,y,r)=>{ball(g,x,y,r,r,'#3a8ab0');for(let j=-r+2;j<r;j+=5)for(let i=-r;i<r;i+=5){const a=i+(j&1)*2;if(a*a+j*j<(r-2)*(r-2))r_(g,x+a,y+j,2,2,(a+j)%3?'#8ad0e0':'#e8f4f0')}r_(g,x-r,y,r*2,1,'#e0d8c8')};
spike(68,142,8);orb(68,B-74,23);orb(68,B-116,12);
spike(116,116,7);orb(116,B-66,17);
spike(142,90,4);
for(const y of[B-28,B-42])r_(g,136,y,12,2,'#8a94a4');
/* crane */
for(let y=B-108;y<B;y+=1){r_(g,22,y,1,1,'#e8b030');r_(g,30,y,1,1,'#e8b030');const k=(B-y)%8;r_(g,22+k,y,1,1,'#c88a20')}
r_(g,10,B-112,58,3,'#e8b030');r_(g,10,B-109,10,8,'#6a6a74');line(g,26,B-126,60,B-112,'#8a7a68');line(g,26,B-126,12,B-112,'#8a7a68');r_(g,25,B-126,3,14,'#e8b030');line(g,52,B-109,52,B-100,'#4a4a54');r_(g,48,B-100,9,4,'#a8603c');
WALL.stone(g,70,B-24,38,24,5,'#e8d8b8');L.gate(g,81,14,19);
for(let x=6;x<170;x+=1)r_(g,x,B-3+Math.round(vn(x/9,1,3)*2),1,4,'#dcb878')},
rotterdam(g){/* Euromast with cranes and boxes */
WALL.concrete(g,82,B-112,13,112,2,'#c8c4bc');r_(g,91,B-112,4,112,'#98949c');
poly(g,[[68,B-90],[109,B-90],[102,B-78],[75,B-78]],'#e8e4dc');r_(g,72,B-88,33,5,'#3f6488');r_(g,66,B-93,45,3,'#f4f0e8');for(let x=68;x<110;x+=5)r_(g,x,B-99,1,6,'#e8e4dc');r_(g,68,B-100,41,1,'#e8e4dc');
r_(g,76,B-70,6,8,'#d0702c');r_(g,75,B-72,8,2,'#f4f0e8');
for(let y=B-146;y<B-112;y++){const x=85;r_(g,x,y,7,1,Math.floor(y/6)%2?'#f4f0e8':'#c8432f')}r_(g,82,B-128,13,7,'#e8e4dc');r_(g,84,B-127,9,4,'#3f6488');r_(g,88,B-150,1,6,'#5a5a64');
for(const[x,c]of[[14,'#c8432f'],[146,'#3a7ab0']]){r_(g,x,B-64,4,64,c);r_(g,x+14,B-64,4,64,c);line(g,x+2,B-30,x+15,B-62,c,2);r_(g,x-4,B-70,26,7,c)}
line(g,16,B-70,46,B-92,'#c8432f',3);line(g,44,B-92,44,B-66,'#4a4a54');line(g,162,B-70,132,B-92,'#3a7ab0',3);line(g,134,B-92,134,B-68,'#4a4a54');
const CC=['#c8432f','#e8b030','#4a9a6a','#3a7ab0','#d0702c'];
[[36,0],[54,0],[36,1],[106,0],[124,0],[124,1]].forEach(([x,j],n)=>{const R=ramp(CC[n%5]);r_(g,x,B-11-j*11,17,11,R[2]);r_(g,x,B-11-j*11,17,2,R[1]);for(let q=3;q<16;q+=3)r_(g,x+q,B-8-j*11,1,6,R[3])});
L.gate(g,81,14,20)},
london(g){/* Tower Bridge */
for(let x=0;x<176;x++){const y=B-12+Math.round(Math.sin(x/5)*1.5);r_(g,x,y,1,B-y,(x>>3)%2?'#4a7a9a':'#5a90b0');r_(g,x,y,1,1,'#c8e0e8')}
for(const x of[34,114]){L.tower(g,x,28,106,'#d0c0a0',x);r_(g,x-3,B-20,34,20,'#8a8478');r_(g,x-3,B-22,34,3,'#d8ccb0');
for(const y of[B-96,B-76])for(const i of[5,17]){r_(g,x+i,y+2,6,11,'#3a4a68');r_(g,x+i+1,y,4,2,'#3a4a68')}
L.spire(g,x+4,20,B-106,30,'#5a7488');for(const i of[-2,24]){r_(g,x+i,B-116,6,18,'#d8c8a8');L.spire(g,x+i,6,B-116,11,'#5a7488')}}
for(const y of[B-98,B-86]){r_(g,62,y,52,4,'#6a9ac0');r_(g,62,y,52,1,'#c8e0f0')}for(let x=64;x<112;x+=7){line(g,x,B-94,x+6,B-86,'#6a9ac0');line(g,x+6,B-94,x,B-86,'#6a9ac0')}
r_(g,0,B-48,176,6,'#5a7a9a');r_(g,0,B-49,176,2,'#c8e0f0');
for(const[a,b,c]of[[34,0,1],[142,176,-1]])for(let t=0;t<=1;t+=.008){const x=a+(b-a)*t,y=B-84+36*(1-(1-t)*(1-t));r_(g,x,y,2,3,'#6a9ac0');if(Math.floor(x)%8==0)r_(g,x,y,1,B-48-y,'#d8e8f0')}
r_(g,81,B-42,14,30,'#8a8478');L.gate(g,81,14,22);r_(g,62,B-42,19,4,'#5a7a9a');r_(g,95,B-42,19,4,'#5a7a9a')},
newyork(g){/* Statue of Liberty */
const G1='#6ab8a0',R=ramp(G1);
WALL.stone(g,48,B-24,80,24,2,'#a8a498');r_(g,46,B-27,84,3,'#d8d4c4');
WALL.stone(g,64,B-60,48,33,4,'#d8c0a0');r_(g,60,B-64,56,5,'#ecd8b8');r_(g,68,B-52,40,3,'#a89478');for(const x of[72,83,94])r_(g,x,B-46,8,12,'#8a705c');
poly(g,[[72,B-64],[76,B-92],[80,B-108],[96,B-108],[100,B-90],[106,B-64]],(x,y)=>R[x<80?1:x>95?3:(x+(y>>3))%7==0?3:2]);
line(g,82,B-104,98,B-68,R[1],3);line(g,90,B-92,104,B-66,R[3],2);
ball(g,88,B-115,7,8,G1);r_(g,85,B-117,2,2,R[4]);r_(g,90,B-117,2,2,R[4]);r_(g,86,B-111,5,1,R[3]);
for(const[dx,dy]of[[-15,-7],[-12,-14],[-6,-18],[0,-20],[6,-18],[12,-14],[15,-7]])line(g,88+dx*.35,B-120+dy*.3,88+dx,B-120+dy,R[1],2);r_(g,81,B-122,15,3,R[2]);
line(g,80,B-106,66,B-132,R[2],6);r_(g,61,B-136,14,4,R[1]);r_(g,65,B-133,6,8,R[3]);
ball(g,68,B-142,5,7,'#f0b430');ball(g,68,B-141,2,4,'#fff0b0');
line(g,96,B-104,106,B-88,R[2],5);poly(g,[[100,B-96],[113,B-91],[109,B-74],[97,B-80]],(x)=>R[x<104?1:3]);
L.gate(g,81,14,20)},
lagos(g){/* Tafawa Balewa Square gate with white horses */
WALL.concrete(g,12,B-58,152,12,2,'#d8d0c0');r_(g,10,B-61,156,4,'#f4eee0');r_(g,12,B-48,152,3,'#3a8a5a');
for(const x of[16,44,122,150])WALL.concrete(g,x,B-46,10,46,x,'#c8c0b0');
WALL.concrete(g,66,B-58,44,58,5,'#e0d8c8');L.gate(g,78,20,34);
const horse=(x,s)=>{const C='#f8f4ea',R=ramp(C),X=a=>x+a*s;
poly(g,[[X(-12),B-72],[X(-10),B-86],[X(4),B-94],[X(10),B-86],[X(0),B-76]],C);
poly(g,[[X(2),B-92],[X(8),B-108],[X(14),B-110],[X(12),B-88]],C);
poly(g,[[X(8),B-108],[X(12),B-113],[X(21),B-103],[X(17),B-99],[X(12),B-103]],C);
line(g,X(9),B-112,X(10),B-117,C,2);line(g,X(5),B-108,X(2),B-93,R[3],3);
line(g,X(-10),B-76,X(-12),B-62,C,4);line(g,X(-4),B-76,X(-3),B-62,R[3],3);
line(g,X(8),B-86,X(17),B-86,C,3);line(g,X(17),B-86,X(18),B-78,C,3);line(g,X(6),B-82,X(14),B-76,R[3],3);
line(g,X(-12),B-84,X(-20),B-76,R[1],3);r_(g,X(14),B-106,2,2,'#1a1430')};
horse(38,-1);horse(66,1);horse(110,-1);horse(138,1);
r_(g,87,B-112,2,54,'#8a8a94');r_(g,89,B-112,7,13,'#2a8a4a');r_(g,96,B-112,7,13,'#f8f8f4');r_(g,103,B-112,7,13,'#2a8a4a')},
saopaulo(g){/* MASP: a box hanging from two beams over an open span */
for(const x of[8,156]){r_(g,x,B-108,12,108,'#c8c4bc');r_(g,x,B-108,3,108,'#e8e4dc');r_(g,x+9,B-108,3,108,'#98949c')}
for(const x of[8,156]){r_(g,x,B-116,12,8,'#d8d4cc')}
r_(g,14,B-112,148,7,'#d0ccc4');r_(g,14,B-112,148,2,'#f0ece4');r_(g,14,B-106,148,1,'#8a8690');
WALL.glass(g,22,B-102,132,52,3,'#4a7a8a');r_(g,20,B-104,136,4,'#e8e4dc');r_(g,20,B-78,136,4,'#d0ccc4');r_(g,20,B-52,136,8,'#c8c4bc');r_(g,20,B-45,136,2,'#8a8690');
for(let x=36;x<150;x+=22)r_(g,x,B-102,2,52,'#c8c4bc');
r_(g,20,B-6,136,6,'#a8a29a');for(let x=24;x<152;x+=8)r_(g,x,B-4,4,2,'#c8c4bc');
WALL.glass(g,70,B-26,36,20,5,'#4a6a7a');L.gate(g,81,14,22)}
}})();
