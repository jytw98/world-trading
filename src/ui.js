/* ---------- Words of the interface ---------- */
let lang='en';const TEEN=[[/a drink\b|A drink\b/g,'a hot chocolate'],[/that drink\b/g,'that hot chocolate'],[/One drink\b/g,'One hot chocolate'],[/(一|那|這)杯酒/g,'$1杯熱朱古力'],[/finish your drink/g,'finish your lemonade'],[/Egyptian cigarettes/g,'Egyptian dates'],[/埃及香煙/g,'埃及椰棗'],[/Rolled by hand in Cairo\. Very fashionable\./g,'Sweet, sticky, and good for long journeys.'],[/開羅人手捲製，十分時髦。/g,'又甜又黏，最適合長途旅行。']],L=x=>{let s=x[lang=='zh'?1:0];if(typeof S=='object'&&S&&S.lv===0)for(const[a,b]of TEEN)s=s.replace(a,b);return s},U={
"era1600":["The Age of Sail","大航海時代"],
"era1880":["The Steamship Age","蒸汽船時代"],
"locked":["Finish 1600 to unlock, and bring your ledger with you.","完成 1600 即可解鎖，並承接你的賬簿。"],
"skipto":["Skip ahead, without the inheritance","直接開始（不承接上一章）"],
"unlock":["A new chapter opens. Your stories and names go with you.","新篇章已經開啟。你的故事和記下的名字，都會隨你同行。"],
"legacy":["Your old ledger still counts: {e} stories, {n} names. That’s {m} to your credit.","你的舊賬簿仍然有效：{e} 個故事、{n} 個名字，換來 {m}。"],
"wireq":["Where shall I wire? {n} each, prices back in a minute.","要發電報去哪裏？每封 {n}，行情馬上就到。"],
"title":["World Trading","環球商旅"],
"sub":["Lost in time, deep in debt, and it’s a long way home.","穿越千年，欠下一身債，還要自己賺路費回家。"],
"start":["New journey","開始新旅程"],
"cont":["Continue","繼續"],
"soon":["Next chapter: 1880, the Steamship Age","下一章：1880 蒸汽船時代"],
"who":["Who are you?","選擇角色"],
"name":["Your name","輸入名字"],
"you":["You","你"],
"next":["Next","下一步"],
"pk":["One thing was in your pocket","你的口袋裏剛好有……"],
"phone":[["Phone, 1%","手提電話（電量 1%）"],["Saved prices from 5 cities","存有 5 個城市的行情"]],
"umbrella":[["Umbrella","雨傘"],["Storms ruin half as much","遇上風暴，損失減半"]],
"shoe":[["Sneakers","運動鞋"],["Travel 15% faster","旅程縮短 15%"]],
"coffee":[["Instant coffee","即溶咖啡"],["Haggling wins 12%","議價成功時優惠增至 12%"]],
"tote":[["Tote bag","帆布袋"],["+6 cargo space","可多載 6 格貨物"]],
"buds":[["Translation earbuds","翻譯耳機"],["Bad haggling costs nothing","議價失敗也不會加價"]],
"cash":[["Lucky silver","幸運銀元"],["+20 pieces of eight","開局多 20 枚西班牙銀元"]],
"o_storm":["Year of storms: more danger, stay insured","今年風暴特別多，記得買保險"],
"o_spice":["Spice fever: pepper and cloves sell high","今年香料大熱，胡椒和丁香特別好賣"],
"o_silk":["Silk craze: silk sells high","今年流行絲綢，售價特別高"],
"o_silver":["Silver flood: more inflation news","今年白銀泛濫，物價容易上升"],
"o_calm":["Calm seas: safe travel this year","今年風平浪靜，旅途較安全"],
"market":["Market","市場"],
"money":["Changer","找換"],
"keeper":["Talk","交談"],
"travel":["Travel","啟程"],
"book":["Ledger","賬簿"],
"stall":["On the stall","本地貨攤"],
"bag":["Your bag","我的行囊"],
"empty":["Empty. Go shopping!","行囊空空，去入貨吧！"],
"buy":["Buy","買入"],
"sell":["Sell","賣出"],
"made":["Local","本地特產"],
"want":["In demand","搶手貨"],
"cheap":["cheap","便宜"],
"dear":["dear","昂貴"],
"wantin":["In demand in","哪裏搶手"],
"max":["Max","最多"],
"full":["Bag is full","行囊已滿"],
"poor":["Not enough local coins","錢不夠"],
"foreign":["Change your money first","請先兌換本地貨幣"],
"m_joke":["Ha! Look at that sun! I nearly sold my own hat today!","哈哈，今天天氣真好！我高興得差點連帽子也賣掉！"],
"m_praise":["Finest goods on this coast. My grandfather built this stall.","我們的貨是全城最好的，從我爺爺那一代已經開始賣了。"],
"m_straight":["Quick, please. I’ve been up since before dawn.","想買甚麼？請快一點，我天未亮就起來，累極了。"],
"trade":["Trade","看看貨品"],
"hag":["Haggle","議價"],
"h_joke":["Tell a joke","說個笑話"],
"h_praise":["Praise the goods","稱讚貨品"],
"h_straight":["Name a price, fast","直接出價"],
"hagq":["What’s your move?","該怎樣跟他議價呢？"],
"hagy":["Ha, I like you! Special price, today only.","哈哈，我喜歡你！好吧，算你便宜一點。"],
"hagn":["…Prices just went up a little.","……你這樣說，我要加價了。"],
"hag0":["Hmm. No deal. Same price.","不行，還是這個價錢。"],
"hagd":["We already shook hands.","剛才不是已經談妥了嗎？"],
"swap":["Swap all","全部兌換"],
"half":["Half","兌換一半"],
"trust":["Trust abroad","外地接受程度"],
"hardq":["Leaving? Carry silver.","準備離開？帶銀元最穩妥"],
"nofor":["Only local coins in your purse.","你身上只有本地貨幣。"],
"cgreet":["Coins, coins. Mine is the honest scale.","要兌換嗎？我這裏最公道。"],
"iwork":["Work 2 weeks","打工兩星期"],
"irum":["Any news?","最近有甚麼消息？"],
"iup":["Bigger pack","換個更大的行囊"],
"igreet":["Bed, soup or gossip?","要住宿、喝湯，還是聽消息？"],
"worked":["Two weeks of barrels. Here’s {n}.","搬了兩星期木桶，辛苦了！這是 {n}。"],
"nonews":["Quiet lately.","最近沒有甚麼新鮮事。"],
"rprice":["News from {c}: {g}, {n} each.","有位客人剛從{c}回來，說那裏的{g}可以賣到 {n}。"],
"upq":["{a} → {b} spaces for {n}. Deal?","由 {a} 格換成 {b} 格，收 {n}，要換嗎？"],
"upx":["You need {n}. Come back richer.","這個要 {n}，等你儲夠錢再來吧。"],
"upmax":["You own a ship’s hold already!","你已經有整個船艙了，還不夠嗎？"],
"yes":["Deal","好"],
"no":["Not now","暫時不要"],
"bye":["Bye","再見"],
"ok":["OK","好"],
"cap":["Where to? The wind won’t wait.","想去哪裏？我們隨時可以開船。"],
"capl":["The caravan leaves when you do.","想去哪裏？駱駝已經準備好了。"],
"pageq":["There’s old paper in my box. Answer me first.","你在找舊紙？我好像有一張。不過，你要先回答我一個問題。"],
"quizq":["Let me see if you listened.","考考你，看你剛才有沒有留心聽。"],
"right":["Right!","答對了！"],
"wrong":["Not quite. It’s “{a}”.","不對，答案是「{a}」。"],
"retry":["Ask me again when you’re ready.","不要緊，待會可以再試。"],
"friend":["We’re friends now. 6% off, always.","從今以後我們就是朋友，你在這裏買東西一律便宜 6%。"],
"gotpage":["Ledger page {a} of {b}!","找到賬簿殘頁！（{a}/{b}）"],
"nopage":["No page here. But I heard of one in {c}.","我這裏沒有你要找的紙，不過聽說{c}有一張。"],
"again":["Ask me something else?","還想談些甚麼？"],
"more":["Tell me more","閒談"],
"quiz":["Quiz me","考考我"],
"qgive":["Take {n} {g} to {c} within {d} days? I pay {m}.","可以幫我把 {n} 份{g}送到{c}嗎？限期 {d} 天，酬勞是 {m}。"],
"qok":["I’m counting on you!","太好了，拜託你了！"],
"qdone":["The {g}! Thank you. Here’s {m}.","{g}送到了！多謝你，這是你的 {m}。"],
"qlog":["Bring {n} {g} to {c} by {d}","{d}前，把 {n} 份{g}送到{c}"],
"rival":["{g} to {c}. Best run from here. I only lie one time in five.","把{g}運到{c}，現在最好賺。信我吧，五次裏我只騙你一次。"],
"drink":["You still owe me a drink.","別忘記，你還欠我一杯酒。"],
"days":["{n} days","{n} 天"],
"ins":["Insure","買保險"],
"go":["Set off","出發！"],
"stay":["Stay","暫不出發"],
"need":["{n} short","尚差 {n}"],
"nocargo":["No cargo aboard","沒有貨物"],
"new":["new","未到訪"],
"storm":["The storm took {n} {g}.","遇上風暴，損失了 {n} 份{g}。"],
"stormok":["Rough night. Nothing lost.","遇上風暴，幸好貨物無損。"],
"insured":["Insurance pays {n} pieces of eight.","幸好買了保險，獲賠 {n} 枚西班牙銀元。"],
"unins":["Not insured. Ouch.","沒有買保險……真心痛。"],
"slow":["Bad winds. {n} days late.","風力不足，遲了 {n} 天才到。"],
"slowl":["A dry well. {n} days late.","途中水井乾涸，要繞道而行，遲了 {n} 天。"],
"fast":["Perfect wind! {n} days early.","一路順風，早到了 {n} 天！"],
"fastl":["Cool nights, good road. {n} days early.","天氣清涼，道路好走，早到了 {n} 天！"],
"tip":["A traveller shares the prices of {c}.","途中認識了一位旅人，他把{c}的行情告訴了你。"],
"calm":["A quiet trip. You count the stars.","一路平安，晚上還可以觀星。"],
"raid":["Pirates! Hand over {n}, or run?","是海盜！他們要你交出 {n}，怎麼辦？"],
"raidl":["Bandits! Hand over {n}, or run?","是強盜！他們要你交出 {n}，怎麼辦？"],
"pay":["Pay","付錢"],
"run":["Run!","快逃！"],
"paid":["They wave as they leave. Rude.","他們收了錢，還向我們揮手道別，真過分。"],
"ran":["You got away!","成功逃脫！"],
"caught":["Caught! They took {n} {g}.","給他們追上了！被搶走 {n} 份{g}。"],
"caughtc":["Caught! A third of your coins, gone.","給他們追上了！被搶走三分之一的錢。"],
"chest":["Something is floating. Open it?","海上漂來一個箱子，要打開嗎？"],
"chestl":["A box half buried in sand. Open it?","沙裏埋着一個箱子，要打開嗎？"],
"open":["Open","打開看看"],
"leave":["Leave it","還是算了"],
"chesty":["{n} pieces of eight inside!","嘩，裏面有 {n} 枚西班牙銀元！"],
"chestn":["Bees. It was bees. You lose 3 days.","是蜜蜂！整箱都是蜜蜂！躲了三天才敢上路。"],
"pages":["Pages","賬簿殘頁"],
"fare":["Fare home","回家路費"],
"pass":["Passport","到訪過的城市"],
"ideas":["Tips you’ve learned","學到的小貼士"],
"news":["News","最新消息"],
"noideas":["Trade, travel, and tips appear here.","做買賣、去旅行，學到的小貼士會記在這裏。"],
"restart":["New journey","重新開始"],
"resure":["Start over? This journey will be lost.","真的要重新開始嗎？現時的進度將會消失。"],
"keep":["Keep playing","繼續玩"],
"worth":["Worth","總資產"],
"home":["Go home","回家"],
"stayq":["Stay a while","再逗留一會"],
"endt":["2026. The attic. A warm coin in your hand.","2026 年，你回到閣樓，手中的錢幣仍有餘溫。"],
"endl":["New line in the ledger: “See you next time.”","賬簿最後多了一行字：「下次見。」"],
"endb":["{y} years · {t} trips · {c} cities · {i} tips","歷時 {y} 年・{t} 趟旅程・{c} 個城市・學到 {i} 個小貼士"],
"wait":["Set in 1600, with prices and events simplified. The characters are invented; real people and events are given with their dates.","故事以 1600 年為背景，物價和事件都簡化了。角色均屬虛構；史實人物及事件則會註明年份。"],
"lesson":["New tip","新體會"],
"tapw":["Tap to walk. Tap people to talk.","點按地面可走動，點按人物可交談。"],
"today":["In our time: ",""],
"h_local":["Ask in the local language: “{p}”","用當地語言問：「{p}」"],
"hagl":["You speak our language! Friend’s price, then.","你會說我們的話！好，給你一個老朋友價。"],
"landm":["The landmark","介紹地標"],
"tongue":["The language","學當地語言"],
"lq":["How do you say “{m}”?","「{m}」怎樣說？"],
"lok":["Beautiful! Try it next time you haggle.","說得真好！日後議價時，不妨用用看。"],
"lno":["Almost! It’s “{a}”.","差一點！應該是「{a}」。"],
"debt":["Debt","債務"],
"owe":["You owe {n} pieces of eight","尚欠 {n} 枚西班牙銀元"],
"rate":["{r}% a month. Due {d}","月息 {r}%　還款期限：{d}"],
"payall":["Pay it all","全部還清"],
"payhalf":["Pay half","還一半"],
"free":["Debt free","無債一身輕"],
"remind":["Just passing by! You still owe me {d}. No pressure. Some pressure.","我只是路過而已！你還欠我 {d} 枚銀元。不用急。其實有點急。"],
"grab":["Time’s up, darling. I’ll take {n} today.","期限到了，親愛的。今天先收 {n} 枚銀元。"],
"cleared":["Paid in full! I’m almost disappointed.","全數還清！我竟然有點捨不得。"],
"loano":["{n} pieces at {r}% a month","借 {n} 枚，月息 {r}%"],
"eggs":["Hidden stories","隱藏故事"],
"eggf":["Hidden story found!","發現隱藏故事！"],
"words":["Languages learned","學會的語言"],
"names":["Remember their names","記住他們的名字"],
"nnote":["Each witness you meet, you write down a name.","每找到一位證人，就在這裏寫下一個名字。"],
"help":["Help: {n} pieces of eight","付 {n} 枚銀元相助"],
"write":["Write down the name","寫下這個名字"],
"written":["You write the name in your ledger.","你在賬簿寫下了這個名字。"],
"cant":["You can’t afford it. You can still remember the name.","你的錢不夠，但仍可以記住這個名字。"],
"noteh":["A note on history","歷史說明"],
"note":["The slave trade was real, and it was a crime against millions of people. Today slavery and slave trading are banned under international law, and by Article 4 of the Universal Declaration of Human Rights. It has not ended: the ILO estimates about 50 million people were in modern slavery in 2021. In this game, no person can be bought or sold.","奴隸貿易確實發生過，是嚴重的罪行。今天，國際法禁止任何形式的奴役和奴隸買賣，《世界人權宣言》第四條亦有訂明。然而這個問題至今仍未根絕：國際勞工組織估計，2021 年約有 5,000 萬人處於現代奴役之中。遊戲中，任何人都不可以買賣。"],
"understand":["I understand","我明白"]};
Object.assign(U,U2,U3,U4,U5);
const EU=k=>(ERA.U&&ERA.U[k])||U[k],HU=s=>ERA.hard?s.replace(/pieces of eight|pieces(?= at)/,CUR[HARD].pl).replace(/枚(西班牙)?銀元/,CUR[HARD].z).replace('借 {n} 枚','借 {n} '+CUR[HARD].z):s;
const T=(k,o={})=>HU(L(EU(k))).replace(/\{(\w)\}/g,(_,x)=>o[x]).replace(/(^|[^\d.,])1 days/g,'$11 day').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g,'$1');
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),dpr=()=>window.devicePixelRatio||1;
const num=n=>{n=Math.abs(n)<.005?0:n;return n.toLocaleString('en-GB',{maximumFractionDigits:Math.abs(n)<10?1:0})};
const amt=(n,c=cur())=>lang=='zh'?`${num(n)} ${CUR[c].z}`:CUR[c].pl?`${num(n)} ${num(n)=='1'?CUR[c].n[0]:CUR[c].pl}`:`${num(n)} ${CUR[c].n[0]}${num(n)=='1'||c=='akce'||c=='monme'||c=='picis'?'':c=='peso'?'':'s'}`.replace('piece of eight',num(n)=='1'?'piece of eight':'pieces of eight').replace('tostãos','tostões');
/* on easy and standard every price is shown in one hard coin */
const dc=()=>S.auto?HARD:cur(),dv=g=>S.auto?g/PESO:loc(g),wal=()=>S.auto?coins()/PESO:avail(),amtd=g=>amt(dv(g),dc()),P$=g=>num(dv(g)),H$=n=>amt(n,HARD);
const date=d=>{const t=new Date(new Date(0).setUTCFullYear(...ERA.start)+(d+(S?.slip||0))*864e5);return lang=='zh'?`${t.getUTCFullYear()}年${t.getUTCMonth()+1}月${t.getUTCDate()}日`:t.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})};
const left=d=>{const n=d-S.day;return `<span class="${n<7?'dn':'up'}">${n<0?T('dover'):n?T('dleft',{n}):T('dtoday')}</span>`},plain=h=>h.replace(/<[^>]*>/g,'');
const dueN=d=>T('dk_'+d.k,{c:d.c?cn(d.c):'',g:d.g?gn(d.g):''});
const cnm=(n,c)=>lang=='zh'?CUR[c].n[1]:amt(n,c).slice(num(n).length+1);const cic=(c,s='')=>{const m=CUR[c].m;return m=='shell'?ic('shell','',s):ic('coin',{gold:'#e8b030',silver:'#c0ccd8',lead:'#808898',paper:'#9ac08a'}[m],s)},gic=(g,s='')=>ic(GOODS[g].k,GOODS[g].c,s);
const gn=g=>L(GOODS[g].n),cn=c=>L(CITY[c].n);
/* sound */
try{MUS.on=localStorage.getItem('wt-mus')!='0'}catch{}setInterval(musTick,220);
/* phones may refuse to restart sound when you come back from another app, so ask again on every sign of life, and start afresh if it stays stuck */
let acT=-1,acStuck=0;const acOk=()=>AC&&AC.state=='running'&&acStuck<3;
const acWake=()=>{if(AC&&!document.hidden&&AC.state!='running')AC.resume().catch(()=>{})};
const acNew=()=>{const old=AC;AC=new AudioContext();AC.resume().catch(()=>{});acT=-1;acStuck=0;acAsk=0;if(old){MUS.ctx=null;MUS.bus=null;MUS.key='';try{old.close().catch(()=>{})}catch{}}musInit(AC);if(!MUS.on)MUS.out.gain.value=0;MUS.want&&playSong(MUS.want)};
let acAsk=0;const acTap=()=>{try{if(!AC||AC.state=='closed'){acNew();return}if(acOk()){acAsk=0;return}const n=Date.now();if(!acAsk){acAsk=n;acWake()}else if(n-acAsk>500)acNew()}catch{}};
document.addEventListener('visibilitychange',()=>{try{if(!AC)return;acAsk=0;acStuck=0;acT=-1;if(document.hidden)AC.suspend().catch(()=>{});else{acWake();setTimeout(acWake,300);setTimeout(acWake,1200)}}catch{}});for(const e of['pageshow','focus'])addEventListener(e,acWake);
/* some phones say the sound is running while its clock stands still */
setInterval(()=>{if(!AC||document.hidden||AC.state!='running'){acT=-1;return}acStuck=AC.currentTime==acT?acStuck+1:0;acT=AC.currentTime},400);
const musBtn=()=>{musicOn(!MUS.on);try{localStorage.setItem('wt-mus',MUS.on?'1':'0')}catch{}};
let AC;const beep=(f,d=.06,t='square',v=.03,w=0)=>{if(S?.mute||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+w;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0001,a+d);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+d)}catch{}};
const sfx={tap(){beep(520,.04)},coin(){beep(988,.07);beep(1319,.16,'square',.03,.07)},good(){[523,659,784,1047].forEach((f,i)=>beep(f,.12,'square',.03,i*.09))},bad(){beep(196,.14,'sawtooth',.03);beep(147,.2,'sawtooth',.03,.12)}};
for(const e of['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(e,acTap,{capture:true,passive:true});
/* save */
const KEY='world-trading-rpg';const SV={},LOG={},ek=y=>KEY+(y==1600?'':'-'+y);let cloud=null,touched=false,pushing=0,again=0;
function save(){if(!S)return;S.lang=lang;S.t=Date.now();SV[S.era]=S;touched=true;try{localStorage.setItem(ek(S.era),JSON.stringify(S))}catch{}push()}
const log80=s=>{LOG.e??=LOG.n?{1600:{eggs:LOG.eggs||0,names:LOG.names||[],lv:1}}:{};if(s&&s.won){const o=LOG.e[s.era];LOG.e[s.era]={eggs:Math.max(o?.eggs||0,s.eggs.length),names:[...new Set([...(o?.names||[]),...s.names])],lv:Math.max(o?.lv??0,s.lv??1)};if(s.era!=FUT){LOG.look=s.look;LOG.name=s.name}LOG.n=1}},done=y=>!!LOG.e?.[y],heir=y=>{const k=YEARS.filter(z=>z!=y&&done(z));return k.length?{eggs:k.reduce((a,z)=>a+LOG.e[z].eggs,0),names:k.flatMap(z=>LOG.e[z].names.map(c=>[z,c]))}:null};
async function push(){if(!cloud||!S)return;if(pushing){again=1;return}pushing=1;try{await cloud[S.era].set({t:S.t,j:JSON.stringify(S)})}catch{}pushing=0;if(again){again=0;setTimeout(push,1500)}}
const good=j=>{try{const s=typeof j=='string'?JSON.parse(j):j;if(s)for(const[k,v]of Object.entries({eggs:[],names:[],tongue:{},lm:{},debt:0,rate:0,due:0}))s[k]??=v;if(s&&!ERAS[s.era=s.era||1600])return null;const cy=s&&ERAS[s.era].CITY;return s&&s.v==2&&cy[s.city]&&cy[s.home]&&s.pages?s:null}catch{return null}};
/* dialogue */
const face={},faceURL=(w,m='ok')=>{const k=(w.pip?'pip':JSON.stringify(w.p))+m;return face[k]||(face[k]=(w.pip?parrotFace():w.p.rb?FAR.botface(w.p):portrait(w.p,m)).toDataURL())};
/* the six players: three boys, three girls (LSHOW is the order on screen; saves keep the index) */
const LSHOW=[0,3,5,1,2,4],LOOK=[
{s:'a',h:'#2a2438',hs:'fringe',c:'#4a8a5a',top:'hoodie',c3:'#f4f0e4',gl:'#2a2438',l:'#3a4460'},
{s:'a',h:'#3a2430',hs:'bob',c:'#e0a838',top:'scarf',c3:'#c8432f',clip:'#f08aa0',f:1,skirt:'#4a3a6a',l:'#3a3448',e:'#4a6a3a'},
{s:'c',h:'#5a3020',hs:'big',c:'#2f8a8a',top:'knit',c3:'#f4e0a8',band:'#f0b838',f:1,l:'#5a4a78',e:'#6a4020'},
{s:'e',h:'#2a2030',hs:'twist',c:'#c85a2a',top:'varsity',sl:'#f0e4c8',c3:'#f4f0e4',l:'#2e3a5a'},
{s:'d',h:'#241820',hs:'braid',c:'#f0e8d8',top:'bib',c3:'#7a4a9a',tie:'#f0c850',f:1,l:'#7a4a9a',e:'#3a2418'},
{s:'a',h:'#c86a30',hs:'wavy',c:'#4a78b0',top:'denim',c3:'#f8f4e8',fk:1,l:'#5a4a3a',e:'#3a7a8a'}].map(x=>({...x,pack:1}));
const me=()=>({p:LOOK[S.look],n:[S.name||U.you[0],S.name||U.you[1]]}),who=w=>w=='me'?me():w=='keep'?{...C().k}:w=='gran'?GRAN(LOOK[S.look].s):w=='nar'?{nar:1}:typeof w=='string'?CAST[w]:w;
let typing=0,adv=null,talking=0,waiting=0,sc=null;
/* the deck shows exactly one thing: a card's button, a conversation, a panel's controls, or the town's buttons */
function sync(){const cd=!$('card').hidden,pn=!$('panel').hidden;$('cont').hidden=!cd;$('talk').hidden=cd||!talking;$('hub').hidden=!!(sc&&sc.k!='attic');$('hub').classList.toggle('quiet',!!(cd||talking||jr||sc));if(cd||talking||jr)fold(0)}
const fold=o=>{$('hub').classList.toggle('open',!!o);$('fold').setAttribute('aria-expanded',!!o);$('fa').textContent=o?'▼':'▲'};
/* long lines are split into pages, so the box never changes size */
function pages(txt){const el=$('tx'),fit=t=>{el.textContent=t;return el.scrollHeight<=el.clientHeight},o=[];let r=txt;while(r&&o.length<9){if(fit(r)){o.push(r);break}let a=1,b=r.length;while(b-a>1){const m=a+b>>1;fit(r.slice(0,m))?a=m:b=m}let k=a;const h=r.slice(0,a),p=Math.max(...['。','！','？','. ','! ','? '].map(x=>h.lastIndexOf(x)+(h.includes(x)?x.length:0)));if(p>a*.45)k=p;else{const q=Math.max(h.lastIndexOf(' '),h.lastIndexOf('，')+1,h.lastIndexOf('、')+1);if(q>a*.4)k=q}o.push(r.slice(0,k).trim());r=r.slice(k).trim()}el.textContent='';return o}
function say(w,mood,txt,ch){w=who(w);if(lang=='zh')txt=txt.replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff，。！？])/g,'$1').replace(/([。！？」]) (?=[\u4e00-\u9fff「])/g,'$1');return new Promise(res=>{talking=1;const d=$('talk'),plain=c=>c.replace(/<[^>]*>/g,'');if(!w.nar){$('fc').src=faceURL(w,mood);$('nm').textContent=L(w.n)}const el=$('tx');el.textContent='';d.className=w.nar?'nar':ch?'q':'';fold(0);$('ch').className='wait'+(ch&&(ch.length<3||ch.length<4&&ch.some(c=>plain(c).length>(lang=='zh'?9:17)))?' one':'');$('ch').innerHTML=ch?ch.map((c,i)=>`<button data-i="${i}">${c}</button>`).join(''):'';$('more').hidden=true;sync();
 const pg=pages(txt);let n=0,i=0;const last=()=>n==pg.length-1,end=i=>{adv=null;talking=0;sync();res(i)};
 const full=()=>{clearInterval(typing);typing=0;el.textContent=pg[n];$('bx').classList.toggle('tall',el.scrollHeight>el.clientHeight);if(ch&&last()){$('ch').classList.remove('wait');$('ch').querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx.tap();end(+b.dataset.i)});$('ch').firstChild.focus({preventScroll:true})}else $('more').hidden=false};
 const run=()=>{i=0;$('bx').classList.remove('tall');$('more').hidden=true;clearInterval(typing);typing=setInterval(()=>{i+=2;el.textContent=pg[n].slice(0,i);if(i%6==0&&!w.nar)beep(w.nar?0:w.pip?900+Math.random()*300:w.p.f?430:w.p.b?210:320,.025,'square',.012);if(i>=pg[n].length)full()},22)};run();
 adv=()=>{if(typing)full();else if(!last()){sfx.tap();n++;run()}else if(!ch){sfx.tap();end(0)}}})}
