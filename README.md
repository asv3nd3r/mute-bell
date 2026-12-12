# The Mute Bell · Немой колокол

**[Play in English](https://asv3nd3r.github.io/mute-bell/?lang=en)** · **[Играть на русском](https://asv3nd3r.github.io/mute-bell/?lang=ru)** · [Global leaderboard](https://asv3nd3r.github.io/mute-bell/?lang=en&board=all) · [Мировые рекорды](https://asv3nd3r.github.io/mute-bell/?lang=ru&board=all)

[![The Mute Bell](docs/preview.jpg)](https://asv3nd3r.github.io/mute-bell/)

Every time the bell tolls, something stirs under the flooded floor. Watch the reflections, keep moving, and return for the glowing stakes once the bodies crumble. Survive as many waves as you can in this first-person horror game built with Three.js.

С каждым ударом колокола из-под пола затопленного храма поднимается новая волна. Следите за отражениями в воде и возвращайтесь за кольями, когда враги рассыплются. [Управление, советы и история разработки](README.ru.md) · [Как устроен рейтинг](leaderboard.md)

## Playing

Use a browser with WebGL 2 and hardware acceleration. The menu theme fades in automatically. If your browser blocks autoplay, click, tap or press a key in the menu to enable sound. The game remembers your mute and volume settings. Camera shake and motion blur can be switched off in Settings.

| Action | Input |
| --- | --- |
| Move / look | WASD / mouse or arrow keys |
| Fire once | Left click or F |
| Sprint / dash / jump | Hold Shift / right click / Space |
| Pause | Esc or P |
| Record up to one minute | V to start and stop |

On touchscreens, landscape works best. Move with the left stick, drag on the right to look around and tap the stake to fire. Push the stick all the way to sprint.

Choose **RU / EN** in the menu or Settings. A language link takes priority over your last manual choice. On first visit without a language link, Russian browsers get Russian and all other browsers get English.

## Scores

- **Personal** shows your ten best runs for each period in this browser, using local time.
- **Global** on GitHub Pages shows each player's best run for [today](https://asv3nd3r.github.io/mute-bell/?lang=en&board=daily), [this week](https://asv3nd3r.github.io/mute-bell/?lang=en&board=weekly) and [all time](https://asv3nd3r.github.io/mute-bell/?lang=en&board=all). Global periods follow UTC. Score comes first and wave breaks ties.
- Unbase receives a random browser ID when you view global results or start a run. At 25 points or more, choose a nickname and press **Post score** after defeat to share your score, wave and kills. Duration is used for validation and stays out of the public table. Your previous local runs stay on your device.

## Offline and development

Download the [standalone HTML](https://github.com/asv3nd3r/mute-bell/raw/refs/heads/main/index.html), then open it in a browser. It includes the scene, fonts, music and sound effects. Personal scores work offline.

To rebuild from source with Node.js and npm, run

```sh
npm ci
npm test
npm run build
npm start
```

Open [localhost](http://127.0.0.1:4173/). The build writes the self-contained `index.html` and the GitHub Pages site in `docs/`. Run `npm run build:site` for the latter alone. Install `cwebp` for smaller textures. The build uses the original PNGs if the encoder is unavailable.

The published game uses a dedicated Unbase project. Other domains and local builds use personal scores only. The browser client contains the public project ID and anon key. No server credentials are needed to build or play.

## Credits

Built with [Three.js](licenses/three.txt) and [Cormorant Garamond](licenses/cormorant-garamond.txt). The chapel and characters are constructed in code. ImageGen provided the menu artwork and material textures. Music and effects were generated with ElevenLabs via fal.ai and mixed in Web Audio.
