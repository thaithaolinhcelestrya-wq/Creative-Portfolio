# Thái Thảo Linh — Portfolio

A sunny, hand-drawn neighborhood you walk around. Creative by instinct, technical by practice.

- **`index.html` — The neighborhood.** A top-down illustrated map. Each house is a section of the portfolio.
- **`about.html` — The Bookshop.** Scroll to walk down a bookshop aisle. The near shelf (dark, blurred) and the far shelf (sunlit) move at different speeds, so it feels like moving between them. The camera stops at each glowing book, which comes off the shelf and opens to a chapter about me.
- **`work.html?d=projects | branding | lens`** — A small map for each area of work. Tap a building to open the project.

Plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Editing content

**All the text is in [`js/content.js`](js/content.js).** That includes names, links, the bookshop chapters, every project, and which house goes where.

- **Add project images:** put them in `assets/work/` using the file names given in `image:` (for example `assets/work/du-huy.jpg`). If an image is missing, the project card just leaves it out.
- **Add your software tools:** fill in `tools: [...]` near the top of `content.js`. They then show up in the Toolkit book.
- **Add a project:** copy one of the objects in a district's `spots` array. Each district has room for up to 6 buildings.
- **Colors** live in `css/base.css` (`--butter`, `--brown`, `--green`, `--tiffany`, …).

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
npx serve .
```

## Publish with GitHub Pages

Go to **Settings → Pages → Build and deployment**, set **Source** to *Deploy from a branch*, pick **Branch** `main` and folder `/ (root)`, then click **Save**.
The site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Structure

```
index.html      neighborhood map (home)
about.html      the bookshop (about me)
work.html       work districts
css/            base tokens, map, shop, work styles
js/content.js   ← all text
js/scene.js     SVG drawing kit: houses, trees, roads, birds, wires
js/map.js       home map
js/shop.js      bookshop scroll + book animation
js/work.js      district maps + project cards
assets/         favicon, work images
```

## Music credits

Each record in the Record Room plays a track by Kevin MacLeod (incompetech.com),
licensed under Creative Commons: By Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/).

| Record | Track |
| --- | --- |
| Du Huy | Devonshire Waltz Moderato |
| Ngõ | Crossing the Divide |
| Ngăn Bàn | Starting Out Waltz Allegretto |
| Aluisio | Crinoline Dreams |
| Ceibonk | Poppers and Prosecco |
| Personal | Valse Gymnopedie |
| TikTok | Reunited |

To change a track, replace `assets/music/<record-id>.mp3` and update the `MUSIC` map in `js/records.js`.
TikTok profile photo and post covers live in `assets/tiktok/`; the posts list is in `js/content.js` (spot `tiktok`).