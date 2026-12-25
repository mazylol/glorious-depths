# glorious-depths (wiki)

## Merry Christmas Alex!

I stumbled upon your documentation page for the mod and felt like it could use a refresh. It's been a minute since I've done web development too, so this felt like a fun way to knock off some rust and make you something useful. The repo is yours and should live under your GitHub Pages site once transferred. You may just need to re-trigger the workflow (or check Pages settings) so it builds and publishes.

## Tech Stack

- [SvelteKit](https://svelte.dev/docs/kit/introduction)
- [TailwindCSS](https://tailwindcss.com/) (w/typography)
- [MDsveX](https://github.com/pngwn/mdsvex)

**Requires NodeJS 22**

Individual documentation items live under `src/lib/content/items` as markdown files. They look like this:

```md
---
title: A Sample Title
---

## an h2

- list

### an h3

more content

etc.
```

Note: the file names directly correspond to their URL. So `brand-new-item.md` becomes `https://the-alex-g.github.io/glorious-depths/brand-new-item`.

I am not sure how familiar you are with node/npm. So, just to cover the important bases: For local development run `npm install` then `npm run dev` to install dependencies and run the dev server. `npm run format` is also pretty useful.
