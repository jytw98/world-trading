/* ---------- One new trading problem per age. Each is needed to finish, each can go wrong, and all of them stay. ---------- */
const KINDS=['gap','part','cred','fwd','loan','hedge','chain','salv','sea'];
/* what the Clockmaker asks for besides pages, debt and fare: [easy, standard, advanced] */
const ASK=[{},{part:[2,3,4]},{cred:[2,4,5]},{fwd:[2,3,4],cred:[0,1,1]},{loan:[1,2,3],fwd:[0,1,1]},{hedge:[2,4,5],loan:[0,1,1],fwd:[1,2,2]},{chain:[1,2,2],hedge:[0,1,1],fwd:[0,1,1]},{sea:[3,4,5],salv:[1,2,2]}];
const rkOf=y=>y==FUT?7:ORDER.indexOf(y||1600),/* a journey keeps the place it had when it began */rk=()=>S&&S.nv?S.ord??rkOf(S.era):0,EASE=()=>[.5,1,1.25][lv()],has=k=>S&&S.nv&&(S.era==FUT?['part','fwd','salv','sea'].includes(k):k!='sea')&&(k=='sea'||rk()>=KINDS.indexOf(k))&&k!='gap';
const needs=()=>{const o={};if(S&&S.nv)for(const[k,v]of Object.entries(ASK[rk()]))if(v[lv()])o[k]=v[lv()];return o},did=k=>S.k?.[k]||0,met=k=>did(k)>=(needs()[k]||0),spDone=()=>Object.keys(needs()).every(met);
const RAMP={fare:[1,1.15,1.2,1.35,1.7,1.7,1.8,2.1],road:[.7,.65,1.05,1.15,1.65,1.75,1.8,1.6]};
const kUp=k=>{S.k??={};S.k[k]=(S.k[k]||0)+1},kDn=(k,n)=>{S.k??={};S.k[k]=Math.max(0,(S.k[k]||0)-n)};
/* a setback counts as serious when one blow costs a sixth of all you have, or when you fail to keep a bargain */
const PROMISE=['name','contract','bank','margin','line'];
const ouch=(g,k)=>{const w=Math.max(20*PESO,netW()+g);S.hits??=[];if(g>w*.16||PROMISE.includes(k))S.hits.push(k)};
const topCargo=()=>Object.keys(S.cargo).filter(g=>S.cargo[g].q>rsv(g)).sort((a,b)=>S.cargo[b].cost/S.cargo[b].q*(S.cargo[b].q-rsv(b))-S.cargo[a].cost/S.cargo[a].q*(S.cargo[a].q-rsv(a)))[0];
const dropCargo=(g,n)=>{const x=S.cargo[g],c=x.cost*n/x.q;x.q-=n;x.cost-=c;if(x.q<=0)delete S.cargo[g];return c};
/* ---- partners: three faces. Who is honest is dealt afresh each time, and only the results tell you. ---- */
const PT={true_:{cheat:.04,slow:1.1,share:.6},slow:{cheat:.04,slow:2.1,share:.7},charm:{cheat:.32,slow:.8,share:.85}};
function partInit(){S.pt=shuf(['true_','slow','charm']).map(t=>({t,ok:[],off:null}));S.vn=[]}
function partOffers(){if(!has('part'))return;if(!S.pt)partInit();S.pt.forEach(p=>{if(S.vn.some(v=>v.p==S.pt.indexOf(p)))return;const q=CK.filter(c=>c!=S.city&&!sick(c)).sort((a,b)=>far(S.city,a)-far(S.city,b)),nr=q.filter(c=>far(S.city,c)<=(ERA.DUE?34:90));/* a far-off town still has its nearest neighbours */const c=pick(nr.length?nr:q.slice(0,2));p.off=c?{c}:null})}
const partLot=()=>{const g=topCargo();if(!g)return null;const q=S.cargo[g].q-rsv(g);return q<1?null:{g,n:Math.ceil(q*.3)}};
function sendPart(i){const p=S.pt[i],l=partLot();if(!p?.off||!l||S.vn.some(v=>v.p==i))return;const c=dropCargo(l.g,l.n);S.vn.push({p:i,g:l.g,n:l.n,c:p.off.c,cost:c,by:Math.round(S.day+far(S.city,p.off.c)*PT[p.t].slow*(tuOn('part')?.9:1.5)+4),...tuTag('part')});learn('part');return S.vn[S.vn.length-1]}
/* ---- credit: goods now, coins later. A good name opens bigger loads. ---- */
function credOffer(){S.co=null;if(!has('cred')||S.crd||S.cban)return;let b=null;for(const g of C().make){const f=bestFor(g),e=(f.v-mid(S.city,g))/GOODS[g].w;if(!b||e>b.e)b={g,c:f.c,e}}if(!b)return;const p=mid(S.city,b.g),n=Math.min(room(),Math.max(2,Math.round(Math.max(26+did('cred')*22,worth()*(.3+.07*did('cred')))*PESO*(ERA.DUE?.55:1)/p)));S.co={g:b.g,to:b.c,n,a:p*n*1.06,d:Math.round(far(S.city,b.c)*1.15+[22,8,6][lv()]),big:did('cred')>=2}}
function takeCred(){const o=S.co;if(!o)return;const n=Math.min(o.n,Math.floor(space()/GOODS[o.g].w));if(n<1)return;const a=o.a*n/o.n,x=S.cargo[o.g]||(S.cargo[o.g]={q:0,cost:0});x.q+=n;x.cost+=a;S.crd={a,by:S.day+o.d,t:S.trips,c:S.city,g:o.g,to:o.to,...tuTag('cred')};S.co=null;learn('cred');return n}
function payCred(){const c=S.crd;if(!c||S.trips<=c.t||!cover(loc(c.a)))return;S.purse[cur()]=Math.max(0,have()-loc(c.a));S.crd=null;kUp('cred');return c.a}
/* ---- bank loans: useful, but the bank may want it back early ---- */
const markLoan=()=>mech().boom&&!S.slip&&CUR.mark,bkOwe=()=>{const b=S.bk;if(!b)return 0;if(b.tu)return Math.min(b.a,b.m?b.a*Math.max(.02,(1+(S.fx.mark||0))/b.f):b.a);return b.m?b.a*Math.max(.02,(1+(S.fx.mark||0))/b.f):b.a*(1+.025*(S.day-b.d)/30)};
const bkSize=()=>Math.max(30*PESO,worth()*PESO*.7);
function bankBorrow(){if(S.bk)return;const a=bkSize()*(tuOn('loan')?.4:1);S.bk={a,d:S.day,t:S.trips,m:markLoan()?1:0,f:1+(S.fx.mark||0),...tuTag('loan')};S.purse[cur()]=have()+loc(a);learn('loan');return a}
function bankPay(){const b=S.bk,a=bkOwe();if(!b||S.trips<=b.t||!cover(loc(a)))return;S.purse[cur()]=Math.max(0,have()-loc(a));acct('inv',b.a-a);S.bk=null;kUp('loan');return a}
function bankSeize(){let a=bkOwe();const w=worth()*PESO;let got=Math.min(coins()*.9,a);takeG(got);a-=got;for(const g of Object.keys(S.cargo).sort((x,y)=>S.cargo[y].cost-S.cargo[x].cost)){if(a<=0)break;const u=mid(S.city,g)*.5,n=Math.min(S.cargo[g].q,Math.ceil(a/u));dropCargo(g,n);a-=n*u}if(a>0)S.debt+=a/PESO;S.bk=null;const l=w-worth()*PESO;acct('loss',-l);ouch(l,'bank');return l}
/* ---- shares on credit ---- */
const mgEq=()=>S.stk?S.stk*stockP()-(S.mg||0):0;
function buyMargin(){const p=stockP(),f=all_()*.5,q=Math.floor(f*3/p);if(q<1||S.mg)return;const own=q*p/3;if(!spend(own))return;S.stk=(S.stk||0)+q;S.stkc=(S.stkc||0)+q*p;S.stkb=(S.stkb||0)+own;S.mg=q*p-own;learn('credit');return q}
function marginCheck(){if(!S.mg||!S.stk||S.stk*stockP()>S.mg*1.12)return;const e=mgEq(),l=(S.stkc||0)-S.mg;if(e>0)gift(e/PESO);else S.debt+=-e/PESO;S.stk=0;S.stkc=0;S.mg=0;S.stkv0=0;S.stkb=0;acct('loss',-Math.max(0,l-Math.max(e,0)));ouch(l-e,'margin');return{l:l-e,e}}
/* ---- bills in foreign money: the rate moves before you are paid; one lock at a time ---- */
const hedgeCur=()=>Object.keys(CUR).filter(c=>c!=HARD&&CUR[c].t>=.75),fxv=c=>curV(c)*(1+(S.fx[c]||0));
function hedgeOffers(){S.io=[];if(!has('hedge'))return;for(const c of shuf(hedgeCur()).slice(0,2)){const cost=Math.max(24,worth()*(rk()==5?.62:.34))*PESO*(.85+rnd()*.3);S.io.push({c,n:cost*(rk()>5?1.08:1.13)/fxv(c),cost,d:Math.round(20+rnd()*28)})}}
const lockFee=v=>.045*v.n*fxv(v.c);
function takeBill(i){const o=S.io[i];if(!o||S.iv.length>2||!spend(o.cost))return;S.io.splice(i,1);S.iv.push({c:o.c,n:o.n,cost:o.cost,by:S.day+o.d,f:fxv(o.c),...tuTag('hedge')});learn('hedge');return o}
function lockBill(i){const v=S.iv[i];if(!v||v.k||S.iv.some(x=>x.k))return;const f=lockFee(v);if(!spend(f))return;v.k=fxv(v.c);v.cost+=f;return f}
/* ---- building a phone: four parts, one booked line ---- */
const PARTS=[['chips','hsinchu'],['screens','busan'],['batteries','shenzhen'],['apps','bengaluru']],LINE='shenzhen';
const chOn=()=>has('chain')&&CITY[LINE]&&GOODS.chips;
function bookLine(){if(S.ch)return;const u=PARTS.reduce((a,[g])=>a+GOODS[g].b,0),n=tuOn('chain')?1:clamp(Math.round(Math.max(60,worth())*PESO*.55/u),1,14);S.ch={n,by:S.day+[80,58,50][lv()]+(tuOn('chain')?40:0),p:{},...tuTag('chain')};learn('chain');return S.ch}
/* the practice batch is half a case, so a beginner can afford it */const chSize=h=>h.n*(h.tu?.5:1);
const partCost=(g,m)=>chSize(S.ch)*GOODS[g].b*(m=='here'?.72:m=='air'?1.05:1.0);
const partDays=(g,m)=>{const c=PARTS.find(p=>p[0]==g)[1],d=c==LINE?1:far(c,LINE)*1.1;return Math.round(m=='air'?3:m=='here'?d+2:d+8)};
/* here = by sea from the maker; air = from the maker, fast and dear; agent = from anywhere, someone else picks the ship */
function orderPart(g,m){if(!S.ch||S.ch.p[g])return;const c=PARTS.find(p=>p[0]==g)[1],a=partCost(g,m);if(!spend(a))return;const by=S.day+partDays(g,m),late=!S.ch.tu&&m!='air'&&c!=LINE&&rnd()<[.12,.25,.32][lv()]*(m=='agent'?1.7:1)?Math.round(8+rnd()*14):0;S.ch.p[g]={by,late,m,a};return a}
function chainTurn(m){const h=S.ch;if(!h)return;for(const g in h.p){const p=h.p[g];if(p.late&&S.day>=p.by){p.by+=p.late;p.late=0;m.push({k:'chlate',g,n:p.by-S.day})}}
 const all=PARTS.every(([g])=>h.p[g]),end=all?Math.max(...PARTS.map(([g])=>h.p[g].by+h.p[g].late)):1e9,cost=Object.values(h.p).reduce((a,p)=>a+p.a,0);
 if(all&&end<=h.by&&S.day>=end){const v=chSize(h)*PARTS.reduce((a,[g])=>a+GOODS[g].b,0)*1.24;S.ch=null;gift(v/PESO);acct('inv',v-cost);kUp('chain');m.push({k:'chok',n:v/PESO,q:chSize(h)})}
 else if(S.day>h.by&&h.tu){S.ch=null;gift(cost/PESO);tuBad()}else if(S.day>h.by){const v=cost*.55;S.ch=null;gift(v/PESO);acct('inv',v-cost);ouch(cost-v,'line');m.push({k:'chbad',n:(cost-v)/PESO,q:h.n})}}
