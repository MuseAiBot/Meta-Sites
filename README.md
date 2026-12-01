<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:7c5cfc,100:f472b6&height=180&section=header&text=Meta-Sites&fontSize=42&fontColor=ffffff&animation=fadeIn" alt="Meta-Sites banner" />
# Meta-Sites
> Meta Sites - a static HTML guide and website that makes the edit, upload, and publish handoff easy to understand, test, and repeat.
![Muse AI](https://img.shields.io/badge/Muse%20AI-7c5cfc?style=for-the-badge)
![museai](https://img.shields.io/badge/museai-7c5cfc?style=flat-square)
![FedPromptly](https://img.shields.io/badge/FedPromptly-fedpromptly.com-ff7a59?style=flat-square)
</div>

---

![MuseAiBot header](docs/header.png)

<p align="center">
  <img src="assets/brand/signal-mark.svg" alt="Meta Sites signal mark" width="72">
</p>

# Meta Sites

**A static HTML guide and website that makes the edit → upload → publish handoff easy to understand, test, and repeat.**

## Why this exists

A page can look updated in an editor and still show old copy after refresh if the change never made it into the file the host serves. That gap is frustrating for anyone updating a small site across an editor, GitHub, and a publishing host.

Meta Sites makes the chain visible: Muse edits the supplied HTML, Git-FED uploads it, and GitHub Pages serves that published file. It is intentionally a static-file project—not a database-backed editor or a web app with a build pipeline—so visitors can inspect the pages and follow the handoff directly.

## See it work

**Live demo:** Not available yet. This repository has not been published, and it contains no configured public demo URL or deployment workflow. GitHub Pages can be enabled from the repository settings; the Cloudflare Worker is a template with a placeholder origin, not a deployed service.

Here is a 30-second capture of the actual site running locally—not a product mockup:

![A real-browser walkthrough of the Meta Sites homepage, gallery, support age screen, and private-community page](assets/demo/meta-sites-tour.gif)

### Run the site locally

From the repository root, start Python's built-in static server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). No package install or build step is needed. Try the [main page](index.html), the [setup checklist](examples/setup-checklist.html), or the [static-page example](examples/reddit-page.html).

## Screenshots

These are screenshots captured from the real local HTML pages.

| Homepage | Original promo gallery |
|---|---|
| ![Meta Sites homepage with its animated dark background, ticker, and publishing-chain diagram](assets/demo/homepage-overview.png) | ![The real promo gallery showing the refresh, HTML handoff, cloud-edge, and coffee mascot illustrations](assets/demo/promo-gallery.png) |
| Animated FED-OS footer | Private-community eligibility page |
| ![The animated FED-OS footer with concise public links, contact buttons, and a private-community route](assets/demo/ecosystem-footer.png) | ![The private-community page showing the age checkbox and eligible-country selector before revealing the Matrix link](assets/demo/private-community-gate.png) |

## Original promotional artwork

The project includes the original humorous mascot set as optimized images for the site. The original PNG files are also in `assets/promos/` for higher-resolution reuse.

<p align="center">
  <a href="assets/promos/01-refresh-ritual-banner.png"><img src="assets/promos/01-refresh-ritual-banner.webp" alt="The mascot caught in a glowing refresh loop while the page file stays safe" width="49%"></a>
  <a href="assets/promos/02-html-handoff.png"><img src="assets/promos/02-html-handoff.webp" alt="A tiny mascot courier carrying an HTML file through a glowing passage" width="49%"></a>
</p>
<p align="center">
  <a href="assets/promos/03-cloud-edge-rescue.png"><img src="assets/promos/03-cloud-edge-rescue.webp" alt="The mascot surfing a glowing cloud-edge route" width="49%"></a>
  <a href="assets/promos/04-coffee-support.png"><img src="assets/promos/04-coffee-support.webp" alt="The sleepy mascot beside an oversized coffee mug and tiny tip jar" width="49%"></a>
</p>
<p align="center">
  <img src="assets/promos/meta-gremlin-mascot.webp" alt="The original violet Meta Sites gremlin mascot" width="190">
  <img src="assets/promos/meta-gremlin-loop.gif" alt="The mascot bobbing in a looping animated GIF" width="190">
</p>

## Quick start and real examples

There is no installer, package manifest, build command, or automated test suite in this repository. The files are served as-is.

```sh
# from the repository root
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Useful routes and examples:

- [The live-local landing page](index.html) explains the four-step publishing handoff.
- [Setup checklist](examples/setup-checklist.html) walks through repository setup, GitHub Pages, Google Sites, and the refresh check.
- [Static-page example](examples/reddit-page.html) shows the minimal HTML pattern and explains what it does—and does not—connect to.
- [Promo gallery](pages/promo-gallery.html) displays the original illustrations, looping mascot GIF, and symbol mark.
- [Discord page](pages/community.html) has the centered widget and community buttons; the NSFW access request goes through an age-confirmation page.
- [Private communities page](pages/private-communities.html) asks for 18+ confirmation and an eligible country before revealing the Matrix link.

## Publish it

### GitHub Pages

1. Create a repository named `Meta-Sites` and place the **contents** of this folder at its root, with `index.html` beside `assets/`.
2. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select the branch containing the files, and choose `/(root)`.
3. Open the URL GitHub displays after deployment and test the home page, a nested HTML route, the symbol favicon, and a refresh.

See the [deployment guide](docs/06-deploy.html) and [GitHub Pages setup checklist](examples/setup-checklist.html).

### Cloudflare

Choose one production setup: put the included fixed-origin [Cloudflare Worker template](cloudflare/worker.js) in front of GitHub Pages, or connect the repository directly to Cloudflare Pages. The `GITHUB_PAGES_ORIGIN` value in `wrangler.toml` is still a placeholder; replace it and configure a real Cloudflare zone/hostname before deployment. Follow the [Cloudflare routing guide](docs/09-cloudflare-routing.html). No Cloudflare project or custom domain has been configured here.

## Project map

- `index.html` — real entry point for the static guide and visual landing page.
- `assets/styles.css`, `assets/animated-background.js` — dark motion design, ticker, and visual behavior.
- `assets/promos/` — original mascot, four promo illustrations, source PNGs, optimized WebPs, and GIF.
- `assets/demo/` — real rendered screenshots and the browser-tour GIF shown above.
- `pages/` — HTML routes for the promo gallery, support, Discord, private communities, privacy, and return screens.
- `docs/` and `examples/` — editable Markdown source paired with browser-facing HTML pages.
- `cloudflare/worker.js` and `wrangler.toml` — unconfigured Cloudflare Worker proxy template.

## Notes and limits

- The support age screen is self-attestation, not verified age control. Check provider account, prices, renewal terms, and return settings before accepting payments.
- The country check on the private Matrix page is also a self-reported browser-side check, not geolocation or secure access control. Its link is visible in public client files; do not use this page to protect a sensitive secret.
- No GitHub Pages or Cloudflare deployment has been performed. The browser screenshots above were captured from the local static preview.
- The public footer includes the FED-OS ecosystem, contacts, and social links. Facebook and the personal Substack are omitted as requested; the careers address is omitted until hiring is confirmed. The Matrix link is kept off the footer and routed through the separate 18+ page.

## Project ownership

Muse edits the files supplied for an update and returns them. **Git-FED uploads the changed files to GitHub.** The configured host publishes the uploaded version. After each upload, check the public page and refresh it to confirm the update is still there.
