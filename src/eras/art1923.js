/* landmarks for 1923: 176 x 150 area, base line y=146 */
ART[1923]={
newyork(g){const L=LMK,c='#6aa894',R=ramp(c);
 for(let i=0;i<4;i++)WALL.stone(g,48+i*5,B-8*(i+1),80-i*10,8,i,'#9a9488');
 WALL.stone(g,68,B-66,40,34,5,'#c8b89a');r_(g,65,B-69,46,4,'#dccaa8');for(const x of[72,96])r_(g,x,B-58,8,18,'#5a4a4a');L.gate(g,82,12,16);
 poly(g,[[76,B-69],[80,B-96],[83,B-104],[93,B-104],[97,B-92],[101,B-69]],(x,y)=>R[x<83?1:x<93?2:3]);
 for(const x of[82,87,93])line(g,x,B-98,x-3,B-70,R[4]);
 line(g,92,B-100,103,B-112,c,5);line(g,103,B-112,104,B-124,c,4);r_(g,101,B-127,10,3,R[3]);
 poly(g,[[102,B-127],[106,B-140],[111,B-127]],(x)=>x<106?'#ffe680':'#f0a830');
 ball(g,88,B-109,6,7,c);for(const[x,y]of[[-11,-119],[-7,-124],[0,-127],[7,-124],[11,-119]])line(g,88+x*.45,B-114,88+x,B+y,R[2],2);r_(g,82,B-115,13,2,R[1]);
 line(g,80,B-92,72,B-82,c,4);poly(g,[[66,B-88],[76,B-92],[80,B-78],[70,B-74]],'#88bca8')},
london(g){const L=LMK,st='#c8b898';
 r_(g,0,B-8,176,8,'#4a7a9a');for(let i=4;i<176;i+=14)r_(g,i,B-4,6,1,'#9ac8dc');
 for(const x of[30,116]){WALL.stone(g,x-3,B-20,36,20,x,'#a89a88');WALL.stone(g,x,B-102,30,82,x+1,st);
  for(const y of[92,72]){window_(g,x+9,B-y,'arch')}L.gate(g,x+7,16,44,'#3a3440');r_(g,x-2,B-105,34,4,'#e0d4b8');
  L.spire(g,x+3,24,B-105,28,'#5a7a8a');for(const q of[x-2,x+28])  {r_(g,q,B-114,4,12,st);L.spire(g,q,4,B-114,9,'#5a7a8a')}r_(g,x+14,B-139,2,7,'#f0c850')}
 for(const y of[B-90,B-83]){r_(g,60,y,56,3,'#4a80b0')}for(let x=62;x<116;x+=6)line(g,x,B-89,x+4,B-83,'#8ab8d8');
 r_(g,0,B-40,176,5,'#5a6a7a');r_(g,0,B-41,176,2,'#8ab0c8');
 for(const[a,b]of[[0,30],[176,146]]){const n=30;for(let i=0;i<=n;i++){const t=i/n,x=a+(b-a)*t,y=B-46-48*t*t;r_(g,x,y,2,3,'#3a6a9a');if(i%5==0)r_(g,x,y,1,B-40-y,'#5a8ab0')}}
 line(g,70,B-38,70,B-38,'#5a6a7a')},
berlin(g){const L=LMK,c='#d8c49a';
 r_(g,14,B-6,148,6,'#a89a80');
 for(const[x,w]of[[16,16],[40,9],[57,9],[74,9],[93,9],[110,9],[127,9],[144,16]]){WALL.stone(g,x,B-66,w,60,x,c);r_(g,x+1,B-66,2,60,'#f0e0bc');r_(g,x-2,B-68,w+4,4,'#ecdcb4')}
 WALL.stone(g,14,B-80,148,13,3,c);r_(g,12,B-82,152,3,'#f0e4c4');r_(g,14,B-68,148,2,'#a8946c');
 WALL.stone(g,58,B-96,60,14,4,'#d0bc90');r_(g,55,B-99,66,4,'#f0e4c4');
 const v='#5a9a84';for(let i=0;i<4;i++){const x=66+i*12;r_(g,x,B-112,8,7,v);r_(g,x+1,B-105,2,6,v);r_(g,x+5,B-105,2,6,v);r_(g,x+(i<2?-2:6),B-118,4,8,v);r_(g,x+(i<2?-4:8),B-118,3,3,v)}
 r_(g,82,B-122,12,18,'#6aae94');ball(g,88,B-126,3,4,'#6aae94');r_(g,95,B-138,2,20,v);ball(g,96,B-136,4,4,v);line(g,82,B-118,76,B-128,'#6aae94',3);line(g,94,B-116,100,B-126,'#6aae94',3)},
paris(g){const R=ramp('#9a7050'),leg=(y)=>{const t=y/140;return 6+Math.pow(1-t,2.3)*56};
 for(let y=0;y<=128;y++){const w=leg(y),th=Math.max(3,14-y/10);for(const s of[-1,1]){const x=s<0?88-w:88+w-th;for(let i=0;i<th;i++)r_(g,x+i,B-y,1,1,R[(i+y)%5==0||(i-y+200)%5==0?4:s<0?1:2])}
  if(y>44&&(y%7==0))r_(g,88-w,B-y,w*2,1,R[3]);if(y>44){const k=(y%14)/14;r_(g,88-w+k*w*2,B-y,2,1,R[3]);r_(g,88+w-k*w*2,B-y,2,1,R[3])}}
 for(let x=-34;x<=34;x++){const y=40-Math.pow(x/34,2)*26;r_(g,88+x,B-y,1,3,R[1]);r_(g,88+x,B-y+3,1,2,R[4])}
 for(const[y,h]of[[47,7],[80,6],[124,4]]){const w=leg(y)+5;r_(g,88-w,B-y,w*2,h,R[2]);r_(g,88-w,B-y,w*2,2,R[0]);r_(g,88-w,B-y+h-1,w*2,1,R[4]);for(let i=-w+3;i<w-3;i+=5)r_(g,88+i,B-y+3,2,h-4,R[4])}
 r_(g,83,B-134,10,7,R[2]);r_(g,82,B-135,12,2,R[0]);r_(g,87,B-148,2,13,R[3]);r_(g,85,B-143,6,1,R[1])},
istanbul(g){const L=LMK,c='#c8ac88',R=ramp(c);
 for(const[x,w,h,wc,rc]of[[8,36,30,'#e8c890','#b8543a'],[36,26,40,'#c88a6a','#a84a34'],[116,30,36,'#a8c0b0','#b8543a'],[140,30,26,'#e8d0a8','#a84a34']]){WALL.plaster(g,x,B-h,w,h,x,wc);ROOF.hip(g,x-2,B-h-12,w+4,13,rc,x);for(let i=x+4;i<x+w-12;i+=16)window_(g,i,B-h+7)}
 for(let y=0;y<96;y++)for(let i=0;i<42;i++)r_(g,67+i,B-96+y,1,1,R[y%7==6?3:i<8?1:i<28?2:i<36?3:4]);
 for(let y=88;y>20;y-=20)for(const x of[74,86,97]){r_(g,x,B-y,4,8,'#3a2a38');r_(g,x+1,B-y-1,2,1,'#3a2a38')}
 r_(g,62,B-100,52,5,R[0]);r_(g,64,B-95,48,2,R[4]);
 r_(g,68,B-112,40,12,R[2]);for(let x=70;x<106;x+=7){r_(g,x,B-110,4,10,'#3a2a48');r_(g,x+1,B-111,2,1,'#3a2a48')}
 r_(g,64,B-115,48,4,R[1]);poly(g,[[66,B-115],[88,B-141],[110,B-115]],(x,y)=>ramp('#5a7080')[x<78?1:x<94?2:(y%4==3?4:3)]);r_(g,87,B-149,2,9,'#f0c850');L.gate(g,81,14,22)},
bombay(g){const L=LMK,c='#dcb470';
 r_(g,4,B-8,168,8,'#a8906c');r_(g,4,B-9,168,2,'#d8c49a');
 for(const x of[10,128]){WALL.stone(g,x,B-64,38,56,x,c);r_(g,x-2,B-68,42,5,'#f0d8a0');L.gate(g,x+10,18,48,'#4a3440');for(const i of[x+2,x+30]){L.dome(g,i+3,B-68,5,7,'#e8c888')}}
 WALL.stone(g,46,B-100,84,92,3,c);r_(g,42,B-105,92,6,'#f0d8a0');r_(g,46,B-90,84,2,'#f0d8a0');
 r_(g,68,B-62,40,54,'#4a3440');poly(g,[[68,B-62],[72,B-74],[88,B-84],[104,B-74],[108,B-62]],'#4a3440');
 for(const x of[52,116]){r_(g,x,B-44,9,36,'#4a3440');poly(g,[[x,B-44],[x+4.5,B-54],[x+9,B-44]],'#4a3440');for(let y=78;y>62;y-=7)for(let i=0;i<9;i+=3)r_(g,x+i,B-y,2,4,'#7a5a44')}
 for(const x of[46,62,109,125]){r_(g,x,B-118,6,14,'#e8c888');L.dome(g,x+3,B-118,4,6,'#f0dcb0')}
 WALL.stone(g,68,B-114,40,9,5,'#e8c888');L.dome(g,88,B-114,17,16,'#e8d4a8')},
singapore(g){const L=LMK,c='#f4efe2',R=ramp(c);
 for(const x of[6,114]){WALL.plaster(g,x,B-52,56,52,x,c);r_(g,x-2,B-56,60,5,'#fffaf0');r_(g,x,B-28,56,3,'#c8bca0');ROOF.hip(g,x+2,B-70,52,15,'#b8604a',x);
  for(let i=x+5;i<x+48;i+=13){r_(g,i,B-46,8,14,'#4a5a6a');r_(g,i+2,B-48,4,2,'#4a5a6a');r_(g,i,B-20,8,20,'#4a3a40');r_(g,i+2,B-22,4,2,'#4a3a40')}}
 WALL.plaster(g,70,B-90,36,90,9,c);for(const y of[90,62,32]){r_(g,66,B-y,44,4,'#fffaf0');r_(g,68,B-y+4,40,1,'#a89c88')}
 for(const x of[72,81,93,101])r_(g,x,B-86,2,22,'#d8ccb0');
 WALL.plaster(g,74,B-112,28,22,4,c);r_(g,71,B-115,34,4,'#fffaf0');ball(g,88,B-101,9,9,'#fffef4');for(let a=0;a<12;a++)r_(g,88+Math.round(Math.cos(a*.524)*8),B-101+Math.round(Math.sin(a*.524)*8),1,1,'#4a4a52');r_(g,87,B-107,2,7,'#26262e');r_(g,88,B-102,5,2,'#26262e');
 r_(g,78,B-126,20,11,R[2]);for(const x of[80,86,92])r_(g,x,B-124,3,8,'#4a5a6a');L.dome(g,88,B-126,12,11,'#8a9aa4');window_(g,82,B-56,'arch');L.gate(g,80,16,24)},
hongkong(g){const L=LMK,br='#b85a44';
 r_(g,18,B-6,140,6,'#9a9488');
 WALL.brick(g,68,B-102,40,96,2,br);for(const y of[6,44,80,100]){WALL.stone(g,66,B-y-6,44,6,y,'#e8e0cc')}
 for(const x of[68,104])for(let y=12;y<96;y+=7)r_(g,x,B-y,4,4,'#f0ead8');
 for(const y of[72,34])for(const x of[76,92]){r_(g,x,B-y,8,14,'#3a3448');r_(g,x+2,B-y-2,4,2,'#3a3448');r_(g,x-1,B-y+14,10,2,'#f0ead8')}
 WALL.stone(g,70,B-122,36,18,7,'#ece4d0');ball(g,88,B-113,8,8,'#fffef4');r_(g,87,B-119,2,7,'#26262e');r_(g,88,B-114,5,2,'#26262e');
 r_(g,66,B-126,44,5,'#f8f2e2');WALL.stone(g,75,B-134,26,8,3,'#e0d8c4');for(const x of[78,85,92])r_(g,x,B-133,3,6,'#3a3448');L.dome(g,88,B-134,13,9,'#c8c0ac');r_(g,87,B-149,2,8,'#8a94a0');L.gate(g,81,14,20);
 for(const x of[20,116]){WALL.brick(g,x,B-36,40,30,x,'#c87058');ROOF.hip(g,x-4,B-52,48,17,'#6a7488',x);for(let i=x+5;i<x+36;i+=12){r_(g,i,B-28,7,22,'#4a3440');r_(g,i+2,B-30,3,2,'#4a3440')}}},
shanghai(g){const c='#7a8a94',R=ramp(c);
 r_(g,0,B-12,176,12,'#8a8260');for(let i=2;i<170;i+=13)r_(g,i,B-5-(i%3),8,1,'#c8c098');
 for(const x of[6,84,162]){WALL.stone(g,x,B-34,10,32,x,'#a8a090')}
 for(const[a,b]of[[8,88],[88,168]]){const top=x=>{const t=(x-a)/(b-a);return B-48-Math.round(Math.sin(t*3.1416)*46)},P=[];for(let i=0;i<=6;i++){const x=a+(b-a)*i/6;P.push([x,top(x)])}
  for(let i=0;i<6;i++){line(g,P[i][0],P[i][1],P[i+1][0],P[i+1][1],R[1],4);line(g,P[i][0],P[i][1]+3,P[i+1][0],P[i+1][1]+3,R[3],2)}
  for(let i=0;i<=6;i++){const[x,y]=P[i];line(g,x,y,x,B-36,R[2],3);if(i<6)line(g,i<3?x:P[i+1][0],B-36,i<3?P[i+1][0]:x,i<3?P[i+1][1]+3:y+3,R[3],2)}}
 r_(g,0,B-37,176,8,R[2]);r_(g,0,B-38,176,2,R[0]);r_(g,0,B-30,176,2,R[4]);for(let i=2;i<176;i+=6)r_(g,i,B-35,1,4,R[4]);
 r_(g,30,B-44,24,7,'#3a7a5a');r_(g,34,B-48,14,4,'#e8e0c8');for(const x of[34,48])ball(g,x,B-37,2,2,'#26262e');r_(g,116,B-43,10,5,'#c0402e');ball(g,120,B-38,3,3,'#26262e')},
buenosaires(g){const L=LMK,c='#d8ccb8',R=ramp(c);
 for(const x of[22,118]){WALL.stone(g,x,B-72,36,72,x,c);r_(g,x-2,B-75,40,4,'#ece4d0');for(let y=64;y>18;y-=15)for(const i of[5,15,25]){r_(g,x+i,B-y,6,10,'#4a5468');r_(g,x+i+1,B-y-1,4,1,'#4a5468');r_(g,x+i-1,B-y+10,8,1,'#f4ecd8')}for(const i of[6,21])L.gate(g,x+i,9,16);L.dome(g,x+18,B-75,9,9,'#c8bca4')}
 WALL.stone(g,56,B-92,64,92,3,'#e4d8c0');r_(g,53,B-95,70,4,'#f4ecd8');for(let y=84;y>32;y-=14)for(let i=61;i<112;i+=12){r_(g,i,B-y,6,10,'#4a5468');r_(g,i+1,B-y-2,4,2,'#4a5468')}
 L.gate(g,76,24,28);r_(g,73,B-31,30,3,'#f4ecd8');
 for(const x of[56,112])r_(g,x,B-102,8,8,R[2]),L.dome(g,x+4,B-102,5,6,'#c8bca4');
 WALL.stone(g,68,B-112,40,18,6,c);for(const x of[72,85,98])r_(g,x,B-108,6,11,'#4a5468');r_(g,65,B-115,46,4,'#f4ecd8');
 WALL.stone(g,75,B-126,26,11,7,c);for(const x of[79,86,93])r_(g,x,B-124,4,7,'#4a5468');L.dome(g,88,B-126,13,13,'#b8a890');
 r_(g,84,B-145,9,7,'#ffe680');r_(g,83,B-146,11,2,'#6a5a5a');r_(g,88,B-151,1,5,'#6a5a5a');for(const s of[-1,1])line(g,88+s*8,B-142,88+s*30,B-148,'#ffefa8')}};