/* ---- taking old things apart: no new metal is dug, so it all comes out of what people threw away ---- */
const LOTS={phones:{n:['Old phones','舊手機'],i:['phone','#6a7488'],o:[['antique',.4],['rgold',.3],['rcopper',.3]]},cells:{n:['Old car batteries','舊車電池'],i:['can','#5a8a6a'],o:[['rlithium',.45],['rcobalt',.35],['rcopper',.2]]},mills:{n:['Old wind turbines','舊風力發電機'],i:['gear','#a8b8c8'],o:[['magnet',.55],['rcopper',.45]]},servers:{n:['Old servers','舊伺服器'],i:['chip','#3a5a7a'],o:[['antique',.35],['rgold',.3],['rcopper',.35]]}};
function salvOffers(){S.so=[];if(!has('salv')||!GOODS.rcopper)return;/* the city that once bought the most has the most to sell again */const la=S.city==(fut()?'havana':'losangeles');for(const k of shuf(Object.keys(LOTS)).slice(0,la?3:2))S.so.push({k,cost:Math.max(26,worth()*(S.so.length?.42:.26))*PESO*(.85+rnd()*.3),q:.7+rnd()*.55+(la?.12:0)})}
/* what comes out: careful work keeps everything, fast work loses the small, dear bits */
const lotOut=(o,m,q=o.q)=>LOTS[o.k].o.map(([g,s])=>[g,Math.round(o.cost*q*1.22*s*(m=='care'?1:g=='rcopper'?1.15:.72)/GOODS[g].b)]).filter(x=>x[1]>0),lotVal=l=>l.reduce((a,[g,n])=>a+n*GOODS[g].b,0),peekFee=o=>o.cost*.05,careDays=()=>tuOn('salv')?7:14;
function peekLot(i){const o=S.so[i];if(!o||o.s||!spend(peekFee(o)))return;o.s=1;return o}
function takeLot(i){const o=S.so[i];if(!o||S.sv||!spend(o.cost))return;S.so.splice(i,1);S.sv={...o,...tuTag('salv')};learn('salv');return S.sv}
/* materials go into the bag; what doesn’t fit is sold on the spot for a little less */
function giveLot(v,m){const l=lotOut(v,m),t=lotVal(l),sum=Math.max(1,t);let left=0;for(const[g,n]of l){const k=clamp(Math.floor(space()/GOODS[g].w),0,n),c=v.cost*n*GOODS[g].b/sum;if(k){const x=S.cargo[g]||(S.cargo[g]={q:0,cost:0});x.q+=k;x.cost+=c*k/n}if(k<n){const r=(n-k)*GOODS[g].b*.9;left+=r;gift(r/PESO);acct('inv',r-c*(n-k)/n)}}const ok=t>=v.cost;if(ok)kUp('salv');else if(v.tu)tuBad();else ouch(v.cost-t,'lot');S.sv=null;return{ok,ls:l,left,wv:t,pd:v.cost}}
function cutLot(m){const v=S.sv;if(!v||v.m)return;if(m=='care'){v.m=m;v.by=Math.round(S.day+careDays());return{wait:v.by}}if(fut()&&!v.tu)S.sulk=4;return giveLot(v,m)}
function salvTurn(m){const v=S.sv;if(!v||!v.m||S.day<v.by)return;m.push({k:'svok',...giveLot(v,'care')})}
/* everything still out in the world, so the accounts stay honest */
const agesW=()=>!S||!S.nv?0:-(S.crd?.a||0)-bkOwe()-(S.mg||0)+(S.vn||[]).reduce((a,v)=>a+v.cost,0)+(S.iv||[]).reduce((a,v)=>a+v.cost,0)+(S.sv?.cost||0)+(S.ch?Object.values(S.ch.p).reduce((a,p)=>a+p.a,0):0);
/* the rival after the same pages */
function raceTurn(m){if(!S.nv||rk()<3||S.gd)return;const r=S.race;if(r&&(S.got.includes(r.c)||!S.pages.includes(r.c)))S.race=null;else if(r&&S.day>r.by&&S.city!=r.c){const f=CK.filter(c=>!S.pages.includes(c)&&c!=S.city&&c!=r.c&&!S.got.includes(c)&&!S.friend[c]),to=f.length&&f.sort((a,b)=>far(S.city,a)-far(S.city,b))[Math.floor(rnd()*Math.min(4,f.length))];S.race=null;if(to){S.pages[S.pages.indexOf(r.c)]=to;S.hint=S.hint.map(h=>h==r.c?to:h);m.push({k:'race',c:r.c,to})}}
 if(!S.race){const c=S.hint.find(c=>!S.got.includes(c)&&S.pages.includes(c)&&c!=S.city);if(c)S.race={c,by:Math.round(S.day+far(S.city,c)*1.5+[60,22,14][lv()])}}}
