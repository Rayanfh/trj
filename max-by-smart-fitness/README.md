# MAX by Smart Fitness

A bilingual website for the three MAX clubs in Jeddah. Arabic is the main page (`index.html`) and English is `en.html`. The finished site is the `site/` folder: plain files with no server code, so any web host can serve it.

## Change something

Almost everything you would want to edit is in `src/content.mjs`: prices, offers, clubs, addresses, classes, questions and every line of text in both languages. After an edit:

```bash
npm install
```

```bash
npm run build
```

**When an offer ends**, set `active: false` for it under `OFFERS`. The regular price then shows everywhere: the weight stack, the price panel, the table and the phone bar.

**To see whether prices have moved**, run the checker. It reads the official membership page of each club and lists every difference. Then update the date in the two `checked` lines.

```bash
npm run check-prices
```

`npm test` checks the price sums, both languages and the checker itself.

## Preview

```bash
python3 -m http.server 8000 --directory site
```

`node build.mjs --inline some-folder` also writes `max-preview.html`, the whole site in one file that opens with a double click.

## Before it goes live

- **Permission:** the MAX name and logo belong to Smart Fitness. The logo here was redrawn from the club's own artwork.
- **Opening hours:** the official site does not publish them for MAX, so the page asks people to call. Add them to `FAQ` when you have them.
- **Freeze limits:** the day counts in the first question come from a reply on the club's X account from December 2024. Confirm them with the club.
- **Pictures:** they are 3D illustrations, and the footer says so. Real photos can replace the files in `site/assets/img/` under the same names.
- **Address:** put the final domain in front of the `og:image` and `hreflang` links in `src/template.mjs`, because sharing previews and search engines need full addresses.

The join and free trial buttons open the official smartfitness.com.sa pages. This site takes no payments and stores nothing about visitors.

## How it is put together

| Folder | What it holds |
| --- | --- |
| `src/` | Content, page template, styles and script |
| `site/` | The built site, ready to upload |
| `scripts/` | Price checker and tests |
| `art/` | Blender scenes behind the hero animation and every picture |

Fonts are Kufam and Readex Pro, both under the SIL Open Font License, served from `site/assets/fonts/`.
