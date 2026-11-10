# Cloudflare Worker proxy

This Worker is an optional reverse proxy from a Cloudflare hostname to a fixed GitHub Pages project URL. Before deployment, replace `YOUR_GITHUB_USERNAME` in the root `wrangler.toml`. The Worker only accepts HTTPS `*.github.io` origins and only forwards GET/HEAD requests.

From repository root:

```sh
npx wrangler deploy
```

Then configure the Worker route and a proxied DNS hostname in the Cloudflare account. The hostname, zone, credentials, account, and route are not included in this bundle. Use `docs/09-cloudflare-routing.html` for setup and host-choice notes.

For Cloudflare Pages hosting instead, connect the repository through the Cloudflare dashboard and use the repository root as the static output. That makes Pages the live host rather than proxying GitHub Pages.