const play=async(k,o={})=>{for(const[w,m,t]of STORY[k])await say(w,m,L(t).replace(/\{(\w)\}/g,(_,x)=>o[x]))};
let tt;const toast=h=>{$('toast').innerHTML=h;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3400)};
const tell=()=>{if(!S?.fresh)return;S.fresh=null;if(on('book')&&!(S.nw||[]).includes('book')){S.nw=[...(S.nw||[]),'book'];hud()}};

/* ---------- Town ---------- */
const TW=28,TH=26,W=TW*16,H=TH*16;let town=null,cam=[0,0],Z=2,VW=200,VH=300,buf,scr,P={x:0,y:0,d:'u',path:[],f:0},pip={x:0,y:0},busy=false,clk=0;
const FOLK=['b','c','a','d'];
function folk(c,i,r){if(S.era>=2026)return S.era>2026?FAR.folk(c,r):MOD.folk(c,r);const st=CITY[c],q=[st.sk,st.sk,st.sk,FOLK[Math.floor(r()*4)]][Math.floor(r()*4)],f=r()>.5,cs=['#c0504a','#4a7ab0','#5a9a5a','#d89a3a','#8a5a9a','#3a8a8a','#b8785a'],hat={ottoman:['turban','veil'],desert:['turban','veil'],sahel:['turban','veil'],swahili:['kufi','veil'],persia:['turban','veil'],india:['turban','veil'],java:['cone',''],china:['cone',''],japan:['cone',''],manila:['cone',''],tudor:['cap','hood'],iberia:['wide','hood'],venice:['cap','hood'],mexico:['wide','']}[st.st]||STYLE[st.st].hats;
 return{s:q,h:r()>.8?'#5a3a2a':'#1e1826',hs:f?(r()>.5?'long':'bun'):'short',c:cs[Math.floor(r()*7)],f:f?1:0,r:f||hat[0]=='turban'||hat[0]=='kufi'?1:0,hat:r()>.3?hat[f?1:0]:'',hc:cs[Math.floor(r()*7)]==cs[0]?'#f0e8d8':['#f0e8d8','#d8b060','#7a4a5a','#3a5a7a'][Math.floor(r()*4)],b:!f&&r()>.6?'#2a2024':''}}
const HAZE=memoK((w,h)=>{const g=mk(w,h),q=g.createRadialGradient(w/2,h*.48,Math.min(w,h)*.42,w/2,h*.48,Math.hypot(w,h)*.56);q.addColorStop(0,'rgba(235,225,255,0)');q.addColorStop(1,'rgba(235,225,255,.44)');g.fillStyle=q;g.fillRect(0,0,w,h);return g.canvas}),NW_={},FMV=(c,land)=>['whale','bub','shoal','bub','shoal'];
const canoe=()=>{const g=mk(60,22);poly(g,[[1,4],[12,11],[48,11],[59,4],[52,19],[9,19]],(x,y)=>ramp('#9a6238')[y>16?4:y<7?1:2]);g.canvas;for(let i=16;i<44;i+=9)ball(g,i,9,4,4,['#e0a040','#c03a4a','#6aa050','#e8d8a0'][(i/9|0)%4]);return outline(g).canvas};
const town_near=(l,x,y)=>l.some(n=>Math.abs(n.x-x)<2&&Math.abs(n.y-y)<2);
function build(){const c=S.city,fa=S.era>2026?NOW6[c]:0,nw=now_(c),st=nw?{...STYLE[CITY[c].st],...nw,tree:nw.tree||'tree',ship:nw.ship?.[0],ship2:nw.ship?.[1]}:STYLE[CITY[c].st],r=rng(S.seed+c.length*7919+c.charCodeAt(1)*131),seed=Math.floor(r()*9999),land=ROUTES.filter(r=>r[0]==c||r[1]==c).every(r=>r[3]=='land')||inland(c),flip=r()>.5,X=(x,w)=>flip?TW-x-w:x,solid=Array.from({length:TH},()=>Array(TW).fill(0)),ob=[],npc=[];
 const block=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(solid[j]&&i>=0&&i<TW)solid[j][i]=1};
 const wy=land?TH:19,isG=(x,y)=>{if(!land&&y>=wy*16-6)return 0;const m=vn(x/42,y/34,seed)+vn(x/12,y/9,seed+1)*.18,cx=Math.abs(x-W/2)/W,sm=(v,a,b)=>clamp((b-v)/(b-a),0,1),rd=Math.max(sm(Math.abs(y-168),16,46),sm(cx,.05,.15))*.34;return m-rd>.68?2:m-rd>.64&&h2(x>>1,y>>1,seed)>.5?1:0};
 /* lawns in a modern street have straight edges and a kerb */
 const wild=/^earth$/.test(st.g),bG={},lw0=(i,j)=>bG[i+','+j]??=isG(i*16+8,j*16+8)==2&&(!land||j<19)?1:0,lawn=(i,j)=>lw0(i,j)&&(lw0(i-1,j)||lw0(i+1,j))&&(lw0(i,j-1)||lw0(i,j+1)),isM=(x,y)=>{const i=x>>4,j=y>>4;if(!lawn(i,j))return 0;const a=x&15,b=y&15;return a<2&&!lawn(i-1,j)||a>13&&!lawn(i+1,j)||b<2&&!lawn(i,j-1)||b>13&&!lawn(i,j+1)?-1:2};
 const g=fa?FAR.ground(W,H,fa.gd,seed):ground(W,H,st.g,st.gr,seed,nw&&!wild?isM:isG);
 if(fa){const y0=land?320:284;for(let x=0;x<W;x++){r_(g,x,y0,1,2,'#ffffff');r_(g,x,y0+2,1,4,x%14<9?'#8affea':'#c07aff')}if(land)for(let y=330;y<H;y++)for(let x=0;x<W;x+=2)if((x*3+y*7)%23<2)r_(g,x,y,2,1,'#8affea')}
 else if(nw){if(!land)for(const y of[284]){r_(g,0,y,W,5,S.era>2026?'#7ad8c0':'#e8c840');for(let x=1;x<W;x+=4)r_(g,x,y+2,2,1,S.era>2026?'#4ab0a0':'#c8a020')}
  else{r_(g,0,322,W,3,'#d8dce4');r_(g,0,325,W,70,nw.rover?'#8aa890':'#4a4e5e');for(let i=0;i<260;i++)r_(g,(i*53)%W,326+(i*37)%68,2,1,nw.rover?'#9abaa0':'#565b6c');for(let x=4;x<W;x+=28)r_(g,x,358,16,2,'#f0f0e8');r_(g,0,392,W,2,'#e8c840');for(let i=0;i<5;i++)r_(g,216+i*7,328,4,62,'#e8ecf0')}}
 const shade=(x,y,w,h)=>{g.fillStyle='rgba(24,18,48,.3)';for(let j=0;j<h;j++)g.fillRect(x+j*.7|0,y-h+j+3,w,1)};
 const obj=(cv,x,by,w)=>{ob.push({c:cv,x:Math.round(x),y:Math.round(by-cv.height),b:by})};
 // landmark and houses
 if(fa)[[4,0],[94,1],[150,2],[246,0],[302,1],[396,2]].forEach(([x,q],i)=>{const h=FAR.house(fa.b[q],3,seed+i*31,{h:52+(i*17)%22,isle:1,rock:fa.rc});obj(h.c,x-12,74+(i*23)%30);ob[ob.length-1].bob=i+1});else if(nw?.sky)nw.sky.forEach(([x,q],i)=>{const b_=typeof q=='number'?nw.b[q]:q,h=MOD.house(b_,3,seed+i*31,{h:b_[2]-(i%2)*14,fut:S.era>2026,sky:1,scr:nw.scr&&i==1});obj(h.c,x,8*16+4+i%3*2)});const lm=fa?FAR.keep(landmark(c)):landmark(c);shade(W/2-60,9*16,140,20);obj(lm,W/2-88,9*16+4);block(10,6,9,3);
 const sp=[[1,9,5],[22,9,5],[2,15,5],[21,15,5]].map(([x,b,w])=>[X(x,w),b,w]),jobs=['','',...(r()>.5?['scale','cup']:['cup','scale'])];const spot={};
 sp.forEach(([x,b,w],i)=>{const q6=fa&&fa.b[(i+(seed%3))%3],h=fa?FAR.house(q6,w,seed+i*13,{sign:jobs[i],h:i>1?Math.min(88,q6[2]*.8):q6[2]}):nw?MOD.house(nw.b[(i+(seed%3))%nw.b.length],w,seed+i*13,{sign:jobs[i],h:i>1?Math.min(88,nw.b[(i+(seed%3))%nw.b.length][2]*.76):0,scr:nw.scr&&i<2||c=='hongkong'&&S.era==2026&&i==1,fut:S.era>2026}):house(st.h[Math.floor(r()*st.h.length)],w-(r()>.6&&!jobs[i]?1:0),seed+i*13,{sign:jobs[i]});shade(x*16+6,b*16,w*16,18);obj(h.c,x*16-12,b*16+4);if(h.smoke)ob[ob.length-1].smoke=[x*16-12+h.smoke[0]+4,b*16+4-h.c.height+6];block(x,b-2,w,2);if(jobs[i])spot[jobs[i]]=[x+Math.floor(w/2)+(x<14?1:-1),b]});
 // back row
 for(let i=0;i<TW;i+=3){if(i>8&&i<18)continue;obj(fa?FAR.tree(fa.tc,i):st.tree=='palm'?PROP.palm():st.tree=='cactus'?PROP.cactus():PROP.tree(st.tc),i*16+r()*20-8,(3+r()*1.4)*16)}
 const sx=X(8+Math.floor(r()*2),4);shade(sx*16+4,14*16-4,56,12);fa?obj(FAR.stall(fa.b[1][1]),sx*16-1,14*16-2):nw?obj(MOD.stall(...nw.st),sx*16-1,14*16-2):obj(stall(pick(['#c03a3a','#3a7ab0','#4a8a4a','#d08a2a'])),sx*16+2,14*16-2);block(sx,12,4,2);
 const free=(x,y)=>solid[y]&&!solid[y][x]&&!npc.some(n=>n.x==x&&n.y==y);
 // props
 const PR={barrel:()=>PROP.barrel(),crate:()=>PROP.crate(),pot:()=>PROP.pot(pick(['#e0703a','#e05a8a','#f0d040'])),sacks:()=>PROP.sacks(),lamp:()=>PROP.lamp(),torii:()=>PROP.torii(),cat:()=>PROP.barrel(),jarp:()=>PROP.pot('#f0f0f0'),pole:()=>PROP.pole()};for(const k in PROP)PR[k]??=()=>PROP[k]();
 for(const[x,b,w]of sp)for(const e of[x-1,x+w])if(r()>.35&&e>0&&e<TW-1&&free(e,b-1)&&(e<12||e>15)){const k=pick(st.pr.filter(k=>k!='torii'));obj(PR[k](),e*16-1,b*16+1);solid[b-1][e]=1}
 for(let i=0;i<9;i++){const x=1+Math.floor(r()*26),y=11+Math.floor(r()*7);if(Math.abs(x-13.5)<4||!free(x,y)||y==16||sp.some(q=>x>=q[0]-1&&x<=q[0]+q[2]&&y>=q[1]&&y<q[1]+2))continue;const t=r()>.72;obj(t?(fa?FAR.tree(fa.tc,x):st.tree=='palm'?PROP.palm():st.tree=='cactus'?PROP.cactus():PROP.tree(st.tc)):PR[pick(st.pr.filter(k=>k!='torii'))](),x*16-(t?12:1),y*16+15);solid[y][x]=1}
 if(st.pr.includes('torii')){obj(PROP.torii(),W/2-24,11*16);solid[10][12]=solid[10][15]=1}
 const wl=X(17,2);if(free(wl,12)&&free(wl+1,12)){obj(fa?FAR.big(['globe','gate','gateb'][seed%3]):nw?MOD.big(nw.big):S.era>=1973?PROP.neon():S.era>=1923?PROP.pillar():PROP.well(),wl*16+1,13*16);block(wl,12,2,1)}
 // water
 let water=null;if(!land){block(0,19,TW,TH-19);water=[0,1,2,3].map(f=>{const w=mk(W,(TH-19)*16);const R=ramp(nw?.sea||'#3f6fa0');for(let y=0;y<w.canvas.height;y++)for(let x=0;x<W;x++){const n=vn((x+f*2)/9,(y*2.2+f*3)/7,9)+vn((x-f*3)/4,y/2,11)*.3;r_(w,x,y,1,1,y<3&&h2(x>>1,f,2)>.35?'#d8f0f4':y<6?R[3]:n>.95?R[0]:n>.78?R[1]:n<.35?R[3]:R[2])}return w.canvas});
  if(fa)for(let y=0;y<14;y++)r_(g,0,19*16-11+y,W,1,mixc('#e8ecff',nw.sea,y/14));else WALL.stone(g,0,19*16-9,W,9,seed,STYLE[CITY[c].st].g=='sand'?'#c8a878':'#8a8c98');if(!fa)r_(g,0,19*16-11,W,3,ramp(STYLE[CITY[c].st].g=='sand'?'#d8bc90':'#a8aab4')[1]);
  const kind=c=='mexico'?null:st.ship,n=c=='mexico'?3:2;for(let i=0;i<n;i++){const cvs=kind?SHIP[i&&st.ship2?st.ship2:kind=='junk'&&i?'galleon':kind](i&&!st.ship2?['#6a5a4a','#3a3a4a','#8a5434'][seed%3]:undefined):canoe();ob.push({c:cvs,x:[flip?W-190:70,flip?20:W-140,W/2-20][i],y:(kind?17.6:20.6+i*.5)*16+(kind?i*8:0),b:9999+i,bob:i+1})}}
 else if(nw)obj(nw.rover?SHIP.manta():truck(),5*16,21.6*16);else for(let i=0;i<3;i++)obj(S.era>=1923?truck():camel(),(6+i*6)*16+r()*10,(21.5+i%2)*16);
 // people
 if(nw){const J=S.era>2026,V=(n,p)=>({n,p});Object.assign(NW_,{market:V(['Stallholder','檔主'],{...folk(c,1,r),hat:'',hp:'',top:'bib',c3:nw.st[1]}),money:V(J?['Exchange desk','兌換櫃枱']:['Currency counter clerk','找換店職員'],{s:CITY[c].sk,h:'#2a2430',hs:'short',c:'#f0f0f4',c2:'#2a8a5a',gl:'#2a2438',l:'#2a3048'}),inn:V(J?['Guesthouse host','旅舍主人']:['Hostel manager','民宿老闆'],{s:CITY[c].sk,h:'#5a3a2a',hs:'bun',f:1,c:'#e0588a',top:'knit',c3:'#f4ead2',l:'#4a5a8a'}),travel:V(land?J?['Rover driver','草地車司機']:['Lorry driver','貨車司機']:J?['Sail-ship pilot','帆船領航員']:['Cargo agent','貨運代理'],{s:CITY[c].sk,h:'#2a2024',hs:'short',c:J?'#2a9a8a':'#f07a28',c2:J?'#f4f0e4':'#e8f060',hat:'cap',hc:J?'#f4f0e4':'#f4f4f8',l:'#2a3048',b:'#4a3a34'})})}
 const add=(id,x,y,w,icon,o={})=>npc.push({id,x,y,px:x*16,py:y*16,d:'d',who:w,icon,t:r()*9,...o});
 const mr={n:['Merchant','老闆'],p:{...folk(c,1,r),r:1}},ch={n:['Money changer','找換商'],p:{...folk(c,2,r),b:'#6a6460',f:0,hs:'short',c:'#3a4a7a',c2:'#f0c850'}},inn={n:['Innkeeper','客棧老闆'],p:{...folk(c,3,r),c:'#a8583a',c2:'#f4ead2'}},cp={n:land?['Caravan leader','商隊隊長']:['Captain','船長'],p:{s:CITY[c].sk,h:'#3a2a24',hs:'short',hat:land?'turban':'wide',hc:land?'#c8503a':'#26345c',fe:land?'':'#d0503a',c:'#26406a',c2:'#f0c850',b:'#5a4a40'}};
 if(nw){Object.assign(mr,NW_.market);Object.assign(ch,NW_.money);Object.assign(inn,NW_.inn);Object.assign(cp,NW_.travel)}if(fa){const N6=(n,p)=>({n,p}),bt=(c,c2)=>({rb:1,c,c2});Object.assign(ch,N6(['Teller robot','兌換機械人'],bt('#5ac8b8','#ffe060')));Object.assign(inn,{p:{s:CITY[c].sk,h:'#ff7ad0',hs:'bun',f:1,r:1,c:'#f0f0ff',c2:'#ff8ae0'}});Object.assign(cp,N6(land?['Glider pilot','滑翔船領航員']:['Manta pilot','蝠鱝船領航員'],{s:CITY[c].sk,h:'#7af0e0',hs:'wavy',c:'#2a2458',c2:'#8affea',gl:'#5affe0',l:'#5a4a9a'}))}add('market',sx+1.5,12,mr,'bag',{back:1,go:[sx+1,14]});add('money',...spot.scale,ch,'scale');add('inn',...spot.cup,inn,'bed');add('keeper',14,10,C().k,hasPage()&&S.hint.includes(c)?'page':'talk');add('travel',flip?11:16,land?18:17,cp,land?mech().land||'camel':mech().ride?mech().ride[S.sail?1:0][2]:'sail');if(mech().wire&&on('tool'))add('cable',flip?9:18,13,{n:ERA.wireN||['Telegraph clerk','電報員'],p:fa?{rb:1,c:'#8a7af0',c2:'#5affe0'}:nw?{s:CITY[c].sk,h:'#2a2024',hs:'fringe',c:'#2ab0a0',top:'hoodie',c3:'#f4f0e8',l:'#3a4460',hp:'#f4f4f8'}:{s:CITY[c].sk,h:'#2a2024',hs:'short',hat:'cap',hc:'#26406a',c:'#26406a',c2:'#f0c850'}},'wire');
 if(S.home==c||S.got.length>=PAGES)add('clock',flip?18:9,16,CAST.clock,'star');if(S.rival)add('ines',flip?9:18,16,CAST.ines,'heart');
 for(const n of npc)if(!n.back)solid[n.y][n.x]=2;
 if(hasEx()&&on('tool'))for(const[x,y]of[[flip?18:9,15],[flip?20:7,17],[flip?19:8,17],[flip?18:9,17],[7,18],[20,18],[12,17]])if(free(x,y)&&!town_near(npc,x,y)){add('ex',x,y,{n:mech().letter&&lv()<2?['Letter-keeper','匯票掌櫃']:['Exchange clerk','交易所職員'],p:fa?{rb:1,c:'#2a2458',c2:'#ff8ae0'}:nw?{s:CITY[c].sk,h:'#1e1826',hs:'bob',f:1,c:'#2a3048',c2:'#f4f0e8',l:'#2a3048',gl:'#8a94a8'}:{...folk(c,9,r),c:'#2f5a4a',c2:'#f0c850'}},'chart');solid[y][x]=2;break}
 for(let i=0;i<(nw?5:3);i++){for(let k=0;k<40;k++){const x=4+Math.floor(r()*20),y=11+Math.floor(r()*7);if(free(x,y)&&!(x==14&&y==16)){add('w'+i,x,y,{n:['Local','路人'],p:folk(c,i+5,r)},i==0&&S.off?'quest':'',{roam:1,k:i});break}}}
 if(!S.eggs.includes(c)&&(!S.gd||S.trips))for(let k=0;k<90;k++){const x=1+Math.floor(r()*26),y=10+Math.floor(r()*8);if(free(x,y)&&Math.abs(x-14)>3&&y!=16){add('egg',x,y,CAST.pip,'',{hide:1});break}}
 if(CITY[c].wit&&on('witness'))for(let k=0;k<90;k++){const x=3+Math.floor(r()*22),y=11+Math.floor(r()*7);if(free(x,y)&&Math.abs(x-14)>3&&y!=16&&!town_near(npc,x,y)){add('witness',x,y,CITY[c].wit,S.names.includes(c)?'':'candle');solid[y][x]=2;break}}
 let cx=20,cy=16;for(let k=0;k<40;k++){cx=3+Math.floor(r()*22);cy=11+Math.floor(r()*6);if(free(cx,cy))break}
 const mv=nw?(fa?FMV(c,land):nw.m).map((k,i)=>({k,l:i%2,x:h2(i,3,seed)*W,v:({drone:1.1,rider:1.7,car:2,suv:1.4,boat:.5,whale:.35,bub:1.2,shoal:.7}[k])*(.85+h2(i,5,seed)*.4),l:k=='whale'?1:i%2,y:k=='whale'?8+h2(i,6,seed)*52:k=='shoal'?120+i*34:k=='bub'||k=='suv'?291:k=='drone'?40+h2(i,6,seed)*120:k=='rider'?290:k=='car'?i%2?352:384:326+i*22,c:fa?[fa.b[0][1],fa.b[1][1],fa.tc][i%3]:k=='car'||k=='suv'?CARC[(i+seed)%5]:k=='drone'?['#c89058','',nw.rc||'#5ac8b8'][i%3]:k=='boat'?['#f0a040','#e0607a','#3a7ac0'][i%3]:nw.rc,t:i*7})):[];
 town={c,g:g.canvas,ob,npc,mv,solid,water,wy,cat:{x:cx*16,y:cy*16+2,c:pick(['#e09048','#5a5a6a','#e8e0d4'])},parts:[],drops:Array.from({length:70},()=>[Math.random()*W,Math.random()*H])};
 P={x:14*16,y:16*16,d:'u',path:[],f:0};pip={x:P.x-14,y:P.y-10};size()}
function size(){const D=dpr(),r=$('stage').getBoundingClientRect(),w=Math.max(1,Math.round((r.width||innerWidth)*D)),h=Math.max(1,Math.round((r.height||innerHeight)*D));Z=Math.max(Math.round(w/(r.width<600?230:320)),Math.ceil(w/W),Math.ceil(h/H),1);VW=Math.ceil(w/Z);VH=Math.ceil(h/Z);const c=$('view');c.width=w;c.height=h;scr=c.getContext('2d');scr.imageSmoothingEnabled=false;buf=mk(VW,VH);
 const q=document.documentElement.style;q.setProperty('--fs',D>=2.8&&D<3.2?'16px':'15px');q.setProperty('--cs',D>=2.8&&D<3.2?'20px':'21px')}
const cell=()=>[Math.round(P.x/16),Math.round(P.y/16)];
function route(tx,ty,near){const[sx,sy]=cell(),q=[[sx,sy]],pr={[sx+','+sy]:null};let best=null,bd=1e9;while(q.length){const[x,y]=q.shift(),d=Math.abs(x-tx)+Math.abs(y-ty);if(d<bd&&!(near&&d==0)){bd=d;best=[x,y]}if(d==(near?1:0))break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+b,k=u+','+v;if(u<0||v<9||u>=TW||v>=TH||k in pr||town.solid[v][u]||town.npc.some(n=>n.roam&&n.x==u&&n.y==v))continue;pr[k]=[x,y];q.push([u,v])}}
 const o=[];let c=best;while(c&&pr[c+'']!==null){o.unshift(c);c=pr[c+'']}return o}
