# Platinum Restoration & Remediation: site plan, SEO & AEO

Researched 2026-12-15. Plain HTML/CSS/JS, hosted on Netlify, domain `platinumrestorationwi.com`.

## The short version

1. **One page per service.** For restoration, the service page is the page that ranks and converts. Water damage matters most.
2. **Answer first.** Each service page opens with a plain 40–60 word answer to "what do you do and where," followed by scannable detail and a visible FAQ. Google and AI answer engines (ChatGPT, Perplexity, Claude, AI Overviews) both reward this.
3. **Consistent facts everywhere.** The business name, phone, service area and hours must be identical on the site, in the schema, in Google Business Profile and in directories.
4. **No templated city pages.** Use one strong Service Area page. Add county pages only when there is real local content (jobs done there, local conditions).
5. **Google Business Profile and reviews matter more than the website** for "near me" and map-pack searches.

---

## 1. Sitemap

```
/                               Home: hero, services, process, insurance, service area, reviews, contact
/water-damage-restoration/      ★ most important page
/fire-damage-restoration/       fire, smoke, soot
/mold-remediation/
/storm-damage-restoration/      wind, hail, flood, board-up / tarping
/sewage-cleanup/                (if Myles offers it; high-urgency search)
/insurance-claims/              how we work with insurers; captures "will insurance cover…" questions
/service-area/                  counties + cities, map, response note
/about/                         Myles, the team, certifications, why "Platinum"
/contact/                       form, phone, hours
/faq/                           (optional) collects the FAQs from all pages
/sitemap.xml  /robots.txt
```

Each page is a folder with an `index.html` (e.g. `/water-damage-restoration/index.html`), so URLs stay clean. A small dependency-free `build.js` adds the shared header, footer and structured data (see README).

**Deliberately not building yet:**

- **City/county landing pages** (`/water-damage-restoration-kenosha/`). Google's spam policy treats near-identical pages made to rank for "service + city" as doorway pages. A good test: if you can swap the city name and the page is still accurate, it shouldn't exist. Build one only when it can say something specific, such as jobs done there, local housing stock (older Kenosha/Racine basements, lakefront homes in Walworth County) or local flood history.
- **Blog.** Wait until launch is stable. Then aim for about one useful post a month (topic list in §6).

## 2. Service page template

Same structure on every service page, in this order:

1. **H1 with service + region:** "Water Damage Restoration in Southeast Wisconsin & Northeast Illinois"
2. **Answer paragraph (40–60 words)** right under the H1: what we do, that we're available 24/7, the area served and the phone number. This is the paragraph AI engines quote.
3. **Call / form CTA**
4. **"What to do right now"** in 3–5 steps (e.g. shut off the water, stay out of rooms with standing water if the power is on, take photos for insurance). It helps the person in a crisis and gets quoted by answer engines.
5. **Our process** for that service (inspection → extraction → drying → monitoring → repair)
6. **What we handle:** a bulleted list of specific situations (burst pipes, sump pump failure, appliance leaks, ice dams, roof leaks, sewage backup…)
7. **Insurance:** a short section linking to `/insurance-claims/`
8. **Service area:** short paragraph + link to `/service-area/`
9. **FAQ**: 4–6 real questions, visible on the page (e.g. "How long does it take to dry out a basement?", "Does homeowners insurance cover water damage in Wisconsin?", "Is mold dangerous?")
10. **Related services** (internal links)

Each page gets its own `<title>` (≤ 60 chars), meta description (≤ 155 chars), canonical URL and OG tags.

## 3. Structured data (schema.org JSON-LD)

| Page | Schema |
|---|---|
| All pages | `HomeAndConstructionBusiness` with the same `@id` everywhere, name, phone, url, `areaServed` (counties), 24/7 hours, `sameAs` (GBP, Facebook, etc. once they exist) |
| Service pages | `Service` (`serviceType`, `provider` → business `@id`, `areaServed`) + `BreadcrumbList` |
| Pages with an FAQ | `FAQPage` matching the visible questions exactly |
| Home | `WebSite` + the business |

Notes:
- **FAQ rich results are gone.** Google stopped showing FAQ snippets in 2026, and HowTo snippets in 2023. The markup is still valid and costs nothing, but the reason for the FAQs is the *visible text*, which is what answer engines read and quote.
- Google says there is **no special schema needed for AI Overviews**. Schema helps machines understand the business but isn't a ranking shortcut, and it must match what's on the page.
- Add `aggregateRating` and `Review` markup only for real reviews shown on the page.

## 4. AEO (answer engine optimization)

What actually gets a local service business cited or recommended by ChatGPT, Perplexity, Claude and Google AI Overviews:

