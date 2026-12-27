/* ---------- One new trading problem per age. Each is needed to finish, each can go wrong, and all of them stay. ---------- */
const KINDS=['gap','part','cred','fwd','loan','hedge','chain'];
/* what the Clockmaker asks for besides pages, debt and fare: [easy, standard, advanced] */
const ASK=[{},{part:[2,3,4]},{cred:[2,4,5]},{fwd:[2,3,4],cred:[0,1,1]},{loan:[1,2,3],fwd:[0,1,1]},{hedge:[2,4,5],loan:[0,1,1],fwd:[1,2,2]},{chain:[1,2,2],hedge:[0,1,1],fwd:[0,1,1]}];
const rkOf=y=>ORDER.indexOf(y||1600),rk=()=>S&&S.nv?rkOf(S.era):0,EASE=()=>[.5,1,1.25][lv()],has=k=>S&&S.nv&&rk()>=KINDS.indexOf(k)&&k!='gap';
const needs=()=>{const o={};if(S&&S.nv)for(const[k,v]of Object.entries(ASK[rk()]))if(v[lv()])o[k]=v[lv()];return o},did=k=>S.k?.[k]||0,met=k=>did(k)>=(needs()[k]||0),spDone=()=>Object.keys(needs()).every(met);
const RAMP={fare:[1,1.15,1.2,1.35,1.7,1.7,1.8],road:[.7,.65,1.05,1.15,1.65,1.75,1.8]};
const kUp=k=>{S.k??={};S.k[k]=(S.k[k]||0)+1},kDn=(k,n)=>{S.k??={};S.k[k]=Math.max(0,(S.k[k]||0)-n)};
/* a setback counts as serious when one blow costs a sixth of all you have, or when you fail to keep a bargain */
const PROMISE=['name','contract','bank','margin','line'];
const ouch=(g,k)=>{const w=Math.max(20*PESO,netW()+g);S.hits??=[];if(g>w*.16||PROMISE.includes(k))S.hits.push(k)};
const topCargo=()=>Object.keys(S.cargo).filter(g=>S.cargo[g].q>rsv(g)).sort((a,b)=>S.cargo[b].cost/S.cargo[b].q*(S.cargo[b].q-rsv(b))-S.cargo[a].cost/S.cargo[a].q*(S.cargo[a].q-rsv(a)))[0];
const dropCargo=(g,n)=>{const x=S.cargo[g],c=x.cost*n/x.q;x.q-=n;x.cost-=c;if(x.q<=0)delete S.cargo[g];return c};
/* ---- partners: three faces. Who is honest is dealt afresh each time, and only the results tell you. ---- */
const PT={true_:{cheat:.04,slow:1.1,share:.6},slow:{cheat:.04,slow:2.1,share:.7},charm:{cheat:.32,slow:.8,share:.85}};
function partInit(){S.pt=shuf(['true_','slow','charm']).map(t=>({t,ok:[],off:null}));S.vn=[]}
function partOffers(){if(!has('part'))return;if(!S.pt)partInit();S.pt.forEach(p=>{if(S.vn.some(v=>v.p==S.pt.indexOf(p)))return;const c=pick(CK.filter(c=>c!=S.city&&far(S.city,c)<=(ERA.DUE?34:90)&&!sick(c)));p.off=c?{c}:null})}
const partLot=()=>{const g=topCargo();if(!g)return null;const q=S.cargo[g].q-rsv(g);return q<1?null:{g,n:Math.ceil(q*.3)}};
function sendPart(i){const p=S.pt[i],l=partLot();if(!p?.off||!l||S.vn.some(v=>v.p==i))return;const c=dropCargo(l.g,l.n);S.vn.push({p:i,g:l.g,n:l.n,c:p.off.c,cost:c,by:Math.round(S.day+far(S.city,p.off.c)*PT[p.t].slow*1.5+4)});learn('part');return S.vn[S.vn.length-1]}
/* ---- credit: goods now, coins later. A good name opens bigger loads. ---- */
function credOffer(){S.co=null;if(!has('cred')||S.crd||S.cban)return;let b=null;for(const g of C().make){const f=bestFor(g),e=(f.v-mid(S.city,g))/GOODS[g].w;if(!b||e>b.e)b={g,c:f.c,e}}if(!b)return;const p=mid(S.city,b.g),n=Math.min(room(),Math.max(2,Math.round(Math.max(26+did('cred')*22,worth()*(.3+.07*did('cred')))*PESO*(ERA.DUE?.55:1)/p)));S.co={g:b.g,n,a:p*n*1.06,d:Math.round(far(S.city,b.c)*1.15+[22,8,6][lv()]),big:did('cred')>=2}}
function takeCred(){const o=S.co;if(!o)return;const n=Math.min(o.n,Math.floor(space()/GOODS[o.g].w));if(n<1)return;const a=o.a*n/o.n,x=S.cargo[o.g]||(S.cargo[o.g]={q:0,cost:0});x.q+=n;x.cost+=a;S.crd={a,by:S.day+o.d,t:S.trips,c:S.city};S.co=null;learn('cred');return n}
function payCred(){const c=S.crd;if(!c||S.trips<=c.t||!cover(loc(c.a)))return;S.purse[cur()]=Math.max(0,have()-loc(c.a));S.crd=null;kUp('cred');return c.a}
/* ---- bank loans: useful, but the bank may want it back early ---- */
const markLoan=()=>mech().boom&&!S.slip&&CUR.mark,bkOwe=()=>{const b=S.bk;if(!b)return 0;return b.m?b.a*Math.max(.02,(1+(S.fx.mark||0))/b.f):b.a*(1+.025*(S.day-b.d)/30)};
const bkSize=()=>Math.max(30*PESO,worth()*PESO*.7);
function bankBorrow(){if(S.bk)return;const a=bkSize();S.bk={a,d:S.day,t:S.trips,m:markLoan()?1:0,f:1+(S.fx.mark||0)};S.purse[cur()]=have()+loc(a);learn('loan');return a}
function bankPay(){const b=S.bk,a=bkOwe();if(!b||S.trips<=b.t||!cover(loc(a)))return;S.purse[cur()]=Math.max(0,have()-loc(a));acct('inv',b.a-a);S.bk=null;kUp('loan');return a}
function bankSeize(){let a=bkOwe();const w=worth()*PESO;let got=Math.min(coins()*.9,a);takeG(got);a-=got;for(const g of Object.keys(S.cargo).sort((x,y)=>S.cargo[y].cost-S.cargo[x].cost)){if(a<=0)break;const u=mid(S.city,g)*.5,n=Math.min(S.cargo[g].q,Math.ceil(a/u));dropCargo(g,n);a-=n*u}if(a>0)S.debt+=a/PESO;S.bk=null;const l=w-worth()*PESO;acct('loss',-l);ouch(l,'bank');return l}
/* ---- shares on credit ---- */
const mgEq=()=>S.stk?S.stk*stockP()-(S.mg||0):0;
function buyMargin(){const p=stockP(),f=all_()*.5,q=Math.floor(f*3/p);if(q<1||S.mg)return;const own=q*p/3;if(!spend(own))return;S.stk=(S.stk||0)+q;S.stkc=(S.stkc||0)+q*p;S.stkb=(S.stkb||0)+own;S.mg=q*p-own;learn('credit');return q}
function marginCheck(){if(!S.mg||!S.stk||S.stk*stockP()>S.mg*1.12)return;const e=mgEq(),l=(S.stkc||0)-S.mg;if(e>0)gift(e/PESO);else S.debt+=-e/PESO;S.stk=0;S.stkc=0;S.mg=0;S.stkv0=0;S.stkb=0;acct('loss',-Math.max(0,l-Math.max(e,0)));ouch(l-e,'margin');return{l:l-e,e}}
/* ---- bills in foreign money: the rate moves before you are paid; one lock at a time ---- */
const hedgeCur=()=>Object.keys(CUR).filter(c=>c!=HARD&&CUR[c].t>=.75),fxv=c=>curV(c)*(1+(S.fx[c]||0));
function hedgeOffers(){S.io=[];if(!has('hedge'))return;for(const c of shuf(hedgeCur()).slice(0,2)){const cost=Math.max(24,worth()*(rk()==5?.62:.34))*PESO*(.85+rnd()*.3);S.io.push({c,n:cost*(rk()==6?1.08:1.13)/fxv(c),cost,d:Math.round(20+rnd()*28)})}}
const lockFee=v=>.045*v.n*fxv(v.c);
function takeBill(i){const o=S.io[i];if(!o||S.iv.length>2||!spend(o.cost))return;S.io.splice(i,1);S.iv.push({c:o.c,n:o.n,cost:o.cost,by:S.day+o.d,f:fxv(o.c)});learn('hedge');return o}
function lockBill(i){const v=S.iv[i];if(!v||v.k||S.iv.some(x=>x.k))return;const f=lockFee(v);if(!spend(f))return;v.k=fxv(v.c);v.cost+=f;return f}
/* ---- building a phone: four parts, one booked line ---- */
const PARTS=[['chips','hsinchu'],['screens','busan'],['batteries','shenzhen'],['apps','bengaluru']],LINE='shenzhen';
const chOn=()=>has('chain')&&CITY[LINE]&&GOODS.chips;
function bookLine(){if(S.ch)return;const u=PARTS.reduce((a,[g])=>a+GOODS[g].b,0),n=clamp(Math.round(Math.max(60,worth())*PESO*.55/u),1,14);S.ch={n,by:S.day+[80,58,50][lv()],p:{}};learn('chain');return S.ch}
const partCost=(g,m)=>S.ch.n*GOODS[g].b*(m=='here'?.72:m=='air'?1.05:1.0);
/* here = by sea from the maker; air = from the maker, fast and dear; agent = from anywhere, someone else picks the ship */
function orderPart(g,m){if(!S.ch||S.ch.p[g])return;const c=PARTS.find(p=>p[0]==g)[1],a=partCost(g,m);if(!spend(a))return;const d=c==LINE?1:far(c,LINE)*1.1,by=S.day+Math.round(m=='air'?3:m=='here'?d+2:d+8),late=m!='air'&&c!=LINE&&rnd()<[.12,.25,.32][lv()]*(m=='agent'?1.7:1)?Math.round(8+rnd()*14):0;S.ch.p[g]={by,late,m,a};return a}
function chainTurn(m){const h=S.ch;if(!h)return;for(const g in h.p){const p=h.p[g];if(p.late&&S.day>=p.by){p.by+=p.late;p.late=0;m.push({k:'chlate',g,n:p.by-S.day})}}
 const all=PARTS.every(([g])=>h.p[g]),end=all?Math.max(...PARTS.map(([g])=>h.p[g].by+h.p[g].late)):1e9,cost=Object.values(h.p).reduce((a,p)=>a+p.a,0);
 if(all&&end<=h.by&&S.day>=end){const v=h.n*PARTS.reduce((a,[g])=>a+GOODS[g].b,0)*1.24;S.ch=null;gift(v/PESO);acct('inv',v-cost);kUp('chain');m.push({k:'chok',n:v/PESO,q:h.n})}
 else if(S.day>h.by){const v=cost*.55;S.ch=null;gift(v/PESO);acct('inv',v-cost);ouch(cost-v,'line');m.push({k:'chbad',n:(cost-v)/PESO,q:h.n})}}