let goal=null;
/* buttons take you straight to a person; tapping the town walks there */
function jump(id){const n=town.npc.find(n=>n.id==id);if(!n||busy)return;const p=n.go?route(...n.go):route(n.x,n.y,1),q=p[p.length-1];if(q){P.x=q[0]*16;P.y=q[1]*16;cam.j=1;pip.x=P.x-14;pip.y=P.y-10}P.path=[];goal=n;meet()}
const GK={market:0,travel:'travel',keeper:'keeper',money:'money',inn:'inn',clock:'book',cable:'tool',ex:'tool',ines:'rival',witness:'witness'},shut=id=>GK[id]&&!on(GK[id])?1:0;
function walkTo(id){const n=town.npc.find(n=>n.id==id);if(!n||busy)return;goal=n;P.path=n.go?route(...n.go):route(n.x,n.y,1);if(!P.path.length)meet()}
async function meet(){const n=goal;goal=null;if(!n||busy||S.trip)return;if(town.lost){if(n!=town.askee)return;P.d=Math.abs(n.px-P.x)>Math.abs(n.py-P.y)?(n.px<P.x?'l':'r'):n.py<P.y?'u':'d';busy=true;$('nx').hidden=true;await town.asked();return}const dx=n.px-P.x,dy=n.py-P.y;P.d=Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d');if(!n.back&&!n.hide)n.d={l:'r',r:'l',u:'d',d:'u'}[P.d];busy=true;try{if(shut(n.id)){const x=nextStep();await say('pip','ok',T('lockd',{x:x?x[0]:''}))}else{S.nw=(S.nw||[]).filter(k=>k!=n.id);await ACT[n.roam?'local':n.id](n);await gStep();await tuCheck()}}finally{if(S){busy=false;save();hud();tell()}}}
/* in 2126 nobody walks: everyone stands on a disc of light */
const disc=(b,x,y,c)=>{x=Math.round(x);y=Math.round(y);b.fillStyle='rgba(20,14,40,.3)';b.fillRect(x,y+15,16,2);r_(b,x+1,y+11,14,3,/^#/.test(c||'')?c:'#8affea');r_(b,x-1,y+12,18,1,'#ffffff');r_(b,x+3,y+14,10,1,'#ffffff')};
let last=0;
function frame(t){requestAnimationFrame(frame);if(document.hidden||t-last<31)return;const dt=Math.min(3,(t-last)/33);last=t;clk++;if(sc){drawScene();return}if(jr){drawTrip();return}if(!town||$('game').hidden)return;
 // move
 const free=!busy&&$('panel').hidden;if(free){if(keys.size&&!P.path.length){const k=[...keys].pop(),v={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]}[k],[x,y]=cell(),a=x+v[0],b=y+v[1];P.d=k;if(town.solid[b]&&town.solid[b][a]===0&&b>8&&!town.npc.some(n=>n.roam&&n.x==a&&n.y==b))P.path=[[a,b]]}
  if(P.path.length){const[a,b]=P.path[0],tx=a*16,ty=b*16,s=2.1*dt*(window.__fast||1),dx=tx-P.x,dy=ty-P.y;P.d=dx?(dx<0?'l':'r'):dy<0?'u':dy>0?'d':P.d;P.x+=clamp(dx,-s,s);P.y+=clamp(dy,-s,s);P.f+=.2*dt;if(P.x==tx&&P.y==ty){P.path.shift();if(!P.path.length&&goal)meet()}}else P.f=0}
 for(const n of town.npc){if(!n.roam)continue;const tx=n.x*16,ty=n.y*16;if(n.px!=tx||n.py!=ty){n.px+=clamp(tx-n.px,-.8,.8);n.py+=clamp(ty-n.py,-.8,.8);n.t+=.12}else if(free&&goal!=n&&Math.random()<.012){const[a,b,d]=pick([[1,0,'r'],[-1,0,'l'],[0,1,'d'],[0,-1,'u']]),x=n.x+a,y=n.y+b;n.d=d;if(y>10&&y<18&&town.solid[y]&&town.solid[y][x]===0&&!P.path.some(p=>p[0]==x&&p[1]==y)&&!(cell()[0]==x&&cell()[1]==y))n.x=x,n.y=y}}
 pip.x+=(P.x+(P.d=='l'?15:-13)-pip.x)*.08;pip.y+=(P.y-15+Math.sin(clk/9)*2-pip.y)*.08;
 const tx=clamp(P.x+8-VW/2,0,Math.max(0,W-VW)),ty=clamp(P.y-VH*.62,0,Math.max(0,H-VH));cam[0]+=(tx-cam[0])*.14;cam[1]+=(ty-cam[1])*.14;if(cam.j){cam[0]=tx;cam[1]=ty;cam.j=0}
 if(town.shake>0)town.shake--;const q_=town.shake>0?town.shake/5:0,ox=Math.round(cam[0]+(Math.random()-.5)*q_),oy=Math.round(cam[1]+(Math.random()-.5)*q_),b=buf;b.drawImage(town.g,-ox,-oy);if(town.water)b.drawImage(town.water[(clk>>3)%4],-ox,town.wy*16-oy);
 for(const m of town.mv||[]){m.t++;m.x+=(m.l?-1:1)*m.v*(m.wait>0?0:1);if(m.wait>0)m.wait--;else if((m.k=='rider'||m.k=='bub'||m.k=='suv')&&Math.abs(m.x-P.x)<34&&Math.abs(P.y+16-m.y)<14&&(P.x>m.x)!=!!m.l)m.wait=6;if(m.x<-70)m.x=W+20;if(m.x>W+20)m.x=-60}
 const mvI=m=>m.k=='car'||m.k=='suv'?MOD.car(m.c,m.l):m.k=='rider'?MOD.rider(m.c,m.l,(m.t>>2)&1):m.k=='boat'?MOD.boat(m.c,m.l):m.k=='whale'?MOD.whale(m.c,(m.t>>4)&1):m.k=='bub'?MOD.bub(m.c,m.l,(m.t>>3)&1):m.k=='shoal'?MOD.shoal(m.c,(m.t>>3)&1):MOD.drone(m.c,(m.t>>1)&1);
 const L_=[...(town.mv||[]).filter(m=>!/drone|whale|shoal/.test(m.k)).map(m=>({b:m.k=='boat'?9000+m.y:m.y,f(){const c=mvI(m);b.drawImage(c,Math.round(m.x)-ox,Math.round(m.y-c.height+(m.k=='boat'?Math.sin(clk/20+m.t%7)*1.5:0))-oy)}})),...town.ob.map(o=>({b:o.b,f(){b.drawImage(o.c,o.x-ox,o.y-oy+(o.bob?Math.round(Math.sin(clk/18+o.bob)):0))}})),...town.npc.filter(n=>!n.hide).map(n=>({b:n.py+16,f(){const mv=n.px!=n.x*16||n.py!=n.y*16;const F6=S.era>2026&&!n.back;if(F6)disc(b,n.px-ox,n.py-oy,n.who.p.c2);else{b.fillStyle='rgba(20,14,40,.35)';b.fillRect(n.px+2-ox,n.py+12-oy,12,3)}b.drawImage(spr(n.who.p,n.d,mv&&!F6?1+(Math.floor(n.t*2)&1):0),Math.round(n.px)-2-ox,Math.round(n.py)-13-oy-(F6?2+((clk+n.x*9>>4)&1):0))}})),
  {b:P.y+16.1,f(){const F6=S.era>2026;if(F6)disc(b,P.x-ox,P.y-oy,'#ffe060');else{b.fillStyle='rgba(20,14,40,.4)';b.fillRect(P.x+2-ox,P.y+12-oy,12,3)}b.drawImage(spr(LOOK[S.look],P.d,P.path.length&&!F6?1+(Math.floor(P.f)&1):0),Math.round(P.x)-2-ox,Math.round(P.y)-13-oy-(F6?2+((clk>>4)&1):0))}},{b:town.cat.y+12,f(){b.drawImage(CT(town.cat.c,(clk>>5)&1),town.cat.x-ox,town.cat.y-oy)}}].sort((p,q)=>p.b-q.b);for(const o of L_)o.f();
 for(const m of town.mv||[])if(/drone|whale|shoal/.test(m.k)){const c=mvI(m),y=m.y+Math.sin(m.t/16)*4;b.fillStyle='rgba(20,14,40,.16)';b.fillRect(Math.round(m.x)+3-ox,Math.round(y)+58-oy,11,3);b.drawImage(c,Math.round(m.x)-ox,Math.round(y)-oy)}
 if(!town.lost&&!town.nopip)b.drawImage(PR_((clk>>2)&1),Math.round(pip.x)-ox,Math.round(pip.y)-oy);
 if(town.bits)for(const p of town.bits){p.x+=p.u;p.y+=p.v;p.v+=.28;if(p.y>P.y+14+p.g){p.y=P.y+14+p.g;p.v=0;p.u=0}r_(b,p.x-ox,p.y-oy,p.s,p.s,p.c)}
 // smoke
 if(clk%7==0)for(const o of town.ob)if(o.smoke)town.parts.push([o.smoke[0],o.smoke[1],0]);town.parts=town.parts.filter(p=>p[2]<70);for(const p of town.parts){p[2]++;p[0]+=.35;p[1]-=.4;b.globalAlpha=.55*(1-p[2]/70);const s=2+p[2]/14|0;r_(b,p[0]-ox,p[1]-oy,s,s,'#c8c4cc');b.globalAlpha=1}
 // the dream: soft edges, slow sparks
 if(S.era>2026){b.drawImage(HAZE(VW,VH),0,0);for(let i=0;i<16;i++){const x=(h2(i,1,7)*VW+Math.sin(clk/50+i)*9)|0,y=((h2(i,2,7)*VH-clk*(.12+h2(i,3,7)*.2))%VH+VH)%VH|0;b.globalAlpha=.35+.35*Math.sin(clk/18+i*2);r_(b,x,y,2,2,i%3?'#ffffff':'#ffe0a0')}b.globalAlpha=1}
 // weather
 if(S.wx=='dusk'||S.wx=='night'||S.wx=='rain'){b.globalCompositeOperation='multiply';b.fillStyle={dusk:'#ffc8a0',night:'#6a74b8',rain:'#a8b4cc'}[S.wx];b.fillRect(0,0,VW,VH);b.globalCompositeOperation='source-over'}
 if(S.wx=='night'){b.globalCompositeOperation='lighter';for(const n of town.npc)if(n.icon){b.globalAlpha=.12;for(const q of[20,13]){b.fillStyle='#ffb050';b.beginPath();b.arc(n.px+8-ox,n.py-oy,q,0,7);b.fill()}}b.globalAlpha=1;b.globalCompositeOperation='source-over'}
 if(S.wx=='rain'){b.fillStyle='rgba(210,228,250,.55)';for(const d of town.drops){d[0]-=1.5;d[1]+=6;if(d[1]>VH){d[1]=-6;d[0]=Math.random()*(VW+40)}b.fillRect(d[0]|0,d[1]|0,1,5)}}
 // a hidden story glints now and then
 for(const n of town.npc)if(n.hide){const k=(clk+n.x*17)%130;if(k<26){const x=n.px+8-ox,y=n.py+8-oy,s=k<6||k>20?1:k<10||k>16?2:3;r_(b,x-s,y,s*2+1,1,'#fff6c0');r_(b,x,y-s,1,s*2+1,'#fff6c0');r_(b,x,y,1,1,'#fff')}}
 // markers
 for(const n of town.npc)if(n.ask||n.icon&&!shut(n.id)&&!town.lost){const y=Math.round(n.py-(n.back?47:32)+Math.sin(clk/12+n.t)*1.5)-oy,x=Math.round(n.px-2)-ox;r_(b,x,y,20,18,'#1a1430');r_(b,x+1,y+1,18,16,'#fdf6e4');r_(b,x+8,y+18,4,2,'#1a1430');b.drawImage(IMG(icK(n.ask?'talk':n.icon),n.icon=='candle'?'#e0b04a':''),x+2,y+1)}
 if(goal||P.path.length){const p=P.path[P.path.length-1];if(p){const s=(clk>>3)&1;b.strokeStyle='#ffe080';b.lineWidth=1;b.strokeRect(p[0]*16+2+s-ox+.5,p[1]*16+2+s-oy+.5,11-s*2,11-s*2)}}
 if(town.dark>0){b.globalAlpha=town.dark--/24;r_(b,0,0,VW,VH,'#0d1024');b.globalAlpha=1}
 scr.drawImage(buf.canvas,0,0,VW*Z,VH*Z)}
const EC={hide:'#b0562c',rope:'#c9a865',log:'#8a5a38',book:'#7a3b1d',bar:'#e8b030',heap:'#f0b92a',coin:'#b8843c'};const memo=f=>{const m={};return(...a)=>m[a]||(m[a]=f(...a))},CT=memo((c,f)=>cat(c,f)),PR_=memo(f=>parrot(f)),IMG=memo((k,c)=>{const t=mk(16,16);GI[k](t,c||undefined);return t.canvas});
const keys=new Set(),KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d'};
addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(talking&&$('card').hidden&&(e.key==' '||e.key=='Enter')&&!e.target.closest('#ch')){e.preventDefault();adv?.();return}if(e.key=='Escape'&&!$('panel').hidden){closeP();return}const k=KM[e.key];if(k&&!$('game').hidden&&$('panel').hidden){e.preventDefault();goal=null;keys.add(k)}else if((e.key==' '||e.key=='Enter')&&e.target==document.body&&town&&!busy){const[x,y]=cell(),n=town.npc.find(n=>Math.abs((n.go?n.go[0]:n.x)-x)+Math.abs((n.go?n.go[1]:n.y)-y)<=1);if(n){e.preventDefault();goal=n;meet()}}});
addEventListener('keyup',e=>keys.delete(KM[e.key]));addEventListener('blur',()=>keys.clear());
const tapTown=e=>{if(talking&&$('card').hidden){adv?.();return}if(sc){const D=dpr(),q=$('view').getBoundingClientRect();sc.tap?.((e.clientX-q.left)*D/Z,(e.clientY-q.top)*D/Z);return}if($('hub').classList.contains('open')){fold(0);return}if(busy||!town||!$('panel').hidden)return;const D=dpr(),R_=$('view').getBoundingClientRect(),x=(e.clientX-R_.left)*D/Z+cam[0],y=(e.clientY-R_.top)*D/Z+cam[1],n=town.npc.filter(n=>Math.abs(n.px+8-x)<13&&y>n.py-(n.icon?(n.back?48:33):15)&&y<n.py+(n.back?34:18)).sort((a,b)=>Math.abs(a.px+8-x)-Math.abs(b.px+8-x))[0];if(n&&e.type=='pointerdown'){goal=n;P.path=n.go?route(...n.go):route(n.x,n.y,1);if(!P.path.length)meet();return}goal=null;const now=cell();P.path=route(clamp(Math.floor(x/16),0,TW-1),clamp(Math.floor((y+4)/16),9,TH-1))};
$('view').addEventListener('pointerdown',tapTown);addEventListener('resize',()=>{ATT=null;if(buf){size();cam.j=1}});

