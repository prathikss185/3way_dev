# 3Way Exports website

Static site (no server, database or PHP). Files: `index.html`, `products.html`, `style.css`, `site.js`, `products.css`, `products.js`, `products-data.js`, `images/`.

## Monthly update
- Add photos to `images/products/<category>/` (any file name; a new folder = a new category), `images/journey/<year>/1.webp...`, `images/certificates/1.webp...`.
- Upload to GitHub (`main`). The GitHub Action regenerates `products-data.js` automatically.

## Security checklist
- GitHub: enable 2FA, keep the repo **private** (Cloudflare Pages deploys private repos), turn on branch protection for `main` and secret scanning. Never commit passwords, keys or raw document scans.
- Hosting: use Cloudflare Pages so `_headers` (CSP, HSTS, X-Frame-Options, etc.) applies. GitHub Pages ignores `_headers`; the CSP meta tag in each page still applies there.
- Domain (GoDaddy): enable 2FA, domain lock and auto-renew; enable DNSSEC if offered; keep HTTPS forced.
- Certificates and licences shown on the site are public: blur or crop numbers you don't want published.
- If the enquiry form later posts to a service (Formspree etc.), add that URL to `connect-src` and `form-action` in `_headers` and the meta tags.
