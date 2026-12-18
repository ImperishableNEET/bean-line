# Bean Line

**[Play in your browser](https://imperishableneet.github.io/bean-line/)** · [Watch a 22-second silent playthrough](https://imperishableneet.github.io/bean-line/playthrough.html) · [Download MP4](https://raw.githubusercontent.com/ImperishableNEET/bean-line/main/media/playthrough.mp4)

![Bean Line title screen](media/cover.jpg)

Western Front, 1916. Four unexploded shells are sitting in a British trench full of baked beans. The trench should not be full of baked beans.

Shoot the striped shells, wade to the field telephone and call HQ. The rat has no bearing on your orders.

## Controls

Use a desktop browser with WebGL. Click to start. For offline play, save [index.html](https://raw.githubusercontent.com/ImperishableNEET/bean-line/main/index.html) and open it locally.

| Action | Input |
| --- | --- |
| Wade / hurry | WASD / hold Shift |
| Look | Mouse or arrow keys |
| Fire / aim | Left click or Space / hold right click |
| Reload | R |
| Call HQ | E |
| Mute / pause | M / Esc |

![Looking down the sights at a striped shell](media/aim.jpg)
![A shell erupts into a shower of beans](media/burst.jpg)

## Roadmap

Ideas for future orders, subject to the availability of dry equipment.

- **Unexpected Conditions** — Clear a bean jam from the rifle and try to bail out the trench with a helmet.
- **No Man's Land** — Defend the line, then cross flooded shell craters under fire.
- **The Somme** — Rescue a tank crew. Open the hatch from a safe distance.
- **The Source** — Follow the flood underground. Leave the beans unexplained.

## Build

Run `npm ci` and `npm run build` with Node.js installed. The build bundles game.js, page.html and Three.js into index.html. The MP4 is an automated run through the game.

By ImperishableNEET with OpenAI Codex. Inspired by [Things Filled With Beans That Shouldn't Be](https://knowyourmeme.com/memes/things-filled-with-beans-that-shouldnt-be).

[MIT license](LICENSE). The bundled Three.js library retains its own MIT notice.