/* ---------- Conversations ---------- */
const btn=(k,c,t)=>ic(k,c)+esc(t);
const ACT={
async market(n){S.mw=n.who;await panel(market)},
async money(){await panel(money)},
async travel(){sel=null;await panel(map)},
async inn(n){for(;;){const a=await say(n.who,'happy',T('igreet'),[btn('coin','#e8b030',T('iwork')),btn('talk','',T('irum')),btn('bag','',T('iup')),esc(T('bye'))]);if(a==3)return;
 if(a==0){const g=work();sfx.coin();hud();await say(n.who,'ok',T('worked',{n:amtd(g)}));if(mech().boom&&S.slip&&!S.crashed&&S.day>=S.crashAt)await crashed();return}
 if(a==1){if(S.rum>1){await say(n.who,'ok',T('nonews'));continue}const s=S.shocks[S.rum];S.rum++;if(s&&rnd()<.6)await say(n.who,'sly',shk(s));else{const c=pick(roads()).to,g=pick(CITY[c].want);remember(c);await say(n.who,'ok',T('rprice',{c:cn(c),g:gn(g),n:amtd(mid(c,g))}))}}
 if(a==2){const u=CAPS[S.cap+1];if(!u){await say(n.who,'ok',T('upmax'));continue}const p=amtd(u[1]);if(!canPay(loc(u[1]))){await say(n.who,'ok',T('upx',{n:p}));continue}if(await say(n.who,'ok',T('upq',{a:room(),b:u[0]+(S.perk=='tote'?6:0),n:p}),[esc(T('yes')),esc(T('no'))])==0){upgrade();sfx.good();hud()}}}},
async keeper(n){const c=C();if(questReady()){const q=deliver();sfx.coin();hud();await say('keep','happy',T('qdone',{g:gn(q.g),m:amtd(q.rew)}))}
 if(!S.met[S.city]){S.met[S.city]=1;if(!S.first)await say('keep','happy',L(c.hi));{const i=S.vis%2*2;S.sy={...S.sy,[S.city]:[i]};await say('keep',i?'happy':'ok',L(c.say[i][0]))}await task(1);return}
 for(;;){const m=[];if(!S.friend[S.city]||hasPage())m.push(['quiz',btn(hasPage()?'page':'star','',T(hasPage()?'askpg':'lendh'))]);m.push(['lm',btn(S.lm[S.city]?'map':'star','',T('landm'))],['lg',btn(S.tongue[S.city]?'talk':'star','',T('tongue'))],['more',esc(T('more'))],['bye',esc(T('bye'))]);
 const k=m[await say('keep','ok',T('again'),m.map(x=>x[1]))][0];if(k=='bye')return;if(k=='quiz'){await task();if(!town||town.c!=S.city)return}if(k=='more'){const sn=(S.sy??={})[S.city]??=[],nx=[0,1,2].find(i=>!sn.includes(i)&&!(S.era==1346&&S.slip&&S.city=='kaffa'&&i==1));if(nx!=null){sn.push(nx);await say('keep',['ok','sly','happy'][nx],L(c.say[nx][0]));continue}const s_=S.shocks.find(s=>s.k!='crash');if(s_&&rnd()<.6)await say('keep','sly',T('gossip',{n:shk(s_)}));else{const g=pick(forSale());await say('keep','ok',T('gossip0',{g:gn(g),c:cn(bestFor(g).c)}))}};
 if(k=='lm'){await card(`<div class="arr"><img src="${LMU(S.city)}" alt=""><h2>${esc(L(c.lm.n))}</h2></div>`);const i=((S.li??={})[S.city]??-1)+1;S.li[S.city]=i;await say('keep',['ok','happy','sly'][i%3],L(c.lm.t[i%3]));S.lm[S.city]=1;save()}
 if(k=='lg'){await say('keep','happy',L(c.lg));if(lang=='zh'&&/^(hongkong|guangzhou|canton)$/.test(S.city)){S.tongue[S.city]=1;sfx.good();save();continue}await card(`<div class="arr">${ic('talk','','style="width:72px;height:72px"')}${c.ph.map(p=>`<p class="big ph"><b>${esc(p[0])}</b><span>${esc(lang=='zh'?p[2]:p[1])}</span></p>`).join('')}</div>`);const i=Math.floor(rnd()*3),w0=town.npc.find(n=>n.roam)?.who||TA,o=shuf([0,1,2]);for(;;){const a=o[await say(w0,'happy',T('l_say',{p:c.ph[i][0]}),o.map(q=>esc(T('l_a'+q))))];if(a==i){S.tongue[S.city]=1;sfx.good();save();await say('keep','happy',T('lok'));break}sfx.bad();await say('nar','ok',T('l_no'))}}}},
async egg(n){const g=C().eg;S.eggs.push(S.city);gift(8/SC);town.npc=town.npc.filter(x=>x!=n);sfx.good();save();await card(`<div class="pg">${ic(g.i,EC[g.i]||'#e8b030','style="width:112px;height:112px"')}<p>${T('eggf')}</p><h2>${esc(L(g.n))}</h2></div>`);for(const[w,t]of g.t)await say(w,w=='pip'?'ok':'ok',L(t));sfx.coin();toast(`${ic('coin','#c0ccd8')}<span>+${8/SC} · ${T('eggs')} ${S.eggs.length} / ${CK.length}</span>`)},
async witness(n){const w=C().wit;if(S.names.includes(S.city)&&!S.hlp?.[S.city]&&coins()/PESO>=w.cost+1&&!L(w.out).includes('“')&&!L(w.out).includes('「')){if(await say(n.who,'ok','……',[btn('coin','#c0ccd8',T('help',{n:w.cost})),esc(T('bye'))])==0){takeG(w.cost*PESO);(S.hlp??={})[S.city]=1;S.helped=(S.helped||0)+1;hud();save();await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${esc(L(w.n))}</h2><p>${esc(L(w.out))}</p></div>`)}return}
 if(S.names.includes(S.city)){await say(n.who,'happy',S.hlp?.[S.city]?T('witbh'):L(w.t[1]));return}
 if(C().bro&&!S.broker){S.broker=1;for(const b of C().bro)await say('broker','sly',b[lang=='zh'?2:1],b==C().bro[C().bro.length-1]?[esc(T('walk'))]:undefined);await say('broker','ok',T('bro_x'));await say('nar','ok',T('bro_y'))}
 for(const[i,t]of w.t.entries())await say(n.who,i==2?'sad':'ok',L(t));const can=coins()/PESO>=w.cost+1,a=await say('me','sad','……',[...(can?[btn('coin','#c0ccd8',T('help',{n:w.cost}))]:[]),esc(T('listen'))]);
 S.names.push(S.city);n.icon='';if(can&&a==0){takeG(w.cost*PESO);hud();(S.hlp??={})[S.city]=1;S.helped=(S.helped||0)+1;save();await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${esc(L(w.n))}</h2><p>${esc(L(w.out))}</p></div>`)}else save()},
async local(n){if(n.icon=='quest'&&S.off){const q=S.off;const a=await say(n.who,'ok',T(q.by>S.day+5e3?'qgive0':'qgive',{n:q.n,g:gn(q.g),c:cn(q.to),d:q.by-S.day,m:amtd(q.rew)}),[btn('quest','',T('yes')),esc(T('no'))]);if(a==0){q.pay={c:cur(),n:loc(q.rew)};S.quest=q;S.off=null;n.icon='';sfx.good();await say(n.who,'happy',T('qok'))}return}const s_=S.shocks.find(s=>s.k!='crash');if(sick(S.city)&&n.k)await say(n.who,'sad',T(n.k==1?'sick1':'sick2'));else if(n.k<2)await say(n.who,pick(['ok','happy','sly']),L(C().tip[S.era==1346&&S.slip&&S.city=='kaffa'?1:n.k]));else if(s_)await say(n.who,'sly',T('gossip',{n:shk(s_)}));else{const g=pick(forSale()),b=bestFor(g);await say(n.who,'ok',T('gossip0',{g:gn(g),c:cn(b.c)}))}},
async ines(){const b=bestDeal();if(b&&S.rival==1){S.rival=2;const lie=rnd()<.2,g=lie?pick(forSale()):b.g,to=lie?pick(roads()).to:b.to;await say('ines','sly',T('rival',{g:gn(g),c:cn(to)}))}else await say('ines','happy',T('drink'))},
async ex(n){xt=S.tut?.k||null;await panel(exch)},
async cable(n){const o=shuf(CK.filter(c=>c!=S.city)).sort((a,b)=>far(S.city,a)-far(S.city,b)).slice(0,6),pr=10;for(;;){const near=roads().map(r=>r.to).concat(o).filter((c,i,a)=>a.indexOf(c)==i).slice(0,5),a=await say(n.who,'ok',T('wireq',{n:amtd(pr)}),[...near.map(c=>btn('wire','',cn(c))),esc(T('bye'))]);if(a>=near.length)return;if(!canPay(loc(pr))){await say(n.who,'sad',T('poor'));return}cover(loc(pr));S.purse[cur()]=Math.max(0,have()-loc(pr));remember(near[a]);learn('wire');sfx.coin();hud();save();const c=near[a],p=S.seen[c].p,g=CITY[c].want.slice().sort((x,y)=>p[y]/GOODS[y].b-p[x]/GOODS[x].b).slice(0,3),s=S.shocks.find(s=>s.c==c);await say(n.who,'happy',`${cn(c)}${lang=='zh'?'：':': '}${g.map(g=>gn(g)+' '+P$(p[g])).join(lang=='zh'?'、':', ')}${lang=='zh'?'。':'.'}${s?' '+shk(s):''}`)}},
async clock(){const o={p:PAGES,f:FARE};if(S.got.length<PAGES||!canGo()){await play('clock',o);if(!spDone())await say('clock','ok',T('ck',{x:Object.entries(needs()).filter(([k])=>!met(k)).map(([k,n])=>T('a_'+k,{n})).join(lang=='zh'?'、':', ')}));return}if(await say('clock','happy',L(STORY.end[0][2]),[btn('star','',T('home')),esc(T('stayq'))])!=0)return;S.won=S.day||1;save();log80(S);saveLog();for(const[w,m,t]of STORY.end.slice(1))await say(w,m,L(t));await ending()}};
const wmsg=m=>T(m.k,{c:m.c?cn(m.c):'',n:m.n,g:m.g?(lang=='en'?low(m.g):gn(m.g)):'',i:L(CAST.ines.n)});const PN=/^(Chinese|Persian|Turkish|Murano|Venetian|Indian|Japanese|Japan|Korean|Bengal|English|French|German|Swiss|Sheffield|Black Sea|Tang|Khotan|Sumatran|Gulf|Córdoba|Northern|Manila|Malabar|Spanish|Mexican|African|Swahili|Ottoman|Bohemian|Assam|Ceylon|Darjeeling|Brazilian|Australian|California|Iznik|T-|US |Wedgwood|Paris|Egyptian|Olive)/,low=g=>PN.test(gn(g))?gn(g):gn(g)[0].toLowerCase()+gn(g).slice(1),nice=t=>lang!='en'?t:t.replace(/(^|[.!?…] )([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const shk=s=>nice(L(SHOCK[s.k]||(s.k=='crash'?['Markets everywhere are down.','各地市場一片低迷。']:s.k)).replace(/\{n\} is cheap/,'cheap {n}').replace(/\{n\} is scarce/,'not enough {n}').replace(/No \{n\} (reaches|gets into|gets to)/,'No {n} getting to').replace('{n}',s.g?(lang=='en'?low(s.g):gn(s.g)):'').replace('{c}',cn(s.c)));
const card=h=>new Promise(r=>{const c=$('card');c.innerHTML=h;c.hidden=false;c.scrollTop=0;$('cont').textContent=T('cont4');sync();const e=()=>{if(c.hidden)return;c.hidden=true;c.onclick=$('cont').onclick=null;sync();r()};setTimeout(()=>{c.onclick=e;$('cont').onclick=()=>{sfx.tap();e()}},250)});
const bigPage=()=>{sfx.good();return card(`<div class="pg">${ic('page','','style="width:128px;height:128px"')}<h2>${T('gotpage',{a:S.got.length,b:PAGES})}</h2>${ERA.WORDS?`<p class="big word">${wordAt(S.got.length-1,lang=='zh')}</p>`:''}</div>`)};
const LMe=memo((y,c)=>landmark(c,y).toDataURL()),LMU=c=>LMe(S?.era||1600,c);
const arriveCard=()=>card(`<div class="arr"><img src="${LMU(S.city)}" alt=""><h2>${lang=='zh'?`${C().n[1]} <small>${C().n[0]}</small>`:C().n[0]}</h2><p>${esc(L(C().hi))}</p><p class="dim">${lang=='en'&&S.era<2026?T('today'):''}${esc(S.era==2026?L(C().now).replace('即今日的',''):L(C().now))}</p></div>`);

/* ---------- Panels ---------- */
let pr=null,cur_=null,sel=null,bt='j';
function panel(f){return new Promise(r=>{pr=r;cur_=f;sel=null;$('panel').hidden=false;f();sync();$('pb').scrollTop=0;f==map&&map()})}
function closeP(){if($('panel').hidden)return;$('panel').hidden=true;sync();const r=pr;pr=null;cur_=null;r&&r()}
/* h fills the upper screen, a fills the deck */
const show=(t,k,h,a,kc='')=>{const y=$('pb').scrollTop;$('pt').innerHTML=`${ic(k,kc)}<h2>${esc(t)}</h2>`;$('pb').innerHTML=h;if(cur_!=book)$('act').classList.remove('sm');$('act').innerHTML=a;$('pb').scrollTop=y;strip();setTimeout(tuLight,0)};
const BK=()=>`<button data-a="close">${T('back')}</button>`;
const slot=(g,p,q,on,m,mk)=>`<button class="slot${on?' on':''}" data-a="sel" data-v="${g}" data-m="${m}">${mk?`<i>${mk}</i>`:''}${gic(g)}${q?`<b class="q">${q}</b>`:''}<small>${esc(gn(g))}</small><span>${p}</span></button>`;
let qty=1;
/* what every known city pays for g, longest bar first; old news fades */
function bars(g){const kn=CK.filter(c=>c==S.city||S.seen[c]).map(c=>({c,p:c==S.city?mid(c,g):S.seen[c].p[g],o:c==S.city?0:S.day-S.seen[c].d})).sort((a,b)=>b.p-a.p),me=kn.find(x=>x.c==S.city),l=kn.filter(x=>x!=me).slice(0,4);l.push(me);l.sort((a,b)=>b.p-a.p);const mx=l[0].p,un=lv()<2?CK.filter(c=>c!=S.city&&!S.seen[c]&&CITY[c].want.includes(g)).slice(0,4):[];
 return `<div class="bars" role="list">${l.map(x=>`<div role="listitem" class="${x==me?'me':''}${x.o>90?' old':''}"><span>${CITY[x.c].want.includes(g)&&lv()<2?ic('heart'):''}${esc(x==me?T('here'):cn(x.c))}</span><i><b style="width:${Math.max(4,x.p/mx*100)}%"></b></i><em>${P$(x.p)}</em></div>`).join('')}</div>${un.length?`<div class="chips">${ic('heart')}${un.map(c=>`<span>${esc(cn(c))} ?</span>`).join('')}</div>`:''}`}
const signed=n=>(n>=0?'+':'−')+num(Math.abs(n));
function legRows(){const l=S.legs?.[S.legs.length-1];if(!l||l.net==null)return'';const q=k=>(l[k]||0)/PESO,ks=['goods','fare','loss','int','fx','pen','inv','oth'].filter(k=>Math.abs(q(k))>=.05),mx=Math.max(...ks.map(k=>Math.abs(q(k))),.1);
 return `<h3>${T('r_h')}${l.a?` <small class="dim">${esc(cn(l.a))} → ${esc(cn(l.c))}</small>`:''}</h3>${ks.map(k=>`<div class="lr"><span>${T('r_'+k)}</span><i>${q(k)<0?`<b class="neg" style="right:50%;width:${-q(k)/mx*50}%"></b>`:`<b style="left:50%;width:${q(k)/mx*50}%"></b>`}</i><em class="${q(k)<0?'dn':'up'}">${signed(q(k))}</em></div>`).join('')}<div class="lr tot"><span>${T('r_net')}</span><i></i><em class="${l.net<0?'dn':'up'}">${signed(l.net/PESO)}</em></div>`}
function fortune(){const w=[...(S.legs||[]).map(l=>l.w),netW()].map(x=>x/PESO);if(w.length<3)return'';const W=300,H=90,lo=Math.min(0,...w),hi=Math.max(FARE,...w),X=i=>i/(w.length-1)*(W-8)+4,Y=v=>H-6-(v-lo)/(hi-lo||1)*(H-12);return `<h3>${T('hist')}</h3><svg class="fort" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('hist')}: ${signed(w[w.length-1])}"><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="#8a94b0"/><line x1="0" x2="${W}" y1="${Y(FARE)}" y2="${Y(FARE)}" stroke="#ffd860" stroke-dasharray="4 4"/><polyline points="${w.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#6ad06a" stroke-width="3"/>${w.map((v,i)=>`<rect x="${X(i)-3}" y="${Y(v)-3}" width="6" height="6" fill="#fdf6e4"/>`).join('')}</svg>`}
async function life(k,n){const e=EV[k],o={n:amt(n,HARD),c:cn(S.trip?S.trip.to:S.city)},f=x=>L(x).replace(/\{(\w)\}/g,(_,q)=>o[q]);if(e.p)await say('me','sad',f(e.p));const poor=e.go[0](n)<0&&coins()/PESO<n+2,a0=await say(e.w,'sad',f(e.t),(poor?[1]:[0,1]).map(i=>esc(f(e.a[i])))),a=poor?1:a0;lifeDo(k,a,n);if(S.trip){if(e.d)S.trip.days+=e.d[a];S.trip.e.done=1}a==0?sfx.good():sfx.tap();save();await say(e.w,a?'sad':'happy',f(e.r[a]))}
async function echo(){const r=lifeEcho();if(!r)return;busy=true;save();r.good?sfx.good():sfx.bad();await say(r.k=='label'||r.k=='coins'?EV.news.w:r.w,r.good?'happy':'sad',L(r.t).replace('{n}',amt(r.n,HARD)));hud()}

const wantedBag=()=>Object.keys(S.cargo).filter(g=>C().want.includes(g)&&S.cargo[g].q>rsv(g)&&sellG(g,1)>S.cargo[g].cost/S.cargo[g].q);
/* best place you know of to sell g */
const knownBest=g=>CK.filter(c=>c!=S.city&&S.seen[c]).map(c=>({c,p:S.seen[c].p[g]*.95})).sort((a,b)=>b.p-a.p)[0];
function market(){const bag=Object.keys(S.cargo),sale=forSale(),gd=S.gd&&S.gs<4;if(sel&&(S.sm?!S.cargo[sel]:!sale.includes(sel)))sel=null;
 if(!sel){const w=bag.find(g=>C().want.includes(g))||(gd&&S.gs==2&&bag[0]);S.sm=w||!sale.length?1:0;sel=w||(gd&&S.gs==0&&S.g0?S.g0.g:null);if(sel)qty=S.sm?Math.max(1,S.cargo[sel].q-rsv(sel)):Math.max(1,safeBuy(sel))}
 const g=sel,x=g&&S.cargo[g],bm=g=>{const r=mid(S.city,g)/GOODS[g].b;return r<.8?`<span class="up">▼</span>`:r>1.2?`<span class="dn">▲</span>`:''},pf=g=>sellG(g,1)-S.cargo[g].cost/S.cargo[g].q;let act;
 if(!g)act=`<div class="ai">${ic('bag','','style="width:48px;height:48px"')}<div><h2>${T('market')}</h2><p>${T('picks')}</p></div></div>`;
 else{const M=S.sm?x.q:gd?Math.max(1,safeBuy(g)):maxBuy(g);qty=clamp(qty||1,M?1:0,M);const t=S.sm?sellG(g,qty):buyG(g,qty),r=mid(S.city,g)/GOODS[g].b,tips=[];
  if(S.sm){const p=(t-x.cost*qty/x.q)/Math.max(1,qty);tips.push(`<p>${T('paid1',{n:P$(x.cost/x.q)})} · <span class="${p>=0?'up':'dn'}">${T(p>=0?'prof':'lossn',{n:P$(Math.abs(p))})}</span></p>`);if(rsv(g))tips.push(`<p class="dn">${T('rsv',{n:Math.min(x.q,rsv(g))})}</p>`);if(tax(S.city,g))tips.push(`<p class="dn">${T('tar',{n:S.tar[S.city]})}</p>`)}
  else tips.push(`<p class="${r<.8?'up':r>1.2?'dn':'dim'}">${T(r<.8?'cheaph':r>1.2?'dearh':'okh')}${GOODS[g].w>1?` · ${T('spc',{n:GOODS[g].w})}`:''}</p>`);
  const kb=lv()&&rk()>=3?null:knownBest(g),w=roads().map(r=>r.to).filter(c=>CITY[c].want.includes(g)),hb=!lv()&&bestFor(g);
  if(gd&&!S.gs&&S.g0?.g==g)tips.push(`<p>${ic('map')}${T('sellat',{c:cn(S.g0.c),n:P$(mid(S.g0.c,g)*.95)})}</p>`);else if(!S.sm||x&&!C().want.includes(g)){if(hb&&hb.v>(S.sm?x.cost/x.q:mid(S.city,g))*1.08)tips.push(`<p>${ic('map')}${T('sellat',{c:cn(hb.c),n:P$(hb.v)})}</p>`);else if(kb&&kb.p>mid(S.city,g)*1.05)tips.push(`<p>${ic('map')}${T('sellat',{c:cn(kb.c),n:P$(kb.p)})}</p>`);else if(lv()<2&&w.length)tips.push(`<p>${ic('map')}${T('wantat',{c:w.slice(0,3).map(cn).join(lang=='zh'?'、':', ')})}</p>`)}
  if(S.auto&&cur()!=HARD&&t&&on('money'))tips.push(`<p class="dim">${cic(cur())}${T('inlocal',{n:amt(loc(t))})}</p>`);tips.push(`<p class="dim">${esc(L(GOODS[g].f))}</p>`);
  if(!S.sm&&M&&coins()-t<Math.min(...roads().map(r=>fareG(ride(r)))))tips.unshift(`<p class="dn">${T('keepf')}</p>`);const why=!M?T(space()<GOODS[g].w?'full':'poor'):'';
  act=`<div class="ai">${gic(g,'style="width:54px;height:54px"')}<div><h2>${esc(gn(g))}</h2>${tips.join('')}</div></div>${mech().fair&&on('tool')&&!S.sm&&C().make.includes(g)?`<div class="r2"><button data-a="fair" data-v="" class="${S.fair?'':'on'}">${T('fairq')}</button><button data-a="fair" data-v="1" class="${S.fair?'on':''}">${ic('heart')}${T('fairy')}</button></div>`:''}
  <div class="qty"><button data-a="q" data-v="-1" aria-label="−1">−</button><b>${qty}</b><button data-a="q" data-v="1" aria-label="+1">+</button><button data-a="q" data-v="99">${T('max')}</button>${on('haggle')?`<button data-a="hag" ${S.hag?'disabled':''}>${ic('talk')}${T('hagb')}</button>`:'<span></span>'}</div>
  <div class="r2 b"><button class="go ${S.sm?'sell':''}${gd&&(S.gs==0&&!S.sm||S.gs==2&&S.sm)?' hot':''}" data-a="${S.sm?'sell':'buy'}" ${M?'':'disabled'}>${why||`${T(S.sm?'sell':'buy')} ${qty} · ${cic(dc())}${P$(t)}`}</button>${BK()}</div>`}
 if(!g)act+=`<div class="r2">${on('haggle')?`<button data-a="hag" ${S.hag?'disabled':''}>${ic('talk')}${T('hagb')}</button>`:''}${BK()}</div>`;
 const wb=wantedBag();
 show(T('market'),'bag',`${bag.length?`<h3>${T('bag')} <small>${used()} / ${room()}</small></h3><div class="grid">${bag.map(g=>slot(g,`<span class="${pf(g)>=0?'up':'dn'}">${P$(sellG(g,1))}</span>`,S.cargo[g].q,S.sm&&g==sel,1,C().want.includes(g)&&lv()<2?ic('heart'):'')).join('')}</div>${wb.length>1?`<button data-a="sellw">${T('sellw',{n:amtd(wb.reduce((a,g)=>a+sellG(g,S.cargo[g].q-rsv(g)),0))})}</button>`:''}`:''}
 <h3>${T('stall')}${bag.length?'':` <small>${used()} / ${room()}</small>`}</h3><div class="grid">${sale.map(g=>slot(g,P$(buyG(g,1))+bm(g),0,!S.sm&&g==sel,'',C().make.includes(g)?ic('star'):'')).join('')}</div>
 <p class="dim">${ic('star')}${T('made')}　${ic('heart')}${T('want')}</p>${g&&on('news')?`<h3>${T('comp',{g:esc(gn(g))})}</h3>${bars(g)}`:''}`,act)}
const dueTxt=()=>S.due>9e4||!on('money')?T('nodue'):S.rate?T('rate2',{r:num(S.rate*100)})+' · '+(S.due<S.day?T('duepast'):T('dueleft',{n:S.due-S.day})):'';
function money(){const cu=cur(),man=!S.auto,fo=man?Object.keys(S.purse).filter(c=>c!=cu&&num(S.purse[c])!='0'):[],tr=c=>`<span class="tr" title="${T('trust')}">${[.6,.8,.92,.96,.985].map(q=>`<i class="${CUR[c].t>=q?'on':''}"></i>`).join('')}</span>`,B='style="width:48px;height:48px"',w=S.auto?wal():purseH();
 show(T('moneyb'),'scale',`<div class="coin">${cic(cu,B)}<div><b class="big">${esc(L(CUR[cu].n))}</b><p>${esc(L(CUR[cu].f))}</p><p>${T('trust')} ${tr(cu)}</p>${S.auto&&cu!=HARD?`<p>${amt(1,HARD)} = ${amt(PESO/cv(cu,S.city))}</p>`:''}</div></div>
 ${fo.map(c=>`<div class="sw"><div>${cic(c,B)}<b>${num(S.purse[c])}</b><small>${esc(cnm(S.purse[c],c))}</small></div><span class="ar">→</span><div>${cic(cu,B)}<b>${num(S.purse[c]*rate(c,cu))}</b><small>${esc(cnm(S.purse[c]*rate(c,cu),cu))}</small></div><button data-a="sw" data-v="${c}|${cu}|1">${T('swap')}</button></div>`).join('')}
 ${man&&cu!=HARD&&have()*rate(cu,HARD)>=.5?`<div class="coin">${cic(HARD,B)}<div><b class="big">${T('hardq')}</b><p>${amt(have())} → ${amt(have()*rate(cu,HARD),HARD)}</p><p>${T('trust')} ${tr(HARD)}</p><div class="tabs"><button data-a="sw" data-v="${cu}|${HARD}|.5">${T('half')}</button><button data-a="sw" data-v="${cu}|${HARD}|1">${T('swap')}</button></div></div></div>`:''}
 <div class="tabs"><button data-a="auto" data-v="1" class="${man?'':'on'}">${T('autoon')}</button><button data-a="auto" data-v="" class="${man?'on':''}">${T('autooff')}</button></div>${man?'':`<p class="dim">${T('autot',{c:cnm(2,HARD)})}</p>`}`,
 S.debt>.5?`<div class="ai">${ic('owe','','style="width:54px;height:54px"')}<div><h2>${T('owe2',{n:H$(S.debt)})}</h2><p>${dueTxt()}</p></div></div><div class="r2"><button data-a="repay" data-v=".5" ${w>=S.debt/2?'':'disabled'}>${T('payhalf')}</button><button class="go" data-a="repay" data-v="1" ${w>0?'':'disabled'}>${w<S.debt?T('paysome',{n:num(w)}):T('payall')}</button></div><div class="r2">${BK()}</div>`:`<div class="ai">${ic('star','','style="width:54px;height:54px"')}<div><h2>${T('free')}</h2></div></div><div class="r2">${BK()}</div>`)}
/* ---------- Small tasks: something to look at and move, in place of a quiz ---------- */
let MG=null;const mini=o=>new Promise(r=>{MG=o;panel(()=>MG&&MG.draw()).then(()=>{const x=MG?.res;MG=null;r(x)})}),mgDone=(v,ms=700)=>{MG.res=v;MG.over=1;MG.draw();setTimeout(()=>MG&&closeP(),ms)};
const mgAct=(b='')=>`<div class="r2">${b}${BK()}</div>`,mgHead=(i,c,t,p)=>`<div class="ai">${ic(i,c,'style="width:48px;height:48px"')}<div><h2>${esc(t)}</h2><p>${esc(p)}</p></div></div>`;
/* the picture on the torn page: the landmark, cropped close, on a sky with nothing repeated */
function tornPic(){const s=landmark(S.city,S.era),W=s.width,H=s.height,d=s.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=0,t=H,q=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>20){a=Math.min(a,x);b=Math.max(b,x);t=Math.min(t,y);q=Math.max(q,y)}const w=b-a+1,h=q-t+1,g=mk(w+4,Math.max(h+16,Math.round(w*.7))),X=w+4,Y=g.canvas.height;for(let y=0;y<Y;y++)r_(g,0,y,X,1,mixc('#8fb8d8','#f8e0b0',y/Y));ball(g,Math.round(X*.12),12,6,6,'#fff0b0');for(let i=0;i<9;i++)r_(g,X*(i+.5)/9-6+h2(i,3,1)*5|0,4+h2(i,1,5)*Y*.4|0,8+h2(i,2,3)*8|0,3,'#ffffffd0');r_(g,0,Y-7,X,7,'#a8905c');for(let x=0;x<X;x+=3)r_(g,x,Y-7+(h2(x,1,2)*5|0),2,1,'#c8b078');g.drawImage(s,a,t,w,h,2,Y-h-3,w,h);return g.canvas}
function gTorn(h){const cv=tornPic(),n=4+Math.min(4,h>>1),u=cv.toDataURL();let o;do{o=shuf([...Array(n).keys()])}while(o.every((x,i)=>x==i));let a=-1;
 return mini({get ord(){return o},draw(){const ok=o.every((x,i)=>x==i);show(cn(S.city),'page',`<div class="torn${ok?' ok':''}" style="aspect-ratio:${cv.width}/${cv.height}">${o.map((x,i)=>`<button data-a="mg" data-v="${i}" class="${i==a?'on':''}" aria-label="${i+1}" style="background-image:url(${u});background-size:${n*100}% 100%;background-position:${x/(n-1)*100}% 0"></button>`).join('')}</div>`,mgHead('page','',cn(S.city),T('m_torn'))+mgAct())},
 on(v){if(this.over)return;v=+v;sfx.tap();if(a<0)a=v;else{[o[a],o[v]]=[o[v],o[a]];a=-1}if(o.every((x,i)=>x==i)){sfx.good();mgDone(1,900)}else this.draw()}})}
function gCoins(h){const n=Math.min(9,3+Math.max(0,h)),bad=Math.floor(rnd()*n),at=Array(n).fill(0),log=[];let w=h<2?3:2,tilt=0,pk=0;const cc='#e8b030',cw=(s)=>at.reduce((a,x,i)=>a+(x==s?1-(i==bad?.3:0):0),0);
 return mini({bad,draw(){const pan=s=>`<div class="pan">${at.map((x,i)=>x==s?`<b>${i+1}</b>`:'').join('')}</div>`;show(T('m_pick'),'scale',`<div class="bal"><i class="beam" style="transform:rotate(${tilt*7}deg)"></i><i class="post"></i><div class="pans">${[1,2].map((s,i)=>`<div style="transform:translateY(${(i?1:-1)*tilt*12}px)">${pan(s)}</div>`).join('')}</div></div><div class="cns">${at.map((x,i)=>`<button data-a="mg" data-v="c${i}" class="${pk?'pk':x?'on':''}">${ic('coin',cc)}<b>${i+1}</b></button>`).join('')}</div>${log.map(l=>`<p class="dim">${l}</p>`).join('')}`,
  mgHead('coin',cc,T('m_pick'),T(pk?'m_picks':'m_coins'))+`<div class="r2"><button data-a="mg" data-v="w" ${w&&!pk&&at.includes(1)&&at.includes(2)?'':'disabled'}>${T('m_weigh',{n:w})}</button><button data-a="mg" data-v="p" class="${pk?'on':'go'}">${T('m_picks')}</button></div>`+mgAct())},
 on(v){if(this.over)return;if(v[0]=='c'){const i=+v.slice(1);if(pk){if(i==bad)sfx.good();else sfx.bad();at.fill(0);mgDone(i==bad?1:-1,500);return}sfx.tap();at[i]=(at[i]+1)%3;tilt=0}else if(v=='w'){const d=cw(1)-cw(2);tilt=Math.abs(d)<.01?0:d>0?-1:1;w--;sfx.coin();const s=k=>at.map((x,i)=>x==k?i+1:0).filter(Boolean).join(' ');log.push(`${s(1)}　${tilt?tilt<0?'▼ ▲':'▲ ▼':'='}　${s(2)}`)}else{pk=pk?0:1;sfx.tap()}this.draw()}})}
function gStall(h){const n=h>=3?4:3,gs=shuf([...new Set([...C().want,...forSale()])]).slice(0,n);let v;do{v=gs.map(g=>({g,q:1+Math.floor(rnd()*6),s:Math.floor(rnd()*6)}))}while((()=>{const r=v.map(x=>x.q/(x.s+.7)).sort((a,b)=>b-a);return r[0]<r[1]*1.5||r[0]>r[1]*(h>=3?2.6:6)})());const best=v.reduce((a,x,i)=>x.q/(x.s+.7)>v[a].q/(v[a].s+.7)?i:a,0),man=i=>spr(folk(S.city,i,()=>h2(i,S.vis,7)),'r',0).toDataURL();
 return mini({bad:best,draw(){show(T('market'),'bag',v.map((x,i)=>`<button class="stl${this.pick==i?' on':''}" data-a="mg" data-v="${i}"><span>${gic(x.g)}${esc(gn(x.g))}</span><span class="cr">${Array.from({length:x.s},()=>gic(x.g)).join('')||'—'}</span><span class="qu">${Array.from({length:x.q},(_,k)=>`<img src="${man(i*7+k)}" alt="">`).join('')}</span></button>`).join(''),mgHead('bag','',cn(S.city),T('m_stall'))+mgAct())},
 on(k){if(this.over)return;this.pick=+k;+k==best?sfx.good():sfx.bad();mgDone(+k==best?1:-1,600)}})}
async function task(first){const pg=hasPage(),h=lv()?HARDER():0,k0=taskKind();let k=k0,r=null;
 if(k=='bring'){const g=Object.keys(S.cargo).filter(g=>C().want.includes(g)&&S.cargo[g].q>rsv(g)).sort((a,b)=>GOODS[a].b-GOODS[b].b)[0],a=await say('keep','ok',T('k_bring',{g:gn(g)}),[btn('bag','',T('give1')),esc(T('no'))]);if(a==0){dropCargo(g,1);sfx.coin();hud();r=1}else k='torn'}
 if(k!='bring'){await say('keep','ok',T(k=='torn'?pg?'k_torn':'k_torn2':'k_'+k,{n:h<2?3:2}));r=await({torn:gTorn,coins:gCoins,stall:gStall})[k](h)}
 if(r==null)return;S.lt=k;if(r<0){S.day++;save();await say('keep','sad',T(k=='coins'?'tn2':'tn3'));return}
 const fr=!S.friend[S.city];S.friend[S.city]=1;await say('keep','happy',T({torn:'ty1',coins:'ty2',stall:'ty3',bring:'ty4'}[k]));if(fr)Object.keys(S.friend).length==1?await say('keep','happy',T('friend')):toast(`${ic('heart')}<span>${T('friend')}</span>`);
 if(pg){S.got.push(S.city);save();hud();await bigPage();const n=S.got.length;for(const[k,v]of beats())if(n>=v&&!S.beat[k]){S.beat[k]=1;if(k=='all'&&mech().boom&&!S.crashed){if(!S.slip){await play('slip');slip()}await crashed()}if(k=='all'&&S.debt<.5&&spDone()){for(const[w,m,t]of STORY.all.slice(0,-1))await say(w,m,L(t));await say('pip','happy',T('allx',{f:amt(FARE,HARD)}))}else {const no=k=='p5'&&STORY.p5n&&S.did?.rival!==0;await play(no?'p5n':S.crashed&&STORY[k+'c']?k+'c':k,{f:FARE,h:cn(S.home)});if(k=='p5'&&!no&&[1600,1880,2026,FUT].includes(S.era)){gift(25/SC);sfx.coin()}}}}
 if((mech().boom||mech().plague)&&!S.slip&&S.beat.p3){await play('slip');const had=slip();sfx.good();save();hud();await say('pip','ok',S.debt>.5&&lv()?T('jump',{d:date(S.due)}):T('jump0'));if(S.dead){S.dead=0;await say('pip','sly',T('dead'))}else if(had)await say('pip','sly',T('oldm'))}
 if(S.got.length<PAGES){const h=hintPage();if(h)await say('keep','ok',T(pg?'nextp':'nopage',{c:cn(h)}))}else if(pg){await say('pip','happy',T('anyw'));enter();busy=true}
 const kp=town.npc.find(n=>n.id=='keeper');if(kp)kp.icon='talk'}
async function crashed(){crash();sfx.bad();save();const r=marginCheck();await play('crash');if(r)await say('pip','sad',T('mcall',{n:amt(r.l/PESO,HARD)}));hud()}
/* ---------- What comes back from the road ---------- */
const AGEK=['vnok','vnbad','crlate','bkcall','mcall','ivok','ivbad','chlate','chok','chbad','svok','race','sg1','sg2','sg3'],cnm1=c=>L(CUR[c].n);
async function ageSay(m){const n=m.n!=null?amt(m.n,HARD):'',o={n,c:m.c?(CITY[m.c]?cn(m.c):cnm1(m.c)):'',g:m.g?gn(m.g):'',t:m.to?cn(m.to):'',q:m.q};
 if(m.k=='vnok'||m.k=='vnbad'){m.k=='vnok'?sfx.coin():sfx.bad();await say(PF[m.p],m.k=='vnok'?'happy':'sad',T(m.k,o))}
 else if(m.k=='crlate'){sfx.bad();await say(TB,'sad',T('crlate',o))}
 else if(m.k=='race')await say('ines','sly',T('race',o));
 else if(m.k=='sg1')await say(SHINE,'happy',T('sg1'));
 else if(m.k=='sg2'||m.k=='sg3')await say('pip','ok',T(m.k));
 else if(m.k=='ivok'){sfx.coin();toast(`${cic(m.c)}<span class="up">${T('ivok',{c:o.c,n})}</span>`);await wait(500)}
 else if(m.k=='chlate')await say('pip','sad',T('chlate',{...o,n:m.n}));
 else if(m.k=='chok'){sfx.good();await say('pip','happy',T('chok',o))}
 else if(m.k=='svok'){m.ok?sfx.good():sfx.bad();await say('pip',m.ok?'happy':'sad',T(m.ok?'svok':'svbad',{x:m.ls.map(([g,n])=>`${gn(g)} ${n}`).join(lang=='zh'?'、':', ')||'—',v:amtd(m.wv),c:amtd(m.pd)}));if(m.left)await say('pip','ok',T('svleft',{n:amtd(m.left)}))}
 else if(m.k=='bkcall'){sfx.bad();const ok=all_()>=bkOwe(),a=await say('bea','sly',T('bkcall',{n:amtd(bkOwe())}),[...(ok?[btn('coin','#c0ccd8',T('crp',{n:amtd(bkOwe())}))]:[]),esc(T('bkno'))]);if(ok&&a==0){S.bk.t=-1;bankPay();sfx.coin();await say('bea','happy',T('bkok'))}else{bankSeize();sfx.bad();await say('bea','ok',T('bkt'))}save();hud()}
 else{sfx.bad();await say('pip','sad',T(m.k,o))}}
/*__DEMO__*/
/* the problem of the age, seen first on somebody else */
async function scene1(){if(!S.nv||S.sc1||!rk()||!S.trips)return;S.sc1=1;busy=true;for(const[w,m,t]of SCN[rk()])await say(w,m,L(t));flag('ex');save()}
/* ---------- The exchange: one tab for each thing you have learned ---------- */
const KI={part:['shoe',''],cred:['tally',''],fwd:['quest',''],loan:['chart',''],hedge:['scale',''],chain:['gear','#9ab8d0'],salv:['screw','']};let xt=null;
const xTabs=()=>KINDS.filter(k=>k!='gap'&&(k!='chain'||chOn())&&(has(k)||!S.nv&&(k=='fwd'&&lv()==2||k=='loan'&&mech().boom||k=='cred'&&mech().letter)));
function sparks(c){const v=[...(S.fh?.[c]||[]),1+(S.fx[c]||0)],lo=Math.min(...v),hi=Math.max(...v),r=Math.max(.02,hi-lo);return `<span class="spk">${v.map((x,i)=>`<i class="${i==v.length-1?'on':''}" style="height:${6+(x-lo)/r*22}px"></i>`).join('')}</span>`}
function exch(){const Ts=xTabs();if(!Ts.includes(xt))xt=Ts[Ts.length-1];const h=[],nt=(i,t,b='')=>`<div class="note">${i}<span>${t}</span>${b}</div>`,B=(a,v,t,off,c='')=>`<button class="${c}" data-a="${a}" data-v="${v}" ${off?'disabled':''}>${t}</button>`,I=(k,c)=>ic(k,c||'','style="width:40px;height:40px"'),H=g=>amt(g/PESO,HARD);
 if(xt=='part'){const l=partLot();S.pt?.forEach((p,i)=>{const v=S.vn.find(v=>v.p==i),c=p.off?.c,pr=c&&l&&S.seen[c]?P$(S.seen[c].p[l.g]):'?';h.push(`<div class="coin"><img class="pf" src="${faceURL(PF[i],'ok')}" alt=""><div><b>${esc(L(PF[i].n))}</b><p>${p.ok.length?p.ok.slice(-6).map(x=>x?'<span class="up">○</span>':'<span class="dn">×</span>').join(' '):`<span class="dim">${T('newp')}</span>`}</p>${v?`<p class="dim">${T('outp',{g:gn(v.g)})}</p>`:c?`<p>${T('topl',{c:cn(c)})}${l?` · ${T('topp',{g:gn(l.g),n:pr})}`:''}</p>${l?B('vsend',i,T('sendp',{n:l.n,g:gn(l.g)})):''}`:''}</div></div>`)});if(!l)h.push(`<p class="dim">${T('nolot')}</p>`)}
 if(xt=='cred'){if(has('cred')){const nd=needs().cred||0;if(nd)h.push(`<div class="pgs">${Array.from({length:nd},(_,i)=>`<span class="${i<did('cred')?'':'off'}">${ic('star')}</span>`).join('')}</div>`);const c=S.crd,o=S.co;
   if(c)h.push(nt(I('tally'),`${T('crd',{n:H(c.a),d:date(c.by)})}<br>${left(c.by)}`,B('crpay',1,T('crp',{n:H(c.a)}),S.trips<=c.t||all_()<c.a,'go')));
   else if(S.cban)h.push(`<p>${T('crban')}</p><p class="dim">${T('crban2')}</p>`);
   else if(o){const n=Math.min(o.n,Math.floor(space()/GOODS[o.g].w));h.push(nt(gic(o.g,'style="width:40px;height:40px"'),`${T('crq',{n:Math.max(1,n),g:gn(o.g)})}<br><span class="dn">${T('crd',{n:H(o.a*Math.max(1,n)/o.n),d:date(S.day+o.d)})}</span><br>${left(S.day+o.d)}`,B('crtake',1,T(n<1?'crfull':'crt'),n<1)))}else h.push(`<p class="dim">${T('crno')}</p>`)}
  if(mech().letter)h.push(`<h3>${T('lt')}</h3><div class="coin">${I('seal')}<div><p>${T('exg0')}</p>${S.letter?`<p class="up">${T('lth',{n:amtd(S.letter)})}</p>`:''}<div class="tabs">${[.5,1].map(f=>B('seal',f,T('ltin',{n:num(dv(all_()*f))}),all_()*f<5)).join('')}${S.letter?B('unseal',1,T('ltout'),0,'go'):''}</div></div></div>`)}
 if(xt=='fwd'){const ln=o=>T('fwl',{n:o.n,g:gn(o.g),c:cn(o.c),d:date(o.by),p:amt(o.p/PESO,HARD)});if(S.fw.length)h.push(`<h3>${T('mine')}</h3>`+S.fw.map((o,i)=>nt(gic(o.g),esc(ln(o))+'<br>'+left(o.by),o.c==S.city?B('dfw',i,T('deliver'),!(S.cargo[o.g]?.q>=o.n),'go'):`<b>${S.cargo[o.g]?.q||0}/${o.n}</b>`)).join(''));
  h.push(`<h3>${T('fw')}</h3>`+(S.fo.map((o,i)=>nt(gic(o.g),esc(ln(o))+'<br>'+left(o.by),B('sfw',i,T('sign'),S.fw.length>3))).join('')||'<p class="dim">—</p>'))}
 if(xt=='loan'){if(has('loan')){const b=S.bk;if(b){const w=bkOwe();h.push(`<div class="coin">${I('coin','#e8b030')}<div><p class="dim">${T('bkn',{n:H(b.a)})}${b.m?' · '+T('bkm'):''}</p><b class="big ${w<b.a?'up':'dn'}">${T('bko',{n:H(w)})}</b><i class="sh"><b style="width:${clamp(w/b.a*70,2,100)}%"></b></i>${S.trips<=b.t?`<p class="dim">${T('bkw')}</p>`:B('bpay',1,T('bkp',{n:H(w)}),all_()<w,'go')}</div></div>`)}else h.push(nt(I('coin','#e8b030'),T('bkq',{n:H(bkSize())})+(markLoan()?`<br><span class="dim">${T('bkm')}</span>`:''),B('bborrow',1,T('bkb'))))}
  if(mech().boom&&S.slip){const p=stockP();h.push(`<h3>${T('st')}</h3><div class="coin">${I('chart')}<div><p>${T(S.crashed?'stc':'str')}</p><p>${T('stp',{n:amtd(p)})}</p>${S.stk?`<p class="${S.stk*p>=(S.stkc||0)?'up':'dn'}">${T('sth',{q:num(S.stk),n:amtd(S.stk*p)})}</p>`:''}${S.mg?`<p class="dn">${T('mgo',{n:amtd(S.mg)})}</p>`:''}<div class="tabs">${[.25,1].map(f=>{const q=Math.floor(all_()*f/p);return B('stb',f,T('stb',{n:num(q)}),q<1||S.mg)}).join('')}</div><div class="tabs">${has('loan')&&!S.crashed?B('mgbuy',1,T('mgb'),all_()*1.5<p||S.mg):''}${B('sts',1,T('sts'),!S.stk,'go sell')}</div></div></div>`)}}
 if(xt=='hedge'){const lk=S.iv.some(v=>v.k),pf=x=>`<span class="${x>0?'up':'dn'}">${signed(x/PESO)}</span>`;if(S.iv.length)h.push(`<h3>${T('hsec1')}</h3>`);for(const[i,v]of S.iv.entries()){const w=v.n*(v.k||fxv(v.c));h.push(nt(cic(v.c),`${T('hq2',{d:date(v.by),n:amt(v.n,v.c)})} ${left(v.by)}<br>${T(v.k?'hsafe':'hq3',{x:H(w),p:pf(w-v.cost)})}${v.k?'':`<br><span class="dim">${T('hrisk')}</span>${sparks(v.c)}`}`,v.k?`<b>${T('hk')}</b>`:B('hlock',i,T('hl',{n:P$(lockFee(v))}),lk||all_()<lockFee(v))))}if(lk)h.push(`<p class="dim">${T('h1')}</p>`);
  h.push(`<h3>${T('hsec2')}</h3>`);for(const[i,o]of(S.io||[]).entries()){const w=o.n*fxv(o.c);h.push(nt(cic(o.c),`<span class="dn">${T('hq1',{a:H(o.cost)})}</span><br>${T('hq2',{d:date(S.day+o.d),n:amt(o.n,o.c)})}<br>${T('hq3',{x:H(w),p:pf(w-o.cost)})}${sparks(o.c)}`,B('htake',i,T('hb'),S.iv.length>2||all_()<o.cost)))}if(!S.io?.length)h.push('<p class="dim">—</p>')}
 if(xt=='chain'){const c=S.ch,U_=PARTS.reduce((a,[g])=>a+GOODS[g].b,0),nn=c?c.n:tuOn('chain')?1:clamp(Math.round(Math.max(60,worth())*PESO*.55/U_),1,14),sz=c?chSize(c):nn*(tuOn('chain')?.5:1),sum=`<p>${T('chsum',{a:H(sz*U_),b:H(sz*U_*1.24)})}</p>`;
  if(!c)h.push(nt(I('phone'),`${T('chq',{n:sz})}<br><span class="dn">${T('chd',{d:date(S.day+[80,58,50][lv()]+(tuOn('chain')?40:0))})}</span>`,B('chbook',1,T('chb')))+sum);
  else{const got=PARTS.filter(([g])=>c.p[g]).length;h.push(`<div class="pgs">${PARTS.map(([g])=>`<span class="${c.p[g]?'':'off'}">${gic(g)}</span>`).join('')}</div><p>${T('chn',{n:got})} · ${T('chd',{d:date(c.by)})} ${left(c.by)}</p>${got==4?`<p class="up">${T('chall')}</p>`:sum}`);
   const op=(g,m,k)=>{const by=S.day+partDays(g,m);return B('chord',g+'|'+m,`${T(k,{p:P$(partCost(g,m))})}<small class="${by>c.by?'dn':'dim'}">${T('chd2',{d:date(by)})}</small>`,all_()<partCost(g,m))};
   for(const[g,m]of PARTS){const p=c.p[g];h.push(nt(gic(g),`${esc(gn(g))} <span class="dim">${esc(cn(m))}</span>${p?`<br><span class="${p.by>c.by?'dn':'up'}">${p.by<=S.day&&!p.late?T('chin'):T('cheta',{d:date(p.by)})}</span>`:m==S.city?'':`<br><span class="dim">${T('chgo',{c:cn(m)})}</span>`}`)+(p?'':`<div class="tabs">${m==S.city?op(g,'here','chship')+(m==LINE?'':op(g,'air','chair')):op(g,'agent','chag')}</div>`))}}}
 if(xt=='salv'){const v=S.sv,ls=l=>l.map(([g,n])=>`<span class="mt">${gic(g)}${esc(gn(g))} ${n}</span>`).join(lang=='zh'?'、':', ')||'—',big=k=>ic(...LOTS[k].i,'style="width:40px;height:40px"');
  if(v)h.push(`<h3>${T('svh',{n:esc(L(LOTS[v.k].n))})}</h3>`+(v.m?nt(big(v.k),`${T('svwt',{d:date(v.by)})} ${left(v.by)}<br>${ls(lotOut(v,'care'))}`):nt(big(v.k),T('svc'))+['care','fast'].map(m=>{const l=lotOut(v,m);return nt(I('screw'),`${ls(l)}<br><span class="${lotVal(l)>=v.cost?'up':'dn'}">${T('svw',{n:H(lotVal(l))})}</span>`,B('svcut',m,`${T(m=='care'?'svc1':'svc2')}<br><small>${m=='care'?T('svc1s',{d:date(S.day+careDays())}):T('svc2s')}</small>`))}).join('')));
  else for(const[i,o]of(S.so||[]).entries()){const l=lotOut(o,'care',o.s?o.q:1),q=o.q<.86?0:o.q<1.06?1:2;h.push(nt(big(o.k),`<b>${T('svl',{n:esc(L(LOTS[o.k].n)),p:H(o.cost)})}</b><br>${T(o.s?'svis':'svin',{x:ls(l)})}<br>${T('svw',{n:H(lotVal(l))})}<br><span class="${o.s?['dn','','up'][q]:'dim'}">${T(o.s?'svg'+q:'svq')}</span>`)+`<div class="tabs">${o.s?'':B('svpeek',i,T('svp',{n:P$(peekFee(o))}),all_()<peekFee(o))}${B('svtake',i,T('svb'),all_()<o.cost,'go')}</div>`)}if(!v&&!S.so?.length)h.push('<p class="dim">—</p>')}
 const n=needs()[xt];show(T('t_'+xt),KI[xt][0],h.join(''),`<div class="ai">${ic(KI[xt][0],KI[xt][1],'style="width:48px;height:48px"')}<div><h2>${T('t_'+xt)}</h2><button class="dmw" data-a="demo" data-v="${xt}">${T('dmw')}</button>${n?`<p>${T('a_'+xt,{n})}</p><p class="${met(xt)?'up':'dim'}">${did(xt)} / ${n}</p>`:`<p class="dim">${date(S.day)}</p>`}</div></div>${Ts.length>1?`<div class="r2 xt">${Ts.map(k=>`<button data-a="xt" data-v="${k}" class="${k==xt?'on':''}" aria-label="${T('t_'+k)}">${ic(...KI[k])}</button>`).join('')}</div>`:''}<div class="r2">${BK()}</div>`,KI[xt][1])}
const AGEACT={mg(v){MG&&MG.on(v)},xt(v){xt=v;sfx.tap();exch();$('pb').scrollTop=0},vsend(v){sendPart(+v)&&(sfx.good(),1)},crtake(){takeCred()&&sfx.good()},crpay(){payCred()&&sfx.coin()},bborrow(){bankBorrow()&&sfx.coin()},bpay(){bankPay()&&sfx.coin()},mgbuy(){buyMargin()&&sfx.coin()},htake(v){takeBill(+v)&&sfx.good()},hlock(v){lockBill(+v)&&sfx.coin()},demo(v){sfx.tap();demo(v)},chbook(){bookLine()&&sfx.good()},chord(v){const[g,m]=v.split('|');orderPart(g,m)&&sfx.coin()},svpeek(v){peekLot(+v)&&sfx.good()},svtake(v){takeLot(+v)&&sfx.good()},svcut(v){const r=cutLot(v);if(!r)return;if(r.wait){sfx.good();return}r.ok?sfx.good():sfx.bad();toast(`${ic('screw')}<span>${r.ls.map(([g,n])=>gic(g)+n).join(' ')||'—'}${r.left?' · +'+amtd(r.left):''}</span>`)}};
const goalRows=()=>Object.entries(needs()).map(([k,n])=>`<p>${ic(...KI[k])}${T('a_'+k,{n})}</p>${prog(KI[k][0],KI[k][1],did(k),n)}`).join('');
const aboutHTML=()=>`<p>${T('about')}</p><p>${T('about2')}</p><p class="dim">${T('about3')}</p>`;
const LAND='__LAND__',XY=([lo,la])=>[(lo+130)*3,(62-la)*3];
function curve(p){const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;for(let t=0;t<1;t+=.04){const f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-e[k])*t*t+(3*b[k]-a[k]-3*c[k]+e[k])*t*t*t);o.push([f(0),f(1)])}}return o}
let MAPBG=null;const mapBase=()=>{if(MAPBG)return MAPBG;const w=435,h=161,m=mk(w,h);m.save();m.scale(.5,.5);m.fillStyle='#fff';m.fill(new Path2D(LAND));m.restore();const a=m.getImageData(0,0,w,h).data,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>120,g=mk(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=A(x,y);let c;if(l){const la=62-y/1.5,j=(vn(x/7,y/6,8)-.5)*9,lo=x/1.5-130,dry=(la+j>15&&la+j<33&&lo*1.5+j>-28&&lo*1.5+j<87)||Math.hypot(lo*1.5-26,(la+22)*1.5)+j<11||Math.hypot((lo-131)*.8,la+25)+j<13,n=vn(x/6,y/5,4)+h2(x,y,2)*.25;c=!A(x,y+1)?'#7a5a3a':!A(x,y-1)?'#d8e08a':dry?(n>.75?'#ecd08a':n<.35?'#c89a58':'#dcb870'):(n>.8?'#a8c860':n<.35?'#4f8a48':'#76a850')}else{const e=A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1);c=e?'#a8dce0':(y%6==0&&h2(x>>2,y)>.8)?'#6aa4c4':vn(x/20,y/14,8)>.55?'#4a86b0':'#437ca6'}r_(g,x,y,1,1,c)}return MAPBG=g.canvas};
function map(){const only=S.gd&&S.gs<4&&S.g0&&!S.trips?S.g0.c:null,rs=roads().filter(r=>!only||r.to==only);if(!sel||!rs.some(r=>r.to==sel)){const h=S.hint.find(c=>!S.got.includes(c));const q=tuStep(),z=q&&q.n=='travel'&&q.c;sel=only||(z&&hop(z))||(h&&hop(h))||rs[0].to}const to0=rs.find(r=>r.to==sel),to=ride(to0);const g=mk(435,161);g.drawImage(mapBase(),0,0);for(const r of ROUTES){const on=r[0]==S.city||r[1]==S.city,hot=on&&sel&&(r[0]==sel||r[1]==sel),ps=r[4]?[curve([CITY[r[0]].at,...r[4],CITY[r[1]].at].map(XY))]:(r[5]||[[CITY.manila?.at,[128,20],[163,31]],[[-133,30],[-116,24],CITY.mexico?.at]]).map(s=>curve(s.map(XY)));for(const p of ps)p.forEach(([x,y],i)=>{if(i%(on?3:4)<(on?2:1))r_(g,x/2,y/2,hot?2:1,hot?2:1,hot?'#ffe060':on?'#fff':'#26406a')})}
 const D=CITY[sel],f=fareG(to),ins=insG(to),cg=cargoCost()&&on('ins'),tot=f+(S.insure&&cg?ins:0),ok=canPay(loc(tot)),fast=mech().ride&&to.kind=='sea'&&on('tool');
 show(T('travel'),'map',`<div id="mw"><div id="mm"><img src="${g.canvas.toDataURL()}" alt="">${CK.map(c=>{const[x,y]=XY(CITY[c].at),go=rs.some(r=>r.to==c),pg=S.hint.includes(c)&&!S.got.includes(c),q=S.quest?.to==c;return`<button class="pin${c==S.city?' me':go?' go':''}${c==sel?' on':''} ${c}" style="left:${x}px;top:${y}px" data-a="${go?'pin':''}" data-v="${c}" ${go?'':'tabindex="-1"'}><i></i><span>${pg?ic('page'):''}${q?ic('quest'):''}${c==S.home?ic('star'):''}${sick(c)?'<em>✕</em>':''}${esc(cn(c))}</span></button>`}).join('')}</div></div>
 <p class="dim">${T('pickc')}</p>`,`<div class="ai"><img class="lm" src="${LMU(sel)}" alt=""><div><h2>${S.hint.includes(sel)&&!S.got.includes(sel)?ic('page'):''}${esc(cn(sel))}</h2><p>${ic(to.v||(to.kind=='sea'?'sail':'camel'))}${T('days',{n:to.days})} · ${T('arr',{d:date(S.day+to.days)})}</p>${dues().map(d=>[d,slackVia(d,sel,to.days)]).filter(([,k])=>k<Math.max(4,to.days*.25)).slice(0,2).map(([d,k])=>`<p class="dn">${T(k<0?'late1':'late2',{x:dueN(d),n:Math.abs(Math.round(k))})}</p>`).join('')}${sick(sel)?`<p class="dn">${T('plagw')}</p>`:''}${asks(sel)?`<p class="dim">${ic('heart')}${T('askw')}</p>`:''}${lv()==2&&S.tar?.[sel]?`<p class="dn">${T('tar',{n:S.tar[sel]})}</p>`:''}<div class="chips">${lv()==2&&!S.seen[sel]?`<p class="dim">${T('unk')}</p>`:`<b>${ic('star')}${T('sellsh')}</b>`+[...D.make,...Object.keys(D.imp)].map(g=>`<span class="${D.make.includes(g)?'':'dim'}">${gic(g)}${esc(gn(g))}</span>`).join('')+`</div><div class="chips"><b>${ic('heart')}${T('wantsh')}</b>`+D.want.map(g=>`<span class="${S.cargo[g]?'have':''}">${gic(g)}${esc(gn(g))}</span>`).join('')}</div>
 ${(()=>{if(S.auto)return'';const l=loc(f),q=have()-l,ls=q>0&&cur()!=HARD?q*rate(cur(),HARD)*(1-CUR[cur()].t):0;return ls>=2?`<button data-a="sw" data-v="${cur()}|${HARD}|${(q/have()).toFixed(4)}">${T('weakb',{c:L(CUR[HARD].n)})} (+${amt(ls,HARD)})</button>`:''})()}</div></div>
 ${cg||fast?`<div class="r2">${cg?`<button data-a="ins" class="${S.insure?'on':''}" aria-pressed="${!!S.insure}">${ic('shield')}${T(S.insure?'insw':'insn')} · ${S.infree?T('insf'):P$(ins)}</button>`:''}${fast?`<button data-a="sail" data-v="${S.sail?'':'1'}">${ic(to.v)}${T('days',{n:to.days})} ▼</button>`:''}</div>`:''}
 <div class="r2 b"><button class="go sell${only?' hot':''}" data-a="dep" ${ok?'':'disabled'}>${ok?`${T('go')} · ${cic(dc())}${P$(tot)}`:T('need',{n:P$(tot-coins())})}</button>${BK()}</div>`);
 labels();const w=$('mw');{const x0=XY(CITY[S.city].at)[0],x1=XY(D.at)[0];w.scrollLeft=(Math.abs(x1-x0)<w.clientWidth*.8?(x0+x1)/2:x1)-w.clientWidth/2}}