/* everything still out in the world, so the accounts stay honest */
const agesW=()=>!S||!S.nv?0:-(S.crd?.a||0)-bkOwe()-(S.mg||0)+(S.vn||[]).reduce((a,v)=>a+v.cost,0)+(S.iv||[]).reduce((a,v)=>a+v.cost,0)+(S.ch?Object.values(S.ch.p).reduce((a,p)=>a+p.a,0):0);
/* the rival after the same pages */
function raceTurn(m){if(!S.nv||rk()<3||S.gd)return;const r=S.race;if(r&&(S.got.includes(r.c)||!S.pages.includes(r.c)))S.race=null;else if(r&&S.day>r.by&&S.city!=r.c){const f=CK.filter(c=>!S.pages.includes(c)&&c!=S.city&&c!=r.c&&!S.got.includes(c)&&!S.friend[c]),to=f.length&&f.sort((a,b)=>far(S.city,a)-far(S.city,b))[Math.floor(rnd()*Math.min(4,f.length))];S.race=null;if(to){S.pages[S.pages.indexOf(r.c)]=to;S.hint=S.hint.map(h=>h==r.c?to:h);m.push({k:'race',c:r.c,to})}}
 if(!S.race){const c=S.hint.find(c=>!S.got.includes(c)&&S.pages.includes(c)&&c!=S.city);if(c)S.race={c,by:Math.round(S.day+far(S.city,c)*1.5+[60,22,14][lv()])}}}
