# They Make a Good Pair

A memory game in HTML5. Find the pairs of fruits.

![Screenshot of the game](docs/preview.png)

Made for the Epitech Game Jam by *Ariel Amriou* (ariel.amriou@epitech.eu) and *Sacha Lemée* (sacha.lemee@epitech.eu).

## Game Jam requirements

| Item | How the game uses it |
|---|---|
| Theme: "They make a good pair" | You find pairs of fruits. One special pair is `{` and `}`. The counter shows `{ 3 / 8 }`. |
| Special object: a fruit | The fruit is the card. You must match two equal fruits to play. |
| Challenge: use the Epitech logo | The logo is the back of every card. Its two braces `{` and `}` make a special pair that you must find. |
| Challenge: add a sports reference | At the end, you get an Olympic gold, silver or bronze medal. The medal depends on your moves. |

## How to play

1. Click a card to turn it over.
2. Click a second card.
3. If the two cards make a pair, they stay open.
4. If the two cards do not make a pair, they turn back.
5. Find the 7 fruit pairs and the `{` `}` pair to win.

| Medal | Moves |
|---|---|
| Gold | 12 or fewer |
| Silver | 13 to 18 |
| Bronze | 19 or more |

## Run the game

You need Python 3.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. Do not open `index.html` directly. The browser blocks JavaScript modules in local files.

## Publish on itch.io

Put the contents of this folder in a `.zip` file. Keep `index.html` at the root of the archive.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page layout |
| `css/style.css` | Style of the page and the cards |
| `js/config.js` | Constants: number of pairs, delay, medals, file paths |
| `js/deck.js` | Shuffle and deck creation |
| `js/game.js` | Game rules, without any display code |
| `js/score.js` | Choice of the medal |
| `js/ui.js` | Display of the board, the counters and the end screen |
| `js/main.js` | Start of the game and click handling |

## Credits

- Epitech logo: property of Epitech.
- Fruit sprites: srmp1 on itch.io. Free to use without credit.
- Medal sprites: 7Soul1 on OpenGameArt. License CC0.