const prog=(k,c,a,b)=>`<div class="prog">${ic(k,c)}<div><i style="width:${Math.min(100,a/b*100)}%"></i></div><b>${num(Math.floor(a))} / ${num(b)}</b></div>`;
let gv='g';
/* what you know about each market: the prices last seen */
function goodsPage(){const kn=CK.filter(c=>S.seen[c]||S.visited[c]),sells=c=>[...CITY[c].make,...Object.keys(CITY[c].imp)],pr=(c,g)=>c==S.city?mid(c,g):S.seen[c]?.p[g],P=(c,g)=>pr(c,g)!=null?P$(pr(c,g)):'?',hd=`<div class="tabs"><button data-a="gv" data-v="g" class="${gv=='g'?'on':''}">${T('gbg')}</button><button data-a="gv" data-v="c" class="${gv=='c'?'on':''}">${T('gbc')}</button></div><p class="dim">${T('gtip')}</p>`;
 if(gv=='c')return hd+kn.sort((a,b)=>(b==S.city)-(a==S.city)||S.seen[b]?.d-S.seen[a]?.d).map(c=>`<div class="gd"><h3>${esc(cn(c))} <small class="dim">${c==S.city?T('now_'):S.seen[c]?T('ago',{n:Math.max(0,S.day-S.seen[c].d)}):''}</small></h3><div class="chips"><b>${ic('star')}${T('sellsh')}</b>${sells(c).map(g=>`<span class="${CITY[c].make.includes(g)?'':'dim'}">${gic(g)}${esc(gn(g))} ${P(c,g)}</span>`).join('')}</div><div class="chips"><b>${ic('heart')}${T('wantsh')}</b>${CITY[c].want.map(g=>`<span class="${S.cargo[g]?'have':''}">${gic(g)}${esc(gn(g))} ${P(c,g)}</span>`).join('')}</div></div>`).join('');
 const L_=(cs,g,up)=>cs.sort((a,b)=>(pr(a,g)-pr(b,g))*(up?-1:1)).slice(0,5).map(c=>`<span class="${c==S.city?'me':''}">${esc(cn(c))} ${P(c,g)}</span>`).join('');
 return hd+Object.keys(GOODS).map(g=>({g,b:kn.filter(c=>sells(c).includes(g)),s:kn.filter(c=>CITY[c].want.includes(g))})).filter(x=>x.b.length||x.s.length).sort((a,b)=>!!S.cargo[b.g]-!!S.cargo[a.g]||!!b.b.length-!!a.b.length).map(({g,b,s})=>`<div class="gd"><h3>${gic(g)}${esc(gn(g))}${S.cargo[g]?` <small>×${S.cargo[g].q}</small>`:''}</h3>${b.length?`<div class="chips"><b>${ic('star')}${T('gbuy')}</b>${L_(b,g)}</div>`:''}${s.length?`<div class="chips"><b>${ic('heart')}${T('gsell')}</b>${L_(s,g,1)}</div>`:''}</div>`).join('')}
function book(){const pg={
j:()=>`<p>${ic('page')}${T('goal1',{p:PAGES,w:lang=='en'?T('pages').toLowerCase():T('pages')})}</p>${ERA.WORDS&&S.got.length?`<p class="big word">${Array.from({length:PAGES},(_,i)=>i<S.got.length?wordAt(i,lang=='zh'):'_').join(lang=='zh'?'':' ')}</p>`:''}<div class="pgs">${Array.from({length:PAGES},(_,i)=>`<span class="${i<S.got.length?'':'off'}">${ic('page')}</span>`).join('')}</div>
 <p>${T('goal2',{f:H$(FARE)})}</p>${prog('coin','#c0ccd8',S.auto?wal():purseH(),FARE)}<p>${T('goal3')}</p>${S.debt>.5?`<p class="note">${ic('owe')}<span class="dn">${T('owe2',{n:H$(S.debt)})}<br>${dueTxt()}</span></p>`:`<p class="note">${ic('star')}<span class="up">${T('free')}</span></p>`}
 ${goalRows()}${S.quest?`<p class="note">${ic('quest')}${esc(T(S.quest.by>S.day+5e3?'qlog0':'qlog',{n:S.quest.n,g:gn(S.quest.g),c:cn(S.quest.to),d:date(S.quest.by)}))}${S.quest.by>S.day+5e3?'':' '+left(S.quest.by)}</p>`:''}${S.crd?`<p class="note">${ic('tally')}<span>${T('crd',{n:H$(S.crd.a/PESO),d:date(S.crd.by)})}<br>${left(S.crd.by)}</span></p>`:''}${(S.fw||[]).map(o=>`<p class="note">${ic('quest')}<span>${esc(T('fwl',{n:o.n,g:gn(o.g),c:cn(o.c),d:date(o.by),p:amt(o.p/PESO,HARD)}))}<br>${left(o.by)}</span></p>`).join('')}${S.perk?`<p class="note">${ic(PERK[S.perk],S.perk=='cash'?'#c0ccd8':'')}${esc(T_(S.perk))}</p>`:''}${legRows()}${fortune()}`,
g:()=>goodsPage(),
i:()=>`${TUK.some(has)?`<h3>${T('tuh')}</h3>${TUK.filter(has).map(k=>`<div class="note">${ic(...KI[k])}<span>${T('t_'+k)}</span><button data-a="demo" data-v="${k}">${T('dmw')}</button><button data-a="tut" data-v="${k}" class="${S.tut?.k==k?'on':''}">${T('dmt')}</button></div>`).join('')}${mech().letter?`<div class="note">${ic('seal')}<span>${T('lt')}</span><button data-a="demo" data-v="letter">${T('dmw')}</button></div>`:''}${mech().boom&&S.slip?`<div class="note">${ic('chart')}<span>${T('st')}</span><button data-a="demo" data-v="stock">${T('dmw')}</button></div>`:''}`:''}<h3>${T('ideas')} <small>${S.lessons.length}</small></h3>${S.lessons.length?S.lessons.filter(k=>LESSON[k]).reverse().map(k=>`<p class="note">${ic('star')}<span><b>${esc(L(LESSON[k][0]))}</b><br>${esc(L(LESSON[k][1]))}</span></p>`).join(''):`<p class="dim">${T('noideas')}</p>`}`,
w:()=>`${on('news')&&(S.shocks.length||S.wire?.length)?`<h3>${T('news')}</h3>${(S.wire||[]).filter(m=>S.day-m.d<90&&m.k!='plagq').slice(0,3).map(m=>`<p class="note">${ic(m.k=='rivn'?'heart':m.k=='plag'?'candle':'page',m.k=='plag'?'#e0b04a':'')}${esc(wmsg(m))}</p>`).join('')}${S.shocks.filter(s=>s.k!='crash').slice(0,3).map(s=>`<p class="note">${s.g?gic(s.g):ic('coin','#c0ccd8')}${esc(shk(s))}</p>`).join('')}`:''}
 <h3>${T('eggs')} <small>${S.eggs.length} / ${CK.length}</small></h3><div class="pgs">${CK.map(c=>`<span class="${S.eggs.includes(c)?'':'off'}" title="${S.eggs.includes(c)?esc(L(CITY[c].eg.n)):'?'}">${ic(CITY[c].eg.i,EC[CITY[c].eg.i]||'#e8b030')}</span>`).join('')}</div>
 <h3>${T('names')} <small>${S.names.length} / ${CK.filter(c=>CITY[c].wit).length}</small></h3>${S.names.map(c=>`<p class="note">${ic('candle','#e0b04a')}<span><b>${esc(L(CITY[c].wit.n))}</b> · ${esc(cn(c))}</span></p>`).join('')||`<p class="dim">${T('nnote')}</p>`}${S.legacy?.names?.length?`<p class="note">${ic('candle','#e0b04a')}<span class="dim">${S.legacy.names.map(q=>{const[y,c]=Array.isArray(q)?q:[1600,q];return esc(L(ERAS[y].CITY[c].wit.n))}).join(' · ')}</span></p>`:''}
 ${Object.keys(S.tongue).length?`<h3>${T('words')} <small>${Object.keys(S.tongue).length} / ${CK.length}</small></h3>${Object.keys(S.tongue).map(c=>`<p class="note">${ic('talk')}<span><b>${esc(cn(c))}</b><br>${CITY[c].ph.map(p=>esc(p[0])).join(' · ')}</span></p>`).join('')}`:''}
 <h3>${T('pass')} <small>${Object.keys(S.visited).length} / ${CK.length}</small></h3><div class="grid pass">${CK.map(c=>`<div class="${S.visited[c]?'':'off'}"><img src="${LMU(c)}" alt=""><small>${esc(cn(c))}</small></div>`).join('')}</div>`,
s:()=>`<h3>${T('lvq')} <small>${T('lv'+lv())}</small></h3>${lv()?`<div class="tabs"><button data-a="lvl">${T('easier')}</button></div>`:''}
 <div class="tabs"><button data-a="mus">${ic('note')}${MUS.on?'':'✕ '}${T('mus')}</button><button data-a="mute">${ic(S.mute?'mute':'snd')}${T('snd')}</button></div><div class="tabs"><button data-a="lang">${lang=='en'?'繁體中文':'English'}</button><button data-a="quit">${T('chaps')}</button></div><div class="tabs"><button data-a="new">${T('restart')}</button></div><div class="tabs"><button data-a="tab" data-v="a">${T('aboutb')}</button></div>`,
a:()=>`<h3>${T('aboutb')}</h3>${aboutHTML()}`};
 const tb=`<div class="r2">${['j','g','i'].map(k=>`<button data-a="tab" data-v="${k}" class="${bt==k?'on':''}">${T('tab'+k)}</button>`).join('')}</div><div class="r2">${['w','s'].map(k=>`<button data-a="tab" data-v="${k}" class="${bt==k?'on':''}">${T('tab'+k)}</button>`).join('')}</div><div class="r2">${BK()}</div>`;$('act').classList.toggle('sm',bt=='g');show(T('book'),'book',pg[bt](),bt=='g'?tb:`<div class="ai">${ic('book','#7a3b1d','style="width:54px;height:54px"')}<div><h2>${T('book')}</h2><p>${ic('page')}${S.got.length} / ${PAGES}　${ic('gear','#e8b030')}${gears()} / 7</p></div></div>${tb}`,'#7a3b1d')}