/* what happened while you were on the road */
function agesTurn(d){const m=[];if(!S.nv)return m;S.vn??=[];S.iv??=[];S.fh??={};
 S.vn=S.vn.filter(v=>{if(v.by>S.day)return true;const p=S.pt[v.p],T=PT[p.t],val=v.n*mid(v.c,v.g)*.92*Math.exp(-K*v.n/2),bad=!v.tu&&rnd()<T.cheat*[.6,1,1.15][lv()],pay=v.tu?Math.max(v.cost*1.08,v.cost+(val-v.cost)*T.share):bad?v.cost*(.58+rnd()*.2):Math.max(v.cost*.8,v.cost+(val-v.cost)*T.share);gift(pay/PESO);acct('inv',pay-v.cost);p.ok.push(bad?0:1);if(!bad)kUp('part');else ouch(v.cost-pay,'partner');m.push({k:bad?'vnbad':'vnok',p:v.p,g:v.g,c:v.c,n:pay/PESO,l:(pay-v.cost)/PESO});return false});
 if(S.crd&&S.crd.tu&&S.day>S.crd.by){S.crd=null;tuBad()}
 if(S.crd&&S.day>S.crd.by){const a=S.crd.a*1.15,got=Math.min(coins()*.7,a);takeG(got);if(a-got>1)S.debt+=(a-got)/PESO;S.crd=null;kDn('cred',2);S.cban=1;ouch(got,'name');m.push({k:'crlate',n:a/PESO})}
 if(S.mg){const r=marginCheck();if(r)m.push({k:'mcall',n:r.l/PESO})}
 S.iv=S.iv.filter(v=>{if(v.by>S.day)return true;const val=Math.max(v.n*(v.k||fxv(v.c)),v.tu?v.cost*1.01:0),p=val-v.cost;gift(val/PESO);acct('fx',p);if(p>0)kUp('hedge');else ouch(-p,'rate');m.push({k:p>0?'ivok':'ivbad',c:v.c,n:Math.abs(p)/PESO});return false});
 chainTurn(m);salvTurn(m);raceTurn(m);
 if(S.bk&&!S.bk.tu&&!S.bk.call&&S.trips>S.bk.t+1&&rnd()<(S.crashed?.55:[.24,.36,.42][lv()])){S.bk.call=1;m.push({k:'bkcall',n:bkOwe()/PESO})}
 if(mech().boom&&S.slip&&!S.crashed){const l=S.crashAt-S.day;S.sg??=0;if(l<34&&S.sg<1){S.sg=1;m.push({k:'sg1'})}else if(l<20&&S.sg<2){S.sg=2;m.push({k:'sg2'})}else if(l<11&&S.sg<3){S.sg=3;m.push({k:'sg3'})}}
 for(const c of Object.keys(CUR))if(c!=HARD){(S.fh[c]??=[]).push(+(1+(S.fx[c]||0)).toFixed(3));S.fh[c]=S.fh[c].slice(-6)}
 return m}
