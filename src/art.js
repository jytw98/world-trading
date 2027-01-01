/* ---------- Pixel art, all drawn by code ---------- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return x};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixc=(a,b,t)=>{a=hx(a);b=hx(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const RC={},ramp=c=>RC[c]||(RC[c]=[mixc(c,'#fff3c8',.55),mixc(c,'#ffe9b0',.27),c,mixc(c,'#2a2350',.32),mixc(c,'#1c1838',.6),mixc(c,'#120f28',.82)]);
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const h2=(x,y,s=0)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const vn=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=t=>t*t*(3-2*t),l=(p,q,t)=>p+(q-p)*t;return l(l(h2(a,b,s),h2(a+1,b,s),f(u)),l(h2(a,b+1,s),h2(a+1,b+1,s),f(u)),f(v))};
const r_=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
const poly=(g,p,f)=>{let y0=1e9,y1=-1e9;for(const q of p){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}for(let y=Math.floor(y0);y<=y1;y++){const xs=[],Y=y+.5;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if(a[1]<=Y!=b[1]<=Y)xs.push(a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)r_(g,x,y,1,1,typeof f=='function'?f(x,y):f)}};
const line=(g,x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)r_(g,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
// lit ball: tones from a ramp, dithered at the steps
const ball=(g,cx,cy,rx,ry,c,o={})=>{const R=ramp(c);for(let y=-ry;y<=(o.half?0:ry);y++)for(let x=-rx;x<=rx;x++){const u=x/(rx+.3),v=y/(ry+.3),d=u*u+v*v;if(d>1)continue;const l=-u*.55-v*.65+Math.sqrt(1-d)*.45+((x+y)&1?.07:-.07)+(o.n?(h2(cx+x,cy+y,3)-.5)*o.n:0);r_(g,cx+x,cy+y,1,1,R[l>.85?0:l>.52?1:l>.12?2:l>-.28?3:4])}};
const outline=(g,c='#1a1430')=>{const {width:w,height:h}=g.canvas,d=g.getImageData(0,0,w,h),a=d.data,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>100,q=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)))q.push([x,y]);for(const[x,y]of q)r_(g,x,y,1,1,c);return g};

/* ground: one big hand-laid texture per town */
const GROUND={cobble:['#6f7486',5.2],warm:['#a08a78',5.4],brick:['#a8745c',5],flag:['#8d9196',8],sand:['#dcb878',0],earth:['#b08a5c',0],dust:['#cfa06a',0]};
const GRASS={green:['#8fb84a'],lush:['#5fa84c'],dry:['#b8b257'],sand:['#e4c98a']};
function ground(W,H,kind,grass,seed,isG){const g=mk(W,H),im=g.createImageData(W,H),d=im.data,[c,cs,pt]=GROUND[kind],R=ramp(c).map(hx),G=ramp(GRASS[grass][0]).map(hx);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let p;const e=isG(x,y);
  if(e>0){const t=vn(x/9,y/7,seed+5)*.7+h2(x,y>>1,seed)*.55+(h2(x,y,seed+2)>.93?.4:0)-(e<2?.35:0);p=G[t>.98?0:t>.72?1:t>.3?2:t>.1?3:4]}
  else if(pt){/* laid paving: s slabs, p planks, m slabs with moss in the joints */const Y=Math.floor(y/cs),k=pt=='p'?cs*7:cs*2,o=pt=='p'?h2(Y,3,seed)*k|0:pt=='g'||pt=='m'?0:(Y&1)*cs,X=Math.floor((x+o)/k),jx=(x+o)%k,jy=y%cs,bi=h2(X,Y,seed+9),mo=pt=='m'&&vn(x/11,y/9,seed+2)>.62;const E=jx==k-1||jy==cs-1;let t=E?pt=='p'?3:9:jy==0||jx==0?1:pt=='p'&&h2(x>>3,y,seed)>.86?3:2;p=e<0?[232,234,238]:mo&&(E||h2(x>>1,y>>1,seed)>.72)?G[h2(x,y,3)>.5?2:3]:(t==9?R[2].map((v,i)=>v*.72+R[3][i]*.28):t==1?R[2].map((v,i)=>v*.7+R[1][i]*.3):R[t]).map(v=>v*(.955+bi*.08)+(vn(x/40,y/40,seed)-.5)*7)}
  else if(cs){let b=9e9,b2=9e9,bi=0,bx=0,by=0;const X=Math.floor(x/cs),Y=Math.floor(y/(cs*.86));for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const u=X+i,v=Y+j,px=(u+.5+(h2(u,v,seed)-.5)*.75+(v&1)*.3)*cs,py=(v+.5+(h2(u,v,seed+1)-.5)*.7)*cs*.86,q=Math.hypot(x-px,y-py);if(q<b){b2=b;b=q;bi=h2(u,v,seed+9);bx=x-px;by=y-py}else if(q<b2)b2=q}
   const k=b2-b;let t=k<1?4:k<1.9&&(bx+by>0)?3:bx+by<-1.6&&k>1?1:2;if(t==2&&bi>.75)t=1;else if(t==2&&bi<.22)t=3;if(t==1&&bi<.3)t=2;p=R[t].map((v,i)=>v*(.93+bi*.12)+(vn(x/40,y/40,seed)-.5)*14)}
  else{const n=vn(x/14,y/6,seed)*.6+vn(x/4,y/3,seed+3)*.25+h2(x,y,seed)*.3;p=R[n>.86?1:n>.3?2:n>.22?3:2]}
  const i=(y*W+x)*4;d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=255}
 g.putImageData(im,0,0);return g}

/* building parts; every wall is drawn on its own canvas and outlined */
const WALL={
timber:(g,x,y,w,h,s)=>{plaster(g,x,y,w,h,'#e6dfd2',s);const b=ramp('#8a5a3a');for(let i=0;i<=w;i+=16){r_(g,x+Math.min(i,w-3),y,3,h,b[2]);r_(g,x+Math.min(i,w-3),y,1,h,b[1])}for(let i=0;i+16<=w;i+=16)if(h2(i,s)>.35){const f=h2(i,s+1)>.5;line(g,x+i+(f?3:14),y+2,x+i+(f?14:3),y+h*.55,b[2],2)}for(const q of[0,Math.round(h*.58),h-3]){r_(g,x,y+q,w,3,b[2]);r_(g,x,y+q,w,1,b[1]);r_(g,x,y+q+2,w,1,b[4])}},
plaster:(g,x,y,w,h,s,c='#f0d9b0')=>plaster(g,x,y,w,h,c,s),
brick:(g,x,y,w,h,s,c='#a05a48')=>{const R=ramp(c);for(let j=0,q=0;j<h;j+=3,q++)for(let i=-(q&1)*3;i<w;i+=6){const a=Math.max(0,i),b=Math.min(w,i+6);if(b<=a)continue;const t=h2(i,j,s);r_(g,x+a,y+j,b-a,Math.min(3,h-j),R[t>.75?1:t<.2?3:2]);r_(g,x+b-1,y+j,1,Math.min(3,h-j),R[3]);if(j+2<h)r_(g,x+a,y+j+2,b-a,1,R[3])}r_(g,x,y,w,3,ramp('#d8ccb4')[2]);r_(g,x,y+3,w,1,R[4])},
concrete:(g,x,y,w,h,s,c='#b0aca4')=>{plaster(g,x,y,w,h,c,s);const R=ramp(c);for(let j=11;j<h;j+=12)r_(g,x,y+j,w,1,R[3]);for(let i=20;i<w;i+=22)r_(g,x+i,y,1,h,R[3]);for(let i=0;i<w;i+=9)if(h2(i,s)>.8)r_(g,x+i,y+4,1,6+h2(i,s+1)*h*.4,R[3])},
glass:(g,x,y,w,h,s,c='#4a86a8')=>{const R=ramp(c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=i%7,b=j%8;r_(g,x+i,y+j,1,1,a==0||b==0?R[4]:h2(i/7|0,j/8|0,s)>.8?'#ffe6a0':(i+j)%19<4?R[0]:h2(i/7|0,j/8|0,s+1)>.5?R[1]:R[2])}},
mud:(g,x,y,w,h,s,c='#c08850')=>{plaster(g,x,y,w,h,c,s);for(let i=6;i<w-4;i+=9)r_(g,x+i,y+4,3,2,'#5a3420')},
stone:(g,x,y,w,h,s,c='#9a9488')=>{const R=ramp(c);for(let j=0,q=0;j<h;j+=6,q++)for(let i=-(q&1)*5;i<w;i+=10){const a=Math.max(0,i),b=Math.min(w,i+10),t=h2(i,j,s);if(b<=a)continue;r_(g,x+a,y+j,b-a,Math.min(6,h-j),R[t>.7?1:t>.2?2:3]);r_(g,x+a,y+Math.min(h-1,j+5),b-a,1,R[4]);r_(g,x+b-1,y+j,1,Math.min(6,h-j),R[3]);r_(g,x+a,y+j,b-a-1,1,R[1])}},
wood:(g,x,y,w,h,s,c='#9a6a42')=>{const R=ramp(c);for(let i=0;i<w;i++)for(let j=0;j<h;j++)r_(g,x+i,y+j,1,1,R[i%6==5?4:i%6==0?1:h2(i,j>>2,s)>.8?3:2]);r_(g,x,y,w,2,R[4])},
shoji:(g,x,y,w,h,s)=>{WALL.wood(g,x,y,w,h,s,'#6a4a38');for(let i=4;i+14<=w;i+=18){r_(g,x+i,y+5,14,h-10,'#f3ead2');r_(g,x+i,y+h-9,14,4,'#d8c8a4');for(let k=0;k<3;k++)r_(g,x+i+k*7-(k==2?1:0),y+5,1,h-10,'#8a6a4c');for(let k=9;k<h-6;k+=6)r_(g,x+i,y+k,14,1,'#8a6a4c')}},
tile:(g,x,y,w,h,s)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++){const a=Math.abs(i%8-4)+Math.abs(j%8-4);r_(g,x+i,y+j,1,1,a<2?'#f4d35e':a==4?'#e8f4f0':a<4?'#2a7fb0':'#1f5a94')}r_(g,x,y,w,2,'#e8f4f0')}};
function plaster(g,x,y,w,h,c,s){const R=ramp(c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=vn(i/7,j/5,s);r_(g,x+i,y+j,1,1,R[j<3?3:n>.72?1:n<.24?3:2])}for(let i=0;i<w;i+=2)r_(g,x+i,y+3,1,1,R[3])}
const ROOF={
hip:(g,x,y,w,h,c,s)=>{const R=ramp(c),D=ramp(mixc(c,'#2a2438',.42)),I=Math.min(w*.26,h*.85);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const L=I*(1-j/h),f=i>=L&&i<w-L,row=Math.floor(j/4),k=(i+(row&1)*3)%6,t=h2(Math.floor((i+(row&1)*3)/6),row,s);let q=j%4==3?4:k==0?3:j%4==0?(t>.45?1:2):t>.82?1:t<.18?3:2;r_(g,x+i,y+j,1,1,(f?R:D)[q])}for(let j=0;j<h;j++){const L=Math.round(I*(1-j/h));r_(g,x+L,y+j,2,1,R[1]);r_(g,x+w-L-2,y+j,2,1,R[1])}r_(g,x+I,y,w-I*2,2,R[1]);r_(g,x-1,y+h-2,w+2,2,'#8a5a3a');r_(g,x-1,y+h-2,w+2,1,'#c08a54')},
curve:(g,x,y,w,h,c,s)=>{const R=ramp(c);for(let j=0;j<h;j++){const hw=w/2*(.6+.44*Math.pow(j/h,1.7));for(let i=Math.ceil(-hw);i<hw;i++){const u=Math.abs(i)/hw,up=Math.round(Math.pow(u,5)*4*(j/h)),k=((i%4)+4)%4;r_(g,x+w/2+i,y+j-up,1,1,R[j>h-3?(k<2?1:4):k==0?1:k==3?4:u>.86?3:2])}}const t=w*.6;r_(g,x+w/2-t/2,y-3,t,4,R[4]);r_(g,x+w/2-t/2,y-3,t,1,R[1]);r_(g,x+w/2-t/2-2,y-5,3,5,R[3]);r_(g,x+w/2+t/2-1,y-5,3,5,R[3])},
thatch:(g,x,y,w,h,c,s)=>{const R=ramp(c);for(let i=-3;i<w+3;i++){const e=h2(i>>1,7,s)*4;for(let j=0;j<h+e;j++){const L=w*.2*(1-j/h)-3;if(i<L||i>=w-L)continue;const t=h2(i,j>>3,s);r_(g,x+i,y+j,1,1,R[j%9==8?4:t>.8?1:t<.25?3:j>h-2?3:2])}}r_(g,x+w*.17,y-1,w*.66,3,R[3])},
flat:(g,x,y,w,h,c,s)=>{const R=ramp(c);plaster(g,x,y,w,h,mixc(c,'#fff3c8',.22),s+3);r_(g,x,y,w,2,R[0]);r_(g,x,y,2,h,R[1]);r_(g,x+w-2,y,2,h,R[3]);r_(g,x+3,y+3,w-6,2,R[3]);r_(g,x,y+h-2,w,2,R[1]);for(let i=3;i<w-4;i+=8)r_(g,x+i,y-3,4,4,R[1]),r_(g,x+i,y,4,1,R[3])}};
const window_=(g,x,y,k)=>{if(k=='arch'){r_(g,x+1,y+1,8,12,'#4a3324');r_(g,x+3,y,4,1,'#4a3324');r_(g,x+2,y+3,6,9,'#26345c');for(let j=0;j<9;j+=2)for(let i=(j>>1)&1;i<6;i+=2)r_(g,x+2+i,y+3+j,1,1,'#b07a48');return}r_(g,x-1,y-1,14,13,'#7a4c30');r_(g,x-1,y-1,14,1,'#b88050');for(const[a,b]of[[1,1],[7,1],[1,6],[7,6]]){r_(g,x+a-1,y+b,5,4,'#3f74b8');r_(g,x+a-1,y+b,3,2,'#a8dcf0');r_(g,x+a+2,y+b+3,2,1,'#2a4a88')}r_(g,x-2,y+11,16,2,'#a87048')};
const door=(g,x,y,k)=>{const c=k=='arch'?'#7a4a2c':'#94603a',R=ramp(c);r_(g,x-2,y-2,16,22,k=='arch'?'#d8b888':'#6a4028');if(k=='arch')r_(g,x+1,y-4,10,2,'#d8b888');for(let i=0;i<12;i++)r_(g,x+i,y,1,20,R[i%4==3?4:i%4==0?1:2]);r_(g,x,y+4,12,1,R[4]);r_(g,x,y+13,12,1,R[4]);r_(g,x+9,y+9,2,2,'#f0c850')};
const SIGN={scale:g=>{r_(g,7,2,2,9,'#f0c850');r_(g,3,3,10,1,'#f0c850');r_(g,2,7,4,2,'#fff0b0');r_(g,10,7,4,2,'#fff0b0');r_(g,5,11,6,1,'#f0c850')},cup:g=>{r_(g,4,4,7,7,'#fff0d0');r_(g,11,5,2,4,'#fff0d0');r_(g,5,3,5,1,'#8a4a2a');r_(g,3,11,9,1,'#d8b080')},coin:g=>ball(g,8,7,5,5,'#e8b030'),bag:g=>{ball(g,8,8,4,4,'#c89058');r_(g,6,3,4,2,'#e8c088')}};
const sign=(g,x,y,k)=>{r_(g,x,y,16,14,'#5a3524');r_(g,x+1,y+1,14,12,'#2f4a7a');const t=mk(16,14);SIGN[k](t);g.drawImage(t.canvas,x,y)};
// w,h in tiles. returns {c:canvas, ox, oy}: draw so that its base line sits on y
function house(st,w,s,o={}){const W=w*16,wh=o.wh||30,rh=o.rh||(st.roof=='flat'?18:34),g=mk(W+24,wh+rh+44),x=12,y=g.canvas.height-wh-4,arch=st.wall=='mud'||st.wall=='tile'||st.arch;
 WALL[st.wall](g,x,y,W,wh,s,st.wc);const dx=x+(o.dx??Math.floor(w/2)*16-(w%2?-2:14)),wk=arch?'arch':'';
 if(!(st.wall=='shoji'))for(let i=x+6;i<x+W-14;i+=20)if(Math.abs(i+6-dx-6)>16)window_(g,i,y+9,wk);
 door(g,dx,y+wh-20,arch?'arch':'');
 const rc=Array.isArray(st.rc)?st.rc[Math.floor(h2(s,1)*st.rc.length)]:st.rc;
 ROOF[st.roof](g,x-(st.roof=='flat'?0:4),y-rh+4,W+(st.roof=='flat'?0:8),rh,rc,s);
 if(st.roof=='hip'&&h2(s,2)>.3){const q=x+W*.16;WALL.stone(g,q,y-rh-8,9,22,s,'#7a7f8c');r_(g,q-1,y-rh-10,11,3,'#9aa0ac')}
 if(st.roof=='flat'&&h2(s,2)>.5)ball(g,x+W-16,y-rh+8,10,11,st.dome||'#e8dcc8',{half:1});
 outline(g);if(o.sign)sign(g,dx+15,y+3,o.sign);return{c:g.canvas,w:W,base:g.canvas.height-4,smoke:st.roof=='hip'&&h2(s,2)>.3?[x+W*.16+4-12,rh+wh+12]:null}}
