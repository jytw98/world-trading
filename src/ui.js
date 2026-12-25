/* ---------- Words of the interface ---------- */
let lang='en';const TEEN=[[/a drink\b|A drink\b/g,'a hot chocolate'],[/that drink\b/g,'that hot chocolate'],[/One drink\b/g,'One hot chocolate'],[/(一|那|這)杯酒/g,'$1杯熱朱古力'],[/finish your drink/g,'finish your lemonade'],[/Egyptian cigarettes/g,'Egyptian dates'],[/埃及香煙/g,'埃及椰棗'],[/Fashionable\. Your century knows better\./g,'Sweet, sticky, and good for long journeys.'],[/當時十分時髦。你的年代已經知道它有多害人。/g,'又甜又黏，最適合長途旅行。']],L=x=>{let s=x[lang=='zh'?1:0];if(typeof S=='object'&&S&&S.lv===0)for(const[a,b]of TEEN)s=s.replace(a,b);return s},U={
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
"ideas":["Things you’ve learned","學到的道理"],
"news":["News","最新消息"],
"noideas":["Trade, travel, and ideas appear here.","做買賣、去旅行，學到的道理會記在這裏。"],
"restart":["New journey","重新開始"],
"resure":["Start over? This journey will be lost.","真的要重新開始嗎？現時的進度將會消失。"],
"keep":["Keep playing","繼續玩"],
"worth":["Worth","總資產"],
"home":["Go home","回家"],
"stayq":["Stay a while","再逗留一會"],
"endt":["2026. The attic. A warm coin in your hand.","2026 年，你回到閣樓，手中的錢幣仍有餘溫。"],
"endl":["New line in the ledger: “See you next time.”","賬簿最後多了一行字：「下次見。」"],
"endb":["{y} years · {t} trips · {c} cities · {i} ideas","歷時 {y} 年・{t} 趟旅程・{c} 個城市・學到 {i} 個道理"],
"wait":["Set in 1600, with prices and events simplified. The characters are invented; real people and events are given with their dates.","故事以 1600 年為背景，物價和事件經過簡化。角色均屬虛構；史實人物及事件則會註明年份。"],
"lesson":["New idea","新體會"],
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
Object.assign(U,U2,U3);
const EU=k=>(ERA.U&&ERA.U[k])||U[k],HU=s=>ERA.hard?s.replace(/pieces of eight|pieces(?= at)/,CUR[HARD].pl).replace(/枚(西班牙)?銀元/,CUR[HARD].z).replace('借 {n} 枚','借 {n} '+CUR[HARD].z):s;
const T=(k,o={})=>HU(L(EU(k))).replace(/\{(\w)\}/g,(_,x)=>o[x]).replace(/(^|[^\d.,])1 days/g,'$11 day').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g,'$1');
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),dpr=()=>window.devicePixelRatio||1;
const num=n=>{n=Math.abs(n)<.005?0:n;return n.toLocaleString('en-GB',{maximumFractionDigits:Math.abs(n)<10?1:0})};
const amt=(n,c=cur())=>lang=='zh'?`${num(n)} ${CUR[c].z}`:CUR[c].pl?`${num(n)} ${num(n)=='1'?CUR[c].n[0]:CUR[c].pl}`:`${num(n)} ${CUR[c].n[0]}${num(n)=='1'||c=='akce'||c=='monme'||c=='picis'?'':c=='peso'?'':'s'}`.replace('piece of eight',num(n)=='1'?'piece of eight':'pieces of eight').replace('tostãos','tostões');
const date=d=>{const t=new Date(new Date(0).setUTCFullYear(...ERA.start)+(d+(S?.slip||0))*864e5);return lang=='zh'?`${t.getUTCFullYear()}年${t.getUTCMonth()+1}月${t.getUTCDate()}日`:t.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})};
const cnm=(n,c)=>lang=='zh'?CUR[c].n[1]:amt(n,c).slice(num(n).length+1);const cic=(c,s='')=>{const m=CUR[c].m;return m=='shell'?ic('shell','',s):ic('coin',{gold:'#e8b030',silver:'#c0ccd8',lead:'#808898',paper:'#9ac08a'}[m],s)},gic=(g,s='')=>ic(GOODS[g].k,GOODS[g].c,s);
const gn=g=>L(GOODS[g].n),cn=c=>L(CITY[c].n);
/* sound */
try{MUS.on=localStorage.getItem('wt-mus')!='0'}catch{}setInterval(musTick,220);document.addEventListener('visibilitychange',()=>{try{AC&&(document.hidden?AC.suspend():AC.resume())}catch{}});const musBtn=()=>{musicOn(!MUS.on);try{localStorage.setItem('wt-mus',MUS.on?'1':'0')}catch{}};
let AC;const beep=(f,d=.06,t='square',v=.03,w=0)=>{if(S?.mute||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+w;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0001,a+d);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+d)}catch{}};
const sfx={tap(){beep(520,.04)},coin(){beep(988,.07);beep(1319,.16,'square',.03,.07)},good(){[523,659,784,1047].forEach((f,i)=>beep(f,.12,'square',.03,i*.09))},bad(){beep(196,.14,'sawtooth',.03);beep(147,.2,'sawtooth',.03,.12)}};
document.addEventListener('pointerdown',()=>{try{AC=AC||new AudioContext();AC.resume();musInit(AC);MUS.want&&playSong(MUS.want)}catch{}},{capture:true});
/* save */
const KEY='world-trading-rpg';const SV={},LOG={},ek=y=>KEY+(y==1600?'':'-'+y);let cloud=null,touched=false,pushing=0,again=0;
function save(){if(!S)return;S.lang=lang;S.t=Date.now();SV[S.era]=S;touched=true;try{localStorage.setItem(ek(S.era),JSON.stringify(S))}catch{}push()}
const log80=s=>{LOG.e??=LOG.n?{1600:{eggs:LOG.eggs||0,names:LOG.names||[],lv:1}}:{};if(s&&s.won){const o=LOG.e[s.era];LOG.e[s.era]={eggs:Math.max(o?.eggs||0,s.eggs.length),names:[...new Set([...(o?.names||[]),...s.names])],lv:Math.max(o?.lv??0,s.lv??1)};LOG.look=s.look;LOG.name=s.name;LOG.n=1}},done=y=>!!LOG.e?.[y],heir=y=>{const k=YEARS.filter(z=>z!=y&&done(z));return k.length?{eggs:k.reduce((a,z)=>a+LOG.e[z].eggs,0),names:k.flatMap(z=>LOG.e[z].names.map(c=>[z,c]))}:null};
async function push(){if(!cloud||!S)return;if(pushing){again=1;return}pushing=1;try{await cloud[S.era].set({t:S.t,j:JSON.stringify(S)})}catch{}pushing=0;if(again){again=0;setTimeout(push,1500)}}
const good=j=>{try{const s=typeof j=='string'?JSON.parse(j):j;if(s)for(const[k,v]of Object.entries({eggs:[],names:[],tongue:{},lm:{},debt:0,rate:0,due:0}))s[k]??=v;if(s&&!ERAS[s.era=s.era||1600])return null;const cy=s&&ERAS[s.era].CITY;return s&&s.v==2&&cy[s.city]&&cy[s.home]&&s.pages?s:null}catch{return null}};
/* dialogue */
const face={},faceURL=(w,m='ok')=>{const k=(w.pip?'pip':JSON.stringify(w.p))+m;return face[k]||(face[k]=(w.pip?parrotFace():portrait(w.p,m)).toDataURL())};
const LOOK=[{s:'a',h:'#2a2438',hs:'short',c:'#4a8a4a',c2:'#f0f0f4'},{s:'a',h:'#3a2430',hs:'long',c:'#d0506a',c2:'#f0f0f4',f:1},{s:'b',h:'#2a2024',hs:'curly',c:'#e0a030',c2:'#f0f0f4',f:1},{s:'c',h:'#1a1624',hs:'short',c:'#3a6ab0',c2:'#f0f0f4',b:'#2a2024'},{s:'e',h:'#1a1624',hs:'pony',c:'#7a4a9a',c2:'#f0f0f4',f:1},{s:'a',h:'#4a9ab0',hs:'bun',c:'#38405a',c2:'#f0f0f4',f:1}].map(x=>({...x,l:'#3a5a8a',pack:1}));
const me=()=>({p:LOOK[S.look],n:[S.name||U.you[0],S.name||U.you[1]]}),who=w=>w=='me'?me():w=='keep'?{...C().k}:typeof w=='string'?CAST[w]:w;
let typing=0,adv=null,skip=null;
function say(w,mood,txt,ch){w=who(w);return new Promise(res=>{const d=$('talk');d.hidden=false;$('hud').inert=true;$('fc').src=faceURL(w,mood);$('nm').textContent=L(w.n);const el=$('tx');el.textContent='';$('ch').innerHTML='';$('more').hidden=true;
 const full=()=>{clearInterval(typing);typing=0;el.textContent=txt;if(ch){$('ch').innerHTML=ch.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');$('ch').querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx.tap();end(+b.dataset.i)});$('ch').firstChild.focus({preventScroll:true})}else $('more').hidden=false};
 const end=i=>{adv=null;d.hidden=true;$('hud').inert=false;res(i)};let i=0;clearInterval(typing);typing=setInterval(()=>{i+=2;el.textContent=txt.slice(0,i);if(i%6==0)beep(w.pip?900+Math.random()*300:w.p.f?430:w.p.b?210:320,.025,'square',.012);if(i>=txt.length)full()},24);
 adv=()=>{if(typing)full();else if(!ch){sfx.tap();end(0)}}})}
const play=async(k,o={})=>{for(const[w,m,t]of STORY[k])await say(w,m,L(t).replace(/\{(\w)\}/g,(_,x)=>o[x]))};
let tt;const toast=h=>{$('toast').innerHTML=h;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3200)};
const tell=()=>{if(S.fresh&&lv()==0&&EX[S.fresh]&&!busy&&$('talk').hidden){const k=S.fresh;S.fresh=null;busy=true;sfx.good();(async()=>{await say('pip','happy',L(LESSON[k][0])+(lang=='zh'?'：':': ')+L(LESSON[k][1]));await say('pip','sly',L(EX[k]));busy=false})();return}if(S.fresh){const k=S.fresh;S.fresh=null;toast(`${ic('star')}<span><b>${esc(L(LESSON[k][0]))}</b><br>${esc(L(LESSON[k][1]))}</span>`);sfx.good()}};

/* ---------- Town ---------- */
const TW=28,TH=26,W=TW*16,H=TH*16;let town=null,cam=[0,0],Z=2,VW=200,VH=300,buf,scr,P={x:0,y:0,d:'u',path:[],f:0},pip={x:0,y:0},busy=false,clk=0;
const FOLK=['b','c','a','d'];
function folk(c,i,r){const st=CITY[c],q=[st.sk,st.sk,st.sk,FOLK[Math.floor(r()*4)]][Math.floor(r()*4)],f=r()>.5,cs=['#c0504a','#4a7ab0','#5a9a5a','#d89a3a','#8a5a9a','#3a8a8a','#b8785a'],hat={ottoman:['turban','veil'],desert:['turban','veil'],sahel:['turban','veil'],swahili:['kufi','veil'],persia:['turban','veil'],india:['turban','veil'],java:['cone',''],china:['cone',''],japan:['cone',''],manila:['cone',''],tudor:['cap','hood'],iberia:['wide','hood'],venice:['cap','hood'],mexico:['wide','']}[st.st]||STYLE[st.st].hats;
 return{s:q,h:r()>.8?'#5a3a2a':'#1e1826',hs:f?(r()>.5?'long':'bun'):'short',c:cs[Math.floor(r()*7)],f:f?1:0,r:f||hat[0]=='turban'||hat[0]=='kufi'?1:0,hat:r()>.3?hat[f?1:0]:'',hc:cs[Math.floor(r()*7)]==cs[0]?'#f0e8d8':['#f0e8d8','#d8b060','#7a4a5a','#3a5a7a'][Math.floor(r()*4)],b:!f&&r()>.6?'#2a2024':''}}
const canoe=()=>{const g=mk(60,22);poly(g,[[1,4],[12,11],[48,11],[59,4],[52,19],[9,19]],(x,y)=>ramp('#9a6238')[y>16?4:y<7?1:2]);g.canvas;for(let i=16;i<44;i+=9)ball(g,i,9,4,4,['#e0a040','#c03a4a','#6aa050','#e8d8a0'][(i/9|0)%4]);return outline(g).canvas};
const town_near=(l,x,y)=>l.some(n=>Math.abs(n.x-x)<2&&Math.abs(n.y-y)<2);
function build(){const c=S.city,st=STYLE[CITY[c].st],r=rng(S.seed+c.length*7919+c.charCodeAt(1)*131),seed=Math.floor(r()*9999),land=ROUTES.filter(r=>r[0]==c||r[1]==c).every(r=>r[3]=='land')||inland(c),flip=r()>.5,X=(x,w)=>flip?TW-x-w:x,solid=Array.from({length:TH},()=>Array(TW).fill(0)),ob=[],npc=[];
 const block=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(solid[j]&&i>=0&&i<TW)solid[j][i]=1};
 const wy=land?TH:19,isG=(x,y)=>{if(!land&&y>=wy*16-6)return 0;const m=vn(x/42,y/34,seed)+vn(x/12,y/9,seed+1)*.18,cx=Math.abs(x-W/2)/W,sm=(v,a,b)=>clamp((b-v)/(b-a),0,1),rd=Math.max(sm(Math.abs(y-168),16,46),sm(cx,.05,.15))*.34;return m-rd>.68?2:m-rd>.64&&h2(x>>1,y>>1,seed)>.5?1:0};
 const g=ground(W,H,st.g,st.gr,seed,isG);
 const shade=(x,y,w,h)=>{g.fillStyle='rgba(24,18,48,.3)';for(let j=0;j<h;j++)g.fillRect(x+j*.7|0,y-h+j+3,w,1)};
 const obj=(cv,x,by,w)=>{ob.push({c:cv,x:Math.round(x),y:Math.round(by-cv.height),b:by})};
 // landmark and houses
 const lm=landmark(c);shade(W/2-60,9*16,140,20);obj(lm,W/2-88,9*16+4);block(10,6,9,3);
 const sp=[[1,9,5],[22,9,5],[2,15,5],[21,15,5]].map(([x,b,w])=>[X(x,w),b,w]),jobs=['','',...(r()>.5?['scale','cup']:['cup','scale'])];const spot={};
 sp.forEach(([x,b,w],i)=>{const h=house(st.h[Math.floor(r()*st.h.length)],w-(r()>.6&&!jobs[i]?1:0),seed+i*13,{sign:jobs[i]});shade(x*16+6,b*16,w*16,18);obj(h.c,x*16-12,b*16+4);if(h.smoke)ob[ob.length-1].smoke=[x*16-12+h.smoke[0]+4,b*16+4-h.c.height+6];block(x,b-2,w,2);if(jobs[i])spot[jobs[i]]=[x+Math.floor(w/2)+(x<14?1:-1),b]});
 // back row
 for(let i=0;i<TW;i+=3){if(i>8&&i<18)continue;obj(st.tree=='palm'?PROP.palm():st.tree=='cactus'?PROP.cactus():PROP.tree(st.tc),i*16+r()*20-8,(3+r()*1.4)*16)}
 const sx=X(8+Math.floor(r()*2),4);shade(sx*16+4,14*16-4,56,12);obj(stall(pick(['#c03a3a','#3a7ab0','#4a8a4a','#d08a2a'])),sx*16+2,14*16-2);block(sx,12,4,2);
 const free=(x,y)=>solid[y]&&!solid[y][x]&&!npc.some(n=>n.x==x&&n.y==y);
 // props
 const PR={barrel:()=>PROP.barrel(),crate:()=>PROP.crate(),pot:()=>PROP.pot(pick(['#e0703a','#e05a8a','#f0d040'])),sacks:()=>PROP.sacks(),lamp:()=>PROP.lamp(),torii:()=>PROP.torii(),cat:()=>PROP.barrel(),jarp:()=>PROP.pot('#f0f0f0'),pole:()=>PROP.pole()};for(const k in PROP)PR[k]??=()=>PROP[k]();
 for(const[x,b,w]of sp)for(const e of[x-1,x+w])if(r()>.35&&e>0&&e<TW-1&&free(e,b-1)&&(e<12||e>15)){const k=pick(st.pr.filter(k=>k!='torii'));obj(PR[k](),e*16-1,b*16+1);solid[b-1][e]=1}
 for(let i=0;i<9;i++){const x=1+Math.floor(r()*26),y=11+Math.floor(r()*7);if(Math.abs(x-13.5)<4||!free(x,y)||y==16||sp.some(q=>x>=q[0]-1&&x<=q[0]+q[2]&&y>=q[1]&&y<q[1]+2))continue;const t=r()>.72;obj(t?(st.tree=='palm'?PROP.palm():st.tree=='cactus'?PROP.cactus():PROP.tree(st.tc)):PR[pick(st.pr.filter(k=>k!='torii'))](),x*16-(t?12:1),y*16+15);solid[y][x]=1}
 if(st.pr.includes('torii')){obj(PROP.torii(),W/2-24,11*16);solid[10][12]=solid[10][15]=1}
 const wl=X(17,2);if(free(wl,12)&&free(wl+1,12)){obj(S.era>=1973?PROP.neon():S.era>=1923?PROP.pillar():PROP.well(),wl*16+1,13*16);block(wl,12,2,1)}
 // water
 let water=null;if(!land){block(0,19,TW,TH-19);water=[0,1,2,3].map(f=>{const w=mk(W,(TH-19)*16);const R=ramp('#3f6fa0');for(let y=0;y<w.canvas.height;y++)for(let x=0;x<W;x++){const n=vn((x+f*2)/9,(y*2.2+f*3)/7,9)+vn((x-f*3)/4,y/2,11)*.3;r_(w,x,y,1,1,y<3&&h2(x>>1,f,2)>.35?'#d8f0f4':y<6?R[3]:n>.95?R[0]:n>.78?R[1]:n<.35?R[3]:R[2])}return w.canvas});
  WALL.stone(g,0,19*16-9,W,9,seed,STYLE[CITY[c].st].g=='sand'?'#c8a878':'#8a8c98');r_(g,0,19*16-11,W,3,ramp(STYLE[CITY[c].st].g=='sand'?'#d8bc90':'#a8aab4')[1]);
  const kind=c=='mexico'?null:st.ship,n=c=='mexico'?3:2;for(let i=0;i<n;i++){const cvs=kind?SHIP[i&&st.ship2?st.ship2:kind=='junk'&&i?'galleon':kind](i&&!st.ship2?['#6a5a4a','#3a3a4a','#8a5434'][seed%3]:undefined):canoe();ob.push({c:cvs,x:[flip?W-190:70,flip?20:W-140,W/2-20][i],y:(kind?17.6:20.6+i*.5)*16+(kind?i*8:0),b:9999+i,bob:i+1})}}
 else for(let i=0;i<3;i++)obj(S.era>=1923?truck():camel(),(6+i*6)*16+r()*10,(21.5+i%2)*16);
 // people
 const add=(id,x,y,w,icon,o={})=>npc.push({id,x,y,px:x*16,py:y*16,d:'d',who:w,icon,t:r()*9,...o});
 const mr={n:['Merchant','老闆'],p:{...folk(c,1,r),r:1}},ch={n:['Money changer','找換商'],p:{...folk(c,2,r),b:'#6a6460',f:0,hs:'short',c:'#3a4a7a',c2:'#f0c850'}},inn={n:['Innkeeper','客棧老闆'],p:{...folk(c,3,r),c:'#a8583a',c2:'#f4ead2'}},cp={n:land?['Caravan leader','商隊隊長']:['Captain','船長'],p:{s:CITY[c].sk,h:'#3a2a24',hs:'short',hat:land?'turban':'wide',hc:land?'#c8503a':'#26345c',fe:land?'':'#d0503a',c:'#26406a',c2:'#f0c850',b:'#5a4a40'}};
 add('market',sx+1.5,12,mr,'bag',{back:1,go:[sx+1,14]});add('money',...spot.scale,ch,'scale');add('inn',...spot.cup,inn,'bed');add('keeper',14,10,C().k,hasPage()&&S.hint.includes(c)?'page':'talk');add('travel',flip?11:16,land?18:17,cp,land?mech().land||'camel':mech().ride?mech().ride[S.sail?1:0][2]:'sail');if(mech().wire)add('cable',flip?9:18,13,{n:ERA.wireN||['Telegraph clerk','電報員'],p:{s:CITY[c].sk,h:'#2a2024',hs:'short',hat:'cap',hc:'#26406a',c:'#26406a',c2:'#f0c850'}},'wire');
 if(S.home==c||S.got.length>=PAGES)add('clock',flip?18:9,16,CAST.clock,'star');if(S.rival)add('ines',flip?9:18,16,CAST.ines,'heart');
 for(const n of npc)if(!n.back)solid[n.y][n.x]=2;
 if(hasEx())for(const[x,y]of[[flip?18:9,15],[flip?20:7,17],[flip?19:8,17],[flip?18:9,17],[7,18],[20,18],[12,17]])if(free(x,y)&&!town_near(npc,x,y)){add('ex',x,y,{n:mech().letter&&lv()<2?['Letter-keeper','匯票掌櫃']:['Exchange clerk','交易所職員'],p:{...folk(c,9,r),c:'#2f5a4a',c2:'#f0c850'}},'chart');solid[y][x]=2;break}
 for(let i=0;i<3;i++){for(let k=0;k<40;k++){const x=4+Math.floor(r()*20),y=11+Math.floor(r()*7);if(free(x,y)&&!(x==14&&y==16)){add('w'+i,x,y,{n:['Local','路人'],p:folk(c,i+5,r)},i==0&&S.off?'quest':'',{roam:1,k:i});break}}}
 if(!S.eggs.includes(c))for(let k=0;k<90;k++){const x=1+Math.floor(r()*26),y=10+Math.floor(r()*8);if(free(x,y)&&Math.abs(x-14)>3&&y!=16){add('egg',x,y,CAST.pip,'',{hide:1});break}}
 if(CITY[c].wit)for(let k=0;k<90;k++){const x=3+Math.floor(r()*22),y=11+Math.floor(r()*7);if(free(x,y)&&Math.abs(x-14)>3&&y!=16&&!town_near(npc,x,y)){add('witness',x,y,CITY[c].wit,S.names.includes(c)?'':'candle');solid[y][x]=2;break}}
 let cx=20,cy=16;for(let k=0;k<40;k++){cx=3+Math.floor(r()*22);cy=11+Math.floor(r()*6);if(free(cx,cy))break}
 town={c,g:g.canvas,ob,npc,solid,water,wy,cat:{x:cx*16,y:cy*16+2,c:pick(['#e09048','#5a5a6a','#e8e0d4'])},parts:[],drops:Array.from({length:70},()=>[Math.random()*W,Math.random()*H])};
 P={x:14*16,y:16*16,d:'u',path:[],f:0};pip={x:P.x-14,y:P.y-10};size()}