const T_=k=>HU(L(U[k][0]))+(lang=='zh'?'：':': ')+HU(L(U[k][1])).replace('20',k=='cash'?20/SC:'20');
const onAct=async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const v=b.dataset.v,re=()=>{save();hud();cur_&&cur_();tell()};if(AGEACT[b.dataset.a]){AGEACT[b.dataset.a](v);if(!['mg','xt','demo'].includes(b.dataset.a))re();return}({
 close(){sfx.tap();closeP()},sel(){sfx.tap();sel=v;S.sm=b.dataset.m?1:0;const x=S.cargo[v];qty=S.sm?Math.max(1,x.q-rsv(v)):Math.max(1,safeBuy(v));market()},q(){sfx.tap();qty=v=='99'&&!S.sm?Math.max(1,safeBuy(sel)||maxBuy(sel)):qty+ +v;market()},
 async hag(){if(S.hag)return;const m=S.temper,n=S.mw;await say(n,m=='joke'?'happy':m=='straight'?'sad':'ok',L(MV[m][(S.city.length+S.vis)%3]));const w=['joke','praise','straight',...(S.tongue[S.city]?['local']:[])],q=await say('me','sly',T('hagq'),w.map(k=>esc(T('h_'+k,{p:C().ph[2][0]})))),ok=haggle(w[q]);ok?sfx.good():sfx.bad();await say(n,ok?'happy':'sad',T(w[q]=='local'?'hagl':ok?'hagy':S.hag.k?'hagn':'hag0'));re()},
 auto(){S.auto=v?1:0;tidy();sfx.tap();re()},tab(){bt=v;sfx.tap();book();$('pb').scrollTop=0},gv(){gv=v;sfx.tap();book();$('pb').scrollTop=0},tut(){sfx.good();tuStart(v);save();closeP();setTimeout(hud,60);if(!tuStep()&&!S.tut.x)toast(`<span>${T('tuwait')}</span>`)},tus(){sfx.tap();S.tut=null;re()},quit(){closeP();save();setTimeout(titleScreen,30)},
 sellw(){let p=0;for(const g of wantedBag())p+=sell(g,S.cargo[g].q-rsv(g));sfx.coin();toast(`${ic('bag')}<span class="up">▲ +${amtd(p)}</span>`);sel=null;re()},
 buy(){if(buy(sel,qty)){sfx.coin();toast(`${gic(sel)}<span>${esc(gn(sel))} ×${qty}</span>`);if(S.gd&&!S.gs){closeP();return}qty=1;re()}},sell(){const p=sell(sel,qty);if(p!=null){p>=0?sfx.coin():sfx.bad();toast(`${gic(b.dataset.v||sel||'tin')}<span class="${p>=0?'up':'dn'}">${p>=0?'▲ +':'▼ −'}${amtd(Math.abs(p))}</span>`);qty=1;S.sm=1;if(!S.cargo[sel]){sel=null;if(S.gd&&S.gs==2){closeP();return}}re();if(cur_&&sel){qty=S.cargo[sel]?S.cargo[sel].q:1;market()}}},
 seal(){seal(+v)&&(sfx.coin(),re())},unseal(){unseal();sfx.coin();re()},stb(){buyS(+v)&&(sfx.coin(),re())},sts(){sellS();sfx.coin();re()},sfw(){signFw(+v);sfx.good();re()},dfw(){const t=deliverFw(+v);if(t){sfx.coin();toast(`${ic('coin')}<span>${T('fwd1',{n:amtd(t)})}</span>`);re()}},lnd(){lend(+v)&&(sfx.coin(),re())},voy(){voyage()&&(sfx.coin(),re())},repay(){const w=S.debt>.5;const p=repay(S.debt*v);if(p){sfx.coin();re();if(w&&S.debt<=.5){closeP();busy=true;setTimeout(async()=>{await say('bea','sad',T('cleared'));if(SLIPS[S.era]&&!S.slipd){S.slipd=1;await say('bea','sly',L(SLIPS[S.era]));await say('pip','sad',lang=='zh'?'嘎！咦，看，那朵雲很像餅乾！':'Squawk! Oh look, a cloud shaped like a biscuit!')}busy=false;hud()},80)}else toast(`${ic('owe')}<span>−${amt(p,HARD)}</span>`)}},sw(){const[a,c,f]=v.split('|');change(a,c,S.purse[a]*f);sfx.coin();re()},pin(){sfx.tap();sel=v;map()},fair(){S.fair=v?1:0;sfx.tap();market()},lvl(){closeP();busy=true;(async()=>{const a=await say('pip','ok',T('easiersure'),[esc(T('keep')),esc(T('easier'))]);busy=false;if(a==1){S.lv=Math.max(0,lv()-1);if(!S.lv){S.rate=0;S.due=99999}applyLv();save();build();hud();toast(`${ic('star')}<span>${T('lv'+S.lv)}</span>`)}})()},mus(){musBtn();book()},sail(){S.sail=v?1:0;sfx.tap();map();const n=town?.npc.find(n=>n.id=='travel');if(n&&mech().ride)n.icon=mech().ride[S.sail?1:0][2]},ins(){S.insure=S.insure?0:1;sfx.tap();map()},
 dep(){const r=ride(roads().find(r=>r.to==sel));if(depart(r,S.insure&&cargoCost())){sfx.good();save();closeP();setTimeout(trip,60)}},
 lang(){setLang(lang=='en'?'zh':'en');save();hud();book()},mute(){S.mute=S.mute?0:1;save();book()},async new(){closeP();busy=true;const a=await say('pip','sad',T('resure'),[esc(T('keep')),esc(T('restart'))]);busy=false;if(a==1){delete SV[S.era];try{localStorage.removeItem(ek(S.era))}catch{}S=null;titleScreen()}}})[b.dataset.a]?.()};
$('panel').addEventListener('click',onAct);

/* ---------- Journey ---------- */
let jr=null;
function drawTrip(){const b=buf,t=jr,sea=t.kind=='sea',st=t.e.k=='storm'&&t.show,hz=Math.round(VH*.5),night=t.n%2;t.x+=1.1;const f6=S.era>2026,sky=f6?st?['#1c1440','#5a3a7a']:night?['#160c44','#6a3ab0']:['#5a3ac0','#ff9ac8']:st?['#3a4460','#5a6684']:night?['#26305c','#6a5a8c']:sea?['#5aa8d8','#c8e8ec']:['#f0b878','#ffe4b0'];
 for(let y=0;y<hz;y+=4)r_(b,0,y,VW,4,mixc(sky[0],sky[1],y/hz));ball(b,VW*.78|0,VH*.16|0,9,9,night?'#e8ecf8':'#ffe080');if(night)for(let i=0;i<40;i++)r_(b,h2(i,1)*VW,h2(i,2)*hz*.8,1,1,'#fff');
 for(let i=0;i<4;i++){const x=((i*90-t.x*.25)%(VW+80)+VW+80)%(VW+80)-60,y=VH*.1+i*17;for(const[a,c,w]of[[0,4,40],[8,0,22],[-6,8,52]])r_(b,x+a,y+c,w,5,st?'#6a7490':night?'#4a4a7c':'#ffffffcc')}
 if(f6){for(let x=0;x<VW;x+=2){const a=hz*.34+Math.sin((x+t.x*.3)/37)*13,h=20+Math.sin((x-t.x*.2)/19)*9;r_(b,x,a|0,2,h|0,night?'rgba(90,255,190,.2)':'rgba(255,240,170,.22)');r_(b,x,a+h*.6|0,2,h*.7|0,'rgba(190,120,255,.18)')}ball(b,VW*.6|0,VH*.1|0,4,4,'#ffd0f0');for(let i=0;i<3;i++){const x=(((i*110-t.x*.4)%(VW+140))+VW+140)%(VW+140)-90;b.drawImage(IS6(i),x|0,hz-78-i%2*26+Math.sin(clk/22+i)*3|0)}}
 if(sea){for(let k=0;k<6;k++){const y0=hz+k*k*4+k*6,c=ramp(st?'#36506c':'#3a7aa8')[Math.max(1,k>3?3:3-k)]||'#2a5a88';for(let x=0;x<VW;x+=3){const w=Math.round(Math.sin((x+t.x*(1+k*.5))/13+k*2)*(st?4:2));r_(b,x,y0+w,3,VH,f6?mixc('#5a4ad0','#1c1060',k/6):mixc('#3f86b4','#1f4470',k/6));r_(b,x,y0+w,3,1,f6?x%9<4?'#8affea':'#a88aff':x%9<4?'#cdeef4':'#7ab8d0')}if(k==2){const s=t.spr||(t.spr=t.v=='plane'?plane():t.v=='airship'?MOD.whale('#7a8aff',0):SHIP[({sunsail:'manta',steam:'steamer',anchor:'steamer',cargo:'container',sail:'galleon'})[t.v]||STYLE[C().st].ship||'galleon']());b.drawImage(s,VW/2-56|0,(hz-(t.v=='plane'||t.v=='airship'?96:52)+Math.sin(clk/(st?7:14))*(st?6:2.5))|0)}}}
 else{for(let x=0;x<VW;x++){const d=hz-10+Math.sin((x+t.x*.4)/40)*9;r_(b,x,d,1,VH,f6?'#c05a9a':'#e0b070');const e=hz+12+Math.sin((x+t.x)/55+2)*8;r_(b,x,e,1,VH,f6?'#6a3a90':'#d0a05c')}const f=(clk>>3)&1;if(mech().land=='truck'||mech().land=='rover'){r_(b,0,hz+(f6?62:34),VW,f6?5:20,f6?'#8affea':'#4a4a56');for(let x=-(t.x*2.4%24);x<VW;x+=24)r_(b,x,hz+(f6?64:43),12,2,f6?'#ffffff':'#e8d8a0');b.drawImage(mech().land=='rover'?SHIP.manta():TK(f),VW/2-55|0,hz+1)}else if(mech().land){r_(b,0,hz+44,VW,2,'#6a5a5a');for(let x=-(t.x*2%8);x<VW;x+=8)r_(b,x,hz+46,4,2,'#7a4c30');b.drawImage(TR(f),VW/2-75|0,hz+2);for(let i=0;i<6;i++)r_(b,VW/2-20-i*13-(clk%13),hz-4-i*4,4+i,4+i,'#e8e4eccc')}else{[0,1,2].forEach(i=>b.drawImage(CM(f^i&1),VW/2-80+i*42|0,hz+22+(f^i&1)));b.drawImage(spr(LOOK[S.look],'r',1+f),VW/2+50|0,hz+34)}}
 if(st){b.fillStyle='rgba(220,232,250,.5)';for(let i=0;i<60;i++)b.fillRect((h2(i,clk>>1)*VW)|0,(h2(i,clk)*VH)|0,1,7)}
 b.drawImage(PR_((clk>>2)&1),VW/2+(sea?-10:30)|0,(hz-70+Math.sin(clk/9)*4)|0);scr.drawImage(b.canvas,0,0,VW*Z,VH*Z)}
const IS6=memo(i=>FAR.house([['cap','#c06ae0',64,'#8affea'],['spire','#8ab0ff',70,'#ffb0e0'],['dome','#ffb07a',50,'#8affea']][i],3,i+5,{isle:1}).c),RV=memo(()=>SHIP.manta()),TK=memo(f=>truck(f)),TR=memo(f=>{const t=train(f),m=mk(150,46);m.translate(150,0);m.scale(-1,1);m.drawImage(t,0,0);const n=mk(150,46);n.drawImage(t,0,0);return n.canvas}),CM=memo(f=>camel(f?2:-2)),wait=ms=>new Promise(r=>setTimeout(r,ms));
async function trip(){if(jr||!S.trip)return;const t=S.trip,e=t.e,sea=t.kind=='sea',pl=t.v=='plane'||t.v=='airship',q=k=>pl&&(k=='slow'||k=='fast')?k+'p':sea?k:k+'l';busy=true;jr={...t,x:0,n:0};{const l=!e.done&&!t.seen&&S.legs?.[S.legs.length-1],m=l&&l.net!=null&&S.trips;t.seen=1;save();$('fc').src=faceURL(CAST.pip,m&&l.net<0?'sad':'happy');$('nm').textContent=L(CAST.pip.n);$('talk').className='';$('ch').innerHTML='';$('more').hidden=true;$('tx').innerHTML=m?`<span class="${l.net<0?'dn':'up'}">${T('trl',{n:signed(l.net/PESO)})}</span>`:T('road');talking=1;sync();$('bx').classList.toggle('tall',$('tx').scrollHeight>$('tx').clientHeight);if(m)await wait(900)}bar(T('road'));playSong(String(S.era));let nights=setInterval(()=>jr&&jr.n++,1500);await wait(1700);jr&&(jr.show=1);
 if(!e.done){if(e.k=='plot'){for(const[w,k,m]of[['pip','p1','ok'],['pip','p2','ok'],['me','p3','sad'],['pip','p4','happy']])await say(w,m,T(k,{p:PAGES,w:lang=='zh'?T('pages'):T('pages').toLowerCase(),f:H$(FARE)}));e.done=1;save()}
 else if(e.k=='rob'){sfx.bad();const l=e.g&&S.cargo[e.g]?lose(e.g,.35):(takeG(coins()*.15),null);e.done=1;save();await say('pip','sad',l?T('rob',{n:l.n,g:gn(l.g)}):T('robc'));0}
 else if(e.k=='storm'){sfx.bad();const l=lose(e.g,e.f,t.ins);e.done=1;save();await wait(600);await say('pip','sad',l?T(pl?'stormp':'storm',{n:l.n,g:gn(l.g)}):T('stormok'));if(l)await say('pip',l.back?'happy':'sad',l.back?T('insured',{n:num(l.back)}):T('unins'))}
 else if(e.k=='slow'){const d=Math.ceil(t.days*.25);t.days+=d;e.done=1;save();await say('pip','sad',T(q('slow'),{n:d}))}
 else if(e.k=='fast'){const d=Math.ceil(t.days*.2);t.days-=d;e.done=1;save();await say('pip','happy',T(q('fast'),{n:d}))}
 else if(e.k=='tip'){const c=pick(roads(t.to).map(r=>r.to).filter(c=>c!=S.city).concat(t.to));remember(c);e.done=1;save();await say('me','happy',T('tip',{c:cn(c)}))}
 else if(e.k=='chest'){const a=await say('pip','ok',T(q('chest')),[esc(T('open')),esc(T('leave'))]);e.done=1;if(a==0){if(rnd()<.62){const n=Math.round((5+rnd()*14)/SC);gift(n);sfx.coin();save();await say('me','happy',T('chesty',{n}))}else{t.days+=3;sfx.bad();save();await say('me','sad',T('chestn'))}}}
 else if(e.k=='raid'){sfx.bad();const f={n:['???','？？？'],p:{s:'b',h:'#2a2024',hs:'long',hat:'cap',hc:'#8a2a30',c:'#3a3448',b:'#2a2024'}},a=await say(f,'sly',T(q('raid'),{n:num(tollG()/PESO)+HU(lang=='zh'?' 枚西班牙銀元':' pieces of eight')}),[btn('coin','#e8b030',T('pay')),btn('shoe','',T('run'))]);e.done=1;if(a==0){takeG(tollG());save();await say('pip','sad',T('paid'))}else if(rnd()<.5){sfx.good();save();await say('pip','happy',T('ran'))}else{const l=e.g&&S.cargo[e.g]?lose(e.g,.45,t.ins):(takeG(coins()*.33),null);save();await say('pip','sad',l?T('caught',{n:l.n,g:gn(l.g)}):T('caughtc'));if(l)await say('pip','ok',l.back?T('insured',{n:num(l.back)}):T('unins'))}}
 else{if(e.lf==null)e.lf=rnd()<.8&&on('life')&&lifePick()||'';const k=e.lf;if(k){e.ln??=EV[k].n();save();await life(k,e.ln)}else await say('pip','ok',rnd()<.25?T('calm'):L(pick(CALMS)));e.done=1;save()}}
 clearInterval(nights);finish();save();jr=null;talking=0;enter();busy=true;if(S.first)await arriveCard();await gArrive();if(S.shocks[0]&&S.shocks[0].d==S.day)toast(`${S.shocks[0].g?gic(S.shocks[0].g):ic('coin','#c0ccd8')}<span>${esc(shk(S.shocks[0]))}</span>`);for(const m of S.msg||[]){if(AGEK.includes(m.k)){busy=true;await ageSay(m)}else if(m.k=='crash'){busy=true;sfx.bad();await play('crash')}else if(m.k=='plagq'){busy=true;await say('pip','sad',T(m.g?'plagg':'plagq',{n:m.n,q:m.q,g:m.g?gn(m.g):''}))}else if(m.k=='oil'){busy=true;await say('pip','sad',T('oil'))}else if(m.k!='rivn'||rnd()<.5)toast(`${ic({plag:'candle',taxn:'page',rivn:'heart'}[m.k]||'talk',m.k=='plag'?'#e0b04a':'')}<span>${esc(wmsg(m))}</span>`)}S.msg=[];for(const[k,a]of S.paid||[]){busy=true;(k=='lnok'||k=='spok')?sfx.coin():sfx.bad();await say('pip',(k=='lnok'||k=='spok')?'happy':'sad',T(k,{n:amt(a/PESO,HARD)}))}S.paid=[];if(S.qfail){const q=S.qfail;S.qfail=null;busy=true;await say('pip','sad',T('qfail',{c:cn(q.to),g:gn(q.g)}))}await scene1();await echo();await tuCheck();await ageDemo();await tuAsk();
 if(S.debt>.5&&S.day>S.due){const n=grab();sfx.bad();await say('bea','sly',T('grab',{n:num(n)}));save()}else if(S.debt>.5&&S.day>S.due-(ERA.DUE?150:240)&&rnd()<.3)await say('bea','happy',T('remind',{d:num(S.debt)}));busy=false;hud();if(questReady())jump('keeper');tell()}

/* ---------- Frame ---------- */
const kn=()=>L(C().k.n).split(/[,，]/)[0];
/* the guided first try: one line of advice, one lit button */
const tuText=u=>{const o=u.o||{};return T('tu_'+u.t,{n:o.n,g:o.g?gn(o.g):'',c:o.c?cn(o.c):''})};
function tuLight(){const u=S?.tut&&!$('panel').hidden&&tuStep();if(!u||$('pb').querySelector('.tut'))return;const at=cur_;if(u.n=='ex'&&at==exch&&xt==S.tut.k){$('ft').textContent=tuText(u);const b=$('pb').querySelector(u.b);$('pb').insertAdjacentHTML('afterbegin',`<div class="note tut"><img class="pf" src="${faceURL(CAST.pip,'happy')}" alt=""><span>${tuText(u)}</span><button data-a="tus">${T('tus')}</button></div>`);if(b){b.classList.add('hot');if(!b.disabled)b.scrollIntoView({block:'nearest'})}}else if(u.n=='market'&&at==market&&u.g)$('pb').querySelector(`.slot[data-v="${u.g}"]`)?.classList.add('hot');else if(u.n=='travel'&&at==map&&u.c&&sel==hop(u.c))$('act').querySelector('[data-a=dep]')?.classList.add('hot')}
async function tuAsk(){if(!S.nv||!rk()||S.tut)return;const k=KINDS[rk()];if(S.tq||did(k)||tuBusy(k)||!town.npc.some(n=>n.id=='ex'))return;S.tq=1;const a=await say('pip','happy',T('tuq',{t:T('t_'+k)}),[esc(T('tuy')),esc(T('tun'))]);if(a==0){tuStart(k);sfx.good();if(!tuStep()&&!S.tut.x)await say('pip','ok',T('tuwait'))}else await say('pip','ok',T('tunr'));save()}
/* a word after the deal is made, and another when it is finished */
async function tuCheck(){const u=S?.tut;if(!u||!u.x)return;const k=u.k,o=k=='fwd'?S.fw.find(o=>o.tu)||S.fw[0]:k=='hedge'?S.iv.find(v=>v.tu)||S.iv[0]:null;
 if(tuDone()){S.tut=null;(S.tud??={})[k]=1;save();u.bad?sfx.bad():sfx.good();await say('pip',u.bad?'ok':'happy',T(u.bad?'tubad':'tud_'+k));hud();return}
 if(u.m||k=='hedge'&&S.iv.length&&tuStep()||(k=='chain'||k=='salv')&&tuStep())return;u.m=1;save();await say('pip','happy',T('tum_'+k,{d:date(k=='salv'?S.sv?.by||S.day:k=='cred'?S.crd.by:o?o.by:S.day),n:o?.n,g:o?.g?gn(o.g):'',c:k=='fwd'?cn(o.c):''}))}
function nextStep(){if(!S.began)return null;const k=kn(),tu=tuStep();if(tu)return[tu.n=='ex'&&(cur_!=exch||$('panel').hidden)?T('tu_ex',{x:T('ex'),t:T('t_'+S.tut.k)}):tuText(tu),tu.n];if(S.gd&&S.gs<4){const o=S.g0||{};return S.gs==0?[T('nx_g0',{g:gn(o.g||forSale()[0])}),'market']:S.gs==1?[T('nx_g1',{c:cn(o.c||roads()[0].to)}),'travel']:S.gs==2?[T('nx_g2',{g:gn(Object.keys(S.cargo)[0]||o.g)}),'market']:[T('nx_g3',{k}),'keeper']}
 const pg=S.got.length<PAGES,want=Object.keys(S.cargo).some(g=>C().want.includes(g)&&!rsv(g)&&sellG(g,1)>S.cargo[g].cost/S.cargo[g].q*.9),rich=(S.auto?wal():purseH()),brk=broke();if(!pg&&canGo())return[T('nx_home'),'clock'];if(hasPage())return[T('nx_page',{k}),'keeper'];if(want)return[T('nx_sell'),'market'];if(S.crd&&S.trips>S.crd.t&&all_()>=S.crd.a)return[T('nx_cr',{l:plain(left(S.crd.by))}),'ex'];if(brk)return[T('iwork'),'inn'];if(!cargoCost()&&S.debt+FARE>rich)return[T('nx_buy'),'market'];if(pg){const h=S.hint.find(c=>!S.got.includes(c));const v=h&&hop(h);return h?[v==h?T('nx_go',{c:cn(h)}):T('nx_via',{c:cn(h),v:cn(v)}),'travel']:[T('nx_talk',{k}),'keeper']}if(!spDone()&&on('tool')){const[k,n]=Object.entries(needs()).find(([k])=>!met(k));return[T('nx_ex',{t:T('t_'+k),a:did(k),b:n}),'ex']}if(S.debt>.5&&rich>S.debt)return[T('nx_debt'),'money'];if(rich<FARE)return[T('nx_money',{n:H$(Math.ceil(FARE-rich+S.debt))}),cargoCost()?'travel':'market'];if(S.debt>.5)return[T('nx_debt'),'money'];return[T('nx_home'),'clock']}
/* one line of facts, always in the same place */
function strip(){if(!S||!town||town.lost)return;tidy();const f=S.auto?wal():purseH();$('st').innerHTML=`<div><b>${esc(cn(S.city))}</b><span class="day">${date(S.day)}</span></div><div>${S.auto?'':`<span>${cic(cur())}${num(avail())}</span>`}<span aria-label="${T('fgoal')}">${cic(HARD)}${num(Math.floor(f))}${S.auto?`<span class="dim">/${FARE}</span>`:''}</span>${on('book')?`<span>${ic('page')}${S.got.length}<span class="dim">/${PAGES}</span></span>`:''}${(e=>e?`<span>${ic(...KI[e[0]])}${did(e[0])}<span class="dim">/${e[1]}</span></span>`:'')(Object.entries(needs()).find(([k])=>!met(k)))}${S.debt>.5?`<span class="dn">−${num(S.debt)}</span>`:''}</div>`;$('game').style.setProperty('--sth',$('st').offsetHeight+'px')}
const bar=(t,go)=>{$('ff').src=faceURL(sc||town?.lost?{p:LOOK[S.look]}:CAST.pip);$('fa').hidden=!!(sc||town?.lost);$('ft').textContent=t;$('nx').hidden=!go;$('nx').dataset.n=go||'';$('nx').textContent=T('goh');$('nx').className='hot'};
function hud(){if(!S||!town||$('game').hidden)return;if(S.swapd&&!S.auto){const w=S.swapd;S.swapd=null;w.x=w.x.filter(([c,n])=>!/^0$/.test(num(n)));if(w.x.length)toast(`${ic('scale')}<span>${T('autox',{x:w.x.map(([c,n])=>amt(n,c)).join(lang=='zh'?'、':', '),f:amt(loc(w.fee))})}</span>`)}strip();
 const nx=nextStep(),h=nx&&nx[1],ni=id=>town.npc.find(n=>n.id==id),nw=S.nw||[],B=(id,i,t,c='')=>{const o=id=='book'?on('book'):ni(id)&&!shut(id);return o?`<button data-n="${id}" class="${id==h?'hot':''}">${ic(i,c)}<span>${esc(t)}</span>${nw.includes(id)?`<em>${T('nw')}</em>`:''}</button>`:'<i class="lk"></i>'};
 bar(nx?nx[0]:'',h);$('fa').className=nw.length?'new':'';
 const w0=town.npc.find(n=>n.icon=='quest'),ex=[['cable','wire',T('wireb')],['ex','chart',ni('ex')&&T('ex')],['ines','heart',ni('ines')&&L(CAST.ines.n).split(/[,，“\s]/)[0]],['clock','gear',T('gls')]].filter(x=>ni(x[0])&&!shut(x[0]));
 $('nav').innerHTML=(h=>h.replace(/<div class="row">(<i class="lk"><\/i>)+<\/div>/g,''))(`<div class="row">${B('market','bag',T('market'))}${B('keeper','talk',kn())}${B('travel',ni('travel')?.icon||'sail',T('travel'))}</div><div class="row">${B('money','scale',T('moneyb'))}${B('inn','bed',T('innb'))}${B('book','book',T('book'),'#7a3b1d')}</div><div class="row${ex.length+(w0&&S.off?1:0)>3?' tight':''}">${ex.map(([id,i,t])=>B(id,i,t,i=='gear'?'#e8b030':'')).join('')}${w0&&S.off?`<button data-n="${w0.id}">${ic('quest')}<span>${T('orderb')}</span></button>`:''}</div>`);sync()}
$('hub').onclick=async e=>{if(e.target.closest('#fold')){if(talking||jr||sc||!$('card').hidden){talking&&$('card').hidden&&adv?.();return}if(!town||town.lost||busy&&$('panel').hidden)return;sfx.tap();fold(!$('hub').classList.contains('open'));return}const b=e.target.closest('[data-n]');if(!b||!b.dataset.n)return;if(!$('panel').hidden&&!talking){const c=cur_;sfx.tap();fold(0);closeP();const k=b.dataset.n;if({market,money,travel:map,book}[k]==c)return;for(let i=0;i<40&&busy;i++)await wait(25);if(busy)return;k=='book'?openBook():jump(k);return}if(busy)return;sfx.tap();fold(0);const k=b.dataset.n;if(k=='ask'){const n=town.askee;if(goal==n)return;goal=n;P.path=route(n.x,n.y,1);if(!P.path.length)meet();return}if(k=='book')openBook();else jump(k)};
const openBook=()=>{busy=true;S.nw=(S.nw||[]).filter(x=>x!='book');bt='j';panel(book).then(()=>{busy=false;hud()})};
$('talk').onclick=()=>adv?.();

/* ---------- The guided first journey ---------- */
const gsay=(k,o,m='happy',w='pip')=>say(w,m,T(k,o)),flag=(...k)=>{S.nw=[...(S.nw||[]),...k]};
async function perkAsk(){const o=shuf(Object.keys(PERK)).slice(0,3),k=o[await say('pip','sly',T('g4'),o.map(k=>`${ic(PERK[k],k=='cash'?'#c0ccd8':'')}${esc(T_(k))}`))];S.perk=k;if(k=='cash')gift(20/SC);if(k=='phone')for(const c of shuf(CK.filter(c=>c!=S.city)).slice(0,5))remember(c);sfx.coin();save()}
/* after anything you do in town */
async function gStep(){if(!S||!S.gd||S.gs>3||!S.began)return;const o=S.g0||{};
 if(S.gs==0&&cargoCost()){S.gs=1;hud();await gsay('g1',{c:cn(o.c)})}
 else if(S.gs==2&&(S.leg?.sold||!cargoCost())){S.gs=3;await gsay('g3b',{k:kn()},'ok')}
 else if(S.gs==3&&S.got.length){S.gs=4;flag('book');await perkAsk();await gsay('g5',{})}save()}