/* what happened while you were on the road */
function agesTurn(d){const m=[];if(!S.nv)return m;S.vn??=[];S.iv??=[];S.fh??={};
 S.vn=S.vn.filter(v=>{if(v.by>S.day)return true;const p=S.pt[v.p],T=PT[p.t],val=v.n*mid(v.c,v.g)*.92*Math.exp(-K*v.n/2),bad=rnd()<T.cheat*[.6,1,1.15][lv()],pay=bad?v.cost*(.58+rnd()*.2):Math.max(v.cost*.8,v.cost+(val-v.cost)*T.share);gift(pay/PESO);acct('inv',pay-v.cost);p.ok.push(bad?0:1);if(!bad)kUp('part');else ouch(v.cost-pay,'partner');m.push({k:bad?'vnbad':'vnok',p:v.p,g:v.g,c:v.c,n:pay/PESO,l:(pay-v.cost)/PESO});return false});
 if(S.crd&&S.day>S.crd.by){const a=S.crd.a*1.15,got=Math.min(coins()*.7,a);takeG(got);if(a-got>1)S.debt+=(a-got)/PESO;S.crd=null;kDn('cred',2);S.cban=1;ouch(got,'name');m.push({k:'crlate',n:a/PESO})}
 if(S.mg){const r=marginCheck();if(r)m.push({k:'mcall',n:r.l/PESO})}
 S.iv=S.iv.filter(v=>{if(v.by>S.day)return true;const val=v.n*(v.k||fxv(v.c)),p=val-v.cost;gift(val/PESO);acct('fx',p);if(p>0)kUp('hedge');else ouch(-p,'rate');m.push({k:p>0?'ivok':'ivbad',c:v.c,n:Math.abs(p)/PESO});return false});
 chainTurn(m);raceTurn(m);
 if(S.bk&&!S.bk.call&&S.trips>S.bk.t+1&&rnd()<(S.crashed?.55:[.24,.36,.42][lv()])){S.bk.call=1;m.push({k:'bkcall',n:bkOwe()/PESO})}
 if(mech().boom&&S.slip&&!S.crashed){const l=S.crashAt-S.day;S.sg??=0;if(l<34&&S.sg<1){S.sg=1;m.push({k:'sg1'})}else if(l<20&&S.sg<2){S.sg=2;m.push({k:'sg2'})}else if(l<11&&S.sg<3){S.sg=3;m.push({k:'sg3'})}}
 for(const c of Object.keys(CUR))if(c!=HARD){(S.fh[c]??=[]).push(+(1+(S.fx[c]||0)).toFixed(3));S.fh[c]=S.fh[c].slice(-6)}
 return m}
/* money markets move harder once currencies float */
function agesPass(d){if(!has('hedge'))return;S.dr??={};for(const c in CUR)if(c!=HARD){if(S.dr[c]==null||rnd()<d/90)S.dr[c]=(rnd()-.5)*.012;S.fx[c]=clamp((S.fx[c]||0)+S.dr[c]*d+(rnd()-.5)*.38*Math.sqrt(d/20)*(rk()==6?.7:1),-.36,.36)}}
function agesArrive(){if(!S.nv)return;S.vn??=[];S.iv??=[];partOffers();credOffer();hedgeOffers()}
/* tasks that take the place of quizzes */
function taskKind(){const w=Object.keys(S.cargo).filter(g=>C().want.includes(g)&&S.cargo[g].q>rsv(g));let h=0;for(const c of S.city)h=h*31+c.charCodeAt(0)>>>0;const o=['torn','coins','stall'];if(!Object.keys(S.friend).length)return'torn';if(w.length&&S.lt!='bring'&&h%3!=1)return'bring';let k=o[(h+rk()+S.vis)%3];if(k==S.lt)k=o[(o.indexOf(k)+1)%3];return k}
const HARDER=()=>Math.min(6,rk()+(lv()-1));