function size(){const D=dpr(),w=innerWidth*D,h=innerHeight*D;Z=Math.max(Math.round(w/(innerWidth<600?205:300)),Math.ceil(w/W),Math.ceil(h/H),1);VW=Math.ceil(w/Z);VH=Math.ceil(h/Z);const c=$('view');c.width=w;c.height=h;scr=c.getContext('2d');scr.imageSmoothingEnabled=false;buf=mk(VW,VH);
 document.documentElement.style.setProperty('--fs',(f=>f<15||f>19?16:f)(Math.max(1,Math.round(17*D/12))*12/D)+'px')}
const cell=()=>[Math.round(P.x/16),Math.round(P.y/16)];
function route(tx,ty,near){const[sx,sy]=cell(),q=[[sx,sy]],pr={[sx+','+sy]:null};let best=null,bd=1e9;while(q.length){const[x,y]=q.shift(),d=Math.abs(x-tx)+Math.abs(y-ty);if(d<bd&&!(near&&d==0)){bd=d;best=[x,y]}if(d==(near?1:0))break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+b,k=u+','+v;if(u<0||v<9||u>=TW||v>=TH||k in pr||town.solid[v][u]||town.npc.some(n=>n.roam&&n.x==u&&n.y==v))continue;pr[k]=[x,y];q.push([u,v])}}
 const o=[];let c=best;while(c&&pr[c+'']!==null){o.unshift(c);c=pr[c+'']}return o}