/* one new idea per stop */
async function gArrive(){if(!S.gd)return;hud();const cp=town.npc.find(n=>n.id=='travel').who;
 if(S.trips==1){S.gs=Math.max(S.gs,2);const g=Object.keys(S.cargo)[0];if(g)await gsay('g2',{g:gn(g)});else S.gs=3}
 else if(S.trips==2){await say(cp,'sad',T('i1'));await say(cp,'ok',T('i2'));await say(cp,'happy',T('i3'));S.insure=1;S.infree=1;flag('travel');learn('risk')}
 else if(S.trips==3){S.due=lv()?S.day+(ERA.DUE||540):99999;if(S.debt>.5){S.rate=lv()?S.rate0||.02:0;await say('bea','sly',lv()?T('m1',{r:num(S.rate*100)}):T('m1e'));learn('interest')}await gsay('m2',{},'ok');flag('money');learn('fx')}
 else if(S.trips==4){await gsay('n4',{});flag('market','inn')}
 else if(S.trips==5){await gsay('n5',{});if(mech().wire||mech().letter)await say('pip','happy',L(STORY.loan2.at(-1)[2]));flag('cable','ex');hud()}save()}

function enter(){playSong(S.era+'/'+S.city);$('title').hidden=true;$('game').hidden=false;sc=null;size();build();cam.j=1;hud()}
function setLang(l){lang=l;document.documentElement.lang=l=='zh'?'zh-Hant':'en';document.title=L(U.title)+' '+(S?.era||1600)}
let ttl=0;
function titleScreen(){town=null;S=null;$('game').hidden=true;$('title').hidden=false;sc=null;jr=null;talking=0;closeP();sync();const g=mk(240,150),sk=['#f08a5a','#f8d090'];for(let y=0;y<96;y+=3)r_(g,0,y,240,3,mixc('#4a5a9a',y<50?'#d87a7a':'#f8c890',y/96));ball(g,176,70,17,17,'#ffe890');for(const[x,y,w]of[[20,22,50],[30,17,28],[150,30,60],[166,25,26],[90,46,44]])r_(g,x,y,w,5,'#f8c8b0');
 const top_=YEARS.filter(y=>SV[y]||done(y)).sort((a,b)=>(SV[b]?.t||0)-(SV[a]?.t||0))[0]||1600,ek_=Object.keys(ERAS[top_].CITY),pl={1600:['venice','canton'],1880:['london','hongkong'],800:['baghdad','changan'],1346:['cairo','hangzhou'],1923:['newyork','shanghai'],1973:['london','hongkong'],2026:['rotterdam','hongkong'],2126:['shenzhen','hongkong']}[top_].map((c,i)=>ek_.includes(c)?c:ek_[i]);playSong(String(top_));
 g.drawImage(landmark(pl[0],top_),-26,-58);g.drawImage(landmark(pl[1],top_),134,-62);for(let y=94;y<150;y++)for(let x=0;x<240;x++){const n=vn(x/10,y/2.4,3);r_(g,x,y,1,1,Math.abs(x-176)<14-(y-94)*.1&&n>.5?'#ffe0a0':n>.7?'#6a9ac0':n<.3?'#2c4c80':'#3f6fa0')}
 g.drawImage(SHIP[{800:'dhow',1880:'steamer',1923:'steamer',1973:'container',2026:'container',2126:'manta'}[top_]||'galleon'](),62,38);const k=mk(240,14);WALL.stone(k,0,0,240,14,3,'#8a8c98');g.drawImage(k.canvas,0,138);[LOOK[1],ERAS[top_].CAST.ines.p,LOOK[0],CAST.clock.p,LOOK[2]].forEach((p,i)=>g.drawImage(spr(p,'d',0),60+i*25,113));g.drawImage(parrot(1),108,100);
 if(chap==2){$('title').innerHTML=`<div class="menu mk"><h2>${T('aboutb')}</h2>${aboutHTML()}<button data-t="about">${T('backt')}</button></div>`;return}const now=YEARS.filter(y=>y!=FUT||ORDER.every(done)).map(y=>SV[y]).filter(s=>s&&!s.won).sort((a,b)=>b.t-a.t)[0],nx=ORDER.find(y=>!done(y)&&!(SV[y]&&!SV[y].won))||1600,all=ORDER.every(done),fd=done(FUT),mu=`<div class="tabs"><button data-t="lang">${lang=='en'?'繁體中文':'English'}</button><button data-t="mus">${ic('note')}${MUS.on?'':'✕ '}${T('mus')}</button><button data-t="about">${T('aboutb')}</button></div>`;
 $('title').innerHTML=`<div class="art" style="background-image:url(${g.canvas.toDataURL()})"></div><div class="menu">${chap?`<h2>${T('chaps')}</h2><div class="eras">${(all?[...ORDER,FUT]:ORDER).map(y=>{const s=SV[y],go=s&&!s.won,op=!NEEDS[y]||done(NEEDS[y])||done(y)||s;return `<div class="era${op?'':' shut'}"><b>${y}</b><span>${L(U['era'+y])}<small>${go?esc(L(ERAS[y].CITY[s.city].n))+' · '+L(U['lv'+(s.lv??1)]):done(y)?ic('gear','#e8b030')+L(U['lv'+LOG.e[y].lv]):op?'':T('after',{y:NEEDS[y]})}</small></span>${go?`<button class="go sell" data-t="cont" data-v="${y}">${T('cont')}</button><button data-t="new" data-v="${y}" aria-label="${T('restart')}">↻</button>`:`<button data-t="new" data-v="${y}">${op?T('start'):T('skip')}</button>`}</div>`}).join('')}</div><button data-t="chaps">${T('backt')}</button>`
 :`<h1>${L(U.title)}</h1><p>${T(fd?'fend3':all?'fend2':'sub')}</p><div class="gears" aria-label="${T('gear',{n:gears()})}">${ORDER.map(y=>`<span class="${done(y)?'':'off'}">${ic('gear','#e8b030')}</span>`).join('')}${all?`<span class="${fd?'':'g8'}">${ic('gear','#5ae0c8')}</span>`:''}</div>${now?`<button class="main go sell" data-t="cont" data-v="${now.era}">${T('cont')}<small>${now.era} · ${esc(L(ERAS[now.era].CITY[now.city].n))}</small></button>`:all&&!fd?`<button class="main go sell" data-t="fut">${T('futb')}</button><button data-t="fin">${T('fin')}</button>`:all?`<button class="main go sell" data-t="fin">${T('fin')}</button>`:`<button class="main go sell" data-t="new" data-v="${nx}">${gears()?T('nextc'):T('play')}<small>${nx} · ${L(U['era'+nx])}</small></button>`}${now||gears()||window.MOCK?`<button data-t="chaps">${T('chaps')}</button>`:''}${window.MOCK&&!all?`<button data-t="fin">${lang=='zh'?'預覽結局（只限示範版）':'Preview the ending (mock-up only)'}</button>`:''}${mu}`}</div>`}
let chap=0;const gears=()=>ORDER.filter(done).length;
const goFut=()=>{nera=FUT;setEra(FUT);create()};
$('title').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;sfx.tap();({about(){chap=chap==2?0:2;titleScreen()},chaps(){chap=chap?0:1;titleScreen()},fin(){S={era:1600,look:LOG.look||0,name:LOG.name||'',lv:1};setEra(1600);$('title').hidden=true;$('game').hidden=false;finale().then(()=>titleScreen())},fut(){goFut()},mus(){musBtn();const y=$('title').scrollTop;titleScreen();$('title').scrollTop=y},lvl(){pickLv=+b.dataset.v;$('title').querySelectorAll('.lv').forEach(x=>x.classList.toggle('on',x==b));$('lvd').textContent=T('lvd'+pickLv)},cont(){S=SV[b.dataset.v];setEra(S.era);resume()},lang(){setLang(lang=='en'?'zh':'en');titleScreen()},new(){const y_=SV[+b.dataset.v];if(y_&&!y_.won&&!b.dataset.sure){b.dataset.sure=1;b.textContent=T('erase');b.classList.add('sell');return}nera=+b.dataset.v;setEra(nera);if(nera==1600&&!LOG.n&&!Object.values(SV).some(s=>s.trips>4)){chap=0;newGame('',Math.floor(Math.random()*6),null,nera,null,1,1);save();opening()}else create()},look(){pickL=+b.dataset.v;$('title').querySelectorAll('.look').forEach(x=>x.classList.toggle('on',x==b))},
 next(){nm=$('nmi').value.trim();const fresh=nera==1600&&!LOG.n&&!Object.values(SV).some(s=>s.trips>4);chap=0;newGame(nm,pickL,null,nera,heir(nera),pickLv,fresh?1:0);save();opening()}})[b.dataset.t]?.()};
let pickL=0,nm='',nera=1600,pickLv=1;const saveLog=()=>{try{localStorage.setItem(KEY+'-log',JSON.stringify(LOG))}catch{}cloud?.log?.set({j:JSON.stringify(LOG)}).catch(()=>{})};
function create(){pickL=LOG.n?LOG.look||0:Math.floor(Math.random()*6);S=null;const same=nera==FUT&&LOG.n;/* 2126 is your own dream: same face, same name */$('title').innerHTML=`<div class="menu mk">${same?`<div class="dme"><img src="${faceURL({p:LOOK[pickL]},'happy')}" alt=""><b>${esc(LOG.name||L(U.you))}</b></div>`:`<h2>${T('who')}</h2>`}<div class="looks" ${same?'hidden':''}>${LSHOW.map(i=>[LOOK[i],i]).map(([p,i],n)=>`<button class="look${i==pickL?' on':''}" data-t="look" data-v="${i}" aria-label="${n+1}"><img src="${faceURL({p},'happy')}" alt=""></button>`).join('')}</div><input id="nmi" ${same?'hidden':''} maxlength="12" value="${esc(LOG.name||'')}" placeholder="${T('name')}" aria-label="${T('name')}" autocomplete="off"><h2>${T(same?'who8':'lvq')}</h2><div class="tabs">${[0,1,2].map(i=>`<button class="lv${i==pickLv?' on':''}" data-t="lvl" data-v="${i}">${T('lv'+i)}</button>`).join('')}</div><p id="lvd" class="dim">${T('lvd'+pickLv)}</p><button class="go sell" data-t="next">${T('next')}</button></div>`}
async function opening(){document.title=L(U.title)+' '+S.era;$('title').hidden=true;$('game').hidden=false;town=null;busy=true;size();$('st').innerHTML='';
 if(S.gd)await coldOpen();else{const fu=S.era==FUT,far=v=>document.documentElement.classList.toggle('far',v);if(fu)far(false);await attic(gears(),0);if(fu&&!LOG.g8)await eighth();else for(const[w,m,t]of STORY.intro)await say(w,m,L(t));await blackout();if(fu){far(true);await card(`<div class="pg">${ic('gear','#5ae0c8','style="width:112px;height:112px"')}<h2>${T('dreamc')}</h2></div>`)}}
 const lost=S.gd;if(lost)S.wx='sun';enter();busy=true;town.dark=24;
 const crashV=()=>{town.shake=26;sfx.bad();town.bits=Array.from({length:26},(_,i)=>({x:P.x+8,y:P.y,u:(Math.random()-.5)*4,v:-2-Math.random()*3.5,g:Math.random()*10,s:1+(i%3),c:['#f0f0f4','#4a7ab8','#c8d8ec'][i%3]}))};
 let gd=S.gd;if(gd){town.lost=town.nopip=1;S.how='vase';hud();bar('？？？');$('st').innerHTML='';await wait(500);await say('me','sad',T('w_1'));await askWay();town.lost=0;strip();sfx.good();await wait(200);crashV();await wait(500);for(const k of['v1','v2','v3'])await say(k=='v2'?'me':'bea',k=='v2'?'sad':k=='v1'?'sad':'sly',T(k,{d:H$(Math.round(S.debt))}));town.nopip=0;pip={x:P.x+40,y:P.y-60};sfx.good();await say('pip','sad',T('o6'));await say('me','sad',T('w_5'));
  {const a=await say('pip','happy',T('g_who'),[esc(T('g_easy')),esc(T('g_yes')),esc(T('g_no'))]);gd=a<2;if(a==0){S.lv=0;applyLv();S.auto=1;S.rate=0;S.pages=S.pages.slice(0,PAGES)}}if(!gd){S.gd=0;S.day=0}}
 if(gd){const[n,x]=LOANS[1];borrow(n,x);S.rate0=S.rate;S.rate=0;S.due=99999;sfx.coin();S.fresh=null;S.lessons=[];await say('bea','sly',T('g_loan',{n:H$(n),t:H$(S.debt)}));S.began=1;save();hud();const o=S.g0;if(o)await gsay('g0',{g:gn(o.g),c:cn(o.c)});busy=false;save();hud();return}

 if(lost){for(const k of['p1','p2','p4'])await say('pip','ok',T(k,{p:PAGES,w:lang=='zh'?T('pages'):T('pages').toLowerCase(),f:H$(FARE)}))}else{await arriveCard();await play('land',{c:cn(S.city),p:PAGES,f:FARE});await play(S.how,{d:num(S.debt)})}
 const li=await say('bea','sly',L(STORY.loan[0][2]),LOANS.map(([n,x])=>btn('coin','#c0ccd8',T('loano',{n,r:lv()?Math.round((x+(lv()==2?.02:0))*100):0}))));borrow(...LOANS[li]);sfx.coin();if(lv())await play('loan2');else{await say('bea','happy',T('loane'));for(const[w,m,t]of STORY.loan2.slice(1))await say(w,m,L(t))}await perkAsk();if(S.legacy)await say('pip','happy',T('legacy',{e:S.legacy.eggs,n:S.legacy.names.length,m:amt(S.legacy.eggs+S.legacy.names.length,HARD)}));S.began=1;save();hud();await ageDemo();await tuAsk();busy=false;save();hud()}
function resume(){if(S.era==FUT&&LOG.n){S.look=LOG.look||0;S.name=LOG.name||''}if(!S.began){opening();return}S.auto??=lv()<2?1:0;$('title').hidden=true;$('game').hidden=false;if(S.trip){size();town=null;talking=0;trip()}else{enter();if(S.gd&&!busy){busy=true;gStep().finally(()=>{busy=false;hud()})}else if(!busy&&S.nv&&rk()){busy=true;(async()=>{await ageDemo();await tuAsk()})().finally(()=>{busy=false;save();hud()})}}}
async function ending(){if(S.era==FUT)return ending8();const E_=S,n=gears();await card(`<div class="pg">${ic('gear','#e8b030','style="width:112px;height:112px"')}<h2>${T('gear',{n})}</h2><p>${n==1?T('gearn1'):T('gearn',{n})}</p><p class="dim">${T(S.day+(S.slip||0)<330?'endm':'endb',{m:Math.max(1,Math.round(S.day/30)),y:((S.day+(S.slip||0))/365).toFixed(1),t:S.trips,c:Object.keys(S.visited).length,i:S.lessons.length})}</p></div>`);
 if(E_.names.length)await card(`<div class="arr"><h2>${T('names2')}</h2><div class="fcs">${E_.names.map(c=>`<div><img src="${faceURL({p:CITY[c].wit.p},'happy')}" alt=""><p>${esc(L(CITY[c].wit.n).split(/[,，]/)[0])}</p></div>`).join('')}</div></div>`);
 town=null;$('st').innerHTML='';if(n>=7)await finale();else{await attic(n,0);sfx.good();await say('gran','happy',L(CALL[n-1]));await say('me','sad',L(BACK[n-1]));await say('pip','ok',T('gear',{n})+(lang=='zh'?'。下一站：':'. Next stop: ')+(ORDER.find(y=>!done(y))||'')+(lang=='zh'?'年！':'!'))}$('game').hidden=true;chap=0;titleScreen()}

/* ---------- The attic, the clock and the fall ---------- */
let ATT=null;
/* Granny's desk clock: a pocket watch hanging in a brass arch over a compass, on a dark red wood base */
const BR='#a5823c';
function clockSmall(b,x,y,m,glow){const W=ramp('#6a2218'),B=ramp(BR);r_(b,x-12,y-4,24,4,W[3]);r_(b,x-11,y-5,22,2,W[1]);r_(b,x-12,y,24,1,'#1a1430');r_(b,x-7,y-8,14,3,B[2]);r_(b,x-6,y-9,12,2,'#efe4c0');r_(b,x,y-9,1,1,'#c8302c');
 for(const q of[-10,9]){r_(b,x+q,y-23,2,18,B[2]);r_(b,x+q,y-23,1,18,B[1]);r_(b,x+q-1,y-13,4,1,B[0])}for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;r_(b,x+.5+Math.cos(a)*9.5,y-23+Math.sin(a)*9,2,2,B[i<12?1:2])}r_(b,x-1,y-35,3,3,B[1]);r_(b,x,y-30,1,4,B[3]);
 ball(b,x,y-19,7,7,BR);ball(b,x,y-19,5,5,'#f2e8c8');const h=(a,l,c)=>{for(let i=0;i<l;i++)r_(b,x+Math.round(Math.sin(a)*i),y-19-Math.round(Math.cos(a)*i),1,1,c)};h((6+m/60)/12*6.283,4,'#1a1430');h(m/60*6.283,5,'#8a2a24');
 if(glow){b.globalAlpha=.16*(1+Math.sin(clk/6)*.4);b.fillStyle='#ffd860';for(const q of[17,11]){b.beginPath();b.arc(x,y-17,q,0,7);b.fill()}b.globalAlpha=1}}
function clockBig(m){const sm=(a,b,c_,d)=>u=>{const l=-.35-u;return l>0?mixc(b,a,Math.max(0,1-Math.abs(l-.1)*3)):mixc(b,l>-.75?c_:d,Math.min(1,-l*1.35))},bs=sm('#f0d890','#a8843c','#5e4620','#3a2a14'),wd=sm('#a04a34','#6a2218','#3a1012','#22080c');const g=mk(128,164),B=ramp(BR),W=ramp('#6a2218'),el=(x,y,a,c,f)=>{for(let j=-c;j<=c;j++){const w=Math.sqrt(1-(j/(c+.3))**2)*a;for(let i=-Math.round(w);i<=w;i++)r_(g,x+i,y+j,1,1,typeof f=='function'?f(i/a,j/c):f)}};
 el(64,147,54,15,'#2a0e10');for(let k=0;k<9;k++)el(64,145-k,54-k*.3,15,wd);el(64,136,51,14,(u,v)=>W[(Math.sin(v*17+Math.sin(u*5)*2.2)>.8)?3:v<-.55&&u<0?1:2]);
 el(64,133,42,10,bs);el(64,131,41,10,u=>B[u<-.3?0:u>.5?3:2]);
 for(let k=0;k<11;k++)el(64,130-k,31,9,bs);el(64,119,31,9,u=>mixc('#e8cc80','#8a6a30',(u+1)/2));el(64,119,27,7,'#1e2a28');el(64,119,25,6,'#e6d8a8');for(let i=0;i<16;i++){const a=i/16*6.283,l=i%4?(i%2?.45:.7):.95;for(let k=2;k<24*l;k++)r_(g,64+Math.cos(a)*k,119+Math.sin(a)*k*.24,1,1,i%4?'#a08a50':'#3a2a20')}r_(g,63,112,3,3,'#c8302c');ball(g,64,118,3,3,BR);for(let i=0;i<12;i++)r_(g,44+i,114+(i>>2),2,1,'#ffffff90');
 for(const x of[24,104]){for(let y=66;y<131;y++){const w=y>92&&y<120?Math.round(3+Math.sin((y-92)/28*3.14)*2):3;for(let i=-w;i<=w;i++)r_(g,x+i,y,1,1,B[i<-w*.4?1:i<0?0:i<w*.6?2:4])}for(const y of[68,72,88,92,120,125])for(let i=-6;i<=6;i++)r_(g,x+i,y,1,3,B[i<-2?0:i<3?2:4]);el(x,131,8,3,u=>B[u<0?1:3])}
 for(let i=0;i<=160;i++){const a=Math.PI*(1+i/160),x=64+Math.cos(a)*40,y=67+Math.sin(a)*47;ball(g,Math.round(x),Math.round(y),3,3,i<90?'#a8843e':'#7a5c28')}ball(g,64,15,4,4,BR);ball(g,64,8,5,5,'#c8a24c');ball(g,64,27,4,4,BR);
 for(let i=0;i<70;i++){const a=i/70*6.283;r_(g,64+Math.cos(a)*9,37+Math.sin(a)*10,2,2,B[Math.cos(a)<0?1:3])}for(let i=0;i<14;i++)r_(g,57+i,37,1,7,B[i%2?3:1]);r_(g,61,44,7,8,B[2]);r_(g,61,44,2,8,B[0]);
 ball(g,65,81,31,31,'#7a5c26');ball(g,64,80,31,31,'#a8843e');ball(g,64,80,27,27,'#5a4420');ball(g,64,80,26,26,'#efe6c4');for(let y=54;y<107;y++)for(let x=38;x<91;x++)if((x-64)**2+(y-80)**2<570)r_(g,x,y,1,1,(x-64)**2+(y-80)**2>440?'#e6dab2':'#f2ead0');
 for(let i=0;i<60;i++){const a=i/60*6.283;r_(g,64.5+Math.sin(a)*22.5,80.5-Math.cos(a)*22.5,1,1,i%5?'#8a7a58':'#1a1430');if(i%5==0)r_(g,64.5+Math.sin(a)*21.3,80.5-Math.cos(a)*21.3,1,1,'#1a1430')}
 const D={1:'010110010010111',2:'110001010100111',3:'110001010001110',4:'101101111001001',5:'111100110001110',6:'011100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001110',0:'111101101101111'};for(let n=1;n<13;n++){const a=n/12*6.283,t=String(n),x0=Math.round(64.5+Math.sin(a)*17-(t.length*4-1)/2),y0=Math.round(80.5-Math.cos(a)*17-2.5);[...t].forEach((c,k)=>[...D[c]].forEach((v,i)=>v=='1'&&r_(g,x0+k*4+i%3,y0+(i/3|0),1,1,'#1a1430')))}
 const h=(a,l,c,w)=>{for(let i=-3;i<l;i+=.5)r_(g,64+Math.sin(a)*i,80-Math.cos(a)*i,i<l-4?w:1,i<l-4?w:1,c)};h((6+m/60)/12*6.283,12,'#1a1430',2);h(m/60*6.283,18,'#1a1430',2);ball(g,64,80,2,2,BR);
 outline(g);return g.canvas.toDataURL()}
/* the picture kept for the ending: young Granny, Pepper, and two friends the player has met */
function granPhoto(){const g=mk(208,148),put=(c,x,y,z=1)=>{g.save();g.translate(x,y);g.scale(z,z);g.drawImage(c,0,0);g.restore()};for(let y=0;y<148;y++)r_(g,0,y,208,1,mixc('#a8c4d8','#f4e8d0',Math.min(1,y/90)));
 for(const[x,y,w]of[[24,16,38],[34,11,20],[128,20,44],[140,14,20]])r_(g,x,y,w,5,'#fff');for(const[x,y]of[[92,24],[104,18],[118,30]]){line(g,x-4,y-2,x,y,'#3a3448',1);line(g,x,y,x+4,y-2,'#3a3448',1)}
 for(let y=74;y<112;y++)for(let x=0;x<208;x++){const n=vn(x/9,y/2.2,3);r_(g,x,y,1,1,n>.7?'#8ab4d0':n<.3?'#3a6a98':'#5a8ab4')}put(landmark('lisbon',1600),-34,-34,.86);put(SHIP.galleon(),122,12,.84);
 WALL.stone(g,0,104,208,44,5,'#a8a090');r_(g,0,103,208,3,'#d8d0bc');g.fillStyle='rgba(250,240,215,.42)';g.fillRect(0,0,208,148);
 for(const[x,w]of[[10,60],[74,60],[140,60]]){g.fillStyle='rgba(20,14,40,.25)';g.fillRect(x,120,w,28)}
 const me_=GRAN(LOOK[S.look].s).p;put(portrait(ERAS[1600].CAST.clock.p,'happy',1),6,92);put(portrait(ERAS[1600].CAST.bea.p,'sly',1),142,92);put(portrait({s:me_.s,h:'#4a2c22',hs:'long',c:'#7a5a9a',c2:'#f0e0c0',f:1},'happy',1),74,84,1.12);
 put(parrot(1),120,76,1.7);
 /* the famous vase */const v=mk(30,40);ball(v,15,24,11,12,'#eef2f8');r_(v,11,5,8,9,'#eef2f8');r_(v,8,3,14,3,'#dfe6f0');r_(v,9,35,12,3,'#c8d2e0');for(const[x,y]of[[8,20],[14,25],[21,19],[11,30],[19,29],[15,17]]){r_(v,x-1,y,3,1,'#3a68b0');r_(v,x,y-1,1,3,'#3a68b0')}r_(v,9,4,12,1,'#3a68b0');r_(v,6,33,18,1,'#3a68b0');r_(v,12,9,6,1,'#3a68b0');outline(v);put(v.canvas,133,107);
 const c=mk(28,40);clockSmall(c,14,38,53);put(outline(c).canvas,48,108);
 const d=g.getImageData(0,0,208,148),a=d.data;for(let i=0;i<a.length;i+=4){const x=i/4%208,y=i/832|0,l=(a[i]*.32+a[i+1]*.52+a[i+2]*.16)/255,n=(h2(x,y,5)-.5)*9-Math.hypot((x-104)/104,(y-74)/74)**4*34,q=.24,s=[58+l*190,40+l*172,26+l*130];for(let k=0;k<3;k++)a[i+k]=s[k]*(1-q)+a[i+k]*q+n}g.putImageData(d,0,0);
 g.globalAlpha=.35;line(g,196,0,178,34,'#fff4d8',1);line(g,0,118,22,148,'#fff4d8',1);g.globalAlpha=1;for(const[x,y]of[[24,60],[170,8],[100,140]])r_(g,x,y,2,1,'#6a4a2a');return g.canvas.toDataURL()}
