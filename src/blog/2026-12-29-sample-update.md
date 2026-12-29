---
title: Sample update
date: 2026-12-29
app: Hulahoop
draft: true
---

This page shows how an app update looks. It is a draft, so it never appears on the live site.

## Adding a post

1. Add a Markdown file to `src/blog`, such as `2027-01-15-inkeri-testflight.md`. The date at the front is left out of the address.
2. Start it with a title, a date and the app it's about: Hulahoop, Minus or Inkeri.
3. Write the post below that. The home page list updates by itself.

Add `draft: true` at the top while you're still writing. Drafts show up on your machine and are left out of the finished site.

## Pictures and code

Put pictures next to the post in `src/blog` and link them by file name. Code blocks scroll sideways when a line is too long for the screen.

```
nix run github:theskilllab/hulahoop
```