let goal=null;
function walkTo(id){const n=town.npc.find(n=>n.id==id);if(!n||busy)return;goal=n;P.path=n.go?route(...n.go):route(n.x,n.y,1);if(!P.path.length)meet()}
async function meet(){const n=goal;goal=null;if(!n||busy||S.trip)return;const dx=n.px-P.x,dy=n.py-P.y;P.d=Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d');if(!n.back&&!n.hide)n.d={l:'r',r:'l',u:'d',d:'u'}[P.d];busy=true;try{await ACT[n.roam?'local':n.id](n)}finally{busy=false;save();hud();tell()}}
let last=0;
function frame(t){requestAnimationFrame(frame);if(document.hidden||t-last<31)return;const dt=Math.min(3,(t-last)/33);last=t;clk++;if(jr){drawTrip();return}if(!town||$('game').hidden)return;
 // move
 const free=!busy&&$('panel').hidden;if(free){if(keys.size&&!P.path.length){const k=[...keys].pop(),v={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]}[k],[x,y]=cell(),a=x+v[0],b=y+v[1];P.d=k;if(town.solid[b]&&town.solid[b][a]===0&&b>8&&!town.npc.some(n=>n.roam&&n.x==a&&n.y==b))P.path=[[a,b]]}
  if(P.path.length){const[a,b]=P.path[0],tx=a*16,ty=b*16,s=2.1*dt*(window.__fast||1),dx=tx-P.x,dy=ty-P.y;P.d=dx?(dx<0?'l':'r'):dy<0?'u':dy>0?'d':P.d;P.x+=clamp(dx,-s,s);P.y+=clamp(dy,-s,s);P.f+=.2*dt;if(P.x==tx&&P.y==ty){P.path.shift();if(!P.path.length&&goal)meet()}}else P.f=0}
 for(const n of town.npc){if(!n.roam)continue;const tx=n.x*16,ty=n.y*16;if(n.px!=tx||n.py!=ty){n.px+=clamp(tx-n.px,-.8,.8);n.py+=clamp(ty-n.py,-.8,.8);n.t+=.12}else if(free&&goal!=n&&Math.random()<.012){const[a,b,d]=pick([[1,0,'r'],[-1,0,'l'],[0,1,'d'],[0,-1,'u']]),x=n.x+a,y=n.y+b;n.d=d;if(y>10&&y<18&&town.solid[y]&&town.solid[y][x]===0&&!P.path.some(p=>p[0]==x&&p[1]==y)&&!(cell()[0]==x&&cell()[1]==y))n.x=x,n.y=y}}
 pip.x+=(P.x+(P.d=='l'?15:-13)-pip.x)*.08;pip.y+=(P.y-15+Math.sin(clk/9)*2-pip.y)*.08;
 const tx=clamp(P.x+8-VW/2,0,Math.max(0,W-VW)),ty=clamp(P.y-VH*.5,0,Math.max(0,H-VH));cam[0]+=(tx-cam[0])*.14;cam[1]+=(ty-cam[1])*.14;if(cam.j){cam[0]=tx;cam[1]=ty;cam.j=0}
 const ox=Math.round(cam[0]),oy=Math.round(cam[1]),b=buf;b.drawImage(town.g,-ox,-oy);if(town.water)b.drawImage(town.water[(clk>>3)%4],-ox,town.wy*16-oy);
 const L_=[...town.ob.map(o=>({b:o.b,f(){b.drawImage(o.c,o.x-ox,o.y-oy+(o.bob?Math.round(Math.sin(clk/18+o.bob)):0))}})),...town.npc.filter(n=>!n.hide).map(n=>({b:n.py+16,f(){const mv=n.px!=n.x*16||n.py!=n.y*16;b.fillStyle='rgba(20,14,40,.35)';b.fillRect(n.px+2-ox,n.py+12-oy,12,3);b.drawImage(spr(n.who.p,n.d,mv?1+(Math.floor(n.t*2)&1):0),Math.round(n.px)-2-ox,Math.round(n.py)-13-oy)}})),
  {b:P.y+16.1,f(){b.fillStyle='rgba(20,14,40,.4)';b.fillRect(P.x+2-ox,P.y+12-oy,12,3);b.drawImage(spr(LOOK[S.look],P.d,P.path.length?1+(Math.floor(P.f)&1):0),Math.round(P.x)-2-ox,Math.round(P.y)-13-oy)}},{b:town.cat.y+12,f(){b.drawImage(CT(town.cat.c,(clk>>5)&1),town.cat.x-ox,town.cat.y-oy)}}].sort((p,q)=>p.b-q.b);for(const o of L_)o.f();
 b.drawImage(PR_((clk>>2)&1),Math.round(pip.x)-ox,Math.round(pip.y)-oy);
 // smoke
 if(clk%7==0)for(const o of town.ob)if(o.smoke)town.parts.push([o.smoke[0],o.smoke[1],0]);town.parts=town.parts.filter(p=>p[2]<70);for(const p of town.parts){p[2]++;p[0]+=.35;p[1]-=.4;b.globalAlpha=.55*(1-p[2]/70);const s=2+p[2]/14|0;r_(b,p[0]-ox,p[1]-oy,s,s,'#c8c4cc');b.globalAlpha=1}
 // weather
 if(S.wx=='dusk'||S.wx=='night'||S.wx=='rain'){b.globalCompositeOperation='multiply';b.fillStyle={dusk:'#ffc8a0',night:'#6a74b8',rain:'#a8b4cc'}[S.wx];b.fillRect(0,0,VW,VH);b.globalCompositeOperation='source-over'}
 if(S.wx=='night'){b.globalCompositeOperation='lighter';for(const n of town.npc)if(n.icon){b.globalAlpha=.12;for(const q of[20,13]){b.fillStyle='#ffb050';b.beginPath();b.arc(n.px+8-ox,n.py-oy,q,0,7);b.fill()}}b.globalAlpha=1;b.globalCompositeOperation='source-over'}
 if(S.wx=='rain'){b.fillStyle='rgba(210,228,250,.55)';for(const d of town.drops){d[0]-=1.5;d[1]+=6;if(d[1]>VH){d[1]=-6;d[0]=Math.random()*(VW+40)}b.fillRect(d[0]|0,d[1]|0,1,5)}}
 // a hidden story glints now and then
 for(const n of town.npc)if(n.hide){const k=(clk+n.x*17)%130;if(k<26){const x=n.px+8-ox,y=n.py+8-oy,s=k<6||k>20?1:k<10||k>16?2:3;r_(b,x-s,y,s*2+1,1,'#fff6c0');r_(b,x,y-s,1,s*2+1,'#fff6c0');r_(b,x,y,1,1,'#fff')}}
 // markers
 for(const n of town.npc)if(n.icon){const y=Math.round(n.py-(n.back?47:32)+Math.sin(clk/12+n.t)*1.5)-oy,x=Math.round(n.px-2)-ox;r_(b,x,y,20,18,'#1a1430');r_(b,x+1,y+1,18,16,'#fdf6e4');r_(b,x+8,y+18,4,2,'#1a1430');b.drawImage(IMG(n.icon,n.icon=='candle'?'#e0b04a':''),x+2,y+1)}
 if(goal||P.path.length){const p=P.path[P.path.length-1];if(p){const s=(clk>>3)&1;b.strokeStyle='#ffe080';b.lineWidth=1;b.strokeRect(p[0]*16+2+s-ox+.5,p[1]*16+2+s-oy+.5,11-s*2,11-s*2)}}
 scr.drawImage(buf.canvas,0,0,VW*Z,VH*Z)}
const EC={hide:'#b0562c',rope:'#c9a865',log:'#8a5a38',book:'#7a3b1d',bar:'#e8b030',heap:'#f0b92a',coin:'#b8843c'};const memo=f=>{const m={};return(...a)=>m[a]||(m[a]=f(...a))},CT=memo((c,f)=>cat(c,f)),PR_=memo(f=>parrot(f)),IMG=memo((k,c)=>{const t=mk(16,16);GI[k](t,c||undefined);return t.canvas});
const keys=new Set(),KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d'};
addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(!$('talk').hidden&&(e.key==' '||e.key=='Enter')&&!e.target.closest('#ch')){e.preventDefault();adv?.();return}if(e.key=='Escape'&&!$('panel').hidden){closeP();return}const k=KM[e.key];if(k&&!$('game').hidden&&$('panel').hidden){e.preventDefault();goal=null;keys.add(k)}else if((e.key==' '||e.key=='Enter')&&e.target==document.body&&town&&!busy){const[x,y]=cell(),n=town.npc.find(n=>Math.abs((n.go?n.go[0]:n.x)-x)+Math.abs((n.go?n.go[1]:n.y)-y)<=1);if(n){e.preventDefault();goal=n;meet()}}});
addEventListener('keyup',e=>keys.delete(KM[e.key]));addEventListener('blur',()=>keys.clear());
const tapTown=e=>{if(busy||!town||!$('panel').hidden)return;const D=dpr(),x=e.clientX*D/Z+cam[0],y=e.clientY*D/Z+cam[1],n=town.npc.filter(n=>Math.abs(n.px+8-x)<13&&y>n.py-(n.icon?(n.back?48:33):15)&&y<n.py+(n.back?34:18)).sort((a,b)=>Math.abs(a.px+8-x)-Math.abs(b.px+8-x))[0];if(n&&e.type=='pointerdown'){goal=n;P.path=n.go?route(...n.go):route(n.x,n.y,1);if(!P.path.length)meet();return}goal=null;const now=cell();P.path=route(clamp(Math.floor(x/16),0,TW-1),clamp(Math.floor((y+4)/16),9,TH-1))};
$('view').addEventListener('pointerdown',tapTown);addEventListener('resize',()=>{if(buf){size();cam.j=1}});

