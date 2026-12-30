/* ---------- Choices that come back, accounts in pictures ---------- */
const U3={
r_h:['Since your last trip','上一程的賬'],r_goods:['Trade','買賣'],r_fare:['Fares','路費'],r_loss:['Lost goods','貨物損失'],r_int:['Interest','利息'],r_fx:['Exchange','兌換盈虧'],r_pen:['Broken contracts','違約罰款'],r_inv:['Loans and shares','放債與投資'],y_pen:['A broken contract cost you most. Sign only what you can deliver.','蝕得最多的是違約罰款。做得到才好簽約。'],y_inv:['Your money worked without you this time. It can also vanish without you.','這次不用做買賣，錢也替你賺了錢。不過下次也可能蝕光。'],spc:['{n} spaces each','每份佔 {n} 格'],
r_oth:['Tips, tolls, luck','酬金及意外收支'],r_net:['Total','合計'],
y_goods:['{g} from {a} sold well in {c}. Plenty there, scarce here: that gap is your wage.','{a}的{g}在{c}賣得好。把貨從多的地方運到缺的地方，賺的就是這個差價。'],
y_goodsn:['You sold {g} for less than it cost you. {c} did not need more of it.','你賣{g}賣得比買入價還低，因為{c}並不缺貨。'],
y_fare:['The fare ate your profit. A fuller bag spreads the same cost over more goods.','路費太貴，沒有賺到錢。行囊裝得滿一點，每件貨分擔的路費就少一點。'],
y_int:['Interest was your biggest cost. Paying debt early is a kind of profit.','最大的開支是利息。提早還債，等於賺錢。'],
y_fxn:['Your coins lost value on the way. Change into hard money before you leave.','匯價下跌，手上的錢縮水了。下次出發前，先換成各地都收的貨幣。'],
y_fx:['The coins you held rose in value. That was luck, not skill. Enjoy it.','手上的錢升值了。這是運氣，不是本事，不妨高興一下。'],
y_loss:['Lost goods cost you most. Insurance, or several kinds of cargo, softens that.','這一程損失最大的是貨物。買保險，或者多帶幾種貨，可以減輕打擊。'],
y_oth:['Most of the change came from people you met, not from goods.','這一程的賺蝕，多半因為路上遇到的人和事，跟貨物關係不大。'],
y_none:['Nothing sold. Goods earn only when they change hands.','一件貨也沒有賣出。要賣出去，才算賺到錢。'],
hist:['Your fortune, trip by trip','身家走勢'],here:['Here','本地'],pb:['Prices you know','已知價錢'],old:['{d} days old','{d} 天前'],
done_h:['What you left behind','你留下的痕跡'],trail:['{n} people will remember that you stopped for them.','有 {n} 個人會記得，你曾為他們停下腳步。'],
cont3:['Continue','繼續'],
jump:['The years cancelled your open orders. Your debt has not grown, and you have until {d} to pay it.','歲月把未完成的訂單一筆勾銷。你的債沒有增加，還款期限改為{d}。'],jump0:['The years cancelled your open orders. You owe nobody.','歲月把未完成的訂單一筆勾銷。你不拖欠任何人。'],loane:['Done. No hurry. I always find people.','成交。不用急，我總能找到人。'],allx:['That’s all of them! Save {f}, and the clockmaker will take you home.','全部齊了！儲夠 {f}，鐘錶匠就會送你回家。'],witb:['You wrote my name down. Not many people ask for it.','你寫下了我的名字。很少人會問我叫甚麼。'],witbh:['I haven’t forgotten what you did for me.','你幫過我的事，我一直記得。'],weakq:['Holding {c}? Changing it abroad would cost you about {n} more.','還拿着{c}？到了外地才兌換，大約會多損失 {n}。'],weakb:['Change to {c} now','現在換成{c}'],endm:['{m} months · {t} trips · {c} cities · {i} tips','歷時 {m} 個月・{t} 趟旅程・{c} 個城市・學到 {i} 個小貼士'],
autox:['Changed {x}. The changer kept {f}.','已兌換 {x}，找換商收了 {f}。'],
fgoal:['Fare home','回家路費'],nodue:['No interest, no deadline','免利息，不設期限'],paysome:['Pay what I can: {n}','先還 {n}'],
nxl:['Next','下一步'],nx_page:['Talk to {k}','找{k}談談'],nx_go:['Travel to {c}','前往{c}'],nx_via:['To {c}, by way of {v}','經{v}前往{c}'],nx_talk:['Ask {k} for a clue','向{k}打聽線索'],nx_debt:['Pay off your debt','還清債務'],nx_money:['Earn {n} more for the fare','再賺 {n} 就夠路費'],nx_home:['See the Clockmaker, go home','找鐘錶匠回家'],nx_buy:['Buy local goods at the market','到市場買本地特產'],nx_sell:['Sell what this city wants','賣出這裏搶手的貨'],nx_off:['Take your goods somewhere that wants them','把貨運到需要它的地方'],
goal_h:['Three things to get home','回家要做三件事'],goal1:['Collect {p} × {w}','集齊 {p} 份{w}'],goal2:['Save {f} for the fare','儲夠路費 {f}'],goal3:['Owe nobody','不拖欠任何人'],
anyw:['One more thing. The clockmaker travels too. When you’re ready, you’ll find him in any city.','還有一件事：鐘錶匠也會到處走。準備好了，在任何城市都找得到他。'],
payin:['You pay here in: {c}','在這裏付款用：{c}'],
hintn:['Good price here. Sell now!','這裏價錢很好，賣吧！'],rsv:['{n} of these are promised to someone','其中 {n} 份已答應送給別人'],sellw:['Sell all wanted goods: {n}','賣出所有搶手貨：{n}'],
qfail:['Too late. {c} is no longer waiting for the {g}.','太遲了，{c}已經不再等那批{g}。'],taxz:['{c} has dropped its tariff.','{c}取消了關稅。'],
fwn:['Prices in {c}. Miss the date and you pay a quarter of the value.','以{c}計價。逾期未交貨，要賠貨價的四分之一。'],stake:['{n} at stake, home about {d}','投入 {n}，約於{d}回來'],lback:['{n} due about {d}','約於{d}收回 {n}'],
nextp:['There is one more in {c}, I hear.','聽說{c}還有一份。'],erase:['Erase this journey?','刪除這段旅程？'],
capp:['Ship or plane? The plane is fast, the ship is cheap.','坐船還是坐飛機？飛機快，輪船便宜。'],slowp:['A long wait for the runway. {n} days late.','跑道大排長龍，遲了 {n} 天。'],fastp:['A strong tailwind! {n} days early.','順風飛行，早到了 {n} 天！'],stormp:['A rough landing. {n} {g} broken.','着陸顛簸，損壞了 {n} 份{g}。'],
sick1:['The shutters are closed. My neighbour sings from her window each evening, so we know she is well.','家家關上門窗。鄰居每晚在窗邊唱歌，讓我們知道她平安。'],sick2:['We leave bread on the doorstep and knock. Nobody goes hungry on this street.','我們把麵包放在門口，敲敲門就走。這條街上，沒有人捱餓。'],
gossip:['Have you heard? {n}','你聽說了嗎？{n}'],gossip0:['{g}? They pay well for it in {c}.','{g}？{c}的人肯出好價錢。']};
const LIFE_LESSON={repu:[['A good name','信譽'],['Trust is slow to earn, quick to spend, and it lowers the cost of every deal.','信譽來得慢，去得快。有了它，每一宗買賣都省事省錢。']],info:[['Knowing more than the other side','資訊不對等'],['When one side knows something the other does not, the price can be unfair even if nobody lies.','一方知道的比另一方多，就算沒有人說謊，價錢也可能不公道。']]};
/* n = money at stake (hard coins). fx run on choice; echo comes back a few trips later. */
const stake=f=>Math.max(3,Math.round(worth()*f)),talkTo=(s,h,hs,c,n)=>({n,p:{s,h,hs,c,b:'#2a2024'}});
const MV={joke:[['Ha! What a day! I nearly sold you the hat off my head!','今天天氣真好！我一高興，差點連頭上的帽子也賣給你！'],['My last customer talked for an hour and bought nothing. You look better already.','上一位客人談了一小時，甚麼也沒買。你看來好多了。'],['You look like someone who checks the weight twice. Good! Come in!','你看來是會秤兩次的人。很好！進來吧！']],praise:[['Finest goods in town. My grandfather opened this stall.','全城最好的貨。這個檔攤是我爺爺開的。'],['Look at the workmanship. Go on, touch it. Gently.','看看這手工。來，摸一摸，輕一點。'],['People cross half the world for these. You did, apparently.','有人走遍半個世界來買這些貨，看來你也是。']],straight:[['Quick, please. I’ve been up since before dawn.','請快一點，我天未亮就起來了。'],['Buying, selling or just looking? I have a delivery waiting.','買、賣，還是隨便看看？我還有貨等着收。'],['One minute. Then I close for lunch.','給你一分鐘，我就要去吃午飯了。']]};
const CALMS=[['Nothing happens all day. You do the accounts twice, to be sure.','一整天平安無事。你把賬目算了兩遍，以防萬一。'],['A child on board teaches you a clapping game. You lose.','同行的小孩教你玩拍手遊戲。你輸了。'],['You share your food. Someone shares a song.','你把食物分給別人，對方回贈一首歌。'],['Pepper talks in its sleep. Mostly about biscuits.','胡椒說夢話，多半跟餅乾有關。'],['You practise saying hello in the next city’s language.','你練習用下一個城市的語言打招呼。']];
const EV={
ride:{w:talkTo('d','#3a2a20','bun','#7a5a8c',['Stranger','陌生人']),n:()=>stake(.05),t:['I missed my passage. My daughter marries in {c} and I have no money left.','我錯過了班次。女兒在{c}出嫁，我的錢已經用光了。'],a:[['Come along. I’ll pay ({n})','一起走吧，我來付（{n}）'],['Sorry, no room','抱歉，沒有位置']],
 r:[['I won’t forget this. Neither will she.','這份情我會記住，女兒也會。'],['Of course. You don’t know me.','沒關係。你又不認識我。']],go:[n=>-n,()=>0],
 e:[['Remember me? It was a loud wedding. My family trades here now. Please, take this: {n}.','還記得我嗎？婚禮熱鬧得很。我們一家現在在這裏做生意。請收下這 {n}。',n=>n*2.4,1],['You had no room for me once. I walked. I got there after the last song.','你當時說沒有位置。我走路去，到的時候，最後一首歌已經唱完了。',()=>0,0]]},
coins:{w:'pip',n:()=>stake(.07),if:()=>S.chg,t:['Squawk. I counted twice. The last money changer gave you {n} too much.','嘎，我數了兩遍。上一個找換商多給了你 {n}。'],a:[['Send it back','退還給他'],['Keep quiet','當作不知道']],
 r:[['Good. I would have nagged you for a century.','好。不然我會嘮叨你一百年。'],['Hmm. Heavy purse. Heavy everything.','嗯。錢包重了，心頭也重了。']],go:[()=>0,n=>n],
 e:[['You’re the one who sent the money back! It would have come out of my cousin’s wages. Best prices for you today.','原來是你把錢送回來！不然就要從我表弟的工錢裏扣。今天給你最好的價錢。',()=>0,1],['My cousin was the changer. He paid that shortage from his own wages. No favours for you today.','那個找換商是我表弟，他用自己的工錢填了數。今天別指望我給你好價。',()=>0,-1]]},
label:{w:'broker',n:()=>stake(.12),if:()=>Object.keys(S.cargo).length,t:['Your goods are decent. Mark them “first quality” and I’ll find you a buyer at {n} more. Nobody checks.','你的貨不錯。標成「上等」，我替你找個買家，多賺 {n}。沒有人會查。'],a:[['No. They are what they are','不。貨是怎樣就怎樣寫'],['Mark them up','標吧']],
 r:[['Honest, eh? Expensive hobby.','老實人？這個嗜好很花錢。'],['See? Easy.','看，多容易。']],go:[()=>0,n=>n],
 e:[['I asked about you. Your goods are what you say they are. Today I won’t argue over the price.','我打聽過你。你說是甚麼貨，就是甚麼貨。今天我不跟你討價還價。',()=>0,1],['“First quality”, you wrote. My customers brought it all back. I’ll have {n} from you, please.','你寫明是「上等」，客人全都退回來了。請你賠我 {n}。',n=>-n*1.5,-1]]},
rival:{w:'ines',n:()=>stake(.12),if:()=>S.beat.p3,t:['Don’t look at me like that. My cargo is gone. Lend me {n}, and I’ll pay it back when I can.','別這樣看着我。我的貨全沒了。借我 {n}，有錢就還你。'],a:[['Here. Pay me when you can ({n})','拿去，有錢再還（{n}）'],['I can’t risk it','我冒不起這個險']],
 r:[['…Thank you. Tell nobody.','……多謝。不要告訴別人。'],['Fair. I’d have said the same. Probably.','有道理。換作是我也會這樣說，大概吧。']],go:[n=>-n,()=>0],
 e:[['Your money, plus interest: {n}. We’re even. Don’t make it sentimental.','還你，連利息 {n}。兩清了，別說感動的話。',n=>n*1.5,1],['You said no, remember? I got back on my feet without your money. It took a while. I’m not angry. Much.','還記得你沒有借錢給我嗎？我自己重新站起來了，花了點時間。我沒有生氣，只有一點點。',()=>0,0]]},
news:{w:talkTo('c','#4a3020','short','#3a6a5a',['Shopkeeper','店主']),n:()=>stake(.1),if:()=>Object.keys(S.cargo).length,t:['I’ll take a big order of your goods and pay {n} on top! …Why do you look worried?','我要訂一大批你的貨，另加 {n}！……你怎麼一臉擔心？'],p:['(You heard three more loads are on the way. The price is about to fall.)','（你聽說還有三批同樣的貨快到，價錢很快會跌。）'],a:[['Warn them: wait a week','提醒他：等一星期再買'],['Say nothing, take the money','不作聲，收錢']],
 r:[['You just cost yourself money to tell me that.','你告訴我這件事，自己就少賺了。'],['Wonderful! Pleasure doing business.','太好了！合作愉快。']],go:[()=>0,n=>n],
 e:[['You told me to wait. You saved my shop! This is a thank-you: {n}.','當日你叫我等一等，救了我的店！一點心意：{n}。',n=>n*1.3,1],['You knew, didn’t you? I’m still selling that stock at half price.','你早就知道，對嗎？那批貨我現在還在半價賣。',()=>0,-1]]},
ill:{w:talkTo('b','#2a2024','short','#8a5a3a',['Fellow traveller','同路人']),n:()=>0,t:['I… don’t feel well. Go on without me.','我……不太舒服。你先走吧。'],a:[['Stay with them (+4 days)','留下來照顧（多花 4 天）'],['Leave them water and go','留下食水，繼續上路']],
 r:[['You sang badly for four days. It helped.','你唱了四天歌，很難聽，但很有用。'],['…Safe travels, then.','……那麼，一路平安。']],go:[()=>0,()=>0],d:[4,0],
 e:[['It’s you, with the terrible singing! I’m well again. Prices in the next towns? Let me tell you everything.','是你，那個唱歌很難聽的人！我已經康復了。附近各城的行情？我全部告訴你。',()=>0,2],['I got better, slowly. Someone else stopped.','我慢慢好起來了。後來有另一個人停下來。',()=>0,0]]},
porter:{w:talkTo('e','#1a1420','short','#6a6a4a',['Porter','搬運工人']),n:()=>stake(.05),t:['That crate of yours slipped. I think my hand is broken. No work, no pay.','你那個箱子滑下來，我的手大概斷了。不開工，就沒有工錢。'],a:[['Pay for a doctor and the lost days ({n})','付診金和誤工費（{n}）'],['Accidents happen','意外難免']],
 r:[['Most people look at the crate first. You looked at me.','大多數人會先看箱子。你先看我。'],['Yes. They always happen to us.','是的，而且總是發生在我們身上。']],go:[n=>-n,()=>0],
 e:[['Good as new. My mates packed your goods themselves today. Free of charge, and nothing broken. Take {n} back too.','手好了。今天是工友替你裝貨，不收錢，也沒有打破東西。這 {n} 也還給你。',n=>n*1.4,1],['The hand healed crooked. I count boxes now. I counted yours twice, slowly.','手接歪了，我現在只能點貨。你的貨，我慢慢點了兩遍。',()=>0,-1]]}};
