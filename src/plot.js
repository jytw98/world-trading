/* ---------- The story that joins the seven ages, and the guided first journey ---------- */
const ORDER=[1600,1346,800,1880,1923,1973,2026];
const GRAN=s=>({n:['Granny','外婆'],p:{s,h:'#d8d4dc',hs:'bun',c:'#7a5a9a',c2:'#f0e0c0',f:1}});
/* Granny’s sentence: every gear lets you hear a little more of it */
const CALL=[['“Come down…”','「快下來……」'],['“…dinner’s ready…”','「……開飯啦……」'],['“…I made your favourite…”','「……有你最愛吃的菜……」'],['“…wash your hands first…”','「……先去洗手……」'],['“…and set the table for three…”','「……擺三副碗筷……」'],['“…and leave the window open…”','「……窗不要關……」'],['“…Pepper always comes in that way.”','「……胡椒都是從那裏飛進來的。」']];
const BACK=[['One gear, one minute at home. It’s over already.','一個齒輪，換來在家一分鐘。已經過去了。'],['Two minutes. I could smell the soup.','兩分鐘。我聞到湯的香味了。'],['Three minutes. I got as far as the stairs.','三分鐘。我剛走到樓梯口。'],['Four minutes. I washed one hand.','四分鐘。我只來得及洗一隻手。'],['Five. Table for three? But it’s only the two of us.','五分鐘。三副碗筷？家裏明明只有我們兩個人。'],['Six. Why the window? It’s raining.','六分鐘。外面下着雨，為甚麼要開窗？'],['Wait. How does she know your name?','等一下，她怎麼會知道你的名字？']];
/* Beatrix lets something slip each time a debt is paid */
const SLIPS={1600:['Only one traveller ever paid me faster. She had your eyes. And that parrot.','只有一個旅人還得比你快。她的眼睛很像你，還帶着那隻鸚鵡。'],1346:['A girl once owed me for a camel. She paid me back in soup. Best soup I ever had.','從前有個女孩弄丟了我的駱駝，用一鍋湯來抵債。那是我喝過最好喝的湯。'],800:['You count under your breath, just like her. No, nobody you know. Yet.','你算賬時會低聲唸數字，跟她一模一樣。誰？你還未認識她。'],1880:['We hold another account in your family’s name. Closed. Paid in full.','本公司還有一個戶口，跟你同姓，早已結清。'],1923:['The last lady with that ledger left a note: “Be nice to the next one.”','上一位帶着這本賬簿來的女士留了張字條：「請善待下一位。」'],1973:['She was here last week. Young, in a hurry, a parrot under her coat.','她上星期才來過。很年輕，走得很急，大衣裏藏着一隻鸚鵡。'],2026:['Nothing owed. Your grandmother says hello. Oh! Was that a secret?','全部結清。你外婆託我問候你。咦，這是秘密嗎？']};
/* the ending: the player finds the photo alone, then Granny comes up the stairs */
const FIN1=[['pip','happy',['Seven gears. Listen! It’s ticking.','七個齒輪都齊了。聽，鐘在走！']],['me','happy',['I’m home. Really home, this time.','我回來了。這次是真的回來了。']]];
const FIN2=[['me','happy',['It’s Granny! She’s so young! And that’s you, Pepper!','是外婆！她很年輕！胡椒，這隻是你！']],['me','ok',['The Clockmaker’s here too. They were all friends.','鐘錶匠也在。原來他們都是朋友。']],['me','sad',['Wait. Dona Beatriz is holding… my vase?!','等等，碧翠絲夫人手上拿着的……是我打破的花瓶？！']]];
const FIN3=[['gran','sly',['It was never Ming, dear.','傻孩子，那從來都不是明朝的。']],['me','sad',['Granny! You went too?!','外婆！你也去過？！']],['gran','happy',['Seven minutes. Not bad. It took me nine.','七分鐘，還算不錯。當年我用了九分鐘。']],['pip','ok',['Squawk. You got old.','嘎，你老了。']],['gran','sly',['And you got fat. Three bowls tonight. Come along, both of you.','你也胖了。今晚擺了三副碗筷，都下來吃飯吧。']],['me','ok',['What about the ledger?','那麼，這本賬簿呢？']],['gran','ok',['Write down who made things, and who carried them. Then tear some pages out. The next one has to earn it.','寫下東西是誰造的，又是誰運來的。然後撕掉幾頁，讓下一個人自己去找。']],['pip','happy',['And loosen that gear again!','還有，把那個齒輪再扭鬆一點！']]];
const U4={
sub:['Seven gears. Seven centuries. Dinner is in seven minutes.','七個齒輪，散落在七個時代。還有七分鐘就開飯。'],
lookf:['The frame on the wall has moved','牆上的相架好像動了一下'],a_fr3:['It turns now. There’s a photo on the other side.','這次可以翻過來了。另一面有張照片。'],
g_turn:['Turn the gear','轉動齒輪'],g_t0:['A little gear sticks out at the back.','背面有個小齒輪凸了出來。'],g_t1:['It’s stiff. Try again.','很緊，再試一次。'],g_t2:['It moved! …Backwards?','動了！……怎麼會倒着走？'],
w_1:['This isn’t the attic.','這裏不是閣樓。'],w_bar:['Ask someone where you are','找個人問問這是甚麼地方'],w_2:['Excuse me, where am I?','請問，這裏是甚麼地方？'],w_3:['Where? {c}, of course!','甚麼地方？當然是{c}！'],w_2b:['And… what year is it?','那麼……今年是哪一年？'],w_4:['{y}. Did you hit your head?','{y} 年呀。你是不是撞到頭了？'],w_4b:['{y}?!','{y} 年？！'],w_5:['The parrot is talking to me.','鸚鵡在跟我說話。'],
goh:['Go','前往'],lookr:['Look around the attic ({n}/3)','在閣樓四處看看（{n}/3）'],lookc:['Take a look at the clock','去看看那個鐘'],mirok:['That’s me','這就是我'],
n1:['It was an ordinary evening. Raining, again.','那是一個平平無奇的晚上，外面又下着雨。'],n2:['Granny was cooking. I was bored, so I climbed up to her attic.','外婆在煮飯，我悶得發慌，便爬上她的閣樓。'],n3:['She had always told me not to.','她一直叫我不要上去。'],nsec:['And that was how I found Granny’s secret.','就這樣，我發現了外婆的秘密。'],
a_mir:['An old mirror. Let me wipe off the dust…','一面舊鏡子。先抹掉灰塵看看……'],a_fr1:['A picture frame, turned to face the wall. It won’t move.','一個相架，面向着牆，怎樣也翻不過來。'],a_fr2:['There’s a note on the back: “Not yet.”','背面貼着一張字條：「未到時候。」'],a_ph:['Lisbon, 1600<br>Good friends, bad parrot','里斯本，1600 年<br>好朋友，壞鸚鵡'],a_dc:['Granny’s desk clock. There’s a compass in the base.','外婆的座枱鐘，底座還有一個指南針。'],inattic:['Granny’s attic','外婆的閣樓'],
a_led:['A trade ledger! Silk, pepper and silver, sold all over the world.','一本賬簿。絲綢、胡椒、白銀……記着世界各地的價錢。'],a_led2:['Half the pages are torn out. What was she up to?','有一半的頁數被撕掉了。她到底做過甚麼？'],a_clk:['…What clock?','……甚麼鐘？'],a_no:['Better not','還是不要'],a_hm:['It’s getting warmer. Just a little pull…','愈來愈熱了。輕輕拔一下，應該沒事吧……'],
g_easy:['Never. Go easy on me','沒有，請多多指教'],play:['Start the story','開始故事'],chaps:['All chapters','所有篇章'],nextc:['Next chapter','下一章'],backt:['Back','返回'],fin:['Watch the ending again','重溫結局'],
o1:['Dinner in seven minutes! You’re not touching my clock, are you?','還有七分鐘開飯！你沒有碰我的鐘吧？'],o2:['Open the old chest','打開舊木箱'],o3:['An old trade ledger. Half the pages are torn out.','一本舊賬簿，有一半的頁數被撕掉了。'],o4:['It isn’t moving. It stopped at seven minutes to seven. Maybe I can fix it.','鐘停了，停在差七分鐘到七點。也許我可以修好它。'],o5:['Pull the coin out','把錢幣拔出來'],o6:['SQUAWK! She left you alone for ONE evening!','嘎！才讓你自己待了一個晚上！'],
v1:['Watch out! You backed right into my vase!','小心！你把我的花瓶撞破了！'],v2:['Sorry! …Was it expensive?','對不起！……很貴嗎？'],v3:['It was Ming. That will be {d}.','是明朝的。承惠 {d}。'],
g_who:['I’m Pepper. I can get you home, but it costs money. Ever traded before?','我叫胡椒。我可以幫你回家，不過要花錢。你做過買賣嗎？'],g_yes:['A little. Remind me','略懂一點，教教我'],g_no:['Plenty. I don’t need help','經驗豐富，不用教'],
g_loan:['No money either? Here’s {n}. Pay me back {t}. I always find people.','身無分文？借你 {n}，連花瓶共欠 {t}。我總找得到人。'],
g0:['{g} is cheap here, and {c} hasn’t any. Fill your bag at the market!','這裏的{g}很便宜，{c}卻買不到。快到市場入貨！'],
g1:['Good. Now find the captain. Next stop: {c}!','很好，現在去找船長，出發往{c}！'],
p1:['Seven gears flew out of that clock, into seven centuries. We fell in after them.','那個鐘飛出了七個齒輪，掉進七個時代，連我們也一起掉了下來。'],p2:['One gear is here. The Clockmaker has it. He’ll trade it for his {p} lost pages and {f}.','其中一個就在這個時代，在鐘錶匠手上。帶齊 {p} 份{w}和 {f}，就可以跟他交換。'],p3:['And then I’m home?','然後我就可以回家？'],p4:['For one minute. Every gear buys one. Get all seven, and you won’t miss dinner.','可以回去一分鐘。每個齒輪換一分鐘，集齊七個，就趕得及吃飯。'],
g2:['Look how much they pay for {g} here. Sell it all!','看，這裏的{g}多值錢！全部賣掉！'],
g3:['Buy where there’s plenty, sell where there’s none. That gap is your wage.','在多的地方買，到缺的地方賣。中間的差價，就是你賺的錢。'],g3b:['Now ask {k}. They keep old paper.','去問問{k}，聽說他們家裏藏着舊紙。'],
g4:['Empty your pockets! What came through time with you?','翻翻口袋！有甚麼跟你一起穿越過來？'],g5:['Now you’re a merchant. Buy something, and pick your own road.','你現在是商人了。買些貨，自己選一條路吧！'],
rob:['Bandits! No time to run. They took {n} {g}!','是強盜！來不及逃了，被搶走 {n} 份{g}！'],robc:['Bandits! They took some of your money!','是強盜！搶走了你一些錢！'],rob2:['If only someone had promised to share the loss…','如果有人肯跟我們分擔損失就好了……'],
i1:['Robbed? And no insurance? Oh dear.','被搶了？沒有買保險？唉。'],i2:['Pay me a little before each trip. If your goods are lost, I pay back nine tenths.','每次出發前付我一點錢。貨物有損失，我賠你九成。'],i3:['Your next trip is on me. Look for the shield.','下一程我請客，免保費。留意那個盾牌按鈕。'],
i4:['Insurance costs a little every time, so one bad day can’t ruin you.','每次付一點點，倒霉的時候就不會一無所有。'],
m1:['Your free months are over, darling. Now the debt grows {r}% a month. The sooner you pay, the less it costs.','免息期過了，親愛的。從現在起，欠款每月增加 {r}%，愈早還愈便宜。'],m1e:['No interest for you. Just don’t forget me.','不收你利息，只是別忘了我。'],m2:['Every city has its own coins. I change them for you as we go. Tap Money to see them.','每個城市用的錢都不同，我會替你兌換好。想看看，就按「錢財」。'],
n4:['Two new tricks: haggle at the market, and visit the inn for work, news or a bigger bag.','教你兩招：到市場可以議價；到客棧可以打工、打聽消息，或者換個大行囊。'],n5:['People will ask you to carry things now. Look for the scroll.','開始有人託你送貨了，留意卷軸圖案。'],
nw:['NEW','新'],lockd:['First: {x}','先做這件事：{x}'],
nx_g0:['Buy {g} at the market','到市場買{g}'],nx_g1:['Set off for {c}','出發往{c}'],nx_g2:['Sell your {g}','賣掉{g}'],nx_g3:['Ask {k} about the page','向{k}打聽賬簿殘頁'],
moneyb:['Money','錢財'],innb:['Inn','客棧'],orderb:['Request','委託'],back:['Back','返回'],cont4:['Continue','繼續'],hagb:['Haggle','議價'],
paid1:['You paid {n} each','買入價每份 {n}'],prof:['Profit {n} each','每份賺 {n}'],lossn:['Lose {n} each','每份蝕 {n}'],sellat:['{c} pays about {n}','{c}約可賣 {n}'],wantat:['Wanted in {c}','{c}需要這種貨'],
cheaph:['Cheap here','這裏便宜'],dearh:['Dear here','這裏很貴'],okh:['Normal price','價錢一般'],inlocal:['That’s {n} here','折合當地 {n}'],keepf:['Keep some for the fare!','記得留下路費！'],comp:['{g}: prices you know','{g}：已知價錢'],
picks:['Tap something to buy or sell','點選貨品，便可買賣'],pickc:['Tap a white dot to choose a city','點按白點，選擇目的地'],
insw:['Insured','已投保'],insn:['Not insured','未投保'],insf:['free','免費'],
owe2:['You owe {n}','尚欠 {n}'],rate2:['Grows {r}% a month','每月增加 {r}%'],dueleft:['Pay within {n} days','須在 {n} 天內還清'],duepast:['Overdue','已經逾期'],
autoon:['Pepper changes your coins','由胡椒代為兌換'],autooff:['Change coins myself','我自己兌換'],autot:['Prices are shown in {c} everywhere.','所有價錢一律以{c}顯示。'],
tabj:['Journey','旅程'],tabi:['Tips','小貼士'],tabw:['World','世界'],tabs:['Settings','設定'],
trl:['Last trip: {n}. ','上一程：{n}。'],road:['On the road…','旅途中……'],
qgive0:['Take {n} {g} to {c}? No hurry. I pay {m}.','可以幫我把 {n} 份{g}送到{c}嗎？不用趕，酬勞是 {m}。'],qlog0:['Bring {n} {g} to {c}','把 {n} 份{g}送到{c}'],
gear:['Gear {n} of 7','齒輪 {n} / 7'],gearn:['Home, for {n} minutes.','可以回家 {n} 分鐘。'],gearn1:['Home, for one minute.','可以回家一分鐘。'],
fend:['The end. Dinner’s getting cold.','全劇終。菜要涼了。'],fend2:['Seven ages, one ledger. Thank you for playing.','七個時代，一本賬簿。多謝你一路同行。'],
gls:['Clock','鐘錶匠'],wireb:['Wire','電報']};
