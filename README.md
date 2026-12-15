# Platinum Restoration & Remediation

Website for Myles's restoration and remediation business.

- Domain: https://platinumrestorationwi.com
- Phone: (262) 945-7568
- Service area: Southeast Wisconsin & Northeast Illinois (based in Kenosha County)
- Credentials: IICRC certified, licensed & insured

Plain HTML, CSS and JavaScript. A small dependency-free Node script (`build.js`) adds the shared header, footer and structured data to every page and writes the finished site to `dist/`. Site plan, SEO and AEO notes: [docs/SITE-PLAN.md](docs/SITE-PLAN.md).

## Working on the site

```bash
node build.js        # build into dist/
```

Preview: the `site` server in `.claude/launch.json` serves `dist/` at http://localhost:5173. Run `node build.js` again after each edit.

Netlify runs `node build.js` and publishes `dist/` (see `netlify.toml`). `dist/` is not committed.

## Layout

```
src/
  layout.html        shared <head>, header, footer, mobile call bar
  pages/*.html       one file per page; starts with a JSON block (title, description, path, FAQs…)
  partials/*.html    reusable sections, pulled in with <!-- @include name -->
  css/ js/ img/      copied as-is
  robots.txt  _redirects  favicon.svg
build.js             builds dist/, generates sitemap.xml and schema.org JSON-LD
tools/fetch-images.sh  re-downloads the stock photos
```

**Page JSON block fields:** `title`, `description`, `path` (required); `breadcrumb`, `preload` (hero image), `ogImage`, `service` (`{name, serviceType}` → Service schema), `faqs` (`[{q, a}]` → visible FAQ section where the page has `<!-- @faq -->`, plus FAQPage schema), `noindex`, `outFile`.

## Rules

- **Stock photos only**, for legal reasons. No photos from other sites, search results or Myles's job sites. Log every image in [CREDITS.md](CREDITS.md).
- **No invented facts.** Only state credentials and claims Myles has confirmed. Never publish made-up reviews.
- Layout was inspired by restoration1.com. All text and branding are our own.

## Still to do

- Business email (add to footer and contact page)
- Real logo (current mark is a temporary SVG)
- Real customer reviews (add a reviews section and `aggregateRating` only once they exist)
- About page: Myles's story, years in business
- Confirm the county/city list, and whether he offers emergency board-up/tarping and sewage cleanup
- Google Business Profile, then add its URL and other profiles to `sameAs` in `build.js`
- Submit the sitemap to Google Search Console and Bing Webmaster Tools at launch
