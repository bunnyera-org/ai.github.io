# bunnyera.com

Static company website for **BunnyEra LLC** (Wyoming, United States) — ecommerce operations support and digital business services.

Served with GitHub Pages from the `main` branch root, custom domain `bunnyera.com` (see `CNAME`).

## Structure

```
index.html              Home (English source text + language switcher)
pages/company.html      Company profile / business details
privacy.html            Privacy Policy
terms.html              Terms of Service
refund.html             Refund Policy
delivery.html           Delivery Policy
404.html                Not found page
assets/site.css         Shared styles
assets/i18n.js          Language switcher (en, zh-CN, zh-TW, ja, es, de)
assets/favicon.png      Site icon
assets/logo-header.png  Header logo
sitemap.xml, robots.txt
```

## Notes

- English is the source language. Translations are stored in `assets/i18n.js`; missing keys fall back to the English markup.
- The selected language is stored in `localStorage` and can be forced with `?lang=zh-CN` (also `en`, `zh-TW`, `ja`, `es`, `de`).
- Contact email is written as `support [at] bunnyerapro.com` in the markup and assembled by script, so email obfuscation does not affect display.

## Maintenance

Edit the HTML files directly, commit to `main`, and GitHub Pages rebuilds automatically.

© 2026 BunnyEra LLC. All rights reserved.
