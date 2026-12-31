/* Landmarks for 2026. */
ART[2026]={
hongkong(g){const L=LMK;r_(g,30,B-6,116,6,'#a8a49c');for(let i=34;i<146;i+=10)r_(g,i,B-14,2,8,'#6a6a70');r_(g,30,B-15,116,2,'#8a8a90');
 WALL.brick(g,68,B-84,40,84,3,'#b8503c');for(const x of[68,103]){r_(g,x,B-84,5,84,'#ece0c8');r_(g,x+4,B-84,1,84,'#b8a888')}r_(g,64,B-30,48,4,'#f0e4cc');r_(g,64,B-88,48,5,'#f0e4cc');
 WALL.stone(g,70,B-112,36,24,1,'#ece0c8');ball(g,88,B-100,10,10,'#f8f4e4');r_(g,87,B-108,2,9,'#26262e');r_(g,88,B-101,7,2,'#26262e');r_(g,67,B-116,42,4,'#f0e4cc');
 WALL.stone(g,75,B-128,26,12,2,'#e4d8c0');for(const x of[78,86,94])r_(g,x,B-126,4,10,'#3a3440');r_(g,72,B-131,32,3,'#f0e4cc');L.dome(g,88,B-131,11,9,'#8a9a98');
 L.gate(g,80,16,24);window_(g,82,B-58,'arch');window_(g,82,B-76,'arch')},
shenzhen(g){const L=LMK;for(const[x,w,h]of[[6,18,104],[26,14,78],[136,14,90],[152,20,118]]){WALL.glass(g,x,B-h,w,h,x,'#4a6a98');r_(g,x,B-h-3,w,3,'#c8d0d8')}
 WALL.glass(g,18,B-40,140,40,4,'#5a98b0');for(let i=24;i<156;i+=22)r_(g,i,B-40,3,40,'#e8e4dc');
 WALL.plaster(g,42,B-66,30,26,1,'#e8c030');WALL.plaster(g,104,B-66,30,26,2,'#d04838');for(const x of[56,118])r_(g,x-3,B-78,6,14,'#c8ccd0');
 const top=x=>{const u=(x-88)/88;return B-86+Math.round(12*Math.cos(u*Math.PI*1.5))-Math.round(u*u*u*u*22)};
 for(let x=2;x<174;x++){const y=top(x);r_(g,x,y,1,3,'#f4f4f0');r_(g,x,y+3,1,8,x%6==0?'#4a5a78':'#7a90b8');r_(g,x,y+11,1,2,'#3a4a68')}
 L.gate(g,78,20,24,'#2a3a5a')},
hsinchu(g){const L=LMK;WALL.stone(g,34,B-50,108,50,2,'#b09880');r_(g,32,B-54,112,5,'#d8c8a8');for(let i=36;i<140;i+=13)r_(g,i,B-61,8,7,'#c0a890');
 r_(g,72,B-36,32,36,'#d8ccb4');for(let x=-15;x<=15;x++){const h=Math.round(Math.sqrt(225-x*x));r_(g,88+x,B-20-h,1,h+20,'#3a2430')}
 for(let i=54;i<126;i+=14){r_(g,i,B-86,4,32,'#b8402f')}WALL.wood(g,60,B-78,56,20,1,'#9a4a38');for(const x of[66,82,98])r_(g,x,B-74,12,14,'#3a2430');
 ROOF.curve(g,42,B-102,92,20,'#3a7a68',1);WALL.wood(g,64,B-110,48,10,2,'#c8503c');for(let i=68;i<108;i+=10)r_(g,i,B-109,6,7,'#f0c850');ROOF.curve(g,50,B-130,76,22,'#3a7a68',2);r_(g,86,B-142,4,10,'#f0c850')},
busan(g){const L=LMK;poly(g,[[0,B],[20,B-24],[60,B-34],[120,B-34],[158,B-22],[176,B]],(x,y)=>ramp('#5a9a58')[vn(x/6,y/5,4)>.6?1:vn(x/6,y/5,4)<.3?3:2]);
 for(const[x,c]of[[24,'#e890a8'],[44,'#f0a8c0'],[132,'#e890a8'],[152,'#f0a8c0']])ball(g,x,B-28,8,7,c);
 poly(g,[[80,B-34],[84,B-104],[93,B-104],[97,B-34]],(x)=>ramp('#e8e4dc')[x<85?1:x<92?2:3]);
 r_(g,74,B-110,29,7,'#c8b8a0');poly(g,[[70,B-118],[106,B-118],[101,B-110],[75,B-110]],'#e8e4dc');r_(g,70,B-128,36,10,'#3a6a98');for(let i=72;i<106;i+=6)r_(g,i,B-128,1,10,'#e8e4dc');
 ROOF.curve(g,66,B-140,44,12,'#46566e',1);r_(g,87,B-150,2,8,'#c8432f');WALL.plaster(g,66,B-36,44,36,1,'#d8ccb4');r_(g,64,B-38,48,4,'#8a5a4a');L.gate(g,80,16,24)},
dhaka(g){const L=LMK,C='#b8aea0';for(const[x,w,h]of[[8,32,58],[36,30,80],[110,30,80],[136,32,58],[62,52,96]]){WALL.concrete(g,x,B-h,w,h-8,x,C);r_(g,x,B-h,w,2,'#e8e0d0')}
 const disc=(x,y,r)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j));r_(g,x-w,y+j,w*2+1,1,j<-r*.6?'#2a2430':'#453c4a')}};disc(24,B-34,10);disc(152,B-34,10);for(const x of[40,114]){poly(g,[[x,B-22],[x+11,B-64],[x+22,B-22]],'#3a3440')}
 disc(88,B-64,19);r_(g,69,B-64,39,2,'#e8e0d0');for(const x of[14,160])r_(g,x,B-22,3,12,'#3a3440');
 L.gate(g,80,16,26);r_(g,0,B-10,176,10,'#4a88b0');for(let i=0;i<170;i+=13)r_(g,i+(i%3),B-7+(i%2)*3,7,1,'#a8d8e8');r_(g,78,B-10,20,10,'#d8ccb4');for(let j=2;j<10;j+=3)r_(g,78,B-10+j,20,1,'#a89880')},