/* ---------- Conversations ---------- */
const btn=(k,c,t)=>ic(k,c)+esc(t);
const ACT={
async market(n){const m=S.temper;for(;;){const o=[btn('bag','',T('trade')),btn('talk','',T('hag')),esc(T('bye'))],a=await say(n.who,m=='joke'?'happy':m=='straight'?'sad':'ok',L(MV[m][(S.city.length+S.vis)%3]),o);if(a==2)return;if(a==1){if(S.hag){await say(n.who,'ok',T('hagd'));continue}const w=['joke','praise','straight',...(S.tongue[S.city]?['local']:[])],b=await say('me','sly',T('hagq'),w.map(k=>esc(T('h_'+k,{p:C().ph[2][0]})))),ok=haggle(w[b]);ok?sfx.good():sfx.bad();await say(n.who,ok?'happy':'sad',T(w[b]=='local'?'hagl':ok?'hagy':S.hag.k?'hagn':'hag0'))}await panel(market);return}},
async money(n){await say(n.who,'ok',T('cgreet'));await panel(money)},
async travel(n){await say(n.who,'ok',T(['camel','train','truck'].includes(n.icon)?'capl':mech().ride?.[0][2]=='plane'?'capp':'cap'));await panel(map)},
async inn(n){for(;;){const a=await say(n.who,'happy',T('igreet'),[btn('coin','#e8b030',T('iwork')),btn('talk','',T('irum')),btn('bag','',T('iup')),esc(T('bye'))]);if(a==3)return;
 if(a==0){const g=work();sfx.coin();hud();await say(n.who,'ok',T('worked',{n:amt(loc(g))}));if(mech().boom&&S.slip&&!S.crashed&&S.day>=S.crashAt){crash();sfx.bad();save();await play('crash')}return}
 if(a==1){if(S.rum>1){await say(n.who,'ok',T('nonews'));continue}const s=S.shocks[S.rum];S.rum++;if(s&&rnd()<.6)await say(n.who,'sly',shk(s));else{const c=pick(roads()).to,g=pick(CITY[c].want);remember(c);await say(n.who,'ok',T('rprice',{c:cn(c),g:gn(g),n:amt(loc(mid(c,g)))}))}}
 if(a==2){const u=CAPS[S.cap+1];if(!u){await say(n.who,'ok',T('upmax'));continue}const p=amt(loc(u[1]));if(!canPay(loc(u[1]))){await say(n.who,'ok',T('upx',{n:p}));continue}if(await say(n.who,'ok',T('upq',{a:room(),b:u[0]+(S.perk=='tote'?6:0),n:p}),[esc(T('yes')),esc(T('no'))])==0){upgrade();sfx.good();hud()}}}},
async keeper(n){const c=C();if(questReady()){const q=deliver();sfx.coin();hud();await say('keep','happy',T('qdone',{g:gn(q.g),m:amt(q.l)}))}
 if(!S.met[S.city]){S.met[S.city]=1;await say('keep','happy',L(c.hi));for(const[t]of c.say.filter((x,i)=>!(S.era==1346&&S.slip&&S.city=='kaffa'&&i==1)))await say('keep',['ok','sly','happy'][c.say.findIndex(x=>x[0]==t)],L(t));await quiz(1)}
 for(;;){const m=[];if(!S.friend[S.city])m.push(['quiz',btn(hasPage()?'page':'star','',T('quiz'))]);m.push(['lm',btn(S.lm[S.city]?'map':'star','',T('landm'))],['lg',btn(S.tongue[S.city]?'talk':'star','',T('tongue'))],['more',esc(T('more'))],['bye',esc(T('bye'))]);
 const k=m[await say('keep','ok',T('again'),m.map(x=>x[1]))][0];if(k=='bye')return;if(k=='quiz')await quiz();if(k=='more'){const s_=S.shocks.find(s=>s.k!='crash');if(s_&&rnd()<.6)await say('keep','sly',T('gossip',{n:shk(s_)}));else{const g=pick(forSale());await say('keep','ok',T('gossip0',{g:gn(g),c:cn(bestFor(g).c)}))}};
 if(k=='lm'){await card(`<div class="arr"><img src="${LMU(S.city)}" alt=""><h2>${esc(L(c.lm.n))}</h2></div>`);for(const[i,t]of c.lm.t.entries())await say('keep',['ok','happy','sly'][i],L(t));S.lm[S.city]=1;save()}
 if(k=='lg'){await say('keep','happy',L(c.lg));if(lang=='zh'&&/^(hongkong|guangzhou|canton)$/.test(S.city)){S.tongue[S.city]=1;sfx.good();save();continue}await card(`<div class="arr">${ic('talk','','style="width:72px;height:72px"')}${c.ph.map(p=>`<p class="big ph"><b>${esc(p[0])}</b><span>${esc(lang=='zh'?p[2]:p[1])}</span></p>`).join('')}</div>`);const i=1+Math.floor(rnd()*2),o=shuf([0,1,2]),a=o[await say('keep','sly',T('lq',{m:(lang=='zh'?c.ph[i][2]:c.ph[i][1]).replace(/[?？]$/,'')}),o.map(q=>esc(c.ph[q][0])))];if(a==i){S.tongue[S.city]=1;sfx.good();save();await say('keep','happy',T('lok'))}else{sfx.bad();await say('keep','ok',T('lno',{a:c.ph[i][0]}))}}}},
async egg(n){const g=C().eg;S.eggs.push(S.city);gift(8/SC);town.npc=town.npc.filter(x=>x!=n);sfx.good();save();await card(`<div class="pg">${ic(g.i,EC[g.i]||'#e8b030','style="width:112px;height:112px"')}<p>${T('eggf')}</p><h2>${esc(L(g.n))}</h2></div>`);for(const[w,t]of g.t)await say(w,w=='pip'?'ok':'ok',L(t));sfx.coin();toast(`${ic('coin','#c0ccd8')}<span>+${8/SC} · ${T('eggs')} ${S.eggs.length} / ${CK.length}</span>`)},
async witness(n){const w=C().wit;if(S.names.includes(S.city)&&!S.hlp?.[S.city]&&coins()/PESO>=w.cost+1&&!L(w.out).includes('“')&&!L(w.out).includes('「')){if(await say(n.who,'ok','……',[btn('coin','#c0ccd8',T('help',{n:w.cost})),esc(T('bye'))])==0){takeG(w.cost*PESO);(S.hlp??={})[S.city]=1;S.helped=(S.helped||0)+1;hud();save();await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${esc(L(w.n))}</h2><p>${esc(L(w.out))}</p></div>`)}return}
 if(S.names.includes(S.city)){await say(n.who,'happy',T(S.hlp?.[S.city]?'witbh':'witb'));return}
 if(!S.noted){await card(`<div class="arr note-c">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${T('noteh')}</h2><p>${T('note')}</p><p class="big">${T('understand')} ▼</p></div>`);S.noted=1}
 if(C().bro&&!S.broker){S.broker=1;for(const b of C().bro)await say('broker','sly',b[lang=='zh'?2:1]);await say('me','sad',EU('bro_me')?T('bro_me'):lang=='zh'?'他們是人，不是貨。走開。':'They’re people, not cargo. Go away.',[esc(lang=='zh'?'轉身離開':'Walk away')]);await say('pip','sad',EU('bro_pip')?T('bro_pip'):lang=='zh'?'這本賬簿，永遠不會記下這種「貨」。':'That’s one cargo this ledger will never carry.')}
 for(const[i,t]of w.t.entries())await say(n.who,i==2?'sad':'ok',L(t));const can=coins()/PESO>=w.cost+1,a=await say('me','sad','……',[...(can?[btn('coin','#c0ccd8',T('help',{n:w.cost}))]:[]),btn('candle','#e0b04a',T('write'))]);
 if(!can)await say('pip','ok',T('cant'));S.names.push(S.city);learn('hidden');n.icon='';if(!lv())await say('pip','ok',T('teen'));if(can&&a==0){takeG(w.cost*PESO);hud();(S.hlp??={})[S.city]=1;S.helped=(S.helped||0)+1;save();await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${esc(L(w.n))}</h2><p>${esc(L(w.out))}</p></div>`)}else{save();await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${esc(L(w.n))}</h2><p>${T('written')}</p></div>`)}},
async local(n){if(n.icon=='quest'&&S.off){const q=S.off;const a=await say(n.who,'ok',T('qgive',{n:q.n,g:gn(q.g),c:cn(q.to),d:q.by-S.day,m:amt(loc(q.rew))}),[btn('quest','',T('yes')),esc(T('no'))]);if(a==0){q.pay={c:cur(),n:loc(q.rew)};S.quest=q;S.off=null;n.icon='';sfx.good();await say(n.who,'happy',T('qok'))}return}const s_=S.shocks.find(s=>s.k!='crash');if(sick(S.city)&&n.k)await say(n.who,'sad',T(n.k==1?'sick1':'sick2'));else if(n.k<2)await say(n.who,pick(['ok','happy','sly']),L(C().tip[S.era==1346&&S.slip&&S.city=='kaffa'?1:n.k]));else if(s_)await say(n.who,'sly',T('gossip',{n:shk(s_)}));else{const g=pick(forSale()),b=bestFor(g);await say(n.who,'ok',T('gossip0',{g:gn(g),c:cn(b.c)}))}},
async ines(){const b=bestDeal();if(b&&S.rival==1){S.rival=2;const lie=rnd()<.2,g=lie?pick(forSale()):b.g,to=lie?pick(roads()).to:b.to;await say('ines','sly',T('rival',{g:gn(g),c:cn(to)}))}else await say('ines','happy',T('drink'))},
async ex(n){await say(n.who,'ok',T(mech().letter&&lv()<2?'exg0':'exg'));await panel(exch)},
async cable(n){const o=shuf(CK.filter(c=>c!=S.city)).sort((a,b)=>far(S.city,a)-far(S.city,b)).slice(0,6),pr=10;for(;;){const near=roads().map(r=>r.to).concat(o).filter((c,i,a)=>a.indexOf(c)==i).slice(0,5),a=await say(n.who,'ok',T('wireq',{n:amt(loc(pr))}),[...near.map(c=>btn('wire','',cn(c))),esc(T('bye'))]);if(a>=near.length)return;if(!canPay(loc(pr))){await say(n.who,'sad',T('poor'));return}cover(loc(pr));S.purse[cur()]=Math.max(0,have()-loc(pr));remember(near[a]);learn('wire');sfx.coin();hud();save();const c=near[a],p=S.seen[c].p,g=CITY[c].want.slice().sort((x,y)=>p[y]/GOODS[y].b-p[x]/GOODS[x].b).slice(0,3),s=S.shocks.find(s=>s.c==c);await say(n.who,'happy',`${cn(c)}${lang=='zh'?'：':': '}${g.map(g=>gn(g)+' '+num(loc(p[g]))).join(lang=='zh'?'、':', ')}${lang=='zh'?`（${L(CUR[cur()].n)}）。`:` (${CUR[cur()].pl||L(CUR[cur()].n)}).`}${s?' '+shk(s):''}`)}},
async clock(){const o={p:PAGES,f:FARE};if(S.got.length<PAGES||!canGo()){await play('clock',o);return}if(await say('clock','happy',L(STORY.end[0][2]),[btn('star','',T('home')),esc(T('stayq'))])!=0)return;S.won=S.day||1;save();log80(S);saveLog();for(const[w,m,t]of STORY.end.slice(1))await say(w,m,L(t));ending()}};
const wmsg=m=>T(m.k,{c:m.c?cn(m.c):'',n:m.n,g:m.g?(lang=='en'?low(m.g):gn(m.g)):'',i:L(CAST.ines.n)});const PN=/^(Chinese|Persian|Turkish|Murano|Venetian|Indian|Japanese|Japan|Korean|Bengal|English|French|German|Swiss|Sheffield|Black Sea|Tang|Khotan|Sumatran|Gulf|Córdoba|Northern|Manila|Malabar|Spanish|Mexican|African|Swahili|Ottoman|Bohemian|Assam|Ceylon|Darjeeling|Brazilian|Australian|California|Iznik|T-|US |Wedgwood|Paris|Egyptian|Olive)/,low=g=>PN.test(gn(g))?gn(g):gn(g)[0].toLowerCase()+gn(g).slice(1),nice=t=>lang!='en'?t:t.replace(/(^|[.!?…] )([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const shk=s=>nice(L(SHOCK[s.k]||(s.k=='crash'?['Markets everywhere are down.','各地市場一片低迷。']:s.k)).replace(/\{n\} is cheap/,'cheap {n}').replace(/\{n\} is scarce/,'not enough {n}').replace(/No \{n\} (reaches|gets into|gets to)/,'No {n} getting to').replace('{n}',s.g?(lang=='en'?low(s.g):gn(s.g)):'').replace('{c}',cn(s.c)));
async function quiz(first){const c=C(),i=(S.quiz[S.city]||0)%2,q=c.q[i],pg=hasPage(),o=shuf([0,1,2]);await say('keep','sly',T(pg?'pageq':'quizq'));const a=o[await say('keep','ok',L(q[0]),o.map(k=>esc(L(q[1][k]))))];S.quiz[S.city]=(S.quiz[S.city]||0)+1;
 if(a!=0){sfx.bad();await say('keep','sad',T('wrong',{a:L(q[1][0])}));await say('keep','ok',L(q[2]));await say('keep','ok',T('retry'));return}
 sfx.good();S.friend[S.city]=1;await say('keep','happy',T('right')+' '+L(q[2]));await say('keep','happy',T('friend'));
 if(pg){S.got.push(S.city);save();hud();await bigPage();const n=S.got.length;for(const[k,v]of beats())if(n>=v&&!S.beat[k]){S.beat[k]=1;if(k=='all'&&mech().boom&&!S.crashed){if(!S.slip){await play('slip');slip()}crash();sfx.bad();await play('crash')}if(k=='all'&&S.debt<.5){for(const[w,m,t]of STORY.all.slice(0,-1))await say(w,m,L(t));await say('pip','happy',T('allx',{f:amt(FARE,HARD)}))}else await play(S.crashed&&STORY[k+'c']?k+'c':k,{f:FARE,h:cn(S.home)});if(k=='p5'){gift(25/SC);sfx.coin()}}}
 if((mech().boom||mech().plague)&&!S.slip&&S.beat.p3){await play('slip');const had=slip();sfx.good();save();hud();await say('pip','ok',S.debt>.5&&lv()?T('jump',{d:date(S.due)}):T('jump0'));if(had)await say('pip','sly',T('oldm'))}
 if(S.got.length<PAGES){const h=hintPage();if(h)await say('keep','ok',T(pg?'nextp':'nopage',{c:cn(h)}))}else if(pg){await say('pip','happy',T('anyw'));enter();busy=true}
 const k=town.npc.find(n=>n.id=='keeper');if(k)k.icon='talk'}
const card=(h,ms)=>new Promise(r=>{const c=$('card');c.innerHTML=h;c.hidden=false;const e=()=>{clearTimeout(t);c.hidden=true;c.onclick=null;r()},t=ms?setTimeout(e,ms):0;setTimeout(()=>c.onclick=e,300)});
const bigPage=()=>{sfx.good();return card(`<div class="pg">${ic('page','','style="width:128px;height:128px"')}<h2>${T('gotpage',{a:S.got.length,b:PAGES})}</h2>${ERA.WORDS?`<p class="big word">${wordAt(S.got.length-1,lang=='zh')}</p>`:''}</div>`)};
const LMe=memo((y,c)=>landmark(c,y).toDataURL()),LMU=c=>LMe(S?.era||1600,c);
const arriveCard=()=>card(`<div class="arr"><img src="${LMU(S.city)}" alt=""><h2>${lang=='zh'?`${C().n[1]} <small>${C().n[0]}</small>`:C().n[0]}</h2><p>${esc(L(C().hi))}</p><p>${cic(cur())}${T('payin',{c:L(CUR[cur()].n)})}</p><p class="dim">${lang=='en'&&S.era!=2026?T('today'):''}${esc(S.era==2026?L(C().now).replace('即今日的',''):L(C().now))}</p></div>`);

/* ---------- Panels ---------- */
let pr=null,cur_=null,sel=null;
function panel(f){return new Promise(r=>{pr=r;cur_=f;sel=null;$('panel').hidden=false;f();$('pb').scrollTop=0})}
function closeP(){if($('panel').hidden)return;$('panel').hidden=true;const r=pr;pr=null;cur_=null;r&&r()}
const show=(t,k,h,kc='')=>{const y=$('pb').scrollTop;$('pt').innerHTML=`${ic(k,kc)}<h2>${esc(t)}</h2><span class="purse">${cic(cur())}${num(avail())}</span>`;$('pb').innerHTML=h;$('pb').scrollTop=y};
const slot=(g,p,tag,q,on)=>`<button class="slot${on?' on':''}" data-a="sel" data-v="${g}" aria-label="${esc(gn(g))}">${tag?`<i class="${tag}">${ic(tag=='w'?'heart':'star')}</i>`:''}${gic(g)}${q?`<b class="q">${q}</b>`:''}<span>${num(p)}</span></button>`;
let qty=1;
/* what every known city pays for g, longest bar first; old news fades */
function bars(g){const kn=CK.filter(c=>c==S.city||S.seen[c]).map(c=>({c,p:c==S.city?mid(c,g):S.seen[c].p[g],o:c==S.city?0:S.day-S.seen[c].d})).sort((a,b)=>b.p-a.p),me=kn.find(x=>x.c==S.city),l=kn.filter(x=>x!=me).slice(0,4);l.push(me);l.sort((a,b)=>b.p-a.p);const mx=l[0].p,un=lv()<2?CK.filter(c=>c!=S.city&&!S.seen[c]&&CITY[c].want.includes(g)).slice(0,4):[];
 return `<div class="bars" role="list">${l.map(x=>`<div role="listitem" class="${x==me?'me':''}${x.o>90?' old':''}"><span>${CITY[x.c].want.includes(g)&&lv()<2?ic('heart'):''}${esc(x==me?T('here'):cn(x.c))}</span><i><b style="width:${Math.max(4,x.p/mx*100)}%"></b></i><em>${num(loc(x.p))}</em></div>`).join('')}</div>${un.length?`<div class="chips">${ic('heart')}${un.map(c=>`<span>${esc(cn(c))} ?</span>`).join('')}</div>`:''}`}
const signed=n=>(n>=0?'+':'−')+num(Math.abs(n));
function legCard(){const l=S.legs?.[S.legs.length-1];if(!l||l.net==null)return'';const q=k=>(l[k]||0)/PESO,ks=['goods','fare','loss','int','fx','pen','inv','oth'].filter(k=>Math.abs(q(k))>=.05),mx=Math.max(...ks.map(k=>Math.abs(q(k))),.1),y=whyKey(l);
 return `<div class="arr leg"><h2>${T('r_h')}</h2><p class="dim">${l.a?esc(cn(l.a))+' → '+esc(cn(l.c))+' · ':''}${esc(L(CUR[HARD].n))}</p>${ks.map(k=>`<div class="lr"><span>${T('r_'+k)}</span><i>${q(k)<0?`<b class="neg" style="right:50%;width:${-q(k)/mx*50}%"></b>`:`<b style="left:50%;width:${q(k)/mx*50}%"></b>`}</i><em class="${q(k)<0?'dn':'up'}">${signed(q(k))}</em></div>`).join('')}<div class="lr tot"><span>${T('r_net')}</span><i></i><em class="${l.net<0?'dn':'up'}">${signed(l.net/PESO)}</em></div><p>${esc(T('y_'+y,{g:l.sold?gn(l.sold.g):'',a:l.sold?.a?cn(l.sold.a):'',c:cn(l.c)}))}</p></div>`}
function fortune(){const w=[...(S.legs||[]).map(l=>l.w),netW()].map(x=>x/PESO);if(w.length<3)return'';const W=300,H=90,lo=Math.min(0,...w),hi=Math.max(FARE,...w),X=i=>i/(w.length-1)*(W-8)+4,Y=v=>H-6-(v-lo)/(hi-lo||1)*(H-12);return `<h3>${T('hist')}</h3><svg class="fort" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('hist')}: ${signed(w[w.length-1])}"><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="#8a94b0"/><line x1="0" x2="${W}" y1="${Y(FARE)}" y2="${Y(FARE)}" stroke="#ffd860" stroke-dasharray="4 4"/><polyline points="${w.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#6ad06a" stroke-width="3"/>${w.map((v,i)=>`<rect x="${X(i)-3}" y="${Y(v)-3}" width="6" height="6" fill="#fdf6e4"/>`).join('')}</svg>`}
async function life(k,n){const e=EV[k],o={n:amt(n,HARD),c:cn(S.trip?S.trip.to:S.city)},f=x=>L(x).replace(/\{(\w)\}/g,(_,q)=>o[q]);if(e.p)await say('me','sad',f(e.p));const poor=e.go[0](n)<0&&coins()/PESO<n+2,a0=await say(e.w,'sad',f(e.t),(poor?[1]:[0,1]).map(i=>esc(f(e.a[i])))),a=poor?1:a0;lifeDo(k,a,n);if(S.trip){if(e.d)S.trip.days+=e.d[a];S.trip.e.done=1}a==0?sfx.good():sfx.tap();save();await say(e.w,a?'sad':'happy',f(e.r[a]))}
async function echo(){const r=lifeEcho();if(!r)return;busy=true;save();r.good?sfx.good():sfx.bad();await say(r.k=='label'||r.k=='coins'?EV.news.w:r.w,r.good?'happy':'sad',L(r.t).replace('{n}',amt(r.n,HARD)));hud()}

const wantedBag=()=>Object.keys(S.cargo).filter(g=>C().want.includes(g)&&S.cargo[g].q>rsv(g)&&sellG(g,1)>S.cargo[g].cost/S.cargo[g].q);
function market(){const bag=Object.keys(S.cargo),sale=forSale();if(sel&&!S.cargo[sel]&&!sale.includes(sel))sel=null;if(!sel)sel=bag.find(g=>C().want.includes(g))||(have()?sale[0]:bag[0]||sale[0]);const g=sel,x=S.cargo[g],can=sale.includes(g),r=mid(S.city,g)/GOODS[g].b,mx=can?maxBuy(g):x?.q||0,mode=x&&(!can||S.sm)?'sell':'buy',M=mode=='sell'?x.q:mx;qty=clamp(qty||1,M?1:0,M);
 const t=mode=='sell'?sellG(g,qty):buyG(g,qty),p=mode=='sell'?t-x.cost*qty/x.q:0,foreign=Object.keys(S.purse).some(c=>c!=cur()&&S.purse[c]*curV(c)*(1+(S.fx[c]||0))>20);
 show(T('market'),'bag',`<div class="det"><div class="top">${gic(g,'style="width:64px;height:64px"')}<div><b class="big">${esc(gn(g))}</b><p>${esc(L(GOODS[g].f))}</p>${GOODS[g].w>1?`<p class="dim">${T('spc',{n:GOODS[g].w})}</p>`:''}</div></div>
 ${lv()==2?'':`<div class="gauge"><span>${T('cheap')}</span><div><i style="left:${clamp((r-.45)/1.5*100,3,97)}%"></i></div><span>${T('dear')}</span></div>`}
 ${bars(g)}
 ${lv()?'':(()=>{const b=bestFor(g),m=b.v-(x?x.cost/x.q:mid(S.city,g));const here=x&&sellG(g,1)>=b.v*.93&&sellG(g,1)>x.cost/x.q;return `<p class="hint"><img src="${faceURL(CAST.pip)}" alt="">${here?T('hintn'):m>GOODS[g].b*.08?T('hint',{c:cn(b.c),n:num(loc(m))}):T('hint0')}</p>`})()}
 ${x&&rsv(g)?`<p class="dn">${ic('quest')}${T('rsv',{n:Math.min(x.q,rsv(g))})}</p>`:''}${tax(S.city,g)&&x?`<p class="dn">${T('tar',{n:S.tar[S.city]})}</p>`:''}${mech().fair&&can&&C().make.includes(g)&&mode=='buy'?`<div class="tabs"><button data-a="fair" data-v="" class="${S.fair?'':'on'}">${T('fairq')}</button><button data-a="fair" data-v="1" class="${S.fair?'on':''}">${ic('heart')}${T('fairy')}</button></div><p class="dim">${T('fairt')}</p>`:''}
 ${can&&x?`<div class="tabs"><button data-a="mode" data-v="" class="${mode=='buy'?'on':''}">${T('buy')}</button><button data-a="mode" data-v="1" class="${mode=='sell'?'on':''}">${T('sell')}</button></div>`:''}
 <div class="qty"><button data-a="q" data-v="-1" aria-label="−1">−</button><b>${qty}</b><button data-a="q" data-v="1" aria-label="+1">+</button><button data-a="q" data-v="99">${T('max')}</button>
 <button class="go ${mode}" data-a="${mode}" ${M?'':'disabled'}>${T(mode)} ${cic(cur())}${num(loc(t))}</button></div>
 <p class="res">${!M?(space()<GOODS[g].w?T('full'):T('poor')):mode=='sell'?`<span class="${p>=0?'up':'dn'}">${p>=0?'▲ +':'▼ −'}${num(Math.abs(loc(p)))}</span>`:`${ic('bag')} ${used()+qty*GOODS[g].w} / ${room()}`}</p></div>
 ${(l=>l.length>1?`<button data-a="sellw">${T('sellw',{n:amt(l.reduce((a,g)=>a+loc(sellG(g,S.cargo[g].q-rsv(g))),0))})}</button>`:'')(wantedBag())}<h3>${T('bag')} <small>${used()} / ${room()}</small></h3><div class="grid">${bag.map(g=>slot(g,loc(sellG(g,1)),C().want.includes(g)&&lv()<2?'w':'',S.cargo[g].q,g==sel)).join('')||`<p class="dim">${T('empty')}</p>`}</div>
 <h3>${T('stall')}</h3><div class="grid">${sale.map(g=>slot(g,loc(buyG(g,1)),C().make.includes(g)?'m':'',0,g==sel)).join('')}</div>
 <p class="dim key">${ic('star')}${T('made')} ${ic('heart')}${T('want')}</p>`)}
function money(){const cu=cur(),fo=Object.keys(S.purse).filter(c=>c!=cu&&num(S.purse[c])!='0'),tr=c=>`<span class="tr" title="${T('trust')}">${[.6,.8,.92,.96,.985].map(q=>`<i class="${CUR[c].t>=q?'on':''}"></i>`).join('')}</span>`;
 show(T('money'),'scale',`${S.debt>.5?`<div class="coin owe">${ic('page','','style="width:64px;height:64px"')}<div><b class="big">${T('owe',{n:num(S.debt)})}</b><p>${S.due>9e4?T('nodue'):T('rate',{r:num(S.rate*100),d:date(S.due)})}</p><div class="tabs"><button data-a="repay" data-v=".5" ${avail()>0?'':'disabled'}>${T('payhalf')}</button><button class="go" data-a="repay" data-v="1" ${avail()>0?'':'disabled'}>${purseH()<S.debt?T('paysome',{n:num(purseH())}):T('payall')}</button></div></div></div>`:''}${fo.map(c=>`<div class="sw"><div>${cic(c,'style="width:48px;height:48px"')}<b>${num(S.purse[c])}</b><small>${esc(cnm(S.purse[c],c))}</small></div><span class="ar">→</span><div>${cic(cu,'style="width:48px;height:48px"')}<b>${num(S.purse[c]*rate(c,cu))}</b><small>${esc(cnm(S.purse[c]*rate(c,cu),cu))}</small></div><button data-a="sw" data-v="${c}|${cu}|1">${T('swap')}</button></div>`).join('')||`<p class="dim">${T('nofor')}</p>`}
 <div class="coin">${cic(cu,'style="width:64px;height:64px"')}<div><b class="big">${esc(L(CUR[cu].n))}</b><p>${esc(L(CUR[cu].f))}</p><p>${T('trust')} ${tr(cu)}</p></div></div>
 ${cu!=HARD&&have()*rate(cu,HARD)>=.5?`<div class="coin">${cic(HARD,'style="width:64px;height:64px"')}<div><b class="big">${T('hardq')}</b><p>${amt(have())} → ${amt(have()*rate(cu,HARD),HARD)}</p><p>${T('trust')} ${tr(HARD)}</p><div class="tabs"><button data-a="sw" data-v="${cu}|${HARD}|.5">${T('half')}</button><button data-a="sw" data-v="${cu}|${HARD}|1">${T('swap')}</button></div></div></div>`:''}`)}
function exch(){const U1=PESO,h=[],box=(i,t,b)=>h.push(`<div class="coin">${i}<div><b class="big">${t}</b>${b}</div></div>`),I=(k,c)=>ic(k,c||'','style="width:48px;height:48px"');
 if(mech().letter)box(I('page'),T('lt'),`<p>${T('ltq')}</p>${S.letter?`<p class="up">${T('lth',{n:amt(loc(S.letter))})}</p>`:''}<div class="tabs">${[.5,1].map(f=>`<button data-a="seal" data-v="${f}" ${all_()*f<5?'disabled':''}>${T('ltin',{n:num(avail()*f)})}</button>`).join('')}${S.letter?`<button class="go" data-a="unseal">${T('ltout')}</button>`:''}</div>`);
 if(mech().boom&&S.slip){const p=stockP();box(I('chart'),T('st'),`<p>${T(S.crashed?'stc':'str')}</p><p>${T('stp',{n:amt(loc(p))})}</p>${S.stk?`<p class="${S.stk*p>=(S.stkc||0)?'up':'dn'}">${T('sth',{q:num(S.stk),n:amt(loc(S.stk*p))})}</p>`:''}<div class="tabs">${[.25,1].map(f=>{const q=Math.floor(all_()*f/p);return `<button data-a="stb" data-v="${f}" ${q<1?'disabled':''}>${T('stb',{n:num(q)})}</button>`}).join('')}<button class="go sell" data-a="sts" ${S.stk?'':'disabled'}>${T('sts')}</button></div>`)}
 if(lv()==2){const ln=o=>T('fwl',{n:o.n,g:gn(o.g),c:cn(o.c),d:date(o.by),p:amt(o.p/PESO,HARD)});
  if(S.fw.length)h.push(`<h3>${T('mine')}</h3>`+S.fw.map((o,i)=>`<div class="note">${gic(o.g)}<span>${esc(ln(o))}</span>${o.c==S.city?`<button class="go" data-a="dfw" data-v="${i}" ${S.cargo[o.g]?.q>=o.n?'':'disabled'}>${T('deliver')}</button>`:''}</div>`).join(''));
  h.push(`<h3>${T('fw')}</h3><p class="dim">${T('fwn',{c:L(CUR[HARD].n)})}</p>`+S.fo.map((o,i)=>`<div class="note">${gic(o.g)}<span>${esc(ln(o))}</span><button data-a="sfw" data-v="${i}" ${S.fw.length>3?'disabled':''}>${T('sign')}</button></div>`).join(''));
  const a=all_()*.25,d=ERA.DUE?30:75;h.push(`<h3>${T('ln')}</h3>`+[0,1].map(k=>`<div class="note">${ic(k?'moon':'heart')}<span>${T('ln'+k,{r:k?6:1.8})} · <span class="${k?'dn':'up'}">${T('risk'+k)}</span></span><button data-a="lnd" data-v="${k}" ${a<20?'disabled':''}>${T('lnb',{n:num(loc(a)),d})}</button></div>`).join('')+S.ln.map(l=>`<p class="dim">${T('lback',{n:amt(l.a*(1+l.r*l.d/30)/U1,HARD),d:date(l.by)})}</p>`).join(''));
  const v=Math.max(60,worth()*PESO*.08);h.push(`<h3>${T('sp')}</h3><div class="note">${ic('sail')}<span>${esc(L(LESSON.share[1]))}</span><button data-a="voy" ${!canPay(loc(v))?'disabled':''}>${T('spb',{n:num(loc(v))})}</button></div>`+S.sp.map(l=>`<p class="dim">${T('stake',{n:amt(l.a/U1,HARD),d:date(l.by)})}</p>`).join(''))}
 show(T('ex'),'chart',h.join(''))}
const LAND='__LAND__',XY=([lo,la])=>[(lo+130)*3,(62-la)*3];
function curve(p){const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;for(let t=0;t<1;t+=.04){const f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-e[k])*t*t+(3*b[k]-a[k]-3*c[k]+e[k])*t*t*t);o.push([f(0),f(1)])}}return o}
let MAPBG=null;const mapBase=()=>{if(MAPBG)return MAPBG;const w=435,h=161,m=mk(w,h);m.save();m.scale(.5,.5);m.fillStyle='#fff';m.fill(new Path2D(LAND));m.restore();const a=m.getImageData(0,0,w,h).data,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>120,g=mk(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=A(x,y);let c;if(l){const la=62-y/1.5,j=(vn(x/7,y/6,8)-.5)*9,lo=x/1.5-130,dry=(la+j>15&&la+j<33&&lo*1.5+j>-28&&lo*1.5+j<87)||Math.hypot(lo*1.5-26,(la+22)*1.5)+j<11||Math.hypot((lo-131)*.8,la+25)+j<13,n=vn(x/6,y/5,4)+h2(x,y,2)*.25;c=!A(x,y+1)?'#7a5a3a':!A(x,y-1)?'#d8e08a':dry?(n>.75?'#ecd08a':n<.35?'#c89a58':'#dcb870'):(n>.8?'#a8c860':n<.35?'#4f8a48':'#76a850')}else{const e=A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1);c=e?'#a8dce0':(y%6==0&&h2(x>>2,y)>.8)?'#6aa4c4':vn(x/20,y/14,8)>.55?'#4a86b0':'#437ca6'}r_(g,x,y,1,1,c)}return MAPBG=g.canvas};
function map(){const rs=roads(),to0=sel&&rs.find(r=>r.to==sel),to=to0&&ride(to0);const g=mk(435,161);g.drawImage(mapBase(),0,0);for(const r of ROUTES){const on=r[0]==S.city||r[1]==S.city,hot=on&&sel&&(r[0]==sel||r[1]==sel),ps=r[4]?[curve([CITY[r[0]].at,...r[4],CITY[r[1]].at].map(XY))]:(r[5]||[[CITY.manila?.at,[128,20],[163,31]],[[-133,30],[-116,24],CITY.mexico?.at]]).map(s=>curve(s.map(XY)));for(const p of ps)p.forEach(([x,y],i)=>{if(i%(on?3:4)<(on?2:1))r_(g,x/2,y/2,hot?2:1,hot?2:1,hot?'#ffe060':on?'#fff':'#26406a')})}
 const D=to&&CITY[to.to],f=to&&loc(fareG(to)),ins=to&&loc(insG(to));
 show(T('travel'),'map',`<div id="mw"><div id="mm"><img src="${g.canvas.toDataURL()}" alt="">${CK.map(c=>{const[x,y]=XY(CITY[c].at),go=rs.some(r=>r.to==c),pg=S.hint.includes(c)&&!S.got.includes(c),q=S.quest?.to==c;return`<button class="pin${c==S.city?' me':go?' go':''}${c==sel?' on':''} ${c}" style="left:${x}px;top:${y}px" data-a="${go?'pin':''}" data-v="${c}" ${go?'':'tabindex="-1"'}><i></i><span>${pg?ic('page'):''}${q?ic('quest'):''}${c==S.home?ic('star'):''}${sick(c)?'<em>✕</em>':''}${esc(cn(c))}</span></button>`}).join('')}</div></div>
 ${to?`<div class="det trip"><img class="lm" src="${LMU(sel)}" alt=""><div><b class="big">${esc(cn(sel))}</b><p>${ic(to.v||(to.kind=='sea'?'sail':'camel'))}${T('days',{n:to.days})}　${amt(f)}</p><p>${cic(D.cur)}${esc(L(CUR[D.cur].n))}</p></div>
 ${mech().ride&&to.kind=='sea'?`<div class="tabs">${[0,1].map(s=>{const o=S.sail;S.sail=s;const q=ride(to0),x=`<button data-a="sail" data-v="${s||''}" class="${!!o==!!s?'on':''}">${ic(q.v)}${T('days',{n:q.days})} · ${num(loc(fareG(q)))}</button>`;S.sail=o;return x}).join('')}</div>`:''}${sick(sel)?`<p class="dn">${T('plagw')}</p>`:''}${S.tar&&lv()==2&&S.tar[sel]?`<p class="dn">${T('tar',{n:S.tar[sel]})}</p>`:''}<div class="wants">${ic('heart')}${lv()==2&&!S.seen[sel]?`<p class="dim">${T('unk')}</p>`:D.want.map(g=>`<span class="${S.cargo[g]?'have':''}" title="${esc(gn(g))}">${gic(g)}<small>${esc(gn(g))}</small></span>`).join('')}</div>
 ${(()=>{const q=have()-f,ls=q>0&&cur()!=HARD?q*rate(cur(),HARD)*(1-CUR[cur()].t):0;return ls>=2?`<div class="note">${ic('scale')}<span>${T('weakq',{c:L(CUR[cur()].n),n:amt(ls,HARD)})}</span><button data-a="sw" data-v="${cur()}|${HARD}|${(q/have()).toFixed(4)}">${T('weakb',{c:L(CUR[HARD].n)})}</button></div>`:''})()}<div class="tabs">${cargoCost()?`<button data-a="ins" class="${S.insure?'on':''}" aria-pressed="${!!S.insure}">${ic('shield')}${T('ins')} ${num(ins)}</button>`:`<button disabled>${T('nocargo')}</button>`}<button class="go sell" data-a="dep" ${f+(S.insure&&cargoCost()?ins:0)>avail()?'disabled':''}>${f+(S.insure&&cargoCost()?ins:0)>avail()?T('need',{n:num(f+(S.insure&&cargoCost()?ins:0)-avail())}):T('go')}</button></div></div>`:`<div class="grid dest">${rs.map(r=>`<button class="slot" data-a="pin" data-v="${r.to}"><img class="lm" src="${LMU(r.to)}" alt=""><b>${esc(cn(r.to))}</b><span>${T('days',{n:r.days})}</span></button>`).join('')}</div>`}`);
 labels();const w=$('mw');{const x0=XY(CITY[S.city].at)[0],x1=to?XY(D.at)[0]:x0;w.scrollLeft=(Math.abs(x1-x0)<w.clientWidth*.8?(x0+x1)/2:x1)-w.clientWidth/2}}
