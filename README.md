# psboot.dev

The pages of <https://psboot.dev> (`site/`) and the Cloudflare Worker that serves them (`worker.js`):

| Address | A browser | curl, the PS5's payload manager |
|---|---|---|
| `/` | `site/index.html` | the same |
| `/ps5` | `site/ps5.html` | <https://platforms.psboot.dev/ps5/payloads.json> |
| `/asahi` | `site/asahi.html` | <https://platforms.psboot.dev/asahi/install.sh> |
| `/try` | psboot in a browser (`site/_redirects`) | the same |

What platforms.psboot.dev serves is built in [platforms](https://github.com/psboot-dev/platforms).

On this machine: `npm ci && npx wrangler dev --local-protocol https`. Cloudflare deploys each push to main.

`index.html` and `404.html` at the top are this repository's GitHub Pages: psboot-dev.github.io leads to psboot.dev.

Apache-2.0. `site/psboot-log.woff2` is Terminus Font Bold under another name (SIL OFL 1.1); the logo's Tux is Larry
Ewing's, drawn in vector by Garrett LeSage.
