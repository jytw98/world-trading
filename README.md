# World Trading 環球商旅

A pixel-art RPG about world trade. You try to fix Granny’s old clock and end up in 1600, broke and in debt. Trade your way through seven ages, win back the clock’s seven gears, and get home in time for dinner.

像素風角色扮演遊戲：你想修好外婆的舊鐘，卻回到了 1600 年，身無分文又欠了債。在七個時代做買賣，找回七個齒輪，趕回家吃飯。

![Screenshots](docs/screenshots.png)

## Play 開始遊戲

Open `index.html` in a browser. It is one file with nothing to install, and it works offline. Progress is saved in your browser.

用瀏覽器開啟 `index.html` 即可，無須安裝，離線也能玩。進度會存在瀏覽器內。

## What's inside

| Age | Money idea |
|---|---|
| 1600 | Price gaps: buy where it is cheap, sell where it is rare |
| 800 Silk Road | Partnership, and sealed letters robbers can’t spend |
| 1346 Mongol world | Credit and a good name, while paper money slips and plague closes the roads |
| 1880 Steamships | Selling ahead by telegraph |
| 1923 and 1929 | Borrowed money, hyperinflation and the crash |
| 1973 | Exchange rates that move before you are paid |
| 2026 | Supply chains, and tariffs that change with the news |

- Each age adds a new problem you must solve to finish, and the earlier ones stay in play
- A story that joins all seven ages, with a guided first journey
- A short picture demo of each new idea at the start of every age after 1600, which can be watched again
- A hidden chapter, for players who finish all seven
- A guided first try for each new trading system, which Pepper covers if it goes wrong
- A goods page in the ledger: what each city you know sells and wants, with the last prices seen
- Six players to choose from
- Easy, Standard and Advanced levels
- English and Traditional Chinese (Hong Kong written style)
- 87 original tunes for the ages and their cities, some rearranged for the hidden chapter

Some chapters show the slave trade as people of the time lived it. The About page notes that slavery is a crime under international law today.

## Change the game

The source is in `src/`. After editing, rebuild `index.html`:

```
pip install -r requirements.txt
python3 build.py
```

| File | What it holds |
|---|---|
| `src/era1600.js`, `src/era1880.js`, `src/eras/era*.js` | Cities, goods, characters and story for each age |
| `src/engine.js`, `src/core.js`, `src/life.js` | Prices, travel, money and choices |
| `src/ages.js`, `src/agetext.js` | The trading problem of each age, and its scenes and labels |
| `src/tide.js` | Tariffs in 2026, and the hidden chapter’s economy |
| `src/talk.js` | Rewritten dialogue, applied over the era files |
| `src/plot.js` | The main story, the guided first journey and most screen words |
| `src/ui.js`, `src/page.html` | Screens and layout |
| `src/art.js`, `src/modern.js`, `src/far.js`, `src/eras/art*.js` | Pixel art |
| `src/music.js`, `src/tunes.js` | Music |

## About the facts

`docs/facts*.md` lists the claims behind five of the ages (800, 1346, 1923, 1973, 2026) as first drafted, with sources and the rows that could not be confirmed. Some lines in the game were corrected later. Prices, routes and exchange rates are simplified for play.

## Credits

Made with Claude. The font is Cubic 11; its licence is in `src/font/LICENSE.txt`.