function stall(c,s){const g=mk(60,46),A=ramp(c),B=ramp('#f4ead2');r_(g,5,14,3,28,'#7a4c30');r_(g,52,14,3,28,'#7a4c30');r_(g,4,28,52,14,'#94603a');for(let i=4;i<56;i+=7)r_(g,i,28,1,14,'#5a3524');r_(g,3,26,54,4,'#c08a54');
 ['#e06a3a','#e8c050','#7ab050','#c03a5a','#4a7ac0','#e8d0a0'].forEach((k,i)=>ball(g,9+i*8,25,3,3,k));for(let i=0;i<56;i++){const R=(Math.floor(i/7)&1)?A:B;for(let j=0;j<14;j++)r_(g,2+i,3+j+(j==13&&i%7>1&&i%7<5?0:0),1,1,R[j<2?0:j>11?3:j<7?1:2]);if(i%7>0&&i%7<6)r_(g,2+i,17,1,2,R[3])}return outline(g).canvas}

/* landmarks, one per city, drawn on a 176 x 150 canvas standing on y=146 */
const B=146,LMK={
tower:(g,x,w,h,c,s=1)=>{WALL.stone(g,x,B-h,w,h,s,c);const R=ramp(c);for(let j=0;j<h;j+=1)r_(g,x+w-Math.floor(w*.28),B-h+j,1,1,R[3])},
spire:(g,x,w,y,h,c)=>poly(g,[[x-2,y],[x+w/2,y-h],[x+w+2,y]],(a,b)=>ramp(c)[a<x+w*.35?1:a<x+w*.6?2:(b%4==3?4:3)]),
minaret:(g,x,h,c,cap='#4a7a9a')=>{const R=ramp(c);for(let j=0;j<h;j++)for(let i=0;i<7;i++)r_(g,x+i,B-h+j,1,1,R[i<2?1:i<5?2:3]);for(const q of[.3,.62]){const y=B-h+Math.round(h*q);r_(g,x-2,y,11,3,R[1]);r_(g,x-2,y+3,11,1,R[4])}poly(g,[[x-1,B-h],[x+3.5,B-h-14],[x+8,B-h]],(a)=>ramp(cap)[a<x+3?1:3]);r_(g,x+3,B-h-18,1,5,'#f0c850')},
dome:(g,x,y,rx,ry,c)=>{ball(g,x,y,rx,ry,c,{half:1});r_(g,x,y-ry-6,1,6,'#f0c850');r_(g,x-1,y-ry-2,3,2,'#f0c850')},
gate:(g,x,w,h,c='#3a2430')=>{r_(g,x,B-h+4,w,h-4,c);r_(g,x+2,B-h+1,w-4,3,c);r_(g,x+4,B-h,w-8,1,c)},
tiers:(g,x,w,n,h,wall,wc,rc,k=.16)=>{for(let i=0;i<n;i++){const W=Math.round(w*(1-i*k)/2)*2,y=B-(i+1)*h;WALL[wall](g,x-W*.36,y,Math.round(W*.72),h,i,wc);if(i)for(let q=-W*.28;q<W*.24;q+=9)r_(g,x+q,y+h*.62,5,h*.25,'#3a2430');ROOF.curve(g,x-W/2,y-h*.35,W,Math.round(h*.62),rc,i)}r_(g,x-1,B-n*h-h*.35-12,2,10,'#f0c850')}};
const LAND_={
london(g){const L=LMK;L.tower(g,14,148,46,'#b0aaa0');ROOF.hip(g,10,B-72,156,28,'#6a7488',3);L.tower(g,70,36,104,'#c0b8a8',2);for(let i=68;i<106;i+=10)r_(g,i,B-111,7,8,'#cfc8b8');L.gate(g,80,16,26);ball(g,88,B-74,8,8,'#4a6ab0');ball(g,88,B-74,4,4,'#e8b850');for(const x of[24,44,118,138])window_(g,x,B-34,'arch')},
lisbon(g){const L=LMK;L.tower(g,24,130,34,'#d8ccb0');for(let i=24;i<150;i+=12)r_(g,i,B-39,8,6,'#e8dec8');L.tower(g,48,56,92,'#e0d4b8',2);for(let i=46;i<104;i+=10)r_(g,i,B-98,7,7,'#efe6d0');for(const x of[46,96]){L.tower(g,x,10,104,'#e0d4b8',3);L.dome(g,x+5,B-104,7,9,'#c8bca0')}L.gate(g,68,16,24);for(const x of[58,72,86])window_(g,x,B-66,'arch');window_(g,120,B-28,'arch')},
venice(g){const L=LMK;L.tower(g,16,104,44,'#e8d8c8');for(let i=22;i<112;i+=14)L.gate(g,i,10,22,'#8a5a5a');for(let i=22;i<112;i+=14)r_(g,i+2,B-38,6,8,'#5a3a4a');for(const x of[36,68,100])L.dome(g,x,B-44,14,18,'#8aa0b0');L.tower(g,130,26,104,'#c06848',4);WALL.stone(g,128,B-112,30,12,1,'#e8dcc8');L.spire(g,130,26,B-112,30,'#5a9a88')},
istanbul(g){const L=LMK;L.minaret(g,8,96,'#e8e2d4');L.minaret(g,160,96,'#e8e2d4');L.tower(g,24,128,40,'#d8d2c6');for(const x of[42,134])L.dome(g,x,B-40,15,16,'#7890a8');L.tower(g,54,68,58,'#e0dacc',2);L.dome(g,88,B-58,33,34,'#7890a8');L.minaret(g,40,78,'#e8e2d4');L.minaret(g,129,78,'#e8e2d4');L.gate(g,78,20,28,'#2a4a6a');for(const x of[60,106])window_(g,x,B-48,'arch')},
cairo(g){const L=LMK;L.tower(g,20,136,48,'#dcb888');for(let j=0;j<48;j+=12)r_(g,20,B-48+j,136,5,'#b8684a');L.tower(g,64,44,66,'#e8caa0',2);L.gate(g,76,20,42);L.dome(g,132,B-48,18,24,'#d8b078');L.minaret(g,26,92,'#e8caa0','#d8b078');L.minaret(g,46,74,'#e8caa0','#d8b078');for(let i=20;i<156;i+=9)r_(g,i,B-52,5,5,'#ecd4b0')},
timbuktu(g){const L=LMK;plaster(g,16,B-46,144,46,'#c89058',4);for(let i=16;i<160;i+=16)poly(g,[[i,B-44],[i+5,B-58],[i+10,B-44]],'#d8a468');poly(g,[[62,B],[70,B-90],[78,B-102],[98,B-102],[106,B-90],[114,B]],(x,y)=>ramp('#c89058')[x<76?1:x<98?2:3]);for(let j=0;j<6;j++)for(let i=0;i<5;i++)r_(g,70+i*8,B-92+j*13,5,2,'#5a3420');for(let i=24;i<156;i+=11)if(i<60||i>112)r_(g,i,B-36,4,2,'#5a3420');L.gate(g,80,16,22);r_(g,87,B-108,2,7,'#f4ead2')},
mombasa(g){const L=LMK;L.tower(g,14,150,50,'#e0a878');for(let i=14;i<164;i+=13)r_(g,i,B-56,8,7,'#ecba8c');L.tower(g,8,30,62,'#d89a68',2);L.tower(g,140,30,62,'#d89a68',3);L.gate(g,78,22,32);WALL.stone(g,72,B-40,34,6,1,'#f0d8b8');for(const x of[46,116]){r_(g,x,B-34,10,4,'#4a2c28')}r_(g,88,B-84,1,30,'#6a4028');poly(g,[[89,B-84],[106,B-79],[89,B-73]],'#e8e2d4');r_(g,94,B-81,2,5,'#c03a3a')},
isfahan(g){const L=LMK;WALL.tile(g,18,B-42,140,42,1);for(const x of[24,42,118,136])L.gate(g,x,14,26,'#1a3a5a');WALL.tile(g,58,B-74,60,74,2);r_(g,56,B-76,64,4,'#f0e0b0');L.gate(g,68,40,58,'#1a3a5a');L.gate(g,80,16,24,'#e8c070');L.dome(g,88,B-76,30,36,'#2ab0b0');for(let i=-24;i<26;i+=8)r_(g,88+i,B-80,3,2,'#f0e0b0');L.minaret(g,48,104,'#3a9ab8','#2ab0b0');L.minaret(g,121,104,'#3a9ab8','#2ab0b0')},
surat(g){const L=LMK;L.tower(g,20,136,48,'#c87050');for(let i=20;i<156;i+=12)L.gate(g,i+2,8,18,'#7a3430');L.tower(g,56,64,72,'#d07a58',2);L.gate(g,74,28,44,'#5a2a2c');r_(g,54,B-76,68,4,'#f0dcc0');for(const[x,r]of[[30,12],[146,12],[62,8],[114,8]])L.dome(g,x,B-(r==12?48:76),r,r+2,'#f4ead8');L.dome(g,88,B-76,16,18,'#f4ead8')},
banten(g){LMK.tiers(g,78,130,5,20,'plaster','#f4e8cc','#a84a34',.17);LMK.tower(g,146,18,84,'#f0e8d8',3);r_(g,143,B-88,24,5,'#d8ccb4');LMK.spire(g,146,18,B-88,16,'#a84a34');LMK.gate(g,70,16,18)},
canton(g){WALL.stone(g,10,B-26,156,26,2,'#8a8c94');g.save();g.translate(0,-22);LMK.tiers(g,72,122,5,19,'wood','#c0402e','#3a8a6a',.09);g.restore();LMK.tiers(g,146,46,6,18,'plaster','#f0e4cc','#3a8a6a',.09);LMK.gate(g,62,20,20)},
nagasaki(g){WALL.stone(g,28,B-24,120,24,2,'#7a8088');g.save();g.translate(0,-20);LMK.tiers(g,88,116,3,27,'plaster','#f6f2ea','#46566e',.2);g.restore();LMK.gate(g,80,16,18)},
manila(g){const L=LMK;L.tower(g,14,120,54,'#d8c8a8');ROOF.hip(g,10,B-86,128,34,'#b8543a',5);poly(g,[[42,B-54],[74,B-100],[106,B-54]],'#e8dcc0');L.tower(g,42,64,56,'#e8dcc0',2);ball(g,74,B-66,7,7,'#4a6ab0');L.gate(g,64,20,28);L.tower(g,134,28,96,'#d8c8a8',3);window_(g,142,B-84,'arch');L.spire(g,134,28,B-96,22,'#b8543a')},
mexico(g){const L=LMK;for(let i=0;i<4;i++)WALL.stone(g,4+i*9,B-18*(i+1),60-i*14,18,i,'#a8988a');L.tower(g,52,110,52,'#d8906c');L.tower(g,56,22,96,'#e8d0a8',2);L.tower(g,136,22,96,'#e8d0a8',3);for(const x of[67,147])L.dome(g,x,B-96,11,13,'#d07048');L.dome(g,107,B-52,22,26,'#d07048');L.gate(g,97,20,32);for(const x of[62,142])window_(g,x,B-84,'arch')}};
const ART={},L80={
london(g){const L=LMK;L.tower(g,10,100,46,'#c8b48c');for(let i=14;i<108;i+=14)L.spire(g,i,6,B-46,12,'#a8946c');for(let i=16;i<104;i+=12)window_(g,i,B-34,'arch');L.tower(g,116,32,112,'#d0bc90',4);WALL.stone(g,112,B-116,40,30,2,'#dccaa0');ball(g,132,B-101,11,11,'#f8f4e4');r_(g,131,B-109,2,9,'#26262e');r_(g,132,B-102,7,2,'#26262e');L.spire(g,112,40,B-116,34,'#5a6a6a')},
newyork(g){const L=LMK;for(const x of[30,120]){WALL.stone(g,x,B-104,28,104,x,'#b89a7a');for(const q of[x+4,x+16]){r_(g,q,B-84,8,46,'#4a5a7a');r_(g,q+1,B-87,6,3,'#4a5a7a');r_(g,q+3,B-90,2,3,'#4a5a7a')}r_(g,x-3,B-108,34,5,'#cdb090')}r_(g,0,B-40,176,7,'#6a5a5a');r_(g,0,B-41,176,2,'#a88a78');for(let x=0;x<176;x+=1){const u=x<44?(44-x)/60:x<134?Math.min(x-44,134-x)/60:(x-134)/60,y=B-104+Math.min(60,u*u*46+u*34);r_(g,x,y,1,2,'#3a3440');if(x%8==0)r_(g,x,y,1,Math.max(0,B-40-y),'#6a6470')}},
sanfrancisco(g){const L=LMK;WALL.brick(g,14,B-86,148,86,2,'#e8dcc0');for(let y=0;y<4;y++)for(let i=20;i<154;i+=16)window_(g,i,B-80+y*18);for(let i=20;i<160;i+=32)r_(g,i-4,B-86,3,86,'#cdbd9a');r_(g,10,B-92,156,7,'#c8b48c');r_(g,10,B-93,156,2,'#f4ead0');L.gate(g,78,20,24,'#5a3a34');r_(g,87,B-112,2,20,'#6a4028');poly(g,[[89,B-112],[106,B-108],[89,B-103]],'#c8432f')},
rio(g){for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=6+i*21,y=B-34-r*34;WALL.plaster(g,x,y,21,34,i+r,'#f8f4ea');r_(g,x+5,y+10,11,24,'#8ab0c8');r_(g,x+6,y+7,9,3,'#8ab0c8');r_(g,x+8,y+5,5,2,'#8ab0c8')}r_(g,4,B-72,172,5,'#fff')
;const m=mk(176,170);poly(m,[[108,120],[122,64],[132,48],[142,50],[152,76],[166,120]],(x,y)=>ramp('#6a8a6a')[x<128?1:x<142?2:3]);g.globalCompositeOperation='destination-over';g.drawImage(m.canvas,0,0);g.globalCompositeOperation='source-over'},
portsaid(g){const L=LMK;L.tower(g,20,40,26,'#e8d8b8');L.tower(g,110,50,30,'#e8d8b8',2);window_(g,120,B-24,'arch');window_(g,140,B-24,'arch');poly(g,[[66,B],[76,B-104],[100,B-104],[110,B]],(x,y)=>ramp((y>>4)&1?'#f0ece0':'#e0dcd0')[x<82?1:x<96?2:3]);r_(g,70,B-108,36,5,'#5a6070');r_(g,78,B-124,20,16,'#ffe08a');for(const x of[78,87,96])r_(g,x,B-124,2,16,'#5a6070');L.dome(g,88,B-124,12,9,'#5a6070');L.gate(g,80,16,20)},
zanzibar(g){const L=LMK;L.tower(g,24,96,56,'#e0ccb0');ROOF.hip(g,20,B-82,104,28,'#b8604a',3);for(const x of[34,54,82,100])window_(g,x,B-42,'arch');L.gate(g,64,18,28);L.tower(g,124,26,94,'#d8c4a4',3);window_(g,130,B-80,'arch');L.spire(g,124,26,B-94,34,'#b8604a')},
capetown(g){poly(g,[[0,B-40],[18,B-92],[30,B-100],[144,B-100],[158,B-88],[176,B-40],[176,B],[0,B]],(x,y)=>{const n=vn(x/5,y/12,3);return y<B-96?'#8aa86a':ramp('#8a8a98')[n>.65?1:n<.3?3:x>120?3:2]});poly(g,[[0,B-30],[50,B-46],[110,B-36],[176,B-44],[176,B],[0,B]],(x,y)=>ramp('#6a9a5a')[h2(x>>1,y>>1)>.7?1:2]);WALL.plaster(g,56,B-30,64,30,2,'#fbf6ea');ROOF.thatch(g,54,B-50,68,22,'#8a7050',2);poly(g,[[78,B-30],[78,B-46],[82,B-54],[88,B-60],[94,B-54],[98,B-46],[98,B-30]],'#fffaf0');LMK.gate(g,81,14,20)},
bombay(g){const L=LMK;L.tower(g,24,120,38,'#d8b888');for(let i=30;i<140;i+=18)if(i<64||i>100)L.gate(g,i,10,22,'#5a4a4a');L.tower(g,70,36,96,'#e0c498',2);L.tower(g,74,28,122,'#e0c498',3);ball(g,88,B-104,9,9,'#f8f4e4');r_(g,87,B-110,2,7,'#26262e');r_(g,88,B-105,5,2,'#26262e');for(const x of[70,100])L.spire(g,x,6,B-122,12,'#c8a878');L.spire(g,76,24,B-122,24,'#b89060');L.gate(g,80,16,26);window_(g,82,B-66,'arch')},
calcutta(g){const L=LMK;WALL.brick(g,8,B-62,160,62,3,'#c0503c');for(let y=0;y<2;y++)for(let i=14;i<160;i+=15)if(i<64||i>100)window_(g,i,B-54+y*26,'arch');for(const x of[66,76,86,96,106]){r_(g,x,B-66,5,66,'#f4ead8');r_(g,x+4,B-66,1,66,'#c8b898')}poly(g,[[58,B-66],[88,B-88],[118,B-66]],(x)=>ramp('#f0e4cc')[x<88?1:2]);r_(g,4,B-68,168,5,'#f4ead8');r_(g,86,B-104,4,16,'#f0e4cc');L.gate(g,81,13,24)},
singapore(g){const L=LMK;L.tower(g,16,144,10,'#a8a49c');g.save();g.translate(0,-8);for(const[x,w,h]of[[42,56,34],[134,56,34],[88,84,44]]){WALL.wood(g,x-w/2+4,B-h,w-8,h,x,'#b8402f');for(let i=x-w/2+8;i<x+w/2-8;i+=14)r_(g,i,B-h,3,h,'#e8b030');ROOF.curve(g,x-w/2-4,B-h-20,w+8,24,'#3a7a68',x)}for(const s of[-1,1]){line(g,88+s*10,B-70,88+s*26,B-76,'#e8b030',3);r_(g,88+s*26,B-79,3,3,'#c8432f')}g.restore();L.gate(g,78,20,26);for(const x of[62,112])ball(g,x,B-34,4,5,'#e8502f')},
hongkong(g){const L=LMK;const m=mk(176,170);poly(m,[[0,140],[30,72],[66,96],[104,40],[150,84],[176,70],[176,146],[0,146]],(x,y)=>ramp('#5a9a68')[vn(x/8,y/6,2)>.62?1:x%40>26?3:2]);g.drawImage(m.canvas,0,0);for(const[x,w,h]of[[4,50,38],[118,54,42]]){WALL.plaster(g,x,B-h,w,h,x,'#f0e0c0');for(let y=0;y<2;y++)for(let i=4;i<w-8;i+=12)r_(g,x+i,B-h+4+y*h/2,7,h/2-7,'#7a6a6a');r_(g,x,B-h/2-2,w,3,'#fff4dc');r_(g,x-2,B-h-3,w+4,4,'#fff4dc')}L.tower(g,72,32,84,'#e8dcc4',2);ball(g,88,B-66,9,9,'#f8f4e4');r_(g,87,B-72,2,7,'#26262e');r_(g,88,B-67,5,2,'#26262e');for(const x of[72,97])L.spire(g,x,7,B-84,12,'#c8b898');L.spire(g,76,24,B-84,22,'#8a94a0');L.gate(g,80,16,26)},
shanghai(g){const L=LMK;for(const x of[36,56,76,96,116,136])r_(g,x,B-18,5,18,'#5a3a34');r_(g,24,B-20,128,5,'#c0a888');for(let i=24;i<152;i+=8)r_(g,i,B-27,2,8,'#c0402e');r_(g,24,B-28,128,2,'#c0402e');g.save();g.translate(0,-22);LMK.tiers(g,88,120,2,30,'wood','#a84a34','#46566a',.3);LMK.tiers(g,36,48,1,26,'wood','#a84a34','#46566a');LMK.tiers(g,140,48,1,26,'wood','#a84a34','#46566a');g.restore()},
yokohama(g){const L=LMK;for(const x of[12,108]){WALL.stone(g,x,B-62,56,62,x,'#c8c0b0');ROOF.hip(g,x-4,B-84,64,24,'#46566e',x);for(let y=0;y<2;y++)for(const i of[8,24,40])window_(g,x+i,B-54+y*28)}WALL.stone(g,66,B-34,44,34,4,'#d8d0c0');r_(g,62,B-38,52,5,'#46566e');for(const x of[70,83,96])L.gate(g,x,9,24,'#5a4a4a');ball(g,88,B-46,7,7,'#f8f4e4');r_(g,87,B-50,2,5,'#26262e');r_(g,88,B-47,4,2,'#26262e')},
sydney(g){const L=LMK;L.tower(g,8,160,44,'#e8d4b0');for(let i=14;i<164;i+=15)window_(g,i,B-34,'arch');for(const x of[8,146]){L.tower(g,x,22,72,'#e0c8a0',x);L.dome(g,x+11,B-72,11,12,'#8aa8b0')}L.tower(g,54,68,58,'#e8d4b0',5);L.dome(g,88,B-58,34,38,'#8aa8b0');r_(g,82,B-104,12,8,'#e8d4b0');L.gate(g,78,20,32)}};
const landmark=(c,y=(typeof ERA=='object'&&ERA.y)||1600)=>{const g=mk(176,170);g.translate(0,20);(ART[y]&&ART[y][c]||(y==1880&&L80[c])||LAND_[c])(g);g.setTransform(1,0,0,1,0,0);return outline(g).canvas};

