/* ---------- Rules of the game: no drawing, no text ---------- */
let ERA=ERAS[1600],{GOODS,CUR,CITY,ROUTES,SHOCK,LESSON,STORY,CAST,STYLE}=ERA;
let PAGES=8,K=.017;const FRIEND=.94,CAPS=[[16,0],[30,1600],[50,5000],[80,12000]];
const PERK={phone:'phone',umbrella:'umbrella',shoe:'shoe',coffee:'coffee',tote:'tote',buds:'buds',cash:'coin'};
const OMEN=['storm','spice','silk','silver','calm'];
let FARE=600,PESO=25.6,HARD='peso',SC=1,LOANS=[[40,.01],[70,.02],[110,.03]],CK=Object.keys(CITY);
// switch every table to another period
function setEra(y){ERA=ERAS[y];if(typeof document!='undefined')document.documentElement.classList.toggle('far',y>2026);({GOODS,CUR,CITY,ROUTES,SHOCK,LESSON,STORY,CAST,STYLE}=ERA);CK=Object.keys(CITY);HARD=ERA.hard||'peso';PESO=ERA.HV||25.6;SC=PESO/25.6;FARE=ERA.FARE||600;LOANS=ERA.LOANS||[[40,.01],[70,.02],[110,.03]];applyLv()}
let S=null,rnd=Math.random;const pick=a=>a[Math.floor(rnd()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),C=()=>CITY[S.city],cur=()=>C().cur;
const roads=(c=S.city)=>ROUTES.filter(r=>r[0]==c||r[1]==c).map(r=>({to:r[0]==c?r[1]:r[0],days:Math.round(r[2]*(S.perk=='shoe'?.85:1)),kind:r[3],r}));
function far(a,b){const d={[a]:0},q=[a];while(q.length){q.sort((x,y)=>d[x]-d[y]);const c=q.shift();if(c==b)return d[c];for(const r of roads(c)){const n=d[c]+r.days;if(d[r.to]==null||n<d[r.to]){d[r.to]=n;q.push(r.to)}}}}
function newGame(name,look,perk,era=1600,legacy=null,level=1,gd=0){S=null;setEra(era);const home=pick(CK);S={v:2,nv:1,k:{},hits:[],vn:[],iv:[],era,legacy,lv:level,ord:rkOf(era),sail:mech().slow||0,fw:[],fo:[],ln:[],sp:[],name,look,perk,omen:pick(OMEN),home,city:home,day:0,seed:Math.floor(rnd()*1e9),purse:{},cargo:{},cap:0,visited:{},friend:{},quiz:{},met:{},drift:{},press:{},fx:{},shocks:[],seen:{},lessons:[],got:[],hint:[],beat:{},quest:null,done:0,trips:0,won:0,mute:0,vis:0};
 applyLv();S.auto=level<2?1:0;let near=pick(roads()).to;S.pages=[near,...shuf(CK.filter(c=>c!=home&&c!=near)).slice(0,PAGES-1)];S.hint=[near];
 for(const c of CK){S.drift[c]={};S.press[c]={};for(const g in GOODS)S.drift[c][g]=(rnd()-.5)*.24}
 if(gd){let b=null;for(const r of roads())for(const g of CITY[home].make){const q=Math.min(Math.floor(16/GOODS[g].w),Math.floor(60*PESO/mid(home,g)/1.12)),v=(mid(r.to,g)*.82-mid(home,g)*1.1)*q-fareG(r);if(CITY[r.to].make.includes(g))continue;if(!b||v/(r.days+20)>b.v)b={v:v/(r.days+20),g,c:r.to}}if(b){const o=S.pages.indexOf(b.c);if(o>0)S.pages[o]=near;S.pages[0]=near=b.c;S.hint=[near];const k=mid(near,b.g)/mid(home,b.g);if(k<2)S.press[near][b.g]=Math.log(2/k);S.g0={g:b.g,c:near}}S.gd=1;S.gs=0}
 Object.assign(S,{debt:era==FUT?0:Math.round((35+rnd()*30)/SC*[.5,1,1.35][level]),rate:level?.01:0,due:level?ERA.DUE||540:99999,how:pick((ERA.HOWS||['vase','note','bet']).filter(h=>level||h!='bet')),eggs:[],names:[],tongue:{},lm:{}});S.purse[cur()]=(3+rnd()*4)*25.6/curV(cur());if(era==FUT){S.giv=0;S.due=99999}if(perk=='cash')gift(20/SC);if(legacy)gift(Math.min(25,legacy.eggs+legacy.names.length));if(!level)gift(15/SC);arrive();if(perk=='phone')for(const c of shuf(CK.filter(c=>c!=home)).slice(0,5))remember(c)}
/* cities whose buyers want to know who made it */
/* the Sun is down at the Pole from late March to late September; journeys start on 1 March */
const polar=()=>{const d=S.day%365;return d>22&&d<206};
const asks=c=>mech().fair&&['rotterdam','hsinchu','busan','antofagasta','hongkong'].includes(c);
const gift=n=>S.purse[HARD]=(S.purse[HARD]||0)+n;
const ride=r=>{const R=mech().ride;if(!R||r.kind!='sea')return R?{...r,fm:1.7,v:fut()&&r.r.includes('moon')?'lift':fut()&&r.r.includes('southpole')?'auro':mech().land}:r;const q=R[S.sail?1:0];return{...r,sd:q[0]>=1||/plane|airship/.test(q[2])?r.days:Math.max(1,r.days*q[0]),days:Math.max(1,Math.round(r.days*q[0])),fm:q[1],v:q[2],sail:S.sail}};
const borrow=(n,r)=>{S.debt+=n;S.rate=fut()?0:[0,r,r+.02][lv()];S.purse[cur()]=have()+loc(n*PESO);learn('lever')};
function repay(p){p=Math.min(p,S.debt);const h=Math.min(p,S.purse[HARD]||0);let r=Math.min(p-h,loc(1)?(avail()-(S.purse[HARD]||0)*(cur()==HARD?1:rate(HARD,cur())))/loc(PESO):0);if(r<1e-6)r=0;p=h+r;if(!(p>0))return 0;if(h)S.purse[HARD]-=h;if(r){const k=S.purse[HARD]||0;if(cur()!=HARD)delete S.purse[HARD];cover(loc(r*PESO)*.999999);S.purse[cur()]=Math.max(0,have()-loc(r*PESO));if(k&&cur()!=HARD)S.purse[HARD]=k}S.debt-=p;if(S.debt<.5)S.debt=0;learn('interest');return p}
function grab(){const p=Math.min(S.debt,coins()*.25/PESO);takeG(p*PESO);S.debt-=p;learn('interest');return p}
const learn=k=>{if(!S.lessons.includes(k)){S.lessons.push(k);S.fresh=k}};
function mult(c,g){const x=CITY[c];let m=x.make.includes(g)?(g=='gold'?.72:.62):x.imp[g]||(x.want.includes(g)?(g=='gold'?1:1.6):(g=='gold'?x.au:1.02));if(S.omen=='spice'&&(ERA.OM?ERA.OM.spice:['pepper','cloves']).includes(g)&&!x.make.includes(g))m*=1.2;if(S.omen=='silk'&&(ERA.OM?ERA.OM.silk:['csilk','rsilk']).includes(g)&&!x.make.includes(g))m*=1.2;return m}
function mid(c,g){let m=mult(c,g)*Math.exp((S.drift[c][g]||0)+(S.press[c][g]||0));for(const s of S.shocks)if(s.c==c&&(s.g==g||!s.g))m*=s.m;if(sick(c))m*=mult(c,g)>1?.78:.92;return GOODS[g].b*m}
const deal=()=>(S.hag&&S.hag.k||0)+.015*bright();
function buyG(g,n){const p=mid(S.city,g)*(S.friend[S.city]?FRIEND:1)*(1-deal())*(S.fair&&mech().fair&&C().make.includes(g)?1.15:1);let t=0;for(let i=0;i<n;i++)t+=p*Math.exp(K*i);return t}
function sellG(g,n){let p=mid(S.city,g)*.95*(1+deal())*(1-tax(S.city,g))*(1+.3*(S.cargo[g]?.fs||0)*(asks(S.city)?1:0));if(forSale().includes(g)){const f=S.fair;S.fair=0;p=Math.min(p,buyG(g,1)*Math.exp(-K)*.95);S.fair=f}const k=slide(S.city,g);let t=0;for(let i=0;i<n;i++)t+=p*Math.exp(-k*i);return t}
const cv=(c,city)=>curV(c)*(1+(S.fx[c]||0))*(CUR[c].au&&!S.auto?CITY[city].au:1),loc=g=>g/cv(cur(),S.city),have=()=>S.purse[cur()]||0;
const room=()=>CAPS[S.cap][0]+(S.perk=='tote'?6:0)+(S.hol||0),used=()=>Object.entries(S.cargo).reduce((a,[g,x])=>a+x.q*GOODS[g].w,0),space=()=>room()-used();
const coins=()=>Object.entries(S.purse).reduce((a,[c,n])=>a+n*curV(c)*(1+(S.fx[c]||0)),0),cargoCost=()=>Object.values(S.cargo).reduce((a,x)=>a+x.cost,0),worth=()=>(coins()+cargoCost())/PESO;
const avail=()=>Object.keys(S.purse).reduce((a,c)=>a+S.purse[c]*(c==cur()?1:rate(c,cur())),0),purseH=()=>Object.keys(S.purse).reduce((a,c)=>a+S.purse[c]*(c==HARD?1:rate(c,HARD)),0);
/* one wallet: other coins are changed at the counter when a bill is due, and the fee is shown */
function cover(l){if(have()>=l-1e-9)return true;if(avail()<l-1e-9)return false;const v0=coins(),ex=[];for(const c of Object.keys(S.purse).filter(c=>c!=cur()).sort((a,b)=>CUR[a].t-CUR[b].t)){const need=l-have();if(need<=1e-9)break;const n=Math.min(S.purse[c],need/rate(c,cur())*1.000001);ex.push([c,n]);change(c,cur(),n)}S.swapd={x:ex,fee:Math.max(0,v0-coins())};return have()>=l-1e-6}
const canPay=l=>avail()>=l-1e-9;
const rsv=g=>(S.quest&&S.quest.g==g?S.quest.n:0)+(S.fw||[]).reduce((a,o)=>a+(o.g==g?o.n:0),0);
const forSale=()=>[...C().make,...Object.keys(C().imp)];
function maxBuy(g){let n=Math.floor(space()/GOODS[g].w);while(n>0&&loc(buyG(g,n))>avail()+1e-9)n--;return Math.max(0,n)}
function buy(g,n){const t=buyG(g,n),l=loc(t);if(n<1||n*GOODS[g].w>space()||!cover(l))return;S.purse[cur()]=Math.max(0,have()-l);const x=S.cargo[g]||(S.cargo[g]={q:0,cost:0});if(S.nv&&mech().fair)x.fs=((x.fs||0)*x.q+(S.fair&&C().make.includes(g)?n:0))/(x.q+n);x.q+=n;if(mech().fair&&C().make.includes(g)){S[S.fair?'fq':'cq']=(S[S.fair?'fq':'cq']||0)+n;if(S.fair)learn('fair')}x.cost+=t;x.from=S.city;S.press[S.city][g]=(S.press[S.city][g]||0)+K*n;remember();if(n>=5)learn('supply');return t}
function sell(g,n){const x=S.cargo[g];if(!x||n<1||n>x.q)return;const t=sellG(g,n),c=x.cost*n/x.q;if(war())warPaid(g,t);acct('goods',t-c);if(!S.leg.sold||Math.abs(t-c)>Math.abs(S.leg.sold.p))S.leg.sold={g,p:t-c,a:x.from};S.purse[cur()]=have()+loc(t);x.q-=n;x.cost-=c;if(!x.q)delete S.cargo[g];S.press[S.city][g]=(S.press[S.city][g]||0)-K*n;remember();const p=t-c;if(p>0)learn('barg');else learn('loss');if(p>0&&GOODS[g].b/GOODS[g].w>=300)learn('value');return p}
function rate(a,b){if(a==b)return 1;if(S.auto)return cv(a,S.city)/cv(b,S.city);return cv(a,S.city)/cv(b,S.city)*(S.friend[S.city]?.99:.98)*(a==cur()?1:CUR[a].t)}
function change(a,b,n){if(S.auto){if(!(n>0))return;const r=n*rate(a,b);S.purse[a]-=n;if(S.purse[a]*curV(a)<.001)delete S.purse[a];S.purse[b]=(S.purse[b]||0)+r;if(on('money')&&a!=b)S.chg=1;return r}if(!(n>0)||n>(S.purse[a]||0)+1e-9)return;const r=n*rate(a,b),v0=coins();S.chg=1;S.purse[a]-=n;if(S.purse[a]*curV(a)<.05)delete S.purse[a];S.purse[b]=(S.purse[b]||0)+r;acct('fx',coins()-v0);learn('fx');if(CUR[a].t<.9&&a!=cur())learn('hard');if(mech().wire?(CUR[a].m=='gold')!=(CUR[b].m=='gold'):CUR[a].au&&C().au<.9&&a!=cur())learn('gold');return r}
/* automatic exchange: the purse is always held in one hard coin, so prices everywhere compare directly */
function tidy(){if(!S||!S.auto)return;S.swapd=null;const n=coins()/PESO;S.purse={[HARD]:n}}
function remember(c=S.city){const p={};for(const g in GOODS)p[g]=Math.round(mid(c,g)*10)/10;S.seen[c]={d:S.day,p}}
const fareG=r=>{const d=r.sd||r.days;return(24+d*2.3+used()*d*.07)*(r.fm||(mech().ride?1.7:1))*(S.oil?2.7:1)*(lv()?1:.8)},insG=r=>S.infree?0:cargoCost()*(.02+r.days*.0005);
const M_=c=>c=='mark'?[-.985,.1]:c=='chao'?[-.6,.05]:[mech().float?-.28:-.15,mech().float?.28:.1];
function pass(d){S.day+=d;const v0=coins();if(S.debt){const b=S.debt;S.debt*=Math.pow(1+S.rate,d/30);acct('int',(b-S.debt)*PESO)}for(const c of CK){for(const g in GOODS)S.drift[c][g]=clamp(S.drift[c][g]*Math.pow(.995,d)+(rnd()-.5)*.06*Math.sqrt(d/10),-.32,.32);for(const g in S.press[c]){S.press[c][g]*=Math.exp(-d/(ERA.DEC||55));if(Math.abs(S.press[c][g])<.004)delete S.press[c][g]}}
 for(const c in CUR)if(c!=HARD)S.fx[c]=clamp((S.fx[c]||0)*.97+(rnd()-.5)*.03*Math.sqrt(d/20)-((ERA.weak||['akce']).includes(c)?(mech().wire?(S.omen=='silver'?.004:.0015):.003):0),M_(c)[0],M_(c)[1]);if(mech().float)for(const c in CUR)if(c!=HARD)S.fx[c]=clamp(S.fx[c]+(rnd()-.5)*.09*Math.sqrt(d/8),-.28,.28);if(S.fx.mark!=null&&!S.slip&&CUR.mark)S.fx.mark=clamp((1+S.fx.mark)*Math.exp(-.045*d)-1,-.985,.1);if(S.fx.chao!=null&&CUR.chao)S.fx.chao=clamp(S.fx.chao-.0011*d,-.6,.05);acct('fx',coins()-v0);S.shocks=S.shocks.filter(s=>s.u>S.day);if(S.quest&&S.quest.by<S.day){S.qfail=S.quest;S.quest=null;broken()}}
function shock(){const c=pick(CK),x=CITY[c],r=rnd();let s;
 if(r<(S.omen=='silver'?.3:.12)){const t=pick(ERA.MAC||[['lisbon','fleet'],['mexico','vein'],['istanbul','thin','akce']]);if(S.shocks.some(z=>z.c==t[0]&&!z.g))return;if(t[1]=='thin'){S.fx[t[2]]=-.15;s={c:t[0],m:1.06,k:t[1],l:'debase'}}else s={c:t[0],m:1.18,k:t[1],l:'infl'}}
 else if(r<.74)s={c,g:pick(x.want),m:1.35+rnd()*.35,k:pick(['wreck','wed','late'])};
 else if(r<.86)s={c,g:pick(x.want),m:.6,k:'glut'};
 else s=rnd()<.5?{c,g:pick(x.make),m:.75,k:'good'}:{c,g:pick(x.make),m:1.4,k:'bad'};
 if(s.k=='wreck'&&(inland(s.c)||!ROUTES.some(r=>(r[0]==s.c||r[1]==s.c)&&r[3]=='sea')))s.k='wed';if(S.shocks.some(z=>z.c==s.c&&z.g==s.g))return;s.d=S.day;s.u=S.day+Math.floor((90+rnd()*120)*(ERA.SH||1));S.shocks.unshift(s);if(s.l)learn(s.l);return s}
function lose(g,f,ins){const x=S.cargo[g];if(!x)return null;const n=Math.max(1,Math.round(x.q*f)),c=x.cost*n/x.q;x.q-=n;x.cost-=c;if(!x.q)delete S.cargo[g];let back=0;ouch(ins?c*.1:c,'road');if(ins){back=c*.9/PESO;gift(back)}acct('loss',back*PESO-c);learn('risk');return{g,n,back}}
function depart(r,ins){if(S.trip)return;const f=fareG(r)+(ins?insG(r):0);if(!canPay(loc(f)))return;closeLeg();cover(loc(f));S.purse[cur()]=Math.max(0,have()-loc(f));acct('fare',-f);
 const x=rnd(),big=Object.keys(S.cargo).sort((a,b)=>S.cargo[b].cost-S.cargo[a].cost)[0],k=clamp(r.days/60,.4,1.4)*(S.omen=='storm'?1.6:S.omen=='calm'?.4:1)*[.5,1,1.25][lv()]*(/plane|airship/.test(r.v)?.6:1)*(S.nv?RAMP.road[rk()]:1),a=.13*k,ra=.09*k*(rk()==2?1.7:1);
 let e={k:'calm'};if(big&&x<a)e={k:'storm',g:pick(Object.keys(S.cargo)),f:(.2+rnd()*.25)*(S.perk=='umbrella'?.5:1)};else if(x<a+ra)e={k:'raid',g:big||''};else if(x>.86)e={k:'fast'};else if(x>.76)e={k:'slow'};else if(x>.62)e={k:'tip'};else if(x>.5)e={k:'chest'};if(/plane|airship/.test(r.v)&&(e.k=='raid'||e.k=='chest'))e={k:'calm'};
 if(S.gd&&S.trips<3){e={k:'calm'};if(!S.trips)e={k:'plot'};else if(S.trips==1)e={k:'rob',g:big||''};else if(big&&ins)e={k:'storm',g:big,f:.3}}S.infree=0;if(S.calm&&r.kind=='sea'){e={k:'fast'};S.calm--}
 if(ins)learn('risk');if(r.days>=(ERA.LONG||75))learn('opp');if(mech().ride)learn(ERA.LESSON.box&&r.v=='cargo'?'box':'steam');if(Object.keys(S.cargo).length>=3)learn('diverse');
 S.trip={to:r.to,days:r.days,kind:r.kind,ins:!!ins,v:r.v,e};return S.trip}
const tollG=()=>Math.max(15,coins()*(.12+.02*rk()));
function takeG(g){const f=Math.min(1,g/Math.max(.01,coins()));for(const c in S.purse)S.purse[c]*=1-f}
function finish(){const t=S.trip;S.trip=null;pass(t.days);agesPass(t.days);S.city=t.to;S.trips++;S.msg=worldTurn(t.days);if(sick(t.to)&&rnd()<[.25,.5,.6][lv()]){const n=5+Math.floor(rnd()*9);pass(n);const m={k:'plagq',n};if(S.nv&&lv()){const g=topCargo();if(g){m.g=g;m.q=Math.ceil((S.cargo[g].q-rsv(g))*.25);const c=dropCargo(g,m.q);acct('loss',-c);ouch(c,'gate')}}S.msg.push(m)}S.msg.push(...agesTurn(t.days));arrive();S.paid=settle();if(on('news'))for(let i=0;i<2;i++)if(rnd()<.5)shock();remember();return t}
function arrive(){S.first=!S.visited[S.city];S.visited[S.city]=S.visited[S.city]||S.day+1;S.vis++;S.hag=null;S.rum=0;S.fair=0;S.wx=pick(['sun','sun','sun','dusk','rain','night']);if(S.city=='moon')S.wx='sun';if(S.city=='southpole')S.wx='sun';S.temper=pick(['joke','praise','straight']);
 S.off=S.quest||!on('order')?null:rnd()<.6?mkQuest():null;S.rival=S.beat.p3&&rnd()<.45?1:0;S.fo=has('fwd')?exOffers():[];agesArrive();remember()}
function mkQuest(){const to=pick(CK.filter(c=>c!=S.city&&far(S.city,c)<=110)),g=pick(forSale());if(!to||CITY[to].make.includes(g))return null;const n=3+Math.floor(rnd()*4);return{g,n,to,rew:GOODS[g].b*n*1.6*1.3+far(S.city,to)*2.4,by:S.lv<2?S.day+9999:Math.round(S.day+far(S.city,to)*1.7+50),from:S.city}}
const questReady=()=>S.quest&&S.quest.to==S.city&&S.cargo[S.quest.g]&&S.cargo[S.quest.g].q>=S.quest.n;
function deliver(){S.cban=0;const q=S.quest,x=S.cargo[q.g];x.cost-=x.cost*q.n/x.q;x.q-=q.n;if(!x.q)delete S.cargo[q.g];const l=q.pay&&q.pay.c==cur()?q.pay.n:loc(q.rew);S.purse[cur()]=have()+l;S.quest=null;S.done++;kept();acct('oth',0);return{...q,l}}
function haggle(k){if(k=='local'){S.hag={k:S.perk=='coffee'?.1:.06,ok:true};return true}const ok=k==S.temper;S.hag={k:ok?(S.perk=='coffee'?.12:.08):(S.perk=='buds'?0:-.03),ok};return ok}
function work(){S.cban=0;pass(14);const g=(70+rnd()*30)*(worth()*PESO<600?2.6:1);S.purse[cur()]=have()+loc(g);remember();return g}
function upgrade(){const u=CAPS[S.cap+1];if(!u||!cover(loc(u[1])))return;S.purse[cur()]=Math.max(0,have()-loc(u[1]));S.cap++;learn('capital');return u}
const hasPage=()=>S.pages.includes(S.city)&&!S.got.includes(S.city);
function hintPage(){const c=S.pages.filter(c=>!S.got.includes(c)&&!S.hint.includes(c));if(!c.length)return null;c.sort((a,b)=>far(S.city,a)-far(S.city,b));S.hint.push(c[0]);return c[0]}
function bestDeal(){let b=null;for(const r of roads())for(const g of forSale()){const v=(mid(r.to,g)*.95-mid(S.city,g))/GOODS[g].w;if(!b||v>b.v)b={v,g,to:r.to}}return b}
const canGo=()=>S.got.length>=PAGES&&spDone()&&S.debt<.5&&(fut()?S.giv:purseH())>=FARE-1e-6;
/* first journey: tools arrive one at a time, by trip number */
const GATE={ins:2,witness:2,money:3,rival:3,haggle:4,inn:4,news:4,life:4,order:5,tool:5};
const broke=()=>Math.min(...roads().map(r=>fareG(ride(r))))>coins();
const on=k=>!S.gd||(k=='travel'?S.gs>=1:k=='keeper'?S.gs>=3:k=='book'?S.gs>=4:k=='inn'&&S.gs>=1&&broke()?true:S.trips>=(GATE[k]||0));
/* the most you can buy and still pay the fare out of town */
function safeBuy(g){const r=S.gd&&S.gs<4&&S.g0?roads().find(r=>r.to==S.g0.c):null,f=(r?fareG(ride(r)):Math.min(...roads().map(r=>fareG(ride(r)))))*1.12+space()*4;let n=maxBuy(g);while(n>0&&buyG(g,n)+f+n*GOODS[g].w*4>coins())n--;return n}