const prog=(k,c,a,b)=>`<div class="prog">${ic(k,c)}<div><i style="width:${Math.min(100,a/b*100)}%"></i></div><b>${num(Math.floor(a))} / ${num(b)}</b></div>`;
function book(){show(T('book'),'book',`${ERA.WORDS&&S.got.length?`<p class="big word">${Array.from({length:PAGES},(_,i)=>i<S.got.length?wordAt(i,lang=='zh'):'_').join(lang=='zh'?'':' ')}</p>`:''}<div class="pgs">${Array.from({length:PAGES},(_,i)=>`<span class="${i<S.got.length?'':'off'}">${ic('page')}</span>`).join('')}</div>${prog('coin','#c0ccd8',purseH(),FARE)}${fortune()}
 ${S.quest?`<p class="note">${ic('quest')}${esc(T('qlog',{n:S.quest.n,g:gn(S.quest.g),c:cn(S.quest.to),d:date(S.quest.by)}))}</p>`:''}
 <p class="note">${ic(PERK[S.perk],S.perk=='cash'?'#c0ccd8':'')}${esc(T_(S.perk))}</p><p class="note">${ic({storm:'storm',spice:'sun',silk:'star',silver:'coin',calm:'wind'}[S.omen],S.omen=='silver'?'#c0ccd8':'')}${esc(T('o_'+S.omen))}</p>
 ${(S.shocks.length||S.wire?.length)?`<h3>${T('news')}</h3>${(S.wire||[]).filter(m=>S.day-m.d<90&&m.k!='plagq').slice(0,3).map(m=>`<p class="note">${ic(m.k=='rivn'?'heart':m.k=='plag'?'candle':'page',m.k=='plag'?'#e0b04a':'')}${esc(wmsg(m))}</p>`).join('')}${S.shocks.filter(s=>s.k!='crash').slice(0,3).map(s=>`<p class="note">${s.g?gic(s.g):ic('coin','#c0ccd8')}${esc(shk(s))}</p>`).join('')}`:''}
 ${S.debt>.5?`<p class="note">${ic('page')}<span class="dn">${T('owe',{n:num(S.debt)})}<br>${S.due>9e4?T('nodue'):T('rate',{r:num(S.rate*100),d:date(S.due)})}</span></p>`:`<p class="note">${ic('star')}<span class="up">${T('free')}</span></p>`}
 <h3>${T('eggs')} <small>${S.eggs.length} / ${CK.length}</small></h3><div class="pgs">${CK.map(c=>`<span class="${S.eggs.includes(c)?'':'off'}" title="${S.eggs.includes(c)?esc(L(CITY[c].eg.n)):'?'}">${ic(CITY[c].eg.i,EC[CITY[c].eg.i]||'#e8b030')}</span>`).join('')}</div>
 <h3>${T('names')} <small>${S.names.length} / ${CK.filter(c=>CITY[c].wit).length}</small></h3>${S.names.map(c=>`<p class="note">${ic('candle','#e0b04a')}<span><b>${esc(L(CITY[c].wit.n))}</b> · ${esc(cn(c))}</span></p>`).join('')||`<p class="dim">${T('nnote')}</p>`}${S.legacy?.names?.length?`<p class="note">${ic('candle','#e0b04a')}<span class="dim">${S.legacy.names.map(q=>{const[y,c]=Array.isArray(q)?q:[1600,q];return esc(L(ERAS[y].CITY[c].wit.n))}).join(' · ')}</span></p>`:''}
 ${Object.keys(S.tongue).length?`<h3>${T('words')} <small>${Object.keys(S.tongue).length} / ${CK.length}</small></h3>${Object.keys(S.tongue).map(c=>`<p class="note">${ic('talk')}<span><b>${esc(cn(c))}</b><br>${CITY[c].ph.map(p=>esc(p[0])).join(' · ')}</span></p>`).join('')}`:''}
 <h3>${T('pass')} <small>${Object.keys(S.visited).length} / ${CK.length}</small></h3><div class="grid pass">${CK.map(c=>`<div class="${S.visited[c]?'':'off'}"><img src="${LMU(c)}" alt=""><small>${esc(cn(c))}</small></div>`).join('')}</div>
 <h3>${T('ideas')} <small>${S.lessons.length}</small></h3>${S.lessons.length?S.lessons.slice().reverse().map(k=>`<p class="note">${ic('star')}<span><b>${esc(L(LESSON[k][0]))}</b><br>${esc(L(LESSON[k][1]))}</span></p>`).join(''):`<p class="dim">${T('noideas')}</p>`}
 <h3>${T('lvq')} <small>${T('lv'+lv())}</small></h3>${lv()?`<div class="tabs"><button data-a="lvl">${T('easier')}</button></div>`:''}
 <div class="tabs"><button data-a="mus">${ic('note')}${MUS.on?'':'✕ '}${T('mus')}</button><button data-a="mute">${ic(S.mute?'mute':'snd')}${T('snd')}</button></div><div class="tabs"><button data-a="lang">${lang=='en'?'繁體中文':'English'}</button><button data-a="new">${T('restart')}</button></div><p class="dim">${T('wait')}</p><p class="dim">${T('note')}</p>`,'#7a3b1d')}
