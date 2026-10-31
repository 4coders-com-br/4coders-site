# 4coders.com.br

Institutional website for 4coders — Software Studio.

## Pages
- `index.html` — home: about, stack, the five little-repo products, bootcamp, contact.
- `products.html` — one section per product (Little Trader, Hauzck, Flyzck,
  Finzck, Relozck) in a problem-first tone: what happens without it, common
  problems, what you avoid, what it does today, what it does not yet do, plus
  real screenshots and a "Pronounced …" chip with a speak button (browser
  speech synthesis, no audio files). Ends with the shared platform.
- `trader.html` — Little Trader architecture page + docs viewer (`docs/*.md`).

## Screenshots
`img/products/*.png|jpg` were captured on 2026-10-31 from the little-repo
products running locally (Chrome at 1440×900, saved at 2× and downscaled to
1440 px). Finzck and the non-trader products ran on in-memory databases with
seeded or research data; Hauzck shows its seven fixture listings. Regenerate
by running each product (`bb dev`, `bb hauzck`, `bb flyzck`, `bb finzck`,
`bb relozck`) and re-shooting the same screens.

## Stack
- Pure HTML/CSS/JS (static site)
- Bilingual PT/EN with client-side toggle (`data-pt` / `data-en` attributes)
- Hosted on DigitalOcean App Platform (app `starfish-app`, static site
  component serving the repo root; DNS on DigitalOcean, domain at registro.br)

## Deploy
Auto-deploys from `main` branch via DigitalOcean App Platform. Push to `main`
is the deploy; check with `doctl apps list-deployments <app-id>`.

## Development
Open `index.html` in a browser, or use any static file server:
```
npx serve .
```
