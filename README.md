# World Trading 環球商旅

A pixel-art RPG about world trade. You fall into the past, broke and in debt, and have to earn your own fare home as a merchant.

像素風角色扮演遊戲：你流落過去，身無分文又欠了債，要靠做買賣賺路費回家。

![Screenshots](docs/screenshots.png)

## Play 開始遊戲

Open `index.html` in a browser. It is one file with nothing to install, and it works offline. Progress is saved in your browser.

用瀏覽器開啟 `index.html` 即可，無須安裝，離線也能玩。進度會存在瀏覽器內。

## What's inside

| Age | Money idea |
|---|---|
| 800 Silk Road | Letters of credit |
| 1346 Mongol world | Paper money, and plague on the trade routes |
| 1600 | Silver, debt and distance |
| 1880 Steamships | Telegraph, gold and speed |
| 1923 and 1929 | Hyperinflation and the crash |
| 1973 | Oil shock and floating currencies |
| 2026 | Supply chains, cheap or fair |

- Easy, Standard and Advanced levels
- English and Traditional Chinese (Hong Kong written style)
- 85 original tunes, one for each age and city

The game includes the history of slavery, with a note that it is banned today.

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
| `src/ui.js`, `src/page.html` | Screens and layout |
| `src/art.js`, `src/eras/art*.js` | Pixel art |
| `src/music.js`, `src/tunes.js` | Music |

## About the facts

`docs/facts*.md` lists the claims behind five of the ages (800, 1346, 1923, 1973, 2026) as first drafted, with sources and the rows that could not be confirmed. Some lines in the game were corrected later. Prices, routes and exchange rates are simplified for play.

## Credits

Made with Claude. The font is Cubic 11; its licence is in `src/font/LICENSE.txt`.
