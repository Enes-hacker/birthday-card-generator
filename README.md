# Birthday Card Generator

A dark, neon birthday card maker with eight environments. It's static HTML, CSS and JS with no build step and no backend.

| Page | File | What it does |
|---|---|---|
| **Create Card** | `index.html` | Enter a name, pick an environment and design, then generate the card. The preview updates as you type. |
| **View Shared Card** | `card.html` | Opens a card from its share URL with an intro sequence for each theme, confetti and music, plus share and download buttons. |

The card always reads **"Happy Birthday, {name}!"**.

## Environments
| Environment | Look | Intro |
|---|---|---|
| GTA VI | Pink supercars, Ocean Drive neon, synthwave sun and grid | Phone text |
| Matrix | Custom-rendered code scenes (red/blue pills, glyph cake, code tunnel); the name decodes letter by letter | Terminal |
| 1950s Panavision | Real 1950s chrome postcards, a 2.39:1 letterbox, film grain | Film-leader countdown |
| Fight Club | A pink soap bar with **the name pressed into it**, a swinging bare bulb, "Rule #1" | Soap drop and typed rules |
| Block World | Voxel pixel-art worlds (plains, a cake block, a diamond cave) with yellow splash text | Loading-terrain screen |
| Brick Build | Studded toy-brick scenes (brick cake, brick city), bold plastic lettering | Bricks snap together |
| Neon Party | Neon signs, candles, confetti | Gift unwrap |
| Cyber 2099 | Rainy megacity, chromatic glitch | Decrypt bar |

Each environment's look is a fan-made tribute. None of the images or logos come from the games, films or brands.

## Image sources
- `assets/matrix`, `assets/blocks`, `assets/bricks`: original scenes drawn procedurally for this app.
- 1950s postcards: public domain, from [Wikimedia Commons](https://commons.wikimedia.org/) (Tichnor Brothers collection, Boston Public Library, and others).
- Everything else: free photos from [Unsplash](https://unsplash.com/license).

## Share URLs
`card.html?t=<theme>&d=<design>&n=<name>[&f=<from>&a=<age>&m=<message>]`

All input is sanitized and length-limited, and it's rendered with `textContent` only.

## Run locally
```powershell
python -m http.server 5178
```
Then open http://127.0.0.1:5178/ (ES modules don't load from `file://`).