/* money markets move harder once currencies float */
function agesPass(d){if(!has('hedge'))return;S.dr??={};for(const c in CUR)if(c!=HARD){if(S.dr[c]==null||rnd()<d/90)S.dr[c]=(rnd()-.5)*.012;S.fx[c]=clamp((S.fx[c]||0)+S.dr[c]*d+(rnd()-.5)*.38*Math.sqrt(d/20)*(rk()>5?.7:1),-.36,.36)}}
function agesArrive(){if(!S.nv)return;S.vn??=[];S.iv??=[];partOffers();credOffer();hedgeOffers();salvOffers();futArrive();tuOffer()}
/* ---- a guided first try. The first deal of each kind in an age is small, and Pepper covers it if it fails. ---- */
const TUK=['part','cred','fwd','loan','hedge','chain','salv'],tuOn=k=>S.tut&&S.tut.k==k&&S.tut.safe,tuTag=k=>{if(!S.tut||S.tut.k!=k)return{};S.tut.x=1;return S.tut.safe?{tu:1}:{}},tuBad=()=>{if(S.tut)S.tut.bad=1};
const tuBusy=k=>({part:()=>S.vn.length>0,cred:()=>!!S.crd,fwd:()=>S.fw.length>0,loan:()=>!!S.bk,hedge:()=>S.iv.length>0,chain:()=>!!S.ch,salv:()=>!!S.sv})[k]();
function tuStart(k){S.vn??=[];S.iv??=[];S.tut={k,safe:!S.tud?.[k]&&!tuBusy(k)?1:0,x:tuBusy(k)?1:0};tuOffer()}
/* put a deal on the table that a beginner can finish from here */
function tuOffer(){const u=S.tut;if(!u||u.x||!u.safe)return;
 if(u.k=='cred'){S.cban=0;S.co=null;credOffer();if(S.co){const o=S.co,p=o.a/o.n;o.n=Math.min(o.n,3);o.a=p*o.n;o.d+=30}}
 if(u.k=='part'&&!S.pt?.some(p=>p.off))partOffers();
 if(u.k=='salv'&&!S.so?.some(o=>o.tu)){const c=Math.min(Math.max(20*SC,worth()*.14)*PESO,all_()*.55);if(c>500)S.so=[{k:'mills',cost:c,q:1.12,s:1,tu:1},...(S.so||[]).slice(0,1)]}
 if(u.k=='hedge'){if(!S.io?.length)hedgeOffers();const o=S.io?.sort((a,b)=>a.cost-b.cost)[0];if(o&&!o.tu){const f=Math.min(Math.max(20*SC,worth()*.12)*PESO,all_()*.5)/o.cost;if(f<1){o.cost*=f;o.n*=f}o.d=Math.min(o.d,18);o.tu=1}}
 if(u.k=='fwd'&&!S.fo.some(o=>o.tu)){let b=null;for(const g of C().make)for(const r of roads()){if(sick(r.to)||CITY[r.to].make.includes(g))continue;const v=mid(r.to,g)/mid(S.city,g);if(!b||v>b.v)b={v,g,r}}if(b){const g=b.g,n=clamp(Math.min(3,Math.floor(coins()*.4/mid(S.city,g)),Math.floor(space()/GOODS[g].w)),1,3);S.fo.unshift({c:b.r.to,g,n,p:Math.max(mid(b.r.to,g)*1.05,mid(S.city,g)*1.3),by:Math.round(S.day+b.r.days*3+40),tu:1});S.fo=S.fo.slice(0,3)}}}
