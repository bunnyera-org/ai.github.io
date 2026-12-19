# bunnyera.com

Static product website for **BunnyEra LLC** (Wyoming, United States). The company sells
downloadable digital products: n8n workflow templates (JSON) and PDF setup guides.

Served by GitHub Pages from the `main` branch root, on the custom domain `bunnyera.com`
(see `CNAME`). There is no build step and no framework — every page is hand-maintained HTML.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — what we sell, how buying works, company details, FAQ, contact |
| `products.html` | Product page — n8n Workflow Pack, contents, requirements, price, delivery |
| `pages/company.html` | Company profile / business scope for customers and verification teams |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms of Service (licence, payment, delivery, refunds) |
| `refund.html` | Refund Policy |
| `delivery.html` | Delivery Policy — email delivery only, no physical shipping |
| `404.html` | Not found page (`noindex`) |

## Assets and support files

```
assets/site.css         Shared stylesheet (all pages)
assets/favicon.png      Site icon
assets/logo-header.png  Header logo
sitemap.xml             All indexable pages, listed for search engines
robots.txt              Allows all crawlers, declares the sitemap
CNAME                   bunnyera.com
LICENSE                 BunnyEra Proprietary License (all rights reserved)
```

## Conventions

- The site is English-only. There is no language switcher; do not reintroduce a translation layer without a full review, because translated copy must stay aligned with the current product scope.
- Every page carries `<title>`, `meta description`, `canonical`, Open Graph and Twitter Card tags. Keep them in sync when a page is renamed.
- The site states the business scope explicitly: digital products only, no consulting or client work, no banking or payment processing, Paddle acts as merchant of record.
- Prices are shown in USD before payment; delivery is by email download link within 24 hours.

## Maintenance

1. Edit the HTML files directly.
2. Update `sitemap.xml` `lastmod` for any page whose content changed.
3. Commit to `main`; GitHub Pages rebuilds automatically (legacy build, root of `main`).
4. Verify the deployed result at https://bunnyera.com after the build completes.

## Contact

support@bunnyerapro.com

© 2026 BunnyEra LLC. All rights reserved.
