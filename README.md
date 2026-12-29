# 4coders.com.br

Institutional website for 4coders — Software Studio.

## Pages (December 2026 update)

- `index.html` — home: strategic vision (LEVE "record behind the chat", "elevar a barra
  da boa vontade", honest truth badges `existe` / `em teste` / `ideia`), LEVE, Little
  Trader NATAL2026, Mel and her family, common functional architecture, MCP & AI
  (`leve.ink/mcp` with OAuth 2.1 and ECDSA signatures, plus `clojure-mcp` in
  development), agent engineering method (`Pequena Aliança`, Excellence Duque,
  local `bb check` gate), December 2026 delivery timeline, and the two headline
  offers in Contact: **apps on LEVE** (existing or custom, including data-only EDN
  apps) and **dedicated Little Trader instances**.
- `products.html` — **Apps na LEVE**: the platform's app contract, Migration Map
  (`:migration`), Real-estate Brokerage (`:real-estate`) with its polite Collection
  and vision Mel, personal owner apps (Finanças, Imóveis, Compras, Cuidado/Care),
  data-only EDN apps (`described` + `hosting` + `./leve` Babashka CLI), chatbots,
  the honest public catalogue and a lineage note explaining what happened to the
  old five `-zck` products.
- `trader.html` — **Little Trader NATAL2026**: the three Deribit desks (BTC options in
  BTC, BTC/ETH options in USDC, USDC perpetual scalping), automation and safety
  rules, honest backtest/OCO limits, Mel in the desk (read tools and suggestion
  cards), MCP in development vs. no public trading MCP endpoint, architecture and
  the dedicated-instance model (setup, SSH-only access, credentials and what is
  roadmap/scoped).
- `mel.html` — **Mel**: posture ("Mel proposes, the person applies" and its single
  declared exception), where she works and where she is deliberately absent, LLM
  providers (Anthropic, OpenAI-compatible, Ollama local, CLI bridge, `:local`
  deterministic mode), model selection in Index, context/memory/privacy
  engineering, visual family (262 WebP portraits), tours and walkthrough videos.
- Legacy files kept unlinked for historical reference: `trader-v0.01.html`,
  `css/trader.css`, `css/trader-v0.01.css`, `js/trader-docs*.js` and `docs/*.md`
  (Wave 3 documentation from the retired `little-trader` repository era — Clara
  Rules, Pulsar, Cherry, Renko bricks — superseded by the current pages above).
  `img/products/` holds the October 31, 2026 screenshots of the then-standalone
  prototypes.

## Screenshots and portraits

- `img/showcase/` — captured on 2026-12-28: LEVE public pages from production
  (`https://leve.you/`, `/leve/apps`, `/leve/mel` — no personal data, public pages
  without cookies) and Little Trader NATAL2026 screens from a local `bb rehearse`
  instance (in-memory database, pretend venue, no exchange keys, invented data
  only). Interior desk screenshots explicitly state they come from rehearsal.
- `img/mel/` — Mel family portraits (`mel-bandana`, `mel-smile`, `mel-neutral` and
  the four puppies Molly, Manchinha, Marrento, Pretinha) taken from the catalogue
  shipped by LEVE (`bases/leve-web/.../images/mel-family`).

## Stack

- Pure HTML/CSS/JS (static site), styles in `css/style.css`, `css/products.css`
  and `css/site-2026.css`.
- Bilingual PT/EN with client-side toggle (`data-pt` / `data-en` attributes on
  leaf text elements — never put child tags inside a `data-pt` element, because
  `js/main.js` replaces `textContent`).
- Lightbox on `.shot` figures via `js/products.js`.
- Hosted on DigitalOcean App Platform (app `starfish-app`, static site component
  serving the repo root; DNS on DigitalOcean for `4coders.com.br`, pointing to the
  App Platform domain `starfish-app-cn7rv.ondigitalocean.app`).

## Deploy

Auto-deploys from `main` branch via DigitalOcean App Platform. Push to `main`
is the deploy; production URL is `https://4coders.com.br`.

## Development

Open `index.html` in a browser, or use any static file server:
```
npx serve .
```
