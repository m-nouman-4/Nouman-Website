# Nouman Farooq portfolio

A static site built with [Astro](https://astro.build). It follows the design of the Nova Persona template by Anova Flow, with freshly written code. The facts come from Nouman’s LinkedIn details, and the projects from the Figma project sheet.

## Run it

```
npm install
npm run dev       # work on it at http://localhost:4321
npm run build     # finished site goes into dist/
npm run preview   # look at the finished site
```

## Where to change things

| What | Where |
| --- | --- |
| Name, contact details, social links, home page text, services, prices, testimonials, FAQ | `src/data/site.js` |
| Projects | `src/data/collections.js` (pictures are named `<project>-card`, `-wide`, `-tall`, `-1`, `-2`...) |
| Case studies | `src/content/cases/*.md` |
| Client logos | `clients` in `src/data/site.js` (pictures are named `logo-<id>`) |
| Blog posts (hidden for now) | `src/content/blog/*.md`. To bring the blog back, set `blog: true` in `src/data/site.js` and rename `src/pages/_blog` to `src/pages/blog` |
| Pictures | `public/images` (keep the file name, or add the new size to `src/data/image-sizes.json`) |
| Video | `public/media` |
| Colours, text sizes, spacing | top of `src/styles/global.css` |
| Animation timings | `src/scripts/main.js`, and the reveal rules at the end of `global.css` |

## Publishing

Vercel builds and publishes the site from this repository on every push to `main`. The address in links, the sitemap and share pictures comes from Vercel, so adding your own domain there needs no code change.

- `draft` in `src/data/site.js` asks search engines not to list the site. Set it to `false` at launch.
- `formEndpoint` in the same file connects the forms to a form service. Until it is set, the forms ask visitors to email instead.
- Internal links go through `to()`, so the site works in a sub-folder or at its own domain.