/* props */
const blob=(g,cx,cy,r,c,s)=>{const R=ramp(c);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y*1.12)+h2(cx+x>>1,cy+y>>1,s)*2.6;if(d>r)continue;const l=(-x*.5-y*.8)/r+(h2(cx+x,cy+y,s)-.5)*.9;r_(g,cx+x,cy+y,1,1,R[l>.75?0:l>.3?1:l>-.25?2:l>-.6?3:4])}};
const PROP={
tree(c='#4f9a3c'){const g=mk(40,50);r_(g,17,34,6,13,'#7a4c30');r_(g,17,34,2,13,'#a87048');r_(g,21,34,2,13,'#4a2c20');for(const[x,y,r]of[[12,22,10],[27,22,10],[20,13,11],[20,26,10]])blob(g,x,y,r,c,x);return outline(g).canvas},
palm(){const g=mk(48,58);for(let j=0;j<38;j++){const x=22+Math.round(Math.sin(j/16)*4);r_(g,x,54-j,4,1,j%4?'#a87a4c':'#6a4830');r_(g,x,54-j,1,1,'#d8a870')}for(const[a,b]of[[-20,8],[-17,-6],[-7,-14],[8,-14],[18,-5],[20,9],[-9,14],[10,14]])for(let t=0;t<=1;t+=.04){const x=25+a*t,y=18+b*t-Math.sin(t*3.1)*5;r_(g,x,y,2,3-(t>.7?1:0),ramp('#4a9a48')[h2(x|0,y|0)>.6?1:b>5?3:2])}ball(g,23,20,2,2,'#8a5a34');ball(g,28,21,2,2,'#8a5a34');return outline(g).canvas},
barrel(){const g=mk(16,20),R=ramp('#a06a3c');for(let j=2;j<18;j++){const w=j<4||j>15?5:6;for(let i=-w;i<w;i++)r_(g,8+i,j,1,1,R[i<-w+2?1:i>w-3?4:(i&3)==0?3:2])}for(const y of[5,13])r_(g,2,y,12,2,'#5a5f70');r_(g,4,2,8,2,R[4]);return outline(g).canvas},
crate(){const g=mk(18,18),R=ramp('#b8844c');r_(g,1,1,16,16,R[3]);r_(g,1,1,16,3,R[1]);r_(g,1,14,16,3,R[2]);r_(g,1,1,3,16,R[1]);r_(g,14,1,3,16,R[2]);line(g,4,13,13,4,R[1],2);return outline(g).canvas},
pot(c='#e0703a'){const g=mk(20,26);ball(g,10,19,6,5,'#c8a080');r_(g,3,14,14,3,'#e0c0a0');blob(g,10,9,8,'#4a9a40',2);for(let i=0;i<7;i++){const x=4+h2(i,1,3)*12,y=3+h2(i,2,3)*10;r_(g,x,y,2,2,c);r_(g,x,y,1,1,'#ffe080')}return outline(g).canvas},
sacks(){const g=mk(24,20);ball(g,7,13,6,5,'#d8b880');ball(g,16,13,6,5,'#c8a468');ball(g,11,7,6,5,'#e4c890');return outline(g).canvas},
lamp(){const g=mk(12,34);r_(g,5,10,2,22,'#4a4f60');r_(g,3,31,6,2,'#4a4f60');r_(g,3,3,6,7,'#ffe08a');r_(g,2,2,8,2,'#4a4f60');r_(g,3,9,6,2,'#4a4f60');return outline(g).canvas},
well(){const g=mk(30,36);WALL.stone(g,3,20,24,13,1,'#8a8f9c');r_(g,5,18,20,4,'#26345c');r_(g,4,6,2,14,'#7a4c30');r_(g,24,6,2,14,'#7a4c30');ROOF.hip(g,1,1,28,9,'#a8543c',2);return outline(g).canvas},
torii(){const g=mk(48,44),R=ramp('#d0402c');r_(g,8,8,5,34,R[2]);r_(g,35,8,5,34,R[2]);r_(g,8,8,1,34,R[1]);r_(g,35,8,1,34,R[1]);r_(g,4,14,40,4,R[3]);for(let i=0;i<46;i++)r_(g,1+i,3-Math.round(Math.pow(Math.abs(i-23)/23,3)*2),1,6,i%2?R[2]:R[1]);r_(g,1,2,46,1,'#2a2438');return outline(g).canvas},
cactus(){const g=mk(24,30);for(const[x,y,a,b]of[[12,20,5,8],[6,11,4,6],[17,9,4,6],[12,6,3,4]]){ball(g,x,y,a,b,'#5a9a58');r_(g,x-1,y,1,1,'#f4ead2');r_(g,x+2,y-2,1,1,'#f4ead2')}r_(g,16,2,2,2,'#e0407a');r_(g,5,5,2,2,'#e0407a');return outline(g).canvas},
pole(){const g=mk(26,62);r_(g,12,4,3,56,'#6a4a34');r_(g,12,4,1,56,'#a07850');for(const y of[8,15]){r_(g,3,y,21,2,'#6a4a34');for(const x of[4,9,16,21])r_(g,x,y-3,2,3,'#a8dcd0')}return outline(g).canvas},
pillar(){const g=mk(26,48);for(let i=0;i<20;i++){r_(g,3+i,10,1,34,ramp('#4a7a5a')[i<4?3:i<13?2:1])}ball(g,13,10,11,7,'#3a6a4a');r_(g,12,1,2,4,'#e8b030');r_(g,2,42,22,4,'#3a3f4c');for(const[x,y,w,h,c]of[[5,14,8,11,'#f0e0b8'],[14,16,7,9,'#d8543a'],[6,27,7,12,'#e8b848'],[14,27,7,11,'#f4ead2']]){r_(g,x,y,w,h,c);r_(g,x+1,y+2,w-2,1,'#3a2a3a');r_(g,x+1,y+h-4,w-3,1,'#3a2a3a')}return g.canvas},
neon(){const g=mk(30,54);r_(g,13,18,3,34,'#4a4f60');r_(g,3,4,24,30,'#26262e');r_(g,5,6,20,26,'#c82a5a');r_(g,7,8,16,22,'#3a1a3a');for(const[x,y,w,h,c]of[[9,10,12,2,'#ffe080'],[14,10,2,9,'#ffe080'],[9,20,12,2,'#6af0e0'],[9,24,3,4,'#6af0e0'],[18,24,3,4,'#6af0e0']])r_(g,x,y,w,h,c);return outline(g).canvas},
board(){const g=mk(26,28);r_(g,4,8,3,18,'#6a4028');r_(g,19,8,3,18,'#6a4028');r_(g,1,3,24,15,'#94603a');r_(g,3,5,8,10,'#f4ead2');r_(g,13,5,9,6,'#f4ead2');r_(g,5,7,4,1,'#6a6a80');r_(g,5,9,4,1,'#6a6a80');r_(g,15,7,5,1,'#6a6a80');r_(g,13,12,6,4,'#e8c050');return outline(g).canvas}};
const sail=(g,p,c='#f4ecd8')=>poly(g,p,(x,y)=>ramp(c)[y%9==8?3:h2(x>>2,y>>1)>.86?1:x>p[1][0]-5?3:2]);
const SHIP={container(){const g=mk(132,92),CC=['#c8432f','#3a7ab0','#e8b030','#4a9a6a','#e8e0d0','#d0702c'];r_(g,100,22,16,34,'#f0ece0');r_(g,100,22,16,3,'#fff');for(let j=0;j<4;j++)for(let i=0;i<3;i++)r_(g,102+i*5,28+j*7,3,3,'#3f74b8');r_(g,104,12,8,10,'#c8432f');r_(g,103,10,10,3,'#26262e');for(let i=0;i<8;i++){const n=2+Math.floor(h2(i,4)*3);for(let j=0;j<n;j++){const c=CC[Math.floor(h2(i,j,7)*6)],R=ramp(c),x=14+i*10.5|0,y=50-j*8;r_(g,x,y,10,8,R[2]);r_(g,x,y,10,1,R[1]);for(let q=2;q<9;q+=2)r_(g,x+q,y+2,1,5,R[3])}}const R=ramp('#2a4a6a');poly(g,[[3,54],[14,58],[122,58],[128,52],[120,84],[14,86]],(x,y)=>y>78?'#b8402f':R[x>112?3:y%7==6?4:2]);r_(g,12,60,108,1,'#f0ece0');return outline(g).canvas},steamer(c='#2a2e40'){const g=mk(124,92);for(const[x,h]of[[22,60],[92,56]]){r_(g,x,78-h-10,2,h,'#5a3524');line(g,x,20,x<50?6:116,56,'#8a7a68',1);line(g,x,20,58,50,'#8a7a68',1)}for(const x of[46,62]){r_(g,x,30,10,24,'#c8432f');r_(g,x,30,3,24,'#e87a5a');r_(g,x+8,30,2,24,'#7a2a28');r_(g,x-1,28,12,6,'#1e1e28')}r_(g,34,48,52,10,'#f0e8d4');r_(g,34,48,52,2,'#fff');for(let i=38;i<84;i+=7)r_(g,i,52,3,3,'#3f74b8');const R=ramp(c);poly(g,[[2,52],[14,58],[104,58],[121,50],[112,84],[14,86]],(x,y)=>y>78?'#b8402f':y<61?'#f0e8d4':R[x>96?3:y%6==4?4:h2(x>>3,y>>2)>.75?1:2]);for(let i=20;i<104;i+=8)r_(g,i,67,2,2,'#ffe08a');poly(g,[[24,12],[36,15],[24,18]],'#d0402c');return outline(g).canvas},galleon(c='#8a5434'){const g=mk(112,92);for(const[x,h]of[[28,56],[54,74],[82,58]]){r_(g,x,82-h-8,2,h,'#5a3524')}sail(g,[[14,24],[44,24],[46,40],[42,52],[14,52],[18,38]]);sail(g,[[36,10],[74,10],[78,24],[73,36],[36,36],[41,22]]);sail(g,[[38,39],[74,39],[78,50],[72,62],[38,62],[42,50]]);sail(g,[[72,26],[96,26],[99,40],[94,54],[72,54],[76,40]]);poly(g,[[55,2],[70,5],[55,9]],'#d0402c');const R=ramp(c);poly(g,[[4,54],[20,62],[80,62],[86,50],[106,48],[100,84],[18,86],[10,74]],(x,y)=>R[y%5==4?4:y>78?4:x>84?3:h2(x>>3,y/5|0)>.7?1:2]);r_(g,16,68,84,2,'#e0b050');for(const x of[28,42,56,70])r_(g,x,73,5,4,'#2a1a20');for(const x of[88,95])r_(g,x,54,4,4,'#ffe08a');return outline(g).canvas},
dhow(){const g=mk(92,82);line(g,42,72,48,8,'#6a4028',2);sail(g,[[12,58],[62,4],[72,34],[66,62]]);line(g,10,59,63,3,'#7a4c30',2);const R=ramp('#9a6238');poly(g,[[2,54],[16,64],[66,64],[88,50],[80,76],[18,78]],(x,y)=>R[y%5==4?4:y>72?4:h2(x>>3,y/5|0)>.7?1:2]);for(let i=22;i<72;i+=8)r_(g,i,67,4,3,i%16?'#e8e0c8':'#3a8ab0');return outline(g).canvas},
junk(){const g=mk(112,92);for(const[x,y,w,h]of[[10,28,26,38],[40,8,36,56],[82,26,22,38]]){r_(g,x+w/2,y-5,2,h+14,'#5a3524');poly(g,[[x,y+5],[x+w,y],[x+w+4,y+h*.5],[x+w,y+h],[x+2,y+h]],(a,b)=>ramp('#c8683c')[(b-y)%8==0?4:a>x+w-4?3:h2(a>>2,b>>1)>.85?1:2])}const R=ramp('#7a4a34');poly(g,[[3,52],[20,66],[84,66],[108,46],[100,84],[18,86]],(x,y)=>R[y%5==4?4:y>78?4:2]);r_(g,16,70,82,2,'#e8c050');ball(g,14,66,2,2,'#f4ead2');return outline(g).canvas}};
const plane=()=>{const g=mk(130,56);poly(g,[[6,26],[16,20],[104,20],[122,26],[116,33],[20,34],[8,31]],(x,y)=>y>29?'#a8b4c8':y>25?'#dce4f0':'#fff');poly(g,[[6,26],[2,6],[14,6],[26,22]],'#c8432f');poly(g,[[52,28],[72,28],[50,50],[40,50]],'#b8c4d8');poly(g,[[60,20],[72,20],[56,6],[48,6]],'#9aa8c0');r_(g,54,36,12,5,'#5a6a88');for(let i=24;i<104;i+=6)r_(g,i,24,3,3,'#3f74b8');poly(g,[[108,21],[117,24],[108,26]],'#26345c');return outline(g).canvas};
const truck=(f=0)=>{const g=mk(110,48),R=ramp('#3a7ab0');r_(g,4,8,66,28,'#e8e0d0');r_(g,4,8,66,3,'#fff');for(let i=8;i<70;i+=6)r_(g,i,13,1,20,'#c8bca4');r_(g,74,16,20,20,R[2]);r_(g,74,16,20,3,R[1]);poly(g,[[80,19],[92,19],[96,27],[80,27]],'#a8dcf0');r_(g,94,28,6,8,R[3]);r_(g,4,36,96,3,'#26262e');for(const x of[16,28,60,86]){ball(g,x,40,5,5,'#2a2a34');r_(g,x-(f?1:0),40-(f?0:1),f?3:1,f?1:3,'#d8dce8')}return outline(g).canvas};
const train=(f=0)=>{const g=mk(150,46);g.translate(74,0);const R=ramp('#2a4a3a');r_(g,6,14,24,20,R[2]);r_(g,4,12,28,3,R[4]);r_(g,11,18,12,8,'#a8dcf0');r_(g,30,20,34,14,R[2]);r_(g,30,20,34,3,R[1]);r_(g,30,31,34,3,R[4]);for(const x of[38,48])r_(g,x,20,2,14,'#e8b030');r_(g,54,8,6,12,'#26262e');r_(g,52,5,10,4,'#26262e');r_(g,42,15,6,5,'#e8b030');poly(g,[[64,28],[72,38],[64,38]],'#c8432f');const wh=(x,r)=>{ball(g,x,38,r,r,'#c8432f');r_(g,x-(f?r-1:0),38-(f?0:r-1),f?r*2-1:1,f?1:r*2-1,'#f0d8a0')};wh(14,5);wh(28,5);wh(44,4);wh(56,4);for(const x of[-70,-34]){r_(g,x,14,32,20,'#a8452f');r_(g,x,14,32,3,'#e8c878');r_(g,x-1,11,34,3,'#4a2a2a');for(let i=4;i<28;i+=8)r_(g,x+i,19,5,6,'#a8dcf0');wh(x+7,3);wh(x+25,3)}r_(g,-40,33,48,2,'#26262e');g.setTransform(1,0,0,1,0,0);const m=mk(150,46);m.translate(150,0);m.scale(-1,1);m.drawImage(outline(g).canvas,0,0);const n=mk(150,46);n.translate(150,0);n.scale(-1,1);n.drawImage(m.canvas,0,0);return n.canvas};
const camel=(f=0)=>{const g=mk(44,40),c='#c8965c',R=ramp(c);ball(g,20,19,12,7,c);ball(g,19,12,6,6,c);for(const[x,o]of[[11,f],[15,-f],[25,-f],[29,f]]){r_(g,x+o,24,3,13,R[o<0?3:2]);r_(g,x+o,36,3,1,R[4])}for(let i=0;i<10;i++)r_(g,30+(i>>1),19-i,4,4,R[2]);r_(g,34,6,7,5,R[2]);r_(g,39,8,3,3,R[1]);r_(g,37,7,1,1,'#1a1430');r_(g,34,4,2,2,R[3]);r_(g,13,11,13,8,'#c03a3a');r_(g,13,11,13,1,'#f0c850');r_(g,13,18,13,1,'#f0c850');return outline(g).canvas};
const parrot=(f=0)=>{const g=mk(18,16);ball(g,8,8,4,4,'#d8402c');ball(g,11,5,3,3,'#e8503a');r_(g,13,5,3,2,'#3a3448');r_(g,11,4,2,2,'#fff');r_(g,12,4,1,1,'#1a1430');if(f){poly(g,[[6,8],[1,1],[9,4]],'#3a7ac8');r_(g,3,3,3,1,'#f0c850')}else{poly(g,[[4,7],[9,6],[7,13],[2,13]],'#3a7ac8');r_(g,4,10,3,1,'#f0c850')}r_(g,1,11,4,2,'#d8402c');return outline(g).canvas};
const cat=(c='#e09048',f=0)=>{const g=mk(18,14);ball(g,8,9,5,3,c);ball(g,13,6,3,3,c);r_(g,10,2,2,2,c);r_(g,14,2,2,2,c);r_(g,12,6,1,1,'#1a1430');r_(g,15,6,1,1,'#1a1430');r_(g,4+f,11,2,2,c);r_(g,11-f,11,2,2,c);line(g,3,8,1,4,c,1);return outline(g).canvas};