/* what to do now: words, whom to see, which button, which goods, which city */
function tuStep(){const u=S&&S.tut;if(!u)return null;const k=u.k,ex=(t,b,o)=>({t,n:'ex',b,o}),need=t=>({t,n:Object.keys(S.cargo).length?'market':'inn'});
 if(k=='part')return u.x?null:!partLot()?{t:'part0',n:'market'}:ex('part1','[data-a=vsend]');
 if(k=='cred'){const c=S.crd,g=c?c.g:S.co?.g;if(!u.x)return S.co&&space()<GOODS[g].w?{t:'full',n:'market'}:ex('cred1','[data-a=crtake]');if(!c)return null;/* a load taken before this version has no goods noted */if(!c.g||!c.to)return S.trips>c.t&&all_()>=c.a?ex('cred3','[data-a=crpay]'):null;const have_=S.cargo[g]?.q>rsv(g);
  if(S.trips<=c.t||have_&&S.city!=c.to&&c.c==S.city)return{t:'go',n:'travel',c:c.to,o:{g,c:c.to}};if(have_&&!forSale().includes(g))return{t:'sell',n:'market',g,o:{g}};return all_()>=c.a?ex('cred3','[data-a=crpay]'):{t:'poor',n:Object.keys(S.cargo).length?'market':'inn'}}
 if(k=='fwd'){const o=S.fw.find(o=>o.tu)||(u.x?S.fw[0]:0);if(!u.x)return ex('fwd1','[data-a=sfw]');if(!o)return null;const q=S.cargo[o.g]?.q||0,z={n:o.n,g:o.g,c:o.c};return q<o.n?forSale().includes(o.g)?{t:'fwd2',n:'market',g:o.g,o:{...z,n:o.n-q}}:{t:'fwd3',n:'travel',o:z}:S.city!=o.c?{t:'fwd3',n:'travel',c:o.c,o:z}:ex('fwd4','[data-a=dfw]:not([disabled])')}
 if(k=='loan'){const b=S.bk;if(!u.x)return ex('loan1','[data-a=bborrow]');if(!b||S.trips<=b.t)return null;return all_()>=bkOwe()?ex('loan3','[data-a=bpay]'):null}
 if(k=='hedge'){const i=S.iv.findIndex(v=>v.tu);if(!u.x)return!S.io?.length||all_()<S.io[0].cost?null:ex('hedge1','[data-a=htake]');const v=S.iv[i<0?0:i];return!v||S.iv.some(v=>v.k)||all_()<lockFee(v)?null:ex('hedge2',`[data-a=hlock][data-v="${Math.max(0,i)}"]`)}
 if(k=='chain'){const h=S.ch;/* wait until all four parts can be paid for */if(!u.x)return u.safe&&all_()<PARTS.reduce((a,[g])=>a+GOODS[g].b,0)*.52?null:ex('chain1','[data-a=chbook]');if(!h)return null;const p=PARTS.find(([g])=>!h.p[g]);if(!p)return null;const m=p[1]==S.city?'here':'agent';return all_()<partCost(p[0],m)?Object.keys(S.cargo).length?{t:'poor',n:'market'}:null:ex('chain2',`[data-a=chord][data-v="${p[0]}|${m}"]`,{g:p[0]})}
 if(k=='salv'){const v=S.sv;if(!u.x)return S.so?.[0]?.tu&&all_()>=S.so[0].cost?ex('salv1','[data-a=svtake]'):null;return v&&!v.m?ex('salv2','[data-a=svcut][data-v=care]'):null}
 return null}