const T_=k=>HU(L(U[k][0]))+(lang=='zh'?'：':': ')+HU(L(U[k][1])).replace('20',k=='cash'?20/SC:'20');
$('panel').addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const v=b.dataset.v,re=()=>{save();hud();cur_&&cur_();tell()};({
 close(){sfx.tap();closeP()},sel(){sfx.tap();sel=v;S.sm=S.cargo[v]&&b.closest('.grid').previousElementSibling.textContent.includes(T('bag'))?1:0;const x=S.cargo[v];qty=S.sm?Math.max(1,x.q-rsv(v)):Math.max(1,Math.ceil(maxBuy(v)/2));market();$('pb').scrollTop=0},mode(){S.sm=v?1:0;qty=v?Math.max(1,S.cargo[sel].q-rsv(sel)):1;market()},q(){sfx.tap();qty+=+v;market()},
 sellw(){let p=0;for(const g of wantedBag())p+=sell(g,S.cargo[g].q-rsv(g));sfx.coin();toast(`${ic('bag')}<span class="up">▲ +${amt(loc(p))}</span>`);re()},
 buy(){if(buy(sel,qty)){sfx.coin();qty=1;re()}},sell(){const p=sell(sel,qty);if(p!=null){p>=0?sfx.coin():sfx.bad();toast(`${gic(b.dataset.v||sel||'tin')}<span class="${p>=0?'up':'dn'}">${p>=0?'▲ +':'▼ −'}${amt(Math.abs(loc(p)))}</span>`);qty=1;S.sm=1;re()}},
 seal(){seal(+v)&&(sfx.coin(),re())},unseal(){unseal();sfx.coin();re()},stb(){buyS(+v)&&(sfx.coin(),re())},sts(){sellS();sfx.coin();re()},sfw(){signFw(+v);sfx.good();re()},dfw(){const t=deliverFw(+v);if(t){sfx.coin();toast(`${ic('coin')}<span>${T('fwd1',{n:amt(loc(t))})}</span>`);re()}},lnd(){lend(+v)&&(sfx.coin(),re())},voy(){voyage()&&(sfx.coin(),re())},repay(){const w=S.debt>.5;const p=repay(S.debt*v);if(p){sfx.coin();re();if(w&&S.debt<=.5){closeP();busy=true;setTimeout(async()=>{await say('bea','sad',T('cleared'));busy=false;hud()},80)}else toast(`${ic('page')}<span>−${amt(p,HARD)}</span>`)}},sw(){const[a,c,f]=v.split('|');change(a,c,S.purse[a]*f);sfx.coin();re()},pin(){sfx.tap();sel=v;map()},fair(){S.fair=v?1:0;sfx.tap();market()},lvl(){closeP();busy=true;(async()=>{const a=await say('pip','ok',T('easiersure'),[esc(T('keep')),esc(T('easier'))]);busy=false;if(a==1){S.lv=Math.max(0,lv()-1);if(!S.lv){S.rate=0;S.due=99999}applyLv();save();build();hud();toast(`${ic('star')}<span>${T('lv'+S.lv)}</span>`)}})()},mus(){musBtn();book()},sail(){S.sail=v?1:0;sfx.tap();map();const n=town?.npc.find(n=>n.id=='travel');if(n&&mech().ride)n.icon=mech().ride[S.sail?1:0][2]},ins(){S.insure=S.insure?0:1;sfx.tap();map()},
 dep(){const r=ride(roads().find(r=>r.to==sel));if(depart(r,S.insure&&cargoCost())){sfx.good();save();closeP();setTimeout(trip,60)}},
 lang(){setLang(lang=='en'?'zh':'en');save();hud();book()},mute(){S.mute=S.mute?0:1;save();book()},async new(){closeP();busy=true;const a=await say('pip','sad',T('resure'),[esc(T('keep')),esc(T('restart'))]);busy=false;if(a==1){delete SV[S.era];try{localStorage.removeItem(ek(S.era))}catch{}S=null;titleScreen()}}})[b.dataset.a]?.()});