bengaluru(g){const L=LMK,S='#d8ccb8';L.tower(g,8,160,46,S);for(let i=12;i<166;i+=10){r_(g,i,B-40,4,30,'#f4ead8');r_(g,i+4,B-40,4,30,'#5a4a4a')}r_(g,6,B-50,164,5,'#f4ead8');r_(g,6,B-10,164,10,'#b0a494');
 for(const x of[14,146]){L.tower(g,x,18,66,S,2);L.dome(g,x+9,B-66,10,12,'#e8e0d0')}
 L.tower(g,58,60,70,S,3);for(const x of[62,71,101,110]){r_(g,x,B-64,4,64,'#f4ead8');r_(g,x+3,B-64,1,64,'#b8a888')}
 poly(g,[[54,B-70],[88,B-90],[122,B-70]],(x)=>ramp('#e8dcc4')[x<88?1:2]);L.tower(g,74,28,100,S,4);for(const x of[77,85,93])window_(g,x-1,B-98,'arch');r_(g,70,B-102,36,4,'#f4ead8');L.dome(g,88,B-102,17,20,'#e8e0d0');
 L.gate(g,78,20,32,'#4a3030');for(let j=0;j<10;j+=3)r_(g,66-j,B-9+j,44+j*2,2,'#e8dcc8')},