/* the attic, seen like the towns: a back wall with furniture and a floor to walk on. A person is about a third of the wall's height. */
function atticBg(){const c=$('view'),D=dpr(),AZ=Math.max(1,Math.floor(Math.min(c.width/140,(c.height-92*D)/186))),AW=Math.ceil(c.width/AZ),AH=Math.ceil(c.height/AZ),bar=Math.ceil(84*D/AZ),RW=Math.min(AW,224),RH=Math.min(AH-bar,240),ox=AW-RW>>1,oy=AH-bar-RH,g=mk(AW,AH);r_(g,0,0,AW,AH,'#120d1e');const cx=ox+(RW>>1),wb=oy+98;
 /* gable wall in upright boards, sloping roof with rafters */
 const ry=x=>oy+5+Math.abs(x-cx)*.52;for(let x=ox;x<ox+RW;x++){const b=Math.floor((x-ox)/9),t=h2(b,3,8);for(let y=Math.max(0,oy);y<wb;y++){if(y<ry(x)){r_(g,x,y,1,1,(Math.floor((y+Math.abs(x-cx)*.0)/7)%2)?'#241a2c':'#2b2034');continue}const n=h2(x,y>>3,2)*.16+t*.34+(y-oy)/330;r_(g,x,y,1,1,(x-ox)%9==0?'#3a2630':h2(b,(y>>1),9)>.985?'#4a3230':mixc('#8a6248','#5a3c36',clamp(n,0,1)))}}
 for(let x=ox;x<ox+RW;x++){const y=ry(x)|0;r_(g,x,y-3,1,6,'#6a4630');r_(g,x,y-3,1,2,'#9a6c44');r_(g,x,y+3,1,1,'#2a1a22')}r_(g,ox+18,oy+51,RW-36,5,'#6a4630');r_(g,ox+18,oy+51,RW-36,1,'#a07048');r_(g,ox+18,oy+56,RW-36,1,'#2a1a2280');
 /* floor boards */
 for(let y=wb;y<oy+RH;y++){const row=Math.floor((y-wb)/9);for(let x=ox;x<ox+RW;x++){const j=(x+row*37)%58;r_(g,x,y,1,1,(y-wb)%9==0||j==0?'#4a3028':mixc('#94684a','#6e4a38',clamp(h2(Math.floor((x+row*37)/58),row,4)*.7+h2(x>>2,y,6)*.14+(y-wb)/RH*.3,0,1)))}}r_(g,ox,wb-3,RW,3,'#5a3a2c');r_(g,ox,wb-3,RW,1,'#a07048');r_(g,ox,wb,RW,3,'#3a242450');
 const box=(x,y,w,h,c)=>{const R=ramp(c);r_(g,x-1,y-1,w+2,h+2,'#1a1430');r_(g,x,y,w,h,R[2]);r_(g,x,y,w,Math.round(h*.35),R[1]);r_(g,x+(w>>1)-2,y,4,h,R[3]);r_(g,x+w-2,y+Math.round(h*.35),2,h*.65,R[3])},sh=(x,y,w)=>{g.fillStyle='rgba(20,12,30,.35)';g.fillRect(x,y,w,3)};
 /* window and its moonlight */
 const wx=cx,wy=oy+32;ball(g,wx,wy,14,14,'#8a5a3a');for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++)if(x*x+y*y<=121)r_(g,wx+x,wy+y,1,1,mixc('#26345e','#7484b0',(y+11)/22));g.fillStyle='rgba(150,180,230,.13)';for(let i=0;i<30;i++)g.fillRect(cx-26-i*.3,wb+18+i,52+i*.6,1);
 /* mirror */
 const mx=ox+Math.max(16,(RW>>1)-56);sh(mx-11,wb+4,24);r_(g,mx-10,wb-38,20,42,'#1a1430');r_(g,mx-9,wb-37,18,40,'#b8843c');r_(g,mx-9,wb-37,18,1,'#f0c870');r_(g,mx-7,wb-35,14,36,'#6a86a4');poly(g,[[mx-6,wb-4],[mx+2,wb-34],[mx+6,wb-34],[mx-2,wb-4]],'#9ab8cc');r_(g,mx-3,wb-41,6,4,'#d8a850');
 /* desk */
 const dt=wb-12;sh(cx-27,wb+12,54);r_(g,cx-27,dt-1,54,9,'#1a1430');r_(g,cx-26,dt,52,7,'#a8683c');r_(g,cx-26,dt,52,1,'#d89858');r_(g,cx-25,dt+8,50,15,'#1a1430');r_(g,cx-24,dt+8,48,14,'#7a4628');r_(g,cx-8,dt+14,16,12,'#2e1c20');for(const x of[cx-22,cx+10]){r_(g,x,dt+15,12,6,'#935632');r_(g,x+5,dt+17,2,2,'#e8b850')}
 for(const[i,[c,w]]of[['#8a2f3a',13],['#3a6a5a',11],['#c89a40',12]].entries())r_(g,cx-24+(i&1),dt+1-i*3,w,3,c),r_(g,cx-24+(i&1),dt+1-i*3,w,1,ramp(c)[1]);r_(g,cx+17,dt-1,5,4,'#26345e');line(g,cx+20,dt-2,cx+24,dt-11,'#f4ead0',1);
 /* shelf, globe, birdcage, lamp */
 const sx=cx+Math.min(34,(RW>>1)-36);sh(sx,wb+5,32);r_(g,sx-1,wb-37,34,43,'#1a1430');r_(g,sx,wb-36,32,41,'#5a3826');for(let k=0;k<3;k++){const y=wb-25+k*13;r_(g,sx,y,32,2,'#a06c42');let x=sx+2;for(let i=0;x<sx+28;i++){const w=2+Math.floor(h2(i,k,3)*3),h=6+Math.floor(h2(i,k,5)*4),c=['#a03a3a','#3a6a5a','#c89a40','#5a4a8a','#c0b090','#4a6a9a'][Math.floor(h2(i,k,8)*6)];if(h2(i,k,12)>.16){r_(g,x,y-h,w,h,c);r_(g,x,y-h,1,h,ramp(c)[1])}x+=w+1}}r_(g,sx,wb-36,32,2,'#a06c42');ball(g,sx+9,wb-44,6,6,'#4a86a8');r_(g,sx+6,wb-46,4,3,'#7aa858');r_(g,sx+6,wb-38,7,2,'#b8843c');r_(g,sx+20,wb-42,8,6,'#8a5a3a');
 const gx=cx-31;r_(g,gx+5,oy+56,1,5,'#c8a050');for(let i=0;i<11;i++){const h=i<2||i>8?11:13;if(i%2==0)r_(g,gx+i,oy+75-h,1,h,'#d8b058')}r_(g,gx,oy+75,11,2,'#b8843c');r_(g,gx+2,oy+61,7,1,'#d8b058');r_(g,gx+4,oy+68,3,1,'#8a5a3a');
 /* floor things that never move: rug, trapdoor */
 const uy=wb+46;for(let y=-13;y<=13;y++){const w=Math.sqrt(1-(y/13.4)**2)*36;for(let x=-w;x<w;x++){const q=Math.hypot(x/36,y/13.4);r_(g,cx+x,uy+y,1,1,q>.92?'#e0b868':q>.8?'#7a2c3c':q>.66?'#c8605a':q>.62?'#e0b868':(Math.floor(x/5)+Math.floor(y/3))%2?'#8a3448':'#9c4252')}}
 const tx=cx+Math.min(48,(RW>>1)-22),ty=oy+RH-30;r_(g,tx-17,ty-9,34,22,'#1a1430');r_(g,tx-15,ty-7,30,18,'#ffcf78');r_(g,tx-15,ty-7,30,5,'#a8703c');r_(g,tx-10,ty-2,2,13,'#7a4a2c');r_(g,tx+8,ty-2,2,13,'#7a4a2c');for(let i=0;i<4;i++)r_(g,tx-9,ty+i*4-1,18,2,'#8a5632');g.fillStyle='rgba(255,200,110,.12)';g.beginPath();g.ellipse(tx,ty,34,20,0,0,7);g.fill();
 const hx=cx-Math.min(46,(RW>>1)-20),hy=wb+40,bx=cx+Math.min(46,(RW>>1)-18),by=wb+52;
 return{c:g.canvas,AZ,AW,AH,cx,ox,oy,RW,RH,wb,wx,wy,tx,ty,dt,mx,sx,gx,hx,hy,bx,by,box,b:mk(AW,AH),fx:cx-16,lo:wb+16,hi:oy+RH-6,
  sp:{mirror:[mx,wb-18,mx+4,wb+20,wb-46],frame:[cx-33+1,oy+84,cx-33,wb+24,oy+76],chest:[hx,hy-8,hx+22,hy+3,hy-24],clock:[cx,dt-14,cx,wb+27,dt-42]}}}
const needAtt=()=>{if(!ATT||ATT.w!=VW||ATT.h!=VH){ATT=atticBg();ATT.w=VW;ATT.h=VH}return ATT};
function drawAttic(t){const A=needAtt(),b=A.b,sh=t.shake>0?t.shake--/9:0,m=t.lit?t.m=Math.min(53+t.lit,(t.m??52+t.lit)+.02):53;b.setTransform(1,0,0,1,Math.round((Math.random()-.5)*sh*2),Math.round((Math.random()-.5)*sh*2));b.drawImage(A.c,0,0);
 for(let i=0;i<8;i++){const x=A.wx-10+(i*5+(clk>>1))%20,y=A.wy-10+(i*9+clk*2)%20;if((x-A.wx)**2+(y-A.wy)**2<90)r_(b,x,y,1,2,'#b8cce8')}r_(b,A.wx,A.wy-11,1,23,'#8a5a3a');r_(b,A.wx-11,A.wy,23,1,'#8a5a3a');
 /* the frame that faces the wall, until the end */
 const fx=A.cx-39,fy=A.oy+79;r_(b,fx-1,fy-1,14,12,'#1a1430');r_(b,fx,fy,12,10,t.turn?'#c89a50':'#7a5238');if(t.turn){r_(b,fx+1,fy+1,10,8,'#e8d4a8');for(const[x,c]of[[2,'#8a7a90'],[5,'#6a4a3a'],[8,'#7a4a4a']])r_(b,fx+x,fy+4,2,5,c)}else{line(b,fx+2,fy+1,fx+6,fy-3,'#c8b088',1);line(b,fx+10,fy+1,fx+6,fy-3,'#c8b088',1);r_(b,fx+3,fy+4,6,2,'#e8dcc0')}
 clockSmall(b,A.cx,A.dt+3,m,t.glow);for(let i=0;i<7;i++){const x=A.cx-20+i*6,y=A.dt+10,c=i<t.lit?'#ffd050':'#3a2620';r_(b,x+1,y,2,4,c);r_(b,x,y+1,4,2,c)}
 t.x??=t.px;t.y??=t.py??A.hi-10;t.py??=t.y;const dx=t.px-t.x,dy=t.py-t.y,dd=Math.hypot(dx,dy),wk=dd>1;if(wk){const v=Math.min(1.5,dd);t.x+=dx/dd*v;t.y+=dy/dd*v}
 const L_=[[A.hy,()=>{const R=ramp('#8a5030'),x=A.hx-13,y=A.hy-17;r_(b,x-1,y-1,28,19,'#1a1430');r_(b,x,y+6,26,11,R[2]);r_(b,x,y+15,26,2,R[3]);for(const q of[3,20])r_(b,x+q,y+6,3,11,'#c89a40');if(t.open){r_(b,x,y-7,26,8,R[1]);r_(b,x-1,y-8,28,1,'#1a1430');r_(b,x+1,y+1,24,5,'#1a1020');b.drawImage(IMG('book','#7a3b1d'),x+5,y-8+Math.sin(clk/9)*1.5)}else{r_(b,x,y,26,6,R[1]);for(const q of[3,20])r_(b,x+q,y,3,6,'#e0b858')}r_(b,x+11,y+7,4,4,'#f0c850')}],
  [A.by,()=>{const g=b,B=(x,y,w,h,c)=>{const R=ramp(c);r_(g,x-1,y-1,w+2,h+2,'#1a1430');r_(g,x,y,w,h,R[2]);r_(g,x,y,w,Math.round(h*.35),R[1]);r_(g,x+(w>>1)-2,y,4,h,R[3])};B(A.bx-13,A.by-18,25,18,'#b08850');B(A.bx-8,A.by-30,16,12,'#a07848')}],
  [t.y,()=>{b.fillStyle='rgba(20,14,40,.4)';b.fillRect(t.x-6,t.y-3,12,3);b.drawImage(spr(LOOK[S.look],wk?(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):dy<0?'u':'d'):t.d||'u',wk?1+((clk>>2)&1):0),Math.round(t.x)-10,Math.round(t.y)-28)}]];
 if(t.gran){t.gx??=A.tx;t.gy??=A.ty+6;const x=t.px+22,y=t.py,q=Math.hypot(x-t.gx,y-t.gy),v=Math.min(.9,q);if(q>.5){t.gx+=(x-t.gx)/q*v;t.gy+=(y-t.gy)/q*v}L_.push([t.gy,()=>{b.fillStyle='rgba(20,14,40,.4)';b.fillRect(t.gx-6,t.gy-3,12,3);b.drawImage(spr(GRAN(LOOK[S.look].s).p,'l',q>1?1+((clk>>3)&1):0),Math.round(t.gx)-10,Math.round(t.gy)-28)}])}
 L_.sort((p,q)=>p[0]-q[0]).forEach(o=>o[1]());if(t.pip)b.drawImage(PR_((clk>>2)&1),Math.round(t.x)+(t.gran?-26:10),Math.round(t.y)-36+Math.sin(clk/9)*2);
 for(const q of t.fly||[]){q.x+=q.u;q.y+=q.v;q.u*=1.02;q.v*=1.02;b.save();b.translate(q.x|0,q.y|0);b.rotate(t.t/6+q.r);b.drawImage(IMG('gear','#e8b030'),-8,-8);b.restore()}
 for(let i=0;i<14;i++)r_(b,A.ox+(h2(i,1)*A.RW+clk*.08*(i%3+1))%A.RW,A.oy+30+(h2(i,2)*A.RH*.8+Math.sin(clk/40+i)*6),1,1,'#ffe8b055');b.setTransform(1,0,0,1,0,0);
 for(const k of t.spots||[]){const q=A.sp[k],v=q[4]-6+Math.sin(clk/9+q[0])*1.5|0,x=q[0];r_(b,x-7,v-1,14,13,'#1a1430');r_(b,x-6,v,12,11,'#fdf6e4');r_(b,x-1,v+12,3,2,'#1a1430');r_(b,x-1,v+2,3,5,'#c8432f');r_(b,x-1,v+8,3,2,'#c8432f')}
 if(t.fade){t.fade=Math.min(20,t.fade+1);b.globalAlpha=t.fade/20;r_(b,0,0,A.AW,A.AH,'#0d1024');b.globalAlpha=1}
 if(t.flash>0){b.globalAlpha=Math.min(1,t.flash/12);r_(b,0,0,A.AW,A.AH,'#fff8e0');b.globalAlpha=1;t.flash--}scr.drawImage(b.canvas,0,0,A.AW*A.AZ,A.AH*A.AZ)}
function drawScene(){const b=buf,t=sc;t.t++;if(t.k=='blank'){r_(b,0,0,VW,VH,'#0d1024');scr.drawImage(b.canvas,0,0,VW*Z,VH*Z);return}if(t.k=='black'){r_(b,0,0,VW,VH,'#0d1024');for(let i=0;i<70;i++){const x=(h2(i,1)*VW-clk*.6+999*VW)%VW,y=(h2(i,2)*VH+clk*(5+i%3))%VH;r_(b,x,y,1,5,'#33406a')}scr.drawImage(b.canvas,0,0,VW*Z,VH*Z);return}drawAttic(t)}
async function attic(lit,gran){S.wx='';playSong('2026');const A=needAtt();sc={k:'attic',t:0,lit,px:A.cx-4,py:A.wb+34,pip:lit>0,gran,open:lit>0,glow:0,turn:0,fade:0,flash:lit?14:0};bar(T('inattic'));sync();await wait(500)}
/* the gears fly out, the screen goes dark, and one line carries you over */
const blackout=async(...k)=>{const n=gears()||0;sc.flash=14;sc.shake=45;sc.fly=Array.from({length:7},(_,i)=>({x:needAtt().cx,y:needAtt().dt-14,u:Math.cos(i*.9)*1.3,v:Math.sin(i*.9)*1.2-.2,r:i}));sfx.bad();await wait(1300);sc.fade=1;await wait(900);sc={k:'blank',t:0};sync();await wait(500);if(k.length)await nar(...k);await wait(250)};
/* a stiff gear on the back of the clock: turn it three times */
const gearCard=()=>new Promise(r=>{const c=$('card'),q=k=>IMG(k,'#e8b030').toDataURL();let n=0,a=0,m=53,bz=0;c.onclick=null;c.innerHTML=`<div class="arr gt"><img class="dc" src="${clockBig(53)}" alt=""><button id="gr" aria-label="${T('g_turn')}"><img src="${q('gear')}" alt=""></button><p id="gm">${T('g_t0')}</p></div>`;c.hidden=false;$('cont').textContent=T('g_turn');sync();const im=c.querySelector('.dc'),gr=c.querySelector('#gr img');
 const go=async()=>{if(bz)return;bz=1;n++;const end=n==3,steps=end?26:7;for(let i=0;i<steps;i++){a+=end?24:9;gr.style.transform=`rotate(${a}deg)`;if(n>1){m-=end?3+i*.9:.6;im.src=clockBig(m)}else im.style.transform=`translateX(${i%2?2:-2}px)`;beep(n<3?170+i*12:260+i*26,.03,'square',.016);await wait(end?45:60)}im.style.transform='';if(end){c.hidden=true;$('cont').onclick=null;sync();r();return}c.querySelector('#gm').textContent=T('g_t'+n);bz=0};c.querySelector('#gr').onclick=e=>{e.stopPropagation();go()};$('cont').onclick=go});
const tapBtn=t=>new Promise(r=>{talking=0;$('cont').textContent=t;$('cont').hidden=false;$('hub').hidden=true;$('talk').hidden=true;$('cont').classList.add('hot');const go=()=>{$('cont').classList.remove('hot');$('cont').onclick=null;sc&&(sc.tap=null);sfx.tap();sync();r()};$('cont').onclick=go;sc.tap=go});
/* the opening: an evening in Granny's attic, played with the same controls as the rest of the game */
const nar=async(...k)=>{for(const x of k)await say('nar','ok',T(x))};
const mirror=()=>new Promise(r=>{const c=$('card');c.onclick=null;c.innerHTML=`<div class="mir"><h2>${T('who')}</h2><div class="looks">${LSHOW.map(i=>[LOOK[i],i]).map(([p,i],n)=>`<button class="look${i==S.look?' on':''}" data-l="${i}" aria-label="${n+1}"><img src="${faceURL({p},'happy')}" alt=""></button>`).join('')}</div><input id="nmi" maxlength="12" value="${esc(S.name||'')}" placeholder="${T('name')}" aria-label="${T('name')}" autocomplete="off"></div>`;c.hidden=false;$('cont').textContent=T('mirok');sync();c.querySelectorAll('.look').forEach(b=>b.onclick=()=>{sfx.tap();S.look=+b.dataset.l;c.querySelectorAll('.look').forEach(x=>x.classList.toggle('on',x==b))});$('cont').onclick=()=>{S.name=$('nmi').value.trim();LOG.look=S.look;c.hidden=true;$('cont').onclick=null;sfx.good();sync();r()}});
/* wait until the player walks to one of the glowing things */
const roam=(t,ids)=>new Promise(r=>{sc.free=1;sc.spots=ids;talking=0;bar(t);sync();sc.tap=(X,Y)=>{const A=needAtt(),x=X*Z/A.AZ,y=Y*Z/A.AZ,k=ids.map(i=>[i,Math.min(Math.hypot(A.sp[i][0]-x,A.sp[i][1]-y),Math.hypot(A.sp[i][0]-x,A.sp[i][4]-y))]).sort((a,b)=>a[1]-b[1])[0],far_=k[1]>24;if(far_){sc.d='';sc.px=clamp(x,A.ox+10,A.ox+A.RW-10);sc.py=clamp(y+4,A.lo,A.hi);return}sfx.tap();sc.tap=null;[sc.px,sc.py]=A.sp[k[0]].slice(2,4);const w=()=>Math.hypot(sc.x-sc.px,sc.y-sc.py)<1.5?(sc.free=0,sc.spots=[],sync(),r(k[0])):setTimeout(w,60);w()}});
/* the player walks up to a local and asks; the answer is the first thing learned in every age */
const askWay=()=>new Promise(r=>{const n=town.npc.find(n=>n.id=='w0')||town.npc.find(n=>n.id=='keeper');n.roam=0;n.ask=1;if(n.id=='w0'){const c=[[15,14],[13,14],[16,15],[12,15],[15,15]].find(([x,y])=>!town.solid[y][x]&&!town.npc.some(q=>q!=n&&q.x==x&&q.y==y));if(c){n.x=c[0];n.y=c[1];n.px=n.x*16;n.py=n.y*16}town.solid[n.y][n.x]=2}town.asked=async()=>{await say('me','ok',T('w_2'));await say(n.who,'happy',T('w_3',{c:cn(S.city)}));await say('me','ok',T('w_2b'));await say(n.who,'sly',T('w_4',{y:S.era}));await say('me','sad',T('w_4b',{y:S.era}));n.ask=0;bar(cn(S.city)+' '+S.era);if(n.id=='w0'){n.roam=1;town.solid[n.y][n.x]=0}r()};town.askee=n;bar(T('w_bar'),'ask');busy=false;sync()});
async function coldOpen(){S.wx='';playSong('2026');sc={k:'black',t:0};sync();await nar('n1','n2','n3');await attic(0,0);const A=needAtt();sc.x=sc.px=A.tx-20;sc.y=sc.py=Math.min(A.ty,A.hi);sc.d='l';const todo=['mirror','frame','chest'];while(todo.length){const k=await roam(T('lookr',{n:3-todo.length}),[...todo]);todo.splice(todo.indexOf(k),1);sc.d=k=='chest'?'l':'u';if(k=='mirror'){await say('me','ok',T('a_mir'));await mirror();save()}
  if(k=='frame'){await say('me','ok',T('a_fr1'));await say('me','sad',T('a_fr2'))}
  if(k=='chest'){sc.open=1;sfx.good();await say('me','ok',T('a_led'));await say('me','ok',T('a_led2'))}}
 await say('gran','sly',T('o1'));sc.glow=1;await say('me','sly',T('a_clk'));await roam(T('lookc'),['clock']);sc.d='u';await say('me','ok',T('a_dc'));await say('me','ok',T('o4'));await gearCard();sc.glow=0;bar(T('inattic'));await blackout('nsec')}
/* the eighth gear: found only once the other seven are home */
async function eighth(){{const A=needAtt();sc.x=sc.px=A.cx+4;sc.y=sc.py=A.wb+60}const F=async a=>{for(const[w,m,t]of a)await say(w,m,L(t))};await F(G8[0]);sfx.good();await card(`<div class="pg">${ic('gear','#5ae0c8','style="width:112px;height:112px"')}<h2>2126</h2></div>`);sc.gran=1;await F(G8[1]);LOG.g8=1;saveLog()}
async function ending8(){await card(`<div class="pg">${ic('gear','#5ae0c8','style="width:112px;height:112px"')}<h2>${T('gear8')}</h2><p>${T('gear8n')}</p><p class="dim">${T(S.day<330?'endm':'endb',{m:Math.max(1,Math.round(S.day/30)),y:(S.day/365).toFixed(1),t:S.trips,c:Object.keys(S.visited).length,i:S.lessons.length})}</p></div>`);town=null;$('st').innerHTML='';busy=true;document.documentElement.classList.remove('far');await attic(7,1);sfx.good();const G=n=>card(`<div class="pg">${ic('gear','#5ae0c8',`style="width:${n}px;height:${n}px"`)}</div>`);for(const[w,m,t]of FIN8)await say(w,m,L(t));await G(144);for(const[w,m,t]of FIN8b)await say(w,m,L(t));await card(`<div class="pg">${ic('gear','#5ae0c8','style="width:96px;height:96px"')}<h2>${T('fend8')}</h2><p>${T('note8')}</p></div>`);$('game').hidden=true;chap=0;titleScreen()}
async function finale(){town=null;busy=true;size();await attic(7,0);{const A=needAtt();sc.x=sc.px=A.cx+4;sc.y=sc.py=A.wb+60}sfx.good();const F=async a=>{for(const[w,m,t]of a)await say(w,m,L(t))};await F(FIN1);await roam(T('lookf'),['frame']);sc.d='u';await say('me','ok',T('a_fr3'));sc.turn=1;sfx.good();await card(`<div class="photo"><img src="${granPhoto()}" alt=""><p class="big">${T('a_ph')}</p></div>`);await F(FIN2);sc.gran=1;bar(T('inattic'));await wait(700);await say('gran','sly',L(FIN3[0][2]));sc.d='r';sfx.good();await F(FIN3.slice(1));sc.fade=1;await wait(900);const nm=YEARS.flatMap(y=>(LOG.e?.[y]?.names||[]).map(c=>ERAS[y].CITY[c]?.wit&&L(ERAS[y].CITY[c].wit.n).split(/[,，]/)[0])).filter(Boolean);await card(`<div class="arr"><div class="gears">${ORDER.map(()=>ic('gear','#e8b030')).join('')}</div><h2>${T('fend')}</h2><p>${T('fend2')}</p>${nm.length?`<p class="dim">${esc(nm.join(' · '))}</p>`:''}</div>`);busy=false;sc=null}
function boot(d){for(const y of YEARS){let l=null;try{l=good(localStorage.getItem(ek(y)))}catch{}if(l&&l.era==y)SV[y]=l}try{Object.assign(LOG,JSON.parse(localStorage.getItem(KEY+'-log'))||{})}catch{}const h=good(d?.s);if(h&&(!SV[h.era]||h.t>=SV[h.era].t))SV[h.era]=h;for(const y of YEARS)log80(SV[y]);
 const nw=Object.values(SV).sort((a,b)=>b.t-a.t)[0];setLang(nw?.lang||(/^zh/i.test(navigator.language)?'zh':'en'));size();titleScreen();if(h&&d.on){S=SV[h.era];setEra(S.era);resume()}requestAnimationFrame(frame);
 (async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const D={log:db.doc('data/users/'+id+'/rpglog')};for(const y of YEARS)D[y]=db.doc('data/users/'+id+'/rpg'+(y==1600?'':y));let ch=0,up=[];
  for(const y of YEARS){const sn=await D[y].get(),r=sn.exists?good(sn.data().j):null;if(!sn.exists&&sn.metadata?.fromCache)return;if(r&&(!SV[y]||r.t>SV[y].t)){if(S?.era!=y){SV[y]=r;ch=1}}else if(SV[y]&&(!r||SV[y].t>r.t))up.push(y)}
  const sl=await D.log.get();if(sl.exists&&!LOG.n){Object.assign(LOG,JSON.parse(sl.data().j));ch=1}else if(!sl.exists&&sl.metadata?.fromCache)return;cloud=D;for(const y of YEARS)log80(SV[y]);for(const y of up)await D[y].set({t:SV[y].t,j:JSON.stringify(SV[y])});if(LOG.n&&!sl.exists)saveLog();
  if(ch&&!$('title').hidden&&!$('title').querySelector('.mk')){if(!touched){const n=Object.values(SV).sort((a,b)=>b.t-a.t)[0];n?.lang&&setLang(n.lang)}titleScreen()}}catch{}})()}
document.fonts?.load('12px Cubic').catch(()=>{});
window.claude?.hot?.snapshot?.(()=>({s:S,on:$('title').hidden}));
{const go=()=>window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);/* measure text only once the real font is in */Promise.race([Promise.all([document.fonts.load('16px Cubic','字A')]).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(go)}
if(location.protocol=='file:')window.__t={reach:id=>{const n=town.npc.find(n=>n.id==id);if(!n)return 0;if(n.back)return 1;const p=route(n.x,n.y,1),q=p[p.length-1]||cell();return Math.abs(q[0]-n.x)+Math.abs(q[1]-n.y)<=1?1:0},LOOK,LSHOW,ACT,saveLog,chap_(v){chap=v;titleScreen()},dm:()=>!!dmo,async peek(w,t,ch){const o=[];say(w,'ok',t,ch&&ch.map(esc));for(let i=0;i<12&&talking;i++){adv();o.push(...__audit());const c=$('ch').querySelector('button');if(c&&!$('ch').className.includes('wait')){c.click();break}adv()}return o},spots(){if(!sc?.spots?.length||!sc.tap)return null;const A=needAtt(),a=A.sp[sc.spots[0]],r=$('view').getBoundingClientRect();return[a[0]*A.AZ/dpr()+r.left,a[1]*A.AZ/dpr()+r.top]},go:jump,gears,finale,SV,LOG,titleScreen,hud,save,play,task,say_:()=>0,get MG(){return MG},get S(){return S},build(c){S.city=c;arrive();enter()},wx(w){S.wx=w},busy:()=>busy,npc:()=>town?.npc?.map(n=>[n.id,n.icon||'',n.who?.n?L(n.who.n):''])};
}
