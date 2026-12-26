# Fully Booked

A New Year browser game by [Altegio](https://alteg.io). It is 31 December, the stylists work on their own,
and you run the front desk: fill every slot from calls, WhatsApp, Instagram and walk-ins.
Collect three automations and the place runs itself.

One or two players, on a computer or a phone.

© 2026 Altegio. All rights reserved. The code is public but not open source, see [LICENSE](LICENSE).

## What is inside

Plain static files with no build step and no server.

| File | What it is |
|---|---|
| `site/index.html` | markup and styles |
| `site/game.js` | the rules, with no page and no 3D, so they also run in Node |
| `site/view.js` | the 3D scene, interface, sound and controls |
| `site/three.min.js` | three.js r159 |
| `site/fonts/` | Bagel Fat One and Gabarito |
| `tools/embed.mjs` | prints the block that puts the game on a web page |

The game collects no personal data and asks for nothing outside its own files.

## Run and test

```bash
python3 -m http.server 8091 -d site   # http://127.0.0.1:8091
node --test tests/*.test.js           # rules and balance
node tests/sim.js                     # the full balance table
python3 tests/touch.py                # phone layouts and touches, needs playwright and the running game
python3 tests/play.py                 # an automatic shift, same needs
```