/* ---------- Journey ---------- */
let jr=null;
function drawTrip(){const b=buf,t=jr,sea=t.kind=='sea',st=t.e.k=='storm'&&t.show,hz=Math.round(VH*.5),night=t.n%2;t.x+=1.1;const sky=st?['#3a4460','#5a6684']:night?['#26305c','#6a5a8c']:sea?['#5aa8d8','#c8e8ec']:['#f0b878','#ffe4b0'];
 for(let y=0;y<hz;y+=4)r_(b,0,y,VW,4,mixc(sky[0],sky[1],y/hz));ball(b,VW*.78|0,VH*.16|0,9,9,night?'#e8ecf8':'#ffe080');if(night)for(let i=0;i<40;i++)r_(b,h2(i,1)*VW,h2(i,2)*hz*.8,1,1,'#fff');
 for(let i=0;i<4;i++){const x=((i*90-t.x*.25)%(VW+80)+VW+80)%(VW+80)-60,y=VH*.1+i*17;for(const[a,c,w]of[[0,4,40],[8,0,22],[-6,8,52]])r_(b,x+a,y+c,w,5,st?'#6a7490':night?'#4a4a7c':'#ffffffcc')}
 if(sea){for(let k=0;k<6;k++){const y0=hz+k*k*4+k*6,c=ramp(st?'#36506c':'#3a7aa8')[Math.max(1,k>3?3:3-k)]||'#2a5a88';for(let x=0;x<VW;x+=3){const w=Math.round(Math.sin((x+t.x*(1+k*.5))/13+k*2)*(st?4:2));r_(b,x,y0+w,3,VH,mixc('#3f86b4','#1f4470',k/6));r_(b,x,y0+w,3,1,x%9<4?'#cdeef4':'#7ab8d0')}if(k==2){const s=t.spr||(t.spr=t.v=='plane'?plane():SHIP[({steam:'steamer',anchor:'steamer',cargo:'container',sail:'galleon'})[t.v]||STYLE[C().st].ship||'galleon']());b.drawImage(s,VW/2-56|0,(hz-(t.v=='plane'?96:52)+Math.sin(clk/(st?7:14))*(st?6:2.5))|0)}}}
 else{for(let x=0;x<VW;x++){const d=hz-10+Math.sin((x+t.x*.4)/40)*9;r_(b,x,d,1,VH,'#e0b070');const e=hz+12+Math.sin((x+t.x)/55+2)*8;r_(b,x,e,1,VH,'#d0a05c')}const f=(clk>>3)&1;if(mech().land=='truck'){r_(b,0,hz+34,VW,20,'#4a4a56');for(let x=-(t.x*2.4%24);x<VW;x+=24)r_(b,x,hz+43,12,2,'#e8d8a0');b.drawImage(TK(f),VW/2-55|0,hz+1)}else if(mech().land){r_(b,0,hz+44,VW,2,'#6a5a5a');for(let x=-(t.x*2%8);x<VW;x+=8)r_(b,x,hz+46,4,2,'#7a4c30');b.drawImage(TR(f),VW/2-75|0,hz+2);for(let i=0;i<6;i++)r_(b,VW/2-20-i*13-(clk%13),hz-4-i*4,4+i,4+i,'#e8e4eccc')}else{[0,1,2].forEach(i=>b.drawImage(CM(f^i&1),VW/2-80+i*42|0,hz+22+(f^i&1)));b.drawImage(spr(LOOK[S.look],'r',1+f),VW/2+50|0,hz+34)}}
 if(st){b.fillStyle='rgba(220,232,250,.5)';for(let i=0;i<60;i++)b.fillRect((h2(i,clk>>1)*VW)|0,(h2(i,clk)*VH)|0,1,7)}
 b.drawImage(PR_((clk>>2)&1),VW/2+(sea?-10:30)|0,(hz-70+Math.sin(clk/9)*4)|0);scr.drawImage(b.canvas,0,0,VW*Z,VH*Z)}
const TK=memo(f=>truck(f)),TR=memo(f=>{const t=train(f),m=mk(150,46);m.translate(150,0);m.scale(-1,1);m.drawImage(t,0,0);const n=mk(150,46);n.drawImage(t,0,0);return n.canvas}),CM=memo(f=>camel(f?2:-2)),wait=ms=>new Promise(r=>setTimeout(r,ms));
async function trip(){if(jr||!S.trip)return;const t=S.trip,e=t.e,sea=t.kind=='sea',pl=t.v=='plane',q=k=>pl&&(k=='slow'||k=='fast')?k+'p':sea?k:k+'l';busy=true;$('hud').hidden=true;jr={...t,x:0,n:0};if(!e.done&&!t.seen){t.seen=1;save();const h=legCard();if(h)await card(h)}playSong(String(S.era));let nights=setInterval(()=>jr&&jr.n++,1500);await wait(1700);jr&&(jr.show=1);
 if(!e.done){if(e.k=='storm'){sfx.bad();const l=lose(e.g,e.f,t.ins);e.done=1;save();await wait(600);await say('pip','sad',l?T(pl?'stormp':'storm',{n:l.n,g:gn(l.g)}):T('stormok'));if(l)await say('pip',l.back?'happy':'sad',l.back?T('insured',{n:num(l.back)}):T('unins'))}
 else if(e.k=='slow'){const d=Math.ceil(t.days*.25);t.days+=d;e.done=1;save();await say('pip','sad',T(q('slow'),{n:d}))}
 else if(e.k=='fast'){const d=Math.ceil(t.days*.2);t.days-=d;e.done=1;save();await say('pip','happy',T(q('fast'),{n:d}))}
 else if(e.k=='tip'){const c=pick(roads(t.to).map(r=>r.to).filter(c=>c!=S.city).concat(t.to));remember(c);e.done=1;save();await say('me','happy',T('tip',{c:cn(c)}))}
 else if(e.k=='chest'){const a=await say('pip','ok',T(q('chest')),[esc(T('open')),esc(T('leave'))]);e.done=1;if(a==0){if(rnd()<.62){const n=Math.round((5+rnd()*14)/SC);gift(n);sfx.coin();save();await say('me','happy',T('chesty',{n}))}else{t.days+=3;sfx.bad();save();await say('me','sad',T('chestn'))}}}
 else if(e.k=='raid'){sfx.bad();const f={n:['???','？？？'],p:{s:'b',h:'#2a2024',hs:'long',hat:'cap',hc:'#8a2a30',c:'#3a3448',b:'#2a2024'}},a=await say(f,'sly',T(q('raid'),{n:num(tollG()/PESO)+HU(lang=='zh'?' 枚西班牙銀元':' pieces of eight')}),[btn('coin','#e8b030',T('pay')),btn('shoe','',T('run'))]);e.done=1;if(a==0){takeG(tollG());save();await say('pip','sad',T('paid'))}else if(rnd()<.5){sfx.good();save();await say('pip','happy',T('ran'))}else{const l=e.g&&S.cargo[e.g]?lose(e.g,.45,t.ins):(takeG(coins()*.33),null);save();await say('pip','sad',l?T('caught',{n:l.n,g:gn(l.g)}):T('caughtc'));if(l)await say('pip','ok',l.back?T('insured',{n:num(l.back)}):T('unins'))}}
 else{if(e.lf==null)e.lf=rnd()<.8&&lifePick()||'';const k=e.lf;if(k){e.ln??=EV[k].n();save();await life(k,e.ln)}else await say('pip','ok',rnd()<.25?T('calm'):L(pick(CALMS)));e.done=1;save()}}
 clearInterval(nights);finish();save();jr=null;enter();busy=true;await arriveCard();if(S.shocks[0]&&S.shocks[0].d==S.day)toast(`${S.shocks[0].g?gic(S.shocks[0].g):ic('coin','#c0ccd8')}<span>${esc(shk(S.shocks[0]))}</span>`);for(const m of S.msg||[]){if(m.k=='crash'){busy=true;sfx.bad();await play('crash')}else if(m.k=='plagq'){busy=true;await say('pip','sad',T('plagq',{n:m.n}))}else if(m.k=='oil'){busy=true;await say('pip','sad',T('oil'))}else if(m.k!='rivn'||rnd()<.5)toast(`${ic({plag:'candle',taxn:'page',rivn:'heart'}[m.k]||'talk',m.k=='plag'?'#e0b04a':'')}<span>${esc(wmsg(m))}</span>`)}S.msg=[];for(const[k,a]of S.paid||[]){busy=true;(k=='lnok'||k=='spok')?sfx.coin():sfx.bad();await say('pip',(k=='lnok'||k=='spok')?'happy':'sad',T(k,{n:amt(a/PESO,HARD)}))}S.paid=[];if(S.qfail){const q=S.qfail;S.qfail=null;busy=true;await say('pip','sad',T('qfail',{c:cn(q.to),g:gn(q.g)}))}await echo();
 if(S.debt>.5&&S.day>S.due){const n=grab();sfx.bad();await say('bea','sly',T('grab',{n:num(n)}));save()}else if(S.debt>.5&&S.day>S.due-(ERA.DUE?150:240)&&rnd()<.3)await say('bea','happy',T('remind',{d:num(S.debt)}));busy=false;hud();if(questReady())walkTo('keeper');tell()}

/* ---------- Frame ---------- */
function nextStep(){if(!S.began)return null;const k=L(C().k.n).split(/[,，]/)[0],pg=S.got.length<PAGES,want=Object.keys(S.cargo).some(g=>C().want.includes(g)&&!rsv(g));if(!pg&&canGo())return[T('nx_home'),'clock'];if(hasPage())return[T('nx_page',{k}),'keeper'];if(want)return[T('nx_sell'),'market'];if(!S.trips&&!cargoCost())return[T(S.met[S.city]?'nx_buy':'nx_page',{k}),S.met[S.city]?'market':'keeper'];if(pg){const h=S.hint.find(c=>!S.got.includes(c));const v=h&&hop(h);return h?[v==h?T('nx_go',{c:cn(h)}):T('nx_via',{c:cn(h),v:cn(v)}),'travel']:[T('nx_talk',{k}),'keeper']}if(S.debt>.5&&purseH()>S.debt)return[T('nx_debt'),'money'];if(purseH()<FARE)return[T('nx_money',{n:amt(Math.ceil(FARE-purseH()+S.debt),HARD)}),cargoCost()?'travel':'market'];if(S.debt>.5)return[T('nx_debt'),'money'];return[T('nx_home'),'clock']}
function hud(){if(!S||$('game').hidden)return;$('hud').hidden=false;const pg=hasPage();$('tl').innerHTML=`<b>${esc(cn(S.city))}</b><small>${date(S.day)}</small>`;$('tr').innerHTML=`<b>${cic(cur())}${num(avail())}</b><small>${ic('page')}${S.got.length}/${PAGES}</small><small>${T('fgoal')} ${num(Math.floor(purseH()))}/${FARE}${cargoCost()?` <span class="cg">+${num(Math.round(cargoCost()/PESO))} ${ic('bag')}</span>`:''}</small>${S.debt>.5?`<small class="dn">${T('debt')} −${num(S.debt)}</small>`:''}`;
 const fo=Object.keys(S.purse).some(c=>c!=cur()&&S.purse[c]*curV(c)*(1+(S.fx[c]||0))>20),w=Object.keys(S.cargo).some(g=>C().want.includes(g));
 const nx=nextStep();if(S.swapd){const w=S.swapd;S.swapd=null;w.x=w.x.filter(([c,n])=>!/^0$/.test(num(n)));if(w.x.length)toast(`${ic('scale')}<span>${T('autox',{x:w.x.map(([c,n])=>amt(n,c)).join(lang=='zh'?'、':', '),f:amt(loc(w.fee))})}</span>`)}
 $('nav').innerHTML=(nx?`<button id="nx" data-n="${nx[1]}"><small>${T('nxl')}</small> ${esc(nx[0])}</button>`:'')+[['market','bag','',w&&!fo],['money','scale','',fo],['keeper','talk','',!S.friend[S.city]||questReady()],['travel',town?.npc.find(n=>n.id=='travel')?.icon||'sail','',0],['book','book','#7a3b1d',0]].map(([k,i,c,d])=>`<button data-n="${k}">${ic(i,c)}<span>${T(k)}</span>${d?'<i></i>':''}</button>`).join('')}