/* accounts */
const stkV=()=>S.stk?S.stk*stockP():0,netW=()=>(worth()-S.debt)*PESO+(S.letter||0)+(S.ln||[]).reduce((a,x)=>a+x.a,0)+(S.sp||[]).reduce((a,x)=>a+x.a,0)+stkV()+agesW(),acct=(k,g)=>{S.leg??={};S.leg[k]=(S.leg[k]||0)+g};
function closeLeg(){const sv=stkV();acct('inv',sv-(S.stkv0||0)-(S.stkb||0));S.stkv0=sv;S.stkb=0;const l=S.leg||{},n=netW();if(S.w0!=null){const net=n-S.w0,sum=['goods','fare','loss','int','fx','pen','inv'].reduce((a,k)=>a+(l[k]||0),0);(S.legs??=[]).push({...l,oth:net-sum,net,w:n,c:S.city,a:S.legs[S.legs.length-1]?.c,d:S.day});S.legs=S.legs.slice(-40)}else(S.legs??=[]).push({w:n,c:S.city,d:S.day});S.w0=n;S.leg={}}
function whyKey(l){const c=['goods','fare','loss','int','fx','pen','inv','oth'].map(k=>[k,l[k]||0]);if(!l.sold)c.push(['none',0]);if(l.net>=0){const b=c.filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])[0];return b?b[0]:'none'}const b=c.filter(x=>x[1]<0).sort((a,b)=>a[1]-b[1])[0];if(!l.sold&&(!b||b[0]=='fare'))return'none';return b?b[0]=='goods'||b[0]=='fx'?b[0]+'n':b[0]=='inv'?'oth':b[0]:'none'}
/* choices */
function lifePick(){S.did??={};const o=Object.keys(EV).filter(k=>!(k in S.did)&&(!EV[k].if||EV[k].if()));return o.length?pick(o):null}
function lifeDo(k,a,n){const g=EV[k].go[a](n);if(g>0)gift(g);else if(g<0)takeG(-g*PESO);S.did[k]=a;(S.seeds??=[]).push({k,a,n,at:S.trips+2+Math.floor(rnd()*2)})}
function lifeEcho(){const s=(S.seeds||[]).find(s=>S.trips>=s.at);if(!s)return null;S.seeds=S.seeds.filter(x=>x!=s);const e=EV[s.k].e[s.a],n=Math.max(1,Math.round(Math.abs(e[2](s.n))));if(e[2](s.n)>0)gift(n);else if(e[2](s.n)<0)takeG(n*PESO);if(e[3]==1)S.hag={k:.1,ok:true};if(e[3]==-1)S.hag={k:-.03,ok:false};if(e[3]==2)for(const r of roads())remember(r.to);learn(s.k=='news'||s.k=='label'?'info':'repu');return{k:s.k,w:EV[s.k].w,t:e,n,good:e[3]>0}}

/* first stop on the shortest way to a city */
function hop(to){const D={[to]:0},Q=[to];while(Q.length){Q.sort((a,b)=>D[a]-D[b]);const x=Q.shift();for(const y of roads(x)){const v=D[x]+y.days+3;if(!(y.to in D)||v<D[y.to]){D[y.to]=v;Q.push(y.to)}}}const r=roads().sort((a,b)=>D[a.to]+a.days-D[b.to]-b.days)[0];return r&&r.to}