/* people: a small walking sprite and a large portrait from the same description
 spec: {s skin, h hair colour, hs style, hat, hc hat colour, c clothes, c2 trim, r robe, b beard, f feminine} */
const SK={a:'#f4c9a0',b:'#e0a878',c:'#c08050',d:'#8a5434',e:'#6a4030'};
function sprite(p,dir,fr){const g=mk(20,28),S=ramp(SK[p.s]),H=ramp(p.h),C=ramp(p.c),T=ramp(p.c2||'#f0d890'),A=p.sl?ramp(p.sl):C,NH=['fringe','twist','wavy','bob','big','braid'].includes(p.hs),y=fr?1:0,st=fr==1?1:fr==2?-1:0;
 const side=dir=='l'||dir=='r',back=dir=='u';
 if(p.r){for(let j=0;j<11;j++){const w=4+(j>5?2:j>2?1:0);r_(g,10-w,15+j,w*2,1,C[2]);r_(g,10+w-2,15+j,2,1,C[3]);r_(g,10-w,15+j,1,1,C[1])}r_(g,4,25,12,1,T[2]);r_(g,6+st,26,3,1,'#4a2c28');r_(g,11-st,26,3,1,'#4a2c28')}
 else{const L=ramp(p.l||'#5a4a58');r_(g,6,21,3,4-(st>0),L[2]);r_(g,11,21,3,4-(st<0),L[3]);r_(g,6,24-(st>0),3,2,'#4a2c28');r_(g,11,24-(st<0),3,2,'#3a2224');r_(g,6,15,8,7,C[2]);r_(g,12,15,2,7,C[3]);r_(g,6,20,8,1,T[3]);if(p.skirt){const K=ramp(p.skirt);r_(g,6,20,8,1,K[1]);r_(g,5,21,10,3,K[2]);r_(g,13,21,2,3,K[3]);for(const x of[7,10])r_(g,x,21,1,3,K[3])}}
 // arms
 if(side){r_(g,9+st,16,3,5,A[1]);r_(g,9+st,21,3,2,S[2])}else{r_(g,4,16,2,5+(st>0),A[1]);r_(g,14,16,2,5+(st<0),A[3]);r_(g,4,21+(st>0),2,1,S[2]);r_(g,14,21+(st<0),2,1,S[3])}
 if(!back&&!side&&!p.top){r_(g,9,15,2,p.r?9:3,T[2])}
 if(p.top){const X=ramp(p.c3||'#f4f0e4');if(p.top=='hoodie'){r_(g,side?11:5,14,side?4:10,2,C[1]);if(!back&&!side){r_(g,8,16,1,2,X[1]);r_(g,11,16,1,2,X[1]);r_(g,7,19,6,1,C[3])}}
  if(p.top=='varsity'&&!back){if(side)r_(g,6,15,1,6,X[1]);else{r_(g,9,15,2,6,X[1]);r_(g,7,17,1,2,X[0])}r_(g,6,20,8,1,X[2])}
  if(p.top=='denim'&&!back){if(side){r_(g,6,15,2,6,X[1])}else{r_(g,8,15,4,6,X[1]);for(const q of[16,18,20])r_(g,8,q,4,1,'#c8432f')}}
  if(p.top=='scarf'){r_(g,5,14,10,2,X[2]);r_(g,5,14,10,1,X[1]);if(!back)r_(g,side?7:11,16,2,4,X[2])}
  if(p.top=='knit'){r_(g,6,17,8,1,X[1]);r_(g,6,19,8,1,X[2])}
  if(p.top=='bib'){if(back){r_(g,7,15,1,6,X[2]);r_(g,12,15,1,6,X[3])}else if(side){r_(g,7,15,1,3,X[2]);r_(g,6,18,3,3,X[2])}else{r_(g,7,15,1,3,X[1]);r_(g,12,15,1,3,X[2]);r_(g,7,17,6,4,X[2]);r_(g,9,18,2,1,X[3])}}}
 const o=y;// head 12x10
 const hd=(x,yy,w,h,c)=>r_(g,x,yy+o,w,h,c);
 hd(5,5,10,9,S[2]);hd(4,7,12,5,S[2]);hd(13,8,2,5,S[3]);hd(6,13,8,1,S[3]);
 if(!back){if(side){hd(6,9,1,2,'#1a1430');hd(6,8,1,1,'#fff');hd(4,11,1,1,S[3]);if(p.b){hd(4,12,8,2,ramp(p.b)[2]);hd(5,14,5,2,ramp(p.b)[3])}}else{hd(6,8,2,3,'#1a1430');hd(12,8,2,3,'#1a1430');hd(6,8,1,1,'#fff');hd(12,8,1,1,'#fff');hd(5,11,1,1,mixc(SK[p.s],'#e05050',.4));hd(14,11,1,1,mixc(SK[p.s],'#e05050',.4));if(p.b){hd(5,12,10,2,ramp(p.b)[2]);hd(7,14,6,2,ramp(p.b)[3]);hd(9,12,2,1,S[3])}}}
 // hair
 const hs=p.hs;if(hs!='bald'){hd(5,3,10,3,H[2]);hd(4,4,12,3,H[2]);hd(6,3,5,1,H[1]);if(back)hd(4,5,12,8,H[2]),hd(12,5,3,8,H[3]);else if(side){hd(9,5,7,7,H[2]);hd(13,5,3,7,H[3])}else{hd(4,6,1,5,H[2]);hd(15,6,1,5,H[3]);hd(7,6,3,1,H[2]);hd(12,6,3,1,H[3])}
  if(hs=='long'){if(back)hd(4,12,12,7,H[2]),hd(12,12,3,7,H[3]);else if(side)hd(11,10,5,9,H[3]);else{hd(3,6,2,11,H[2]);hd(15,6,2,11,H[3])}}
  if(hs=='bun'){ball(g,side?14:10,2+o,3,2,p.h)}if(hs=='pony'&&(side||back))hd(side?15:9,8,3,9,H[3]);if(hs=='curly')for(const[x,yy]of[[4,3],[7,1],[11,1],[14,3],[3,7],[15,7]])ball(g,x+1,yy+1+o,2,2,p.h);
  if(hs=='fringe'){hd(5,2,10,2,H[2]);hd(6,1,6,1,H[1]);hd(6,2,3,1,H[1]);if(!back&&!side){hd(5,6,4,1,H[2]);hd(5,7,2,1,H[2]);hd(10,6,5,1,H[2]);hd(13,7,2,1,H[3])}else if(side){hd(5,6,5,1,H[2])}}
  if(hs=='twist'){const F=mixc(p.h,SK[p.s],.45);if(back){hd(4,8,12,5,F)}else if(side){hd(9,7,7,5,F)}else{hd(4,6,1,5,F);hd(15,6,1,5,F);hd(4,5,12,1,F)}for(let i=0;i<6;i++){hd(4+i*2,i==0||i==5?2:i%2?0:1,2,4,H[i%2?1:2]);hd(5+i*2,i%2?2:3,1,2,H[3])}}
  if(hs=='wavy'){for(const[x,yy]of[[6,3],[9,1],[12,2],[14,4]])ball(g,x,yy+1+o,2,2,p.h);if(!back){hd(side?5:4,6,4,1,H[1]);if(!side){hd(11,6,4,1,H[2]);hd(4,6,1,5,H[2]);hd(15,6,1,5,H[3])}}else{hd(5,13,3,1,H[2]);hd(11,13,4,1,H[3])}}
  if(hs=='bob'){hd(5,2,10,2,H[1]);if(back){hd(3,4,14,10,H[2]);hd(13,4,4,10,H[3]);hd(5,5,3,6,H[1])}else if(side){hd(8,4,9,10,H[2]);hd(13,5,4,9,H[3]);hd(5,6,4,1,H[2])}else{hd(3,5,3,9,H[2]);hd(14,5,3,9,H[3]);hd(5,6,10,1,H[2]);hd(6,6,3,1,H[1])}if(p.clip&&!back)hd(side?7:13,5,3,1,p.clip)}
  if(hs=='big'){const Q=side?[[8,1],[12,1],[15,4],[16,8],[15,12],[12,13]]:[[4,2],[8,0],[12,0],[16,3],[2,6],[18,7],[2,10],[18,11],[3,13],[17,14]];for(const[x,yy]of Q)ball(g,x,yy+1+o,2,3,p.h,{n:.2});if(back)for(const[x,yy]of[[6,6],[12,6],[6,11],[13,11],[10,14]])ball(g,x,yy+o,4,4,p.h,{n:.2});if(p.band){hd(side?6:4,3,side?9:12,2,p.band);hd(5,3,4,1,ramp(p.band)[1])}}
  if(hs=='braid'){if(!side)hd(9,2,2,3,H[3]);if(!back&&!side){hd(5,6,3,1,H[2]);hd(12,6,3,1,H[2]);hd(3,6,2,6,H[2])}const bx=back?9:side?14:14,by=back?11:11;for(let i=0;i<4;i++){hd(bx,by+i*2,3,2,H[i%2?3:1]);hd(bx+(i%2),by+i*2,1,1,H[2])}hd(bx,by+8,3,1,p.tie||'#f0c850');hd(bx,by+9,2,1,H[2])}}
 if(p.gl&&!back){if(side){hd(5,8,3,1,p.gl);hd(5,10,3,1,p.gl);hd(8,9,5,1,p.gl)}else{hd(5,7,4,1,p.gl);hd(5,11,4,1,p.gl);hd(11,7,4,1,p.gl);hd(11,11,4,1,p.gl);hd(9,9,2,1,p.gl)}}
 if(p.hp){const q=ramp(p.hp);if(side)r_(g,8,13+o,5,3,q[2]);else{r_(g,3,13+o,3,3,q[1]);r_(g,14,13+o,3,3,q[3]);if(back)r_(g,5,14+o,10,1,q[2])}}
 const K=ramp(p.hc||'#c03a3a');
 if(p.hat=='turban'){ball(g,10,3+o,7,4,p.hc);hd(4,5,12,1,K[3]);line(g,5,5+o,13,1+o,K[1]);if(!back)hd(9,2,2,2,'#f0c850')}
 if(p.hat=='cone'){poly(g,[[0,7+o],[10,-1+o],[20,7+o]],(x)=>ramp('#e0bc70')[x<8?1:x<13?2:3]);r_(g,1,7+o,18,1,'#a87a3c')}
 if(p.hat=='wide'){hd(1,5,18,2,K[2]);hd(1,6,18,1,K[4]);hd(5,1,10,4,K[2]);hd(5,1,6,1,K[1]);hd(5,4,10,1,T[1]);if(p.fe){hd(13,-1,4,3,p.fe);hd(15,1,2,2,p.fe)}}
 if(p.hat=='bowler'){hd(5,1,10,4,K[2]);hd(6,0,8,2,K[2]);hd(6,0,5,1,K[1]);hd(3,5,14,1,K[3]);hd(5,4,10,1,T[2])}
 if(p.hat=='cap'){hd(4,2,12,4,K[2]);hd(5,1,9,1,K[1]);hd(4,5,12,1,K[4])}
 if(p.hat=='kufi'){hd(5,1,10,5,K[2]);hd(5,1,8,1,K[0]);for(let i=5;i<15;i+=2)hd(i,4,1,1,T[2])}
 if(p.hat=='veil'){hd(4,2,12,4,K[2]);hd(5,1,9,1,K[1]);if(back)hd(3,4,14,14,K[2]),hd(13,4,4,14,K[3]);else if(side)hd(9,4,8,14,K[2]),hd(13,4,4,14,K[3]);else{hd(3,4,2,13,K[2]);hd(15,4,2,13,K[3])}}
 if(p.hat=='hood'){hd(3,2,14,4,K[2]);hd(5,0,9,2,K[1]);hd(3,4,2,11,K[2]);hd(15,4,2,11,K[3]);if(back)hd(3,3,14,12,K[2])}
 if(p.pack&&!side&&back){r_(g,5,15,10,8,'#a8703c');r_(g,5,15,10,1,'#d8a060');r_(g,5,19,10,1,'#6a4028')}else if(p.pack&&side)r_(g,13,15,4,7,'#a8703c');else if(p.pack){r_(g,6,15,1,5,'#a8703c');r_(g,13,15,1,5,'#6a4028')}
 outline(g);if(dir=='r'){const m=mk(20,28);m.translate(20,0);m.scale(-1,1);m.drawImage(g.canvas,0,0);return m.canvas}return g.canvas}