1. **Direct, specific answers on the page.** Lead with the answer, avoid fluff, and name places and specifics ("We serve Kenosha, Racine, Milwaukee, Waukesha and Walworth Counties in Wisconsin and Lake and McHenry Counties in Illinois").
2. **Real questions as headings.** Write H2/H3s in the words people actually use ("How much does water damage restoration cost?").
3. **Facts that are consistent everywhere.** AI engines cross-check the website against Google Business Profile, Yelp, BBB, Facebook and Angi. Mismatched phone numbers or names lower trust.
4. **Third-party mentions.** These include reviews that name the service and town, local news, chamber of commerce listings, and IICRC's own directory if Myles is certified.
5. **Let AI search crawlers in.** Update `robots.txt` to explicitly allow the search crawlers: `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Bingbot`. (Training crawlers like `GPTBot` and `ClaudeBot` are a separate choice. The Elam site allows them.)
6. **Server-rendered HTML.** Plain HTML is already ideal: no JS needed to read the content.

## 5. Local SEO (off-site, in priority order)

1. **Google Business Profile:** set it up as a **service-area business**. Hide the street address unless customers visit it. Set the service area to the counties above, the hours to 24/7 and the phone to (262) 945-7568. Choose the closest restoration categories GBP offers (e.g. water damage restoration as primary, with fire damage restoration and mold remediation as secondary; check the exact category names in GBP). Use the real business name, without keywords or city names.
2. **Reviews.** These are the biggest map-pack lever. Text a review link to every customer when the job closes. Reviews that mention the service and town help with both SEO and AEO.
3. **Consistent listings (NAP):** Yelp, BBB, Facebook, Angi, Nextdoor, Bing Places, Apple Business Connect. Use the exact same name and phone everywhere.
4. **Trust signals on the site:** IICRC certification, licensing, insurance, years in business. **Need to confirm with Myles before claiming any of these.**

## 6. Keywords & content

| Search | Target page |
|---|---|
| water damage restoration Kenosha / Racine | /water-damage-restoration/ |
| emergency water removal near me | /water-damage-restoration/ |
| flooded basement cleanup | /water-damage-restoration/ |
| fire damage restoration Milwaukee | /fire-damage-restoration/ |
| smoke damage cleanup | /fire-damage-restoration/ |
| mold remediation Kenosha / Waukegan | /mold-remediation/ |
| mold removal Lake County IL | /mold-remediation/ |
| storm damage repair SE Wisconsin | /storm-damage-restoration/ |
| sewage backup cleanup | /sewage-cleanup/ |
| does insurance cover water damage Wisconsin | /insurance-claims/ |

Blog topics, once live: basement flooding in spring thaw, frozen/burst pipes in Wisconsin winters, sump pump failure, what to do in the first 24 hours after a fire, signs of hidden mold, how the insurance claim process works step by step, and case studies of real jobs (with Myles's own photos).

## 7. Performance & technical

- **Self-host images.** Download the chosen Unsplash photos into `/img/`, resize them and convert to WebP/AVIF, and give each `width`/`height` attributes to avoid layout shift. Currently they hotlink to Unsplash.
- Keep the hero image ≤ 200 KB. Preload it.
- Self-host or trim fonts (two families, few weights).
- Every page gets a canonical URL, a unique title and description, and one H1.
- Add a `404.html`, a favicon set and a 1200×630 OG image.
- Netlify Forms with a `/thanks/` page. Check that submissions reach Myles's email.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools at launch.

## 8. Photos

Stock only (licensed, logged in `CREDITS.md`). Myles's own job-site photos are also ruled out for legal reasons (confirmed 2026-12-15).

## 9. Questions for Myles before launch

- Exact county/city coverage (Ozaukee, Washington, north Cook?)
- Which IICRC certifications (WRT/AMRT/FSRT?) and years in business. (IICRC certified, licensed and insured: confirmed)
- Does he offer sewage cleanup, contents pack-out, reconstruction/rebuild, board-up, commercial work?
- Business email
- Real reviews (Google, Facebook) and permission to quote them
- Does he have a Google Business Profile already?

## Sources

- [Google spam policies (doorway pages)](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google: changes to HowTo and FAQ rich results](https://developers.google.com/search/blog/2023/08/howto-faq-changes)
- [Search Engine Journal: Google drops FAQ rich results](https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/)
- [Search Engine Roundtable: city landing pages can be doorway pages](https://www.seroundtable.com/google-city-landing-pages-doorway-pages-28670.html)
- [Search Engine Land: service area pages](https://searchengineland.com/guide/service-area-pages)
- [WebFX: restoration SEO guide](https://www.webfx.com/blog/home-services/restoration-seo-guide/)
- [PushLeads: water damage service page optimization](https://pushleads.com/restoration-company-seo/water-damage-restoration-seo/service-page-optimization/)
- [Kozec: AI Overview optimization for local businesses](https://kozec.ai/ai-overview-optimization-local-businesses/)
- [Search Engine Journal: AI crawler user agents list](https://www.searchenginejournal.com/ai-crawler-user-agents-list/)
- Platinum Tile & Stone `docs/STRATEGY-nextjs.md` (our own earlier plan)