kolwezi(g){const L=LMK,C=['#c87048','#b8603c','#a85038','#984434','#86382e'];poly(g,[[0,B],[0,B-52],[14,B-62],[44,B-64],[62,B-52],[176,B-52],[176,B]],(x,y)=>ramp(C[Math.min(4,Math.max(0,(y-(B-56))/11|0))])[h2(x>>2,y>>1,3)>.8?1:(y-(B-56))%11==0?0:2]);
 for(let k=1;k<5;k++){const y=B-52+k*10;r_(g,k*12,y,176-k*24,2,'#e8a878');r_(g,k*12,y+2,176-k*24,2,'#6a2a28')}
 for(let x=62;x<116;x++)for(let y=B-8;y<B;y++)r_(g,x,y,1,1,(x+y*3)%11<2?'#a8e0d0':'#3aa890');
 for(const[x,y]of[[22,B-58],[40,B-22],[140,B-34]]){r_(g,x,y,16,7,'#e8b030');r_(g,x+11,y-4,7,5,'#f0c850');r_(g,x+13,y-3,4,3,'#a8dcf0');ball(g,x+3,y+8,3,3,'#2a2a34');ball(g,x+14,y+8,3,3,'#2a2a34')}
 line(g,100,B-52,114,B-132,'#5a6070',3);line(g,140,B-52,122,B-132,'#5a6070',3);for(let j=0;j<4;j++){const y=B-68-j*16,a=103+j*3,b=136-j*4;line(g,a,y,b,y,'#7a8090',2);line(g,a,y,b-4,y-16,'#7a8090')}r_(g,108,B-138,22,6,'#c8432f');ball(g,118,B-141,7,7,'#3a3a48');ball(g,118,B-141,3,3,'#c8ccd0');line(g,111,B-141,74,B-52,'#3a3440');
 for(const[x,r]of[[150,9],[162,7],[12,6]])ball(g,x,B-r,r,r,'#2a9a6a')},
antofagasta(g){const sea=B-22;for(let y=sea;y<B;y++)for(let x=0;x<176;x++)r_(g,x,y,1,1,vn(x/7,y/2,3)>.68?'#a8d8e8':y<sea+8?'#3f86b4':'#2f6a98');
 const rock=(x,y)=>{const k=((y+((x/23|0)%2)*2)/9|0)%3;return ramp(['#d8a868','#b8844c','#e8c488'][k])[vn(x/5,y/4,6)>.66?1:x>112?3:2]};
 const R=[[16,B-12],[22,B-72],[18,B-86],[32,B-104],[58,B-102],[72,B-112],[118,B-110],[132,B-98],[158,B-100],[152,B-80],[164,B-60],[156,B-12],[118,B-12],[120,B-46],[112,B-66],[96,B-74],[76,B-68],[64,B-48],[62,B-12]];poly(g,R,rock);
 poly(g,[[18,B-86],[32,B-104],[58,B-102],[72,B-112],[118,B-110],[132,B-98],[158,B-100],[156,B-95],[120,B-103],[72,B-105],[34,B-97]],'#f0dcb0');
 poly(g,[[12,B-4],[20,B-18],[60,B-18],[68,B-4]],'#3a3038');poly(g,[[112,B-4],[118,B-18],[158,B-18],[168,B-4]],'#3a3038');for(const[x,w]of[[8,66],[108,66]])for(let i=0;i<w;i+=5)r_(g,x+i,B-5+(i%3),4,2,'#f4f4f0');
 for(const[x,y]of[[40,B-126],[52,B-132],[140,B-122]]){line(g,x-4,y-2,x,y,'#f4f4f0');line(g,x,y,x+4,y-2,'#f4f4f0')}},
