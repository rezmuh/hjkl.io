# hjkl.io

The site is built with [Eleventy](https://www.11ty.dev). You need Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:8080, updates as you save, shows drafts
npm run build    # writes the finished site to _site/
```

## Posts

Each post is a Markdown file in `src/blog`:

```markdown
---
title: Inkeri is on TestFlight
date: 2027-01-15
app: Inkeri
draft: true
---

The post goes here.
```

`app` must be one of the names at the top of `eleventy.config.js`, or `All apps`. Remove `draft: true` when the post is ready.

The first paragraph becomes the description in search results and link previews. Add a `description:` line at the top to write a different one. The sitemap and the feed (`/feed.xml`) update by themselves.

## App pages and screenshots

`src/inkeri.njk` is the page at `/inkeri`. It lists its screenshots at the top, with a file name, a description for screen readers and a caption. `size` is the width and height in pixels, and `wide: true` gives a picture the full width. Put the images in `src/static/shots` under those names. A missing screenshot shows as a marked box in `npm run dev` and is left out of the live site.

## Where things are

- `src/index.njk`: the home page, with the text for each app
- `src/blog/`: posts and their pictures
- `src/_includes/`: the page frame and the post layout
- `src/static/`: styles, fonts, the pixel street (`scene.js`) and the h j k l keys (`keys.js`)

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`). In the repository's settings, under Pages, the source must be "GitHub Actions".