const SPC=new Map(),spr=(p,d,f)=>{const k=JSON.stringify(p)+d+f;let c=SPC.get(k);if(!c)SPC.set(k,c=(p.rb?FAR.bot:sprite)(p,d,f));return c};
function portrait(p,mood='ok',cut=0){const g=mk(56,56),S=ramp(SK[p.s]),H=ramp(p.h),C=ramp(p.c),T=ramp(p.c2||'#f0d890'),K=ramp(p.hc||'#c03a3a'),bg=mk(56,56),hs=p.hs;
 for(let y=0;y<56;y++)for(let x=0;x<56;x++)r_(bg,x,y,1,1,(x+y*2)%24<12?'#6f94b8':'#678cb0');
 const NH=['fringe','twist','wavy','bob','big','braid'].includes(hs);
 if(hs=='big')for(const[x,y,r]of[[9,20,7],[47,20,7],[6,31,8],[50,31,8],[9,41,7],[47,41,7],[16,10,8],[40,10,8],[28,6,9]])ball(g,x,y,r,r,p.h,{n:.3});
 if(hs=='bob')poly(g,[[11,16],[45,16],[47,38],[42,42],[14,42],[9,38]],(x)=>H[x>40?4:3]);
 // back hair / veil
 if(hs=='long'||p.hat=='veil'||p.hat=='hood'){const q=p.hat=='veil'||p.hat=='hood'?K:H;poly(g,[[13,18],[43,18],[47,48],[42,56],[14,56],[9,48]],(x,y)=>q[x>40?4:3])}
 // shoulders
 poly(g,[[20,41],[36,41],[48,46],[53,56],[3,56],[8,46]],(x,y)=>C[x<14?1:x>41?4:x>34?3:(vn(x/4,y/4,2)>.7?1:2)]);
 r_(g,23,36,10,8,S[3]);poly(g,[[22,42],[28,50],[34,42]],S[3]);
 if(!p.top)poly(g,[[17,42],[22,41],[28,51],[34,41],[39,42],[29,56],[27,56]],(x)=>T[x<28?1:3]);
 else{const X=ramp(p.c3||'#f4f0e4'),A=p.sl?ramp(p.sl):null;if(A){poly(g,[[12,44],[8,46],[3,56],[13,56]],()=>A[1]);poly(g,[[44,44],[48,46],[53,56],[43,56]],()=>A[3])}
  if(p.top=='hoodie'){poly(g,[[13,42],[20,38],[28,47],[36,38],[43,42],[36,50],[28,53],[20,50]],(x,y)=>C[x<24?1:x>36?4:3]);poly(g,[[22,41],[28,47],[34,41],[32,48],[28,50],[24,48]],X[2]);r_(g,23,48,2,8,X[0]);r_(g,32,48,2,8,X[1])}
  if(p.top=='varsity'){poly(g,[[20,42],[36,42],[33,56],[23,56]],(x)=>X[x<30?1:2]);for(const[q,z]of[[19,1],[35,3]])poly(g,[[q,41],[q+3,41],[q+(z==1?4:-1),56],[q+(z==1?1:-4),56]],()=>'#f0c850');r_(g,12,49,5,6,X[0]);r_(g,13,50,3,1,C[3]);r_(g,13,52,3,1,C[3])}
  if(p.top=='denim'){poly(g,[[20,42],[36,42],[36,56],[20,56]],(x,y)=>y%5<2?'#c8432f':X[x<30?1:2]);poly(g,[[15,42],[21,40],[24,49],[18,51]],()=>C[1]);poly(g,[[41,42],[35,40],[32,49],[38,51]],()=>C[3]);r_(g,17,51,1,5,'#f0c850');r_(g,38,51,1,5,'#f0c850')}
  if(p.top=='scarf'){poly(g,[[14,40],[42,40],[44,48],[36,52],[20,52],[12,48]],(x,y)=>X[(x+y)%7<2?3:x<24?1:x>36?3:2]);poly(g,[[32,48],[40,48],[41,56],[33,56]],(x,y)=>X[y%4==0?4:2])}
  if(p.top=='knit'){poly(g,[[17,41],[23,43],[33,43],[39,41],[36,48],[20,48]],(x)=>C[x%3==0?3:1]);for(let x=6;x<51;x++){const q=x%6<3?1:0;r_(g,x,51+q,1,2,X[1])}}
  if(p.top=='bib'){poly(g,[[19,41],[24,43],[28,48],[32,43],[37,41],[34,50],[22,50]],(x)=>C[x<28?0:1]);r_(g,16,43,4,13,X[1]);r_(g,36,43,4,13,X[3]);r_(g,17,51,22,5,X[2]);r_(g,16,50,4,3,'#f0c850');r_(g,36,50,4,3,'#f0c850')}}
 // head
 poly(g,[[16,16],[20,12],[36,12],[40,16],[41,28],[37,36],[31,40],[25,40],[19,36],[15,28]],(x,y)=>S[x>37||(x>34&&y>28)||y>37?3:x<20&&y<30?1:2]);
 r_(g,13,24,3,6,S[2]);r_(g,40,24,3,6,S[3]);if(p.f){r_(g,13,31,2,2,'#f0c850');r_(g,41,31,2,2,'#f0c850')}
 // eyes
 const e=mood=='happy';for(const x of[19,32]){if(e){line(g,x,27,x+2,25,'#1a1430',1);line(g,x+3,25,x+5,27,'#1a1430',1);r_(g,x+2,24,2,1,'#1a1430')}else{r_(g,x,23,6,6,'#fff');r_(g,x-(x==19?1:0),22,7,2,'#1a1430');r_(g,x+1,24,4,5,ramp(p.e||'#5a3a28')[3]);r_(g,x+2,25,2,3,'#1a1430');r_(g,x+1,24,2,2,'#fff');r_(g,x,29,6,1,S[3])}if(p.f)r_(g,x==19?x-2:x+6,22,2,1,'#1a1430')}
 const br=H[hs=='bald'?3:3],by=mood=='sad'?18:19;for(const x of[18,32]){r_(g,x,by+(mood=='sad'?(x==18?1:0):0),7,p.f?1:2,br);if(mood=='sad')r_(g,x==18?23:32,by-1,3,1,br);if(mood=='sly')r_(g,x==18?18:34,by-1,4,1,br)}
 r_(g,28,29,2,2,S[3]);r_(g,27,31,3,1,S[3]);
 if(p.fk)for(const[x,y]of[[18,30],[21,31],[24,30],[32,30],[35,31],[38,30],[27,30]])r_(g,x,y,1,1,mixc(SK[p.s],'#a0522d',.55));const ck=mixc(SK[p.s],'#e05050',.32);r_(g,17,30,4,2,ck);r_(g,35,30,4,2,ck);
 if(p.b){const b=ramp(p.b);poly(g,[[15,28],[19,33],[25,32],[31,32],[37,33],[41,28],[39,40],[33,47],[28,50],[23,47],[17,40]],(x,y)=>b[h2(x>>1,y>>2,4)>.75?1:x>33?3:2]);r_(g,24,35,8,2,'#7a3434');if(e)r_(g,25,34,6,1,'#fff')}
 else if(e){r_(g,24,34,8,1,'#7a2c34');r_(g,25,35,6,2,'#fff');r_(g,26,37,4,1,'#7a2c34')}else if(mood=='sly'){r_(g,25,35,6,1,'#7a3434');r_(g,31,34,2,1,'#7a3434')}else if(mood=='sad'){r_(g,25,36,6,1,'#7a3434');r_(g,24,37,1,1,'#7a3434');r_(g,31,37,1,1,'#7a3434')}else r_(g,25,35,6,1,'#8a3c3c'),r_(g,26,36,4,1,S[3]);
 const hr=(x,y)=>H[h2(x>>1,(y+x*.4)>>2,7)>.76?1:x>36?3:y<13&&x<30?1:2];
 if(NH){
  if(hs=='fringe'){poly(g,[[13,25],[11,14],[15,5],[24,1],[36,2],[44,9],[44,25],[41,21],[39,24],[36,16],[33,21],[29,16],[25,22],[21,17],[18,24],[16,20]],hr);line(g,18,6,25,3,H[0],1);line(g,22,8,20,15,H[1],1);line(g,34,6,37,13,H[3],1)}
  if(hs=='twist'){const F=mixc(p.h,SK[p.s],.4);poly(g,[[14,25],[13,14],[43,14],[42,25],[40,17],[16,17]],()=>F);for(let j=0;j<3;j++)for(let i=0;i<6-(j>1);i++){const x=16+i*5+(j==1?-1:j==2?2:0),y=13-j*4;ball(g,x,y,3,3,p.h);r_(g,x-1,y-2,2,1,H[1])}for(let i=0;i<7;i++)r_(g,15+i*4,16,2,1+(i&1),H[3])}
  if(hs=='wavy'){for(const[x,y,r]of[[13,17,5],[14,10,6],[21,5,7],[30,3,7],[38,7,7],[43,14,5],[44,21,4],[12,23,4]])ball(g,x,y,r,r-1,p.h,{n:.35});poly(g,[[15,17],[20,9],[36,8],[42,17],[36,15],[31,20],[26,14],[20,20]],hr);line(g,19,8,27,5,H[0],1);line(g,30,8,36,12,H[1],1)}
  if(hs=='bob'){poly(g,[[13,22],[11,14],[16,5],[27,2],[39,5],[45,14],[43,22],[41,20],[15,20]],hr);poly(g,[[14,14],[42,14],[42,21],[14,21]],(x,y)=>H[x%5==0?3:x<24?1:2]);poly(g,[[9,18],[16,17],[17,39],[13,43],[8,40]],(x)=>H[x<12?1:2]);poly(g,[[47,18],[40,17],[39,39],[43,43],[48,40]],()=>H[3]);line(g,18,7,30,5,H[0],2);if(p.clip){r_(g,37,11,8,3,p.clip);r_(g,37,11,8,1,ramp(p.clip)[1])}}
  if(hs=='big'){for(const[x,y,r]of[[13,16,5],[18,10,6],[26,7,6],[34,8,6],[41,12,5],[44,19,5],[12,23,4]])ball(g,x,y,r,r,p.h,{n:.3});if(p.band){const B=ramp(p.band);poly(g,[[13,17],[17,10],[28,7],[39,10],[43,17],[40,18],[36,13],[28,11],[20,13],[16,18]],(x,y)=>B[x<22?1:x>36?3:2]);ball(g,38,8,4,3,p.band)}}
  if(hs=='braid'){poly(g,[[13,27],[12,14],[18,6],[28,4],[28,13],[20,18],[16,27]],hr);poly(g,[[28,4],[38,6],[44,14],[43,27],[40,27],[36,18],[28,13]],()=>H[2]);r_(g,27,4,2,9,H[3]);line(g,17,11,24,7,H[0],1);for(let i=0;i<5;i++){ball(g,44+(i&1),30+i*5,4,3,p.h);r_(g,42+(i&1),29+i*5,3,1,H[1])}r_(g,41,52,8,3,p.tie||'#f0c850')}}
 else if(hs!='bald'){poly(g,[[13,26],[12,15],[17,7],[28,4],[39,7],[44,15],[43,26],[40,25],[39,17],[33,19],[29,15],[23,19],[17,17],[16,25]],hr);
  if(hs=='long'){poly(g,[[12,16],[16,20],[16,44],[10,50],[9,30]],hr);poly(g,[[44,16],[40,20],[40,44],[46,50],[47,30]],()=>H[3])}
  if(hs=='bun')ball(g,28,5,7,5,p.h,{n:.4});if(hs=='pony')poly(g,[[42,14],[49,22],[50,40],[44,46],[42,30]],()=>H[3]);
  if(hs=='curly')for(const[x,y]of[[13,16],[17,9],[24,5],[32,5],[39,9],[43,16],[12,23],[44,23]])ball(g,x,y,5,5,p.h,{n:.5})}
 if(p.gl){for(const x of[17,30]){r_(g,x+1,21,8,1,p.gl);r_(g,x+1,30,8,1,p.gl);r_(g,x,22,1,8,p.gl);r_(g,x+9,22,1,8,p.gl)}r_(g,27,25,3,1,p.gl);r_(g,14,24,3,1,p.gl);r_(g,40,24,3,1,p.gl)}
 if(p.hp){const q=ramp(p.hp);for(const[x,k]of[[10,1],[39,3]]){ball(g,x+4,43,5,6,p.hp);r_(g,x+2,40,4,6,q[k==1?0:2])}}
 if(p.hat=='turban'){ball(g,28,10,19,11,p.hc);for(const[a,b,c,d]of[[10,13,34,2],[13,17,42,6],[20,19,46,11]])line(g,a,b,c,d,K[4]);line(g,12,12,33,2,K[1]);ball(g,28,10,2,3,'#e04040');r_(g,26,14,5,2,'#f0c850')}
 if(p.hat=='cone'){poly(g,[[0,19],[28,-2],[56,19],[50,22],[6,22]],(x,y)=>ramp('#e0bc70')[(x+y*2)%7==0?3:x<22?1:x<38?2:3]);r_(g,15,22,1,14,'#c03a3a');r_(g,40,22,1,14,'#c03a3a')}
 if(p.hat=='wide'){poly(g,[[13,14],[16,1],[40,1],[43,14]],(x)=>K[x<20?1:x<34?2:3]);poly(g,[[1,14],[12,11],[44,11],[55,14],[46,19],[10,19]],(x,y)=>K[y>16?4:x<18?1:2]);r_(g,14,10,28,3,T[2]);if(p.fe)poly(g,[[36,11],[40,-2],[50,-2],[54,6],[46,8]],(x)=>ramp(p.fe)[x>47?3:1])}
 if(p.hat=='bowler'){poly(g,[[15,14],[16,5],[21,0],[35,0],[40,5],[41,14]],(x)=>K[x<20?1:x<33?2:3]);r_(g,15,11,26,3,T[2]);poly(g,[[7,14],[12,13],[44,13],[49,14],[46,18],[10,18]],(x,y)=>K[y>16?4:x<18?1:2])}
 if(p.hat=='cap'){poly(g,[[12,17],[14,6],[24,2],[38,3],[45,9],[43,17]],(x)=>K[x<20?1:x<36?2:3]);r_(g,12,15,32,3,K[4])}
 if(p.hat=='kufi'){poly(g,[[14,16],[16,3],[40,3],[42,16]],(x)=>K[x<20?1:x<36?2:3]);for(let i=16;i<41;i+=4){r_(g,i,11,2,2,T[1]);r_(g,i+2,8,1,1,T[2])}}
 if(p.hat=='veil'||p.hat=='hood'){poly(g,[[12,28],[11,14],[18,5],[28,2],[38,5],[45,14],[44,28],[40,26],[38,17],[28,13],[18,17],[16,26]],(x,y)=>K[x<17?1:x>38?3:2]);poly(g,[[12,26],[16,24],[17,46],[8,54]],()=>K[2]);poly(g,[[44,26],[40,24],[39,46],[48,54]],()=>K[3]);if(p.c2)for(let i=18;i<39;i+=4)r_(g,i,15-Math.round(Math.sin((i-16)/24*3.1)*2),2,1,T[1])}
 outline(g);if(cut)return g.canvas;bg.drawImage(g.canvas,0,0);return bg.canvas}