losangeles(g,far){/* the hills, then one man's towers of wire, cement and broken plates */
if(!far){for(let x=0;x<176;x++){const h=34+Math.sin(x/21)*9+Math.sin(x/9+2)*4;for(let y=0;y<h;y++)r_(g,x,B-22-y|0,1,1,y>h-2?'#d8b878':vn(x/7,y/5,4)>.62?'#8a9a58':'#b8a068')}for(let i=0;i<12;i++)r_(g,8+i*14,B-34-(i*7)%13,7,4,i%2?'#f4ead8':'#e8b090')}
const C=['#3a9ad8','#e8504a','#f0c040','#4ab06a','#f4f0e4'],T=(cx,h,w)=>{for(let k=-3;k<=3;k++)for(let y=0;y<h;y++){const t=y/h,x=cx+k/3*w*Math.pow(t,.72);r_(g,x,B-h+y|0,k?1:2,1,far?(y%9<5?'#8affea':'#ffb0e8'):'#8a6a5a')}for(let y=9,i=0;y<h;y+=9,i++){const q=w*Math.pow(y/h,.72);for(let x=-q|0;x<=q;x+=1)r_(g,cx+x,B-h+y+(Math.sqrt(1-x*x/(q*q+.1))*2|0),1,2,far?'#ffffff':(x+i*2)%5==0?C[(x+i+40)%5]:'#a8826a')}for(let y=0;y<14;y++)r_(g,cx,B-h-14+y,1,1,'#a8826a');r_(g,cx-2,B-h-6,5,2,C[2]);r_(g,cx-1,B-h-14,3,3,C[1])};
T(56,96,15);T(92,136,20);T(126,118,18);T(28,58,10);T(150,54,10);
for(let x=8;x<168;x++){r_(g,x,B-20,1,20,h2(x>>2,1,5)>.5?'#d8a890':'#c89880');for(let y=2;y<18;y+=4)if(x%4<3)r_(g,x,B-20+y,1,3,C[h2(x>>2,y,9)*5|0])}for(let x=16;x<160;x+=26)for(let i=-8;i<=8;i++){const e=Math.sqrt(1-i*i/64)*12|0;r_(g,x+i+8,B-e,1,e,'#5a3a4a')}r_(g,8,B-22,160,2,'#f0d8c0')},
rotterdam(g){r_(g,0,B-16,176,16,'#3f7aa8');for(let i=0;i<170;i+=14)r_(g,i+(i%4),B-12+(i%3)*3,8,1,'#a8d8e8');
 for(let i=16;i<132;i+=16){line(g,108,B-132+(i-16)/5,i-6,B-38,'#c8d0d8')}for(const x of[150,168])line(g,118,B-126,x,B-38,'#c8d0d8');
 const W='#e8ecf0',R=ramp(W);poly(g,[[88,B-16],[102,B-76],[100,B-84],[110,B-140],[120,B-138],[111,B-84],[114,B-76],[100,B-16]],(x,y)=>R[x<102?1:2]);poly(g,[[116,B-16],[108,B-72],[114,B-76],[128,B-16]],()=>R[3]);
 r_(g,0,B-40,176,7,'#8a94a8');r_(g,0,B-41,176,2,W);for(const x of[20,56,150])r_(g,x,B-33,6,19,'#a8a49c');
 for(const[x,h]of[[2,22],[16,30],[32,18]]){WALL.brick(g,x,B-40-h,13,h,x,'#b06048');ROOF.hip(g,x-1,B-48-h,15,9,'#4a5060',x)}
 WALL.concrete(g,82,B-26,26,12,1,'#c8c0b0');r_(g,88,B-12,16,12,'#3a2430')},
accra(g){const L=LMK,C='#ece4d0';for(const x of[30,62,100,132]){WALL.plaster(g,x,B-84,14,84,x,C);r_(g,x+11,B-84,3,84,'#b8aa8c');r_(g,x-2,B-6,18,6,'#c8bca0')}
 for(const[x,w]of[[44,18],[76,24],[114,18]]){for(let i=0;i<w;i++){const u=(i-w/2+.5)/(w/2),h=Math.round(Math.sqrt(1-u*u)*w/2);r_(g,x+i,B-84,1,16-Math.min(14,h),C)}}
 WALL.plaster(g,26,B-112,124,28,2,C);r_(g,22,B-116,132,5,'#f8f0dc');r_(g,24,B-86,128,3,'#b8aa8c');for(let i=34;i<146;i+=12)r_(g,i,B-104,6,12,'#c8bc9c');
 WALL.plaster(g,66,B-126,44,12,3,C);const s=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:17;s.push([88+Math.cos(a)*r,B-137+Math.sin(a)*r])}poly(g,s,'#1a1430');
 r_(g,0,B-2,176,2,'#c8bca0')}};
