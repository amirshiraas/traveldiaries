# Editing the website

The site is plain HTML, CSS and JavaScript — no build step, no CMS. Content lives in small data files in `/data`, separate from the page design. Edit a data file, save, and publish (commit to GitHub); every page that uses it updates automatically.

| What to change | File |
|---|---|
| Company name, address, phones, email, WhatsApp number, social links, values | `data/site.js` |
| The six services | `data/services.js` |
| Tour packages (inbound & outbound) and package categories | `data/packages.js` |
| Visa countries, options, documents, procedure | `data/visa.js` |
| Sri Lanka map places, interest categories and international destinations | `data/destinations.js` |
| Sri Lanka page content: UNESCO list, seasons, activities, food, sample itineraries | `data/sri-lanka-guide.js` |
| Travel journal articles | `data/travel-guides.js` |
| Navigation menu, header and footer | `assets/js/site.js` (`NAV`, `renderHeader`, `renderFooter`) |
| Colours, fonts and layout | `assets/css/main.css` (`:root` variables at the top) |

Each data file starts with a comment explaining its fields. Follow the examples already in the file and keep the commas and quotation marks.

## Common tasks
- **Add a package**: copy a package block in `data/packages.js`, give it a new unique `id` (lowercase-with-dashes), and fill in the fields. It appears on `packages.html` and at `package.html?id=<your-id>`. Set `featured: true` to show it on the homepage. **Do not add prices** — the site asks visitors to enquire.
- **Seasonal packages**: give a package `validUntil: "YYYY-MM-DD"`. After that date it is labelled "Seasonal — ask for new dates" automatically.
- **Show visa fees**: set `showFees: true` in `TD.visaSettings` (`data/visa.js`).
- **Activate a visa country**: change its `status` from `"pending"` to `"available"` and fill in its `options`, `documents` and `procedure`.
- **Add a map place**: add an entry to `TD.slDestinations` with its real latitude and longitude. The marker is placed automatically.
- **Add photos**: save two WebP versions — `name-md.webp` (about 820 px wide) and `name-lg.webp` (about 1920 px wide) — in the right folder under `assets/images/`. Refer to them in the data files without the `-md.webp` / `-lg.webp` ending. Record the source and licence in `docs/asset-sources.json`.

## Enquiry forms
The site is hosted on GitHub Pages, which has no server, so forms open WhatsApp (or the visitor's email app) with the enquiry already written out. To receive form submissions by email automatically as well, create a form endpoint (for example Formspree) and paste its URL into `formEndpoint` in `data/site.js`.

## SEO files
`sitemap.xml` lists every page, package, destination and article. Add new URLs to it when you add content. `robots.txt` points search engines to the sitemap.