const tuDone=()=>{const u=S.tut;return u&&u.x&&(!tuBusy(u.k)||u.safe&&(u.k=='part'&&!S.vn.some(v=>v.tu)||u.k=='hedge'&&!S.iv.some(v=>v.tu)||u.k=='fwd'&&!S.fw.some(o=>o.tu)))};
/* everything promised for a date, soonest first */
function dues(){const o=[];if(S.crd)o.push({k:'cred',by:S.crd.by});for(const f of S.fw||[])o.push({k:'fwd',by:f.by,c:f.c,g:f.g});if(S.quest&&S.quest.by<S.day+5e3)o.push({k:'quest',by:S.quest.by,c:S.quest.to,g:S.quest.g});if(S.debt>.5&&S.due<9e4)o.push({k:'debt',by:S.due});return o.sort((a,b)=>a.by-b.by)}
/* days to spare if you go to c first */
const slackVia=(d,c,days)=>d.by-(S.day+days+(d.c&&d.c!=c?far(c,d.c):0));
/* tasks that take the place of quizzes */
function taskKind(){const w=Object.keys(S.cargo).filter(g=>C().want.includes(g)&&S.cargo[g].q>rsv(g));let h=0;for(const c of S.city)h=h*31+c.charCodeAt(0)>>>0;const o=['torn','coins','stall'];if(!Object.keys(S.friend).length)return'torn';if(w.length&&S.lt!='bring'&&h%3!=1)return'bring';let k=o[(h+rk()+S.vis)%3];if(k==S.lt)k=o[(o.indexOf(k)+1)%3];return k}
const HARDER=()=>Math.min(6,rk()+(lv()-1));
