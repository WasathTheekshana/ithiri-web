# ithiri-web

The website for Ithiri, at ithiri.wasath.site: the product page, the Privacy Policy and the Terms of Use.

## Run it

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # what Vercel runs
```

## What's where

- `src/app/page.tsx`: the product page.
- `src/components/`: hero, the pinned phone story, Ithiri's moods, the bank SMS demo.
- `src/app/globals.css`: every style, using the app's own Midnight colours from `Theme.swift`, in light and dark.
- `content/Privacy.md`, `content/Terms.md`: copies of the files the app bundles in `Ithiri/Resources/Legal`. When a policy changes, change it in the app and copy it here, so both always say the same thing.
- `public/screens/`: real screenshots from the app's demo account, light and dark.
- `public/meadow/`: Ithiri's five moods, cut from the app's Blender clips and coloured the way the app colours her.

## Deploy on Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel, Add New Project and import it. The defaults are right for Next.js.
3. In the project's Settings, Domains, add `ithiri.wasath.site`.
4. At the DNS provider for wasath.site, add the record Vercel shows: a CNAME for `ithiri` pointing to `cname.vercel-dns.com`.

The site sends strict security headers (see `next.config.ts`) and loads nothing from other hosts.
