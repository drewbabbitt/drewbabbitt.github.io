# drewb-it.com

The website for **Drew B.-IT**, Drew Babbitt's web, automation and AI studio for small businesses in California's Central Valley.

## Pages

- `index.html`: home. Positioning, the three services, the Dickerson Law story, process, why monthly, about, FAQ.
- `work.html`: live previews of client sites (click to load) and the automation systems behind them.
- `services.html`: every plan and price for websites, marketing automation and Claude AI, plus FAQ.
- `contact.html`: email-first funnel (three free fixes, or the free 30-minute call). No backend needed.
- `404.html`: not-found page. Uses root-absolute paths because GitHub Pages serves it at any URL.
- `ahsoakdale/`, `shepherdandme/`, `aisl-claude-netsuite-connector/`, `whatnot-cards/`: client and demo folders. Leave them alone when editing the main site.

## Stack

Plain HTML, CSS and JavaScript. No build step, no framework, hosted on GitHub Pages at the `drewb-it.com` custom domain (see `CNAME`).

- `styles.css`: the whole design system (v3 "Valley Line"). Brand colors from `BRAND_KIT.md`: navy `#0F2B46`, orange `#D97132`, cream `#F2EDE3`, olive. Type is Zilla Slab and Public Sans. Light and dark mode both supported.
- `script.js`: mobile nav, footer year, the illustrated valley scene (water tower, almond rows, circuit traces) drawn into any `.scene` element, and click-to-load live previews.
- `.nojekyll`: turns off Jekyll so folders that start with a dot, like `/.well-known/`, get published. Needed for the Apple app-site-association file the Plaid hookup will add.

Other repos in the account (for example `dickerson-law-site`, `crayon-crate-demo`) publish as project pages under this domain, such as `drewb-it.com/dickerson-law-site/`.

## Editing

- Prices live in `services.html`. The three "from" prices are repeated on the home page service rows.
- To add a portfolio piece, copy one `<article class="work">` block in `work.html`.
- The contact email is `drewbabbitt@icloud.com` on every page (drew@drewb-it.com was retired, Dec 2026: no mailbox behind it).
- Style rule: no em dashes or en dashes anywhere in copy, code or comments.