const parrotFace=()=>{const g=mk(56,56);for(let y=0;y<56;y++)for(let x=0;x<56;x++)r_(g,x,y,1,1,(x+y*2)%24<12?'#7fae7a':'#76a572');const t=mk(56,56);ball(t,28,52,20,18,'#d8402c');ball(t,28,26,17,17,'#e8503a');poly(t,[[8,44],[16,36],[18,56],[4,56]],'#3a7ac8');poly(t,[[48,44],[40,36],[38,56],[52,56]],'#2f62a8');for(const x of[18,38]){ball(t,x,24,6,6,'#fff6e8');r_(t,x-1,22,4,5,'#1a1430');r_(t,x-1,22,2,2,'#fff')}poly(t,[[22,28],[34,28],[32,38],[28,43],[24,38]],(x)=>ramp('#4a4458')[x<27?1:2]);poly(t,[[24,10],[27,0],[30,8],[35,2],[34,12]],'#f0c850');outline(t);g.drawImage(t.canvas,0,0);return g.canvas};

/* goods and interface icons, 16 x 16 */
const GI={
bolt:(g,c)=>{const R=ramp(c);r_(g,3,4,10,9,R[2]);r_(g,3,4,10,2,R[1]);r_(g,3,11,10,2,R[3]);ball(g,3,8,2,4,c);r_(g,3,8,1,1,'#fff');r_(g,8,4,2,9,R[0])},
bar:(g,c)=>{const R=ramp(c);for(const[x,y]of[[1,9],[8,9],[4,4]]){r_(g,x+1,y,5,2,R[0]);r_(g,x,y+2,7,3,R[2]);r_(g,x+5,y+2,2,3,R[3])}},
jar:(g,c)=>{ball(g,8,9,5,5,c);r_(g,6,2,4,3,ramp(c)[3]);r_(g,5,1,6,2,ramp(c)[1]);r_(g,4,8,8,1,'#fff6d8')},
sack:(g,c)=>{ball(g,8,10,6,5,'#d8bc88');r_(g,6,3,4,3,'#c0a068');r_(g,5,2,6,2,'#e8d0a0');ball(g,8,10,3,2,c)},
heap:(g,c)=>{r_(g,2,11,12,3,'#94603a');ball(g,8,10,5,5,c,{n:.9,half:1});r_(g,1,10,14,2,'#c08a54')},
book:(g,c)=>{const R=ramp(c);r_(g,3,2,10,12,R[2]);r_(g,3,2,2,12,R[4]);r_(g,6,4,5,3,'#f0c850');r_(g,12,3,1,11,'#f4ead2');r_(g,4,13,9,1,'#f4ead2')},
log:(g,c)=>{for(const y of[3,7,11]){r_(g,1,y,13,3,ramp(c)[2]);r_(g,1,y,13,1,ramp(c)[1]);r_(g,12,y,2,3,'#e8c890')}},
tusk:(g,c)=>{for(let t=0;t<1;t+=.03){const x=2+t*11,y=12-Math.pow(t,2.2)*10,w=4-t*3;r_(g,x,y,w,w,ramp(c)[t>.5?1:2])}},
rug:(g,c)=>{const R=ramp(c);r_(g,2,3,12,10,R[2]);r_(g,3,4,10,8,'#26345c');r_(g,4,5,8,6,R[2]);r_(g,7,6,2,4,'#f0c850');r_(g,6,7,4,2,'#f0c850');for(let i=2;i<14;i+=2){r_(g,i,2,1,1,'#f4ead2');r_(g,i,13,1,1,'#f4ead2')}},
dish:(g,c)=>{ball(g,8,8,6,6,'#f4f0e8');ball(g,8,8,3,3,c);for(const[x,y]of[[8,3],[3,8],[13,8],[8,13],[5,5],[11,5],[5,11],[11,11]])r_(g,x,y,1,1,c)},
hide:(g,c)=>{poly(g,[[3,2],[6,4],[10,4],[13,2],[14,5],[12,7],[13,13],[10,12],[6,12],[3,13],[4,7],[2,5]],(x)=>ramp(c)[x<7?1:x<11?2:3])},
cake:(g,c)=>{const R=ramp(c);for(const[x,y]of[[2,8],[8,8],[5,3]]){r_(g,x,y,6,5,R[2]);r_(g,x,y,6,1,R[0]);r_(g,x+4,y+1,2,4,R[3])}},
rope:(g,c)=>{for(const y of[11,8,5]){ball(g,8,y,6,2,c)}ball(g,8,5,2,1,'#5a3a28')},
candle:(g,c)=>{for(const[x,h]of[[3,7],[7,10],[11,6]]){r_(g,x,14-h,3,h,ramp(c)[1]);r_(g,x+2,14-h,1,h,ramp(c)[3]);r_(g,x+1,12-h,1,2,'#ff9040')}},
box:(g,c)=>{const R=ramp(c);r_(g,2,5,12,8,R[2]);r_(g,2,5,12,2,R[1]);r_(g,2,11,12,2,R[4]);r_(g,7,8,2,2,'#f0c850');r_(g,4,8,2,1,'#f0c850');r_(g,10,9,2,1,'#f0c850')},
pod:(g,c)=>{poly(g,[[2,9],[6,4],[12,3],[14,6],[10,11],[4,13]],(x,y)=>ramp(c)[(x+y)%4==0?3:x<8?1:2]);r_(g,4,11,2,2,'#f4ead2');r_(g,7,10,2,2,'#f4ead2')},
gear:(g,c)=>{const R=ramp(c);for(let a=0;a<8;a++){const x=7+Math.round(Math.cos(a*Math.PI/4)*6),y=7+Math.round(Math.sin(a*Math.PI/4)*6);r_(g,x,y,3,3,R[2])}ball(g,8,8,5,5,c);ball(g,8,8,2,2,'#26262e')},
can:(g,c)=>{const R=ramp(c);r_(g,3,3,10,11,R[2]);r_(g,3,3,3,11,R[1]);r_(g,11,3,2,11,R[3]);r_(g,2,2,12,2,'#d8dce8');r_(g,2,13,12,2,'#a8aebc');r_(g,5,6,6,5,'#fff0c8');r_(g,7,7,2,3,R[3])},
feather:(g,c)=>{for(let i=0;i<12;i++){const x=13-i,y=2+i,w=i<2||i>9?1:3;r_(g,x-w,y,w*2,2,ramp(c)[i%3==0?1:2])}line(g,13,2,2,14,'#8a7a68')},
chip:(g,c)=>{r_(g,4,4,8,8,'#26262e');r_(g,5,5,6,6,c);r_(g,6,6,2,2,'#fff');for(let i=4;i<12;i+=2){r_(g,i,1,1,3,'#e8c050');r_(g,i,12,1,3,'#e8c050');r_(g,1,i,3,1,'#e8c050');r_(g,12,i,3,1,'#e8c050')}},
record:(g,c)=>{ball(g,8,8,7,7,'#2a2a34');ball(g,8,8,2,2,c);r_(g,8,8,1,1,'#fff');line(g,4,4,6,3,'#6a6a7a')},
barrel:(g,c)=>{const R=ramp(c);r_(g,3,2,10,13,R[2]);r_(g,3,2,3,13,R[1]);r_(g,11,2,2,13,R[3]);for(const y of[2,7,13])r_(g,2,y,12,2,R[4])},
plane:g=>{poly(g,[[1,8],[4,7],[13,7],[15,8],[13,10],[4,10]],'#f4f6fa');poly(g,[[6,7],[9,7],[6,1],[4,1]],'#c0ccdc');poly(g,[[6,10],[9,10],[6,15],[4,15]],'#a8b4c8');poly(g,[[1,8],[1,4],[3,4],[5,7]],'#c8432f')},
cargo:g=>{for(const[x,y,c]of[[3,5,'#c8432f'],[7,5,'#3a7ab0'],[7,2,'#e8b030'],[3,2,'#4a9a6a']])r_(g,x,y,4,3,c);r_(g,12,3,2,5,'#f0ece0');poly(g,[[1,8],[15,8],[13,14],[3,14]],'#2a4a6a')},
truck:g=>{r_(g,1,4,9,7,'#e8e0d0');r_(g,10,6,5,5,'#3a7ab0');r_(g,11,7,3,2,'#a8dcf0');for(const x of[4,12])ball(g,x,12,1,1,'#26262e')},
note:g=>{r_(g,5,2,2,10,'#ffe080');r_(g,12,1,2,9,'#ffe080');r_(g,5,2,9,3,'#ffe080');ball(g,4,12,2,2,'#ffe080');ball(g,11,10,2,2,'#ffe080')},
chart:g=>{r_(g,2,2,1,12,'#d8e0f8');r_(g,2,13,12,1,'#d8e0f8');line(g,4,11,7,7,'#6ae08a',2);line(g,7,7,9,9,'#6ae08a',2);line(g,9,9,13,3,'#6ae08a',2)},
gem:(g,c)=>poly(g,[[4,3],[12,3],[15,7],[8,14],[1,7]],(x,y)=>ramp(c)[y<7?(x%4<2?0:1):x<7?1:x<10?2:3]),
wire:g=>{r_(g,2,11,12,3,'#8a5430');r_(g,4,8,3,3,'#e8b030');line(g,5,7,12,5,'#26262e',2);r_(g,11,3,3,3,'#c8432f');for(const[x,y]of[[3,3],[6,1],[1,6]])r_(g,x,y,2,1,'#5ac8e8')},
steam:g=>{r_(g,4,4,3,6,'#c8432f');r_(g,8,4,3,6,'#c8432f');r_(g,4,3,3,2,'#1e1e28');r_(g,8,3,3,2,'#1e1e28');poly(g,[[1,9],[15,9],[12,14],[3,14]],'#3a4a6a');r_(g,3,8,10,2,'#f0e8d4');r_(g,6,0,4,2,'#c8c4cc')},
train:g=>{r_(g,2,3,5,8,'#2a4a3a');r_(g,3,5,3,3,'#a8dcf0');r_(g,7,6,7,5,'#3a6a4a');r_(g,11,2,2,4,'#26262e');for(const x of[4,8,12])ball(g,x,12,1,1,'#c8432f')},
// interface
shell:g=>{ball(g,8,8,5,6,'#f0dcc0');r_(g,7,4,2,9,'#8a5a48');for(const y of[5,7,9,11]){r_(g,6,y,1,1,'#8a5a48');r_(g,9,y,1,1,'#8a5a48')}},
coin:(g,c)=>{ball(g,8,8,6,6,c||'#e8b030');r_(g,7,5,2,6,ramp(c||'#e8b030')[4]);r_(g,5,7,6,2,ramp(c||'#e8b030')[4])},
bag:g=>{ball(g,8,9,6,5,'#b8783c');r_(g,5,3,6,3,'#8a5430');r_(g,6,2,4,1,'#e0b070');r_(g,6,8,4,3,'#f0c850')},
scale:g=>{r_(g,7,2,2,11,'#e8b030');r_(g,2,3,12,1,'#e8b030');line(g,3,4,1,8,'#e8b030');line(g,3,4,5,8,'#e8b030');line(g,13,4,11,8,'#e8b030');line(g,13,4,15,8,'#e8b030');r_(g,1,8,5,2,'#fff0b0');r_(g,10,8,5,2,'#fff0b0');r_(g,4,13,8,2,'#a86a18')},
talk:g=>{r_(g,2,2,12,8,'#fff6e0');r_(g,1,3,14,6,'#fff6e0');r_(g,4,10,4,2,'#fff6e0');r_(g,4,12,2,1,'#fff6e0');for(const x of[4,7,10])r_(g,x,5,2,2,'#3a4a7a')},
page:g=>{r_(g,3,1,10,14,'#f8ecc8');r_(g,3,1,10,1,'#fff');r_(g,11,1,2,2,'#d0b880');for(const y of[4,6,8,10])r_(g,5,y,6,1,'#8a6a48');r_(g,9,11,3,3,'#d0402c')},
map:g=>{r_(g,1,3,14,10,'#f0dca8');r_(g,5,3,1,10,'#c8a868');r_(g,10,3,1,10,'#c8a868');ball(g,4,7,2,2,'#5a9a58');ball(g,9,9,2,2,'#5a9a58');line(g,11,5,13,7,'#d0402c');line(g,13,5,11,7,'#d0402c')},
bed:g=>{r_(g,1,3,2,11,'#8a5430');r_(g,3,8,12,4,'#3a7ac8');r_(g,3,7,4,3,'#fff');r_(g,13,8,2,6,'#8a5430')},
anchor:g=>{r_(g,7,3,2,11,'#9ab0c8');ball(g,8,3,2,2,'#9ab0c8');r_(g,4,6,8,1,'#9ab0c8');line(g,2,9,5,13,'#9ab0c8',2);line(g,13,9,10,13,'#9ab0c8',2);r_(g,5,13,6,2,'#9ab0c8')},
shield:g=>{poly(g,[[2,2],[14,2],[14,8],[8,15],[2,8]],(x)=>x<8?'#4a8ad0':'#2f62a8');line(g,5,7,7,9,'#fff0b0',2);line(g,7,9,10,4,'#fff0b0',2)},
star:g=>poly(g,[[8,0],[10,6],[16,6],[11,10],[13,16],[8,12],[3,16],[5,10],[0,6],[6,6]],(x)=>x<8?'#ffe080':'#e8b030'),
heart:g=>{ball(g,5,6,3,3,'#e0405a');ball(g,11,6,3,3,'#e0405a');poly(g,[[2,7],[14,7],[8,14]],'#e0405a')},
sun:g=>{ball(g,8,8,4,4,'#ffc840');for(const[x,y]of[[8,1],[8,14],[1,8],[14,8],[3,3],[13,3],[3,13],[13,13]])r_(g,x,y,1,1,'#ffc840')},
ice:g=>{for(const[a,b]of[[6,0],[3,5],[-3,5]]){line(g,8-a,8-b,8+a,8+b,'#8ae0ff',2)}ball(g,8,8,2,2,'#ffffff');for(const[x,y]of[[1,8],[14,8],[4,2],[11,2],[4,13],[11,13]])r_(g,x,y,2,2,'#e0faff')},
moon:g=>{ball(g,8,8,6,6,'#d8e0f8');g.globalCompositeOperation='destination-out';ball(g,11,6,5,5,'#fff');g.globalCompositeOperation='source-over'},
storm:g=>{ball(g,6,6,4,4,'#8a94b0');ball(g,10,6,5,4,'#a0aac4');poly(g,[[8,9],[11,9],[9,12],[11,12],[6,16],[7,12],[5,12]],'#ffd040')},
wind:g=>{for(const[y,w]of[[4,10],[8,13],[12,8]]){r_(g,1,y,w,2,'#a8dcf0');r_(g,w,y-2,2,3,'#a8dcf0')}},
sword:g=>{line(g,3,3,12,12,'#d8e0f0',2);line(g,12,3,3,12,'#a0b0c8',2);r_(g,2,12,3,3,'#a86a18');r_(g,12,12,3,3,'#a86a18')},
phone:g=>{r_(g,4,1,8,14,'#26283a');r_(g,5,3,6,9,'#5ac8e8');r_(g,6,4,3,3,'#fff');r_(g,7,13,2,1,'#889')},
umbrella:g=>{ball(g,8,8,7,6,'#e0506a',{half:1});r_(g,8,8,1,5,'#c0c8d8');r_(g,6,13,3,1,'#c0c8d8')},
shoe:g=>{r_(g,2,7,7,5,'#f4f4f8');r_(g,8,9,6,3,'#f4f4f8');r_(g,2,12,12,2,'#e0506a');r_(g,6,8,3,1,'#3a7ac8');r_(g,2,6,3,2,'#3a7ac8')},
coffee:g=>{r_(g,4,4,8,10,'#f4ead2');r_(g,3,2,10,2,'#5a3a28');r_(g,4,7,8,4,'#a8703c')},
tote:g=>{r_(g,3,6,10,9,'#f0e4c8');line(g,5,6,6,2,'#c8b088');line(g,10,6,9,2,'#c8b088');r_(g,6,2,4,1,'#c8b088');r_(g,6,9,4,3,'#e0506a')},
buds:g=>{for(const x of[3,10]){ball(g,x+1,5,2,2,'#f4f4f8');r_(g,x+1,7,2,6,'#d8dce8')}},
sail:g=>{sail(g,[[7,1],[13,10],[7,10]],'#fff6e0');r_(g,6,1,1,11,'#8a5430');poly(g,[[1,11],[15,11],[12,15],[4,15]],'#a86838')},
camel:g=>{g.save();g.scale(.38,.4);g.drawImage(camel(),0,0);g.restore()},
mute:g=>{r_(g,2,6,3,4,'#d8e0f8');poly(g,[[5,6],[9,2],[9,14],[5,10]],'#d8e0f8');line(g,11,5,14,10,'#e0506a',2);line(g,14,5,11,10,'#e0506a',2)},
snd:g=>{r_(g,2,6,3,4,'#d8e0f8');poly(g,[[5,6],[9,2],[9,14],[5,10]],'#d8e0f8');r_(g,11,5,1,6,'#ffd040');r_(g,13,3,1,10,'#ffd040')},
/* credit: a tally stick split in two, one half for each side */
tally:g=>{for(const[x,c]of[[2,'#c88a4a'],[9,'#e0b070']]){const R=ramp(c);r_(g,x,1,5,14,R[2]);r_(g,x,1,1,14,R[1]);r_(g,x+4,1,1,14,R[3])}for(const y of[3,6,9]){r_(g,4,y,3,2,'#3a2418');r_(g,9,y,3,2,'#3a2418')}r_(g,2,12,5,2,'#d0402c');r_(g,9,12,5,2,'#d0402c')},
/* money owed: a coin going out */
owe:g=>{ball(g,8,8,7,7,'#e07060');r_(g,4,7,8,3,'#fff6e8')},
/* a letter of credit: folded paper under a wax seal */
seal:g=>{r_(g,1,3,14,10,'#f0e4c0');line(g,1,3,8,9,'#a08a60',1);line(g,14,3,8,9,'#a08a60',1);ball(g,8,9,3,3,'#c8302c')},
quest:g=>{r_(g,7,1,3,9,'#ffd040');r_(g,7,12,3,3,'#ffd040')}};
const ICC={},iconURL=(k,c)=>(k=icK(k),ICC[k+c])||(ICC[k+c]=(()=>{const t=mk(18,18);t.translate(1,1);GI[k](t,c);t.setTransform(1,0,0,1,0,0);return outline(t).canvas.toDataURL()})());
const ic=(k,c='',s='')=>`<img class="ic" ${s} src="${iconURL(k,c)}" alt="">`;