$('nav').onclick=e=>{const b=e.target.closest('[data-n]');if(!b||busy)return;sfx.tap();const k=b.dataset.n;if(k=='book'){busy=true;panel(book).then(()=>{busy=false})}else walkTo(k)};
$('talk').onclick=()=>adv?.();
function enter(){playSong(S.era+'/'+S.city);$('title').hidden=true;$('game').hidden=false;build();cam.j=1;hud()}
function setLang(l){lang=l;document.documentElement.lang=l=='zh'?'zh-Hant':'en';document.title=L(U.title)+' '+(S?.era||1600)}
let ttl=0;
function titleScreen(){town=null;S=null;$('game').hidden=true;$('title').hidden=false;$('hud').hidden=true;const g=mk(240,150),sk=['#f08a5a','#f8d090'];for(let y=0;y<96;y+=3)r_(g,0,y,240,3,mixc('#4a5a9a',y<50?'#d87a7a':'#f8c890',y/96));ball(g,176,70,17,17,'#ffe890');for(const[x,y,w]of[[20,22,50],[30,17,28],[150,30,60],[166,25,26],[90,46,44]])r_(g,x,y,w,5,'#f8c8b0');
 const top_=YEARS.filter(y=>SV[y]||done(y)).sort((a,b)=>(SV[b]?.t||0)-(SV[a]?.t||0))[0]||1600,ek_=Object.keys(ERAS[top_].CITY),pl={1600:['venice','canton'],1880:['london','hongkong'],800:['baghdad','changan'],1346:['cairo','hangzhou'],1923:['newyork','shanghai'],1973:['london','hongkong'],2026:['rotterdam','hongkong']}[top_].map((c,i)=>ek_.includes(c)?c:ek_[i]);playSong(String(top_));
 g.drawImage(landmark(pl[0],top_),-26,-58);g.drawImage(landmark(pl[1],top_),134,-62);for(let y=94;y<150;y++)for(let x=0;x<240;x++){const n=vn(x/10,y/2.4,3);r_(g,x,y,1,1,Math.abs(x-176)<14-(y-94)*.1&&n>.5?'#ffe0a0':n>.7?'#6a9ac0':n<.3?'#2c4c80':'#3f6fa0')}
 g.drawImage(SHIP[{800:'dhow',1880:'steamer',1923:'steamer',1973:'container',2026:'container'}[top_]||'galleon'](),62,38);const k=mk(240,14);WALL.stone(k,0,0,240,14,3,'#8a8c98');g.drawImage(k.canvas,0,138);[LOOK[1],ERAS[top_].CAST.ines.p,LOOK[0],CAST.clock.p,LOOK[2]].forEach((p,i)=>g.drawImage(spr(p,'d',0),60+i*25,113));g.drawImage(parrot(1),108,100);
 $('title').innerHTML=`<div class="art" style="background-image:url(${g.canvas.toDataURL()})"></div><div class="menu"><h1>${L(U.title)}</h1><p>${L(U.sub)}</p>${YEARS.every(done)?`<p class="word">${T('all7')}</p>`:''}<div class="eras">${YEARS.map(y=>{const s=SV[y],go=s&&!s.won,op=!NEEDS[y]||done(NEEDS[y])||done(y)||s;return `<div class="era${op?'':' shut'}"><b>${y}</b><span>${L(U['era'+y])}<small>${go?esc(L(ERAS[y].CITY[s.city].n))+' · '+L(U['lv'+(s.lv??1)]):done(y)?ic('star')+L(U.donee)+' · '+L(U['lv'+LOG.e[y].lv]):op?'':T('after',{y:NEEDS[y]})}</small></span>${go?`<button class="go sell" data-t="cont" data-v="${y}">${T('cont')}</button><button data-t="new" data-v="${y}" aria-label="${T('restart')}">↻</button>`:`<button class="${op&&!done(y)?'go sell':''}" data-t="new" data-v="${y}">${op?T('start'):T('skip')}</button>`}</div>`}).join('')}</div><div class="tabs"><button data-t="lang">${lang=='en'?'繁體中文':'English'}</button><button data-t="mus">${ic('note')}${MUS.on?'':'✕ '}${T('mus')}</button></div></div>`}
$('title').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;sfx.tap();({mus(){musBtn();const y=$('title').scrollTop;titleScreen();$('title').scrollTop=y},lvl(){pickLv=+b.dataset.v;$('title').querySelectorAll('.lv').forEach(x=>x.classList.toggle('on',x==b));$('lvd').textContent=T('lvd'+pickLv)},cont(){S=SV[b.dataset.v];setEra(S.era);resume()},lang(){setLang(lang=='en'?'zh':'en');titleScreen()},new(){const y_=SV[+b.dataset.v];if(y_&&!y_.won&&!b.dataset.sure){b.dataset.sure=1;b.textContent=T('erase');b.classList.add('sell');return}nera=+b.dataset.v;setEra(nera);create()},look(){pickL=+b.dataset.v;$('title').querySelectorAll('.look').forEach(x=>x.classList.toggle('on',x==b))},
 next(){nm=$('nmi').value.trim();const o=shuf(Object.keys(PERK)).slice(0,3);$('title').innerHTML=`<div class="menu mk"><h2>${T('pk')}</h2>${o.map(k=>`<button class="perk" data-t="perk" data-v="${k}">${ic(PERK[k],k=='cash'?'#c0ccd8':'','style="width:48px;height:48px"')}<span><b>${HU(L(U[k][0]))}</b><br>${HU(L(U[k][1])).replace('20',20/SC)}</span></button>`).join('')}</div>`},
 perk(){newGame(nm,pickL,b.dataset.v,nera,heir(nera),pickLv);save();opening()}})[b.dataset.t]?.()};
let pickL=0,nm='',nera=1600,pickLv=1;const saveLog=()=>{try{localStorage.setItem(KEY+'-log',JSON.stringify(LOG))}catch{}cloud?.log?.set({j:JSON.stringify(LOG)}).catch(()=>{})};
function create(){pickL=LOG.n?LOG.look||0:Math.floor(Math.random()*6);S=null;$('title').innerHTML=`<div class="menu mk"><h2>${T('who')}</h2><div class="looks">${LOOK.map((p,i)=>`<button class="look${i==pickL?' on':''}" data-t="look" data-v="${i}" aria-label="${i+1}"><img src="${faceURL({p},'happy')}" alt=""></button>`).join('')}</div><input id="nmi" maxlength="12" value="${esc(LOG.name||'')}" placeholder="${T('name')}" aria-label="${T('name')}" autocomplete="off"><h2>${T('lvq')}</h2><div class="tabs">${[0,1,2].map(i=>`<button class="lv${i==pickLv?' on':''}" data-t="lvl" data-v="${i}">${T('lv'+i)}</button>`).join('')}</div><p id="lvd" class="dim">${T('lvd'+pickLv)}</p><button class="go sell" data-t="next">${T('next')}</button></div>`}
async function opening(){document.title=L(U.title)+' '+S.era;$('title').hidden=true;$('game').hidden=false;$('hud').hidden=true;town=null;size();scr.fillStyle='#171228';scr.fillRect(0,0,9999,9999);busy=true;await play('intro');enter();$('hud').hidden=true;await arriveCard();await play('land',{c:cn(S.city),p:PAGES,f:FARE});await card(`<div class="arr"><h2>${T('goal_h')}</h2><p class="note">${ic('page')}<span>${T('goal1',{p:PAGES,w:lang=='en'?T('pages').toLowerCase():T('pages')})}</span></p><p class="note">${ic('coin','#c0ccd8')}<span>${T('goal2',{f:amt(FARE,HARD)})}</span></p><p class="note">${ic('scale')}<span>${T('goal3')}</span></p></div>`);await play(S.how,{d:num(S.debt)});const li=await say('bea','sly',L(STORY.loan[0][2]),LOANS.map(([n,x])=>btn('coin','#c0ccd8',T('loano',{n,r:lv()?Math.round((x+(lv()==2?.02:0))*100):0}))));borrow(...LOANS[li]);sfx.coin();if(lv())await play('loan2');else{await say('bea','happy',T('loane'));for(const[w,m,t]of STORY.loan2.slice(1))await say(w,m,L(t))}if(S.legacy)await say('pip','happy',T('legacy',{e:S.legacy.eggs,n:S.legacy.names.length,m:amt(S.legacy.eggs+S.legacy.names.length,HARD)}));S.began=1;busy=false;save();hud();toast(`${ic('star')}<span>${T('tapw')}</span>`)}
function resume(){if(!S.began){opening();return}$('title').hidden=true;$('game').hidden=false;if(S.trip){size();trip()}else enter()}
function ending(){const E_=S;card(`<div class="arr"><h2>2026</h2><p>${T('endt')}</p><p>${T('endl')}</p>${ic('page','','style="width:96px;height:96px"')}<p class="dim">${T(S.day+(S.slip||0)<330?'endm':'endb',{m:Math.max(1,Math.round(S.day/30)),y:((S.day+(S.slip||0))/365).toFixed(1),t:S.trips,c:Object.keys(S.visited).length,i:S.lessons.length})}</p></div>`).then(async()=>{const nx=YEARS.filter(y=>NEEDS[y]==S.era);{const tr=Object.entries(E_.did||{}).filter(([k,a])=>a==0);if(tr.length||E_.names.length)await card(`<div class="arr">${ic('candle','#e0b04a','style="width:72px;height:72px"')}<h2>${T('done_h')}</h2><p>${esc([...E_.names.map(c=>L(CITY[c].wit.n).split(/[,，]/)[0])].join(' · '))}</p><p>${T('trail',{n:tr.filter(([k])=>k!='label'&&k!='coins').length+E_.names.length})}</p></div>`)}if(mech().fair)await card(`<div class="arr">${ic('heart','','style="width:96px;height:96px"')}<p>${T('fe'+((q=>q>.66?2:q>.2?1:0)((S.fq||0)/Math.max(1,(S.fq||0)+(S.cq||0)))))}</p></div>`);if(nx.length)await card(`<div class="arr">${ic('star','','style="width:96px;height:96px"')}<h2>${nx.join(' · ')}</h2><p>${T('unlock')}</p></div>`);$('game').hidden=true;titleScreen()})}
function boot(d){for(const y of YEARS){let l=null;try{l=good(localStorage.getItem(ek(y)))}catch{}if(l&&l.era==y)SV[y]=l}try{Object.assign(LOG,JSON.parse(localStorage.getItem(KEY+'-log'))||{})}catch{}const h=good(d?.s);if(h&&(!SV[h.era]||h.t>=SV[h.era].t))SV[h.era]=h;for(const y of YEARS)log80(SV[y]);
 const nw=Object.values(SV).sort((a,b)=>b.t-a.t)[0];setLang(nw?.lang||(/^zh/i.test(navigator.language)?'zh':'en'));size();titleScreen();if(h&&d.on){S=SV[h.era];setEra(S.era);resume()}requestAnimationFrame(frame);
 (async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const D={log:db.doc('data/users/'+id+'/rpglog')};for(const y of YEARS)D[y]=db.doc('data/users/'+id+'/rpg'+(y==1600?'':y));let ch=0,up=[];
  for(const y of YEARS){const sn=await D[y].get(),r=sn.exists?good(sn.data().j):null;if(!sn.exists&&sn.metadata?.fromCache)return;if(r&&(!SV[y]||r.t>SV[y].t)){if(S?.era!=y){SV[y]=r;ch=1}}else if(SV[y]&&(!r||SV[y].t>r.t))up.push(y)}
  const sl=await D.log.get();if(sl.exists&&!LOG.n){Object.assign(LOG,JSON.parse(sl.data().j));ch=1}else if(!sl.exists&&sl.metadata?.fromCache)return;cloud=D;for(const y of YEARS)log80(SV[y]);for(const y of up)await D[y].set({t:SV[y].t,j:JSON.stringify(SV[y])});if(LOG.n&&!sl.exists)saveLog();
  if(ch&&!$('title').hidden&&!$('title').querySelector('.mk')){if(!touched){const n=Object.values(SV).sort((a,b)=>b.t-a.t)[0];n?.lang&&setLang(n.lang)}titleScreen()}}catch{}})()}
document.fonts?.load('12px Cubic').catch(()=>{});
window.claude?.hot?.snapshot?.(()=>({s:S,on:$('title').hidden}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
if(location.protocol=='file:')window.__t={go:walkTo,hud,save,play,get S(){return S},build(c){S.city=c;arrive();enter()},wx(w){S.wx=w},busy:()=>busy,npc:()=>town?.npc?.map(n=>[n.id,n.icon||'',n.who?.n?L(n.who.n):''])};
}
