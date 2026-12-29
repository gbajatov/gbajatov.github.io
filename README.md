# gbajatov.github.io

Personal site, portfolio and blog of Goce Bajatov, built with [Astro](https://astro.build), Tailwind CSS v4 and shadcn/ui (zinc theme, Geist fonts, light and dark mode).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to ./dist
```

## Content

- CV content (about, experience, certifications, projects) and experiments: `src/data/profile.ts`
- Blog posts: Markdown files in `src/content/blog/` (front matter: `title`, `description`, `pubDate`, optional `tags`, `draft`). RSS is at `/rss.xml`.

## Deploy

`.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages` on every push to `master`.
In **Settings → Pages**, set **Source** to **GitHub Actions**.
