# Does the site look AI-built? Audit and fix plan

Researched 2026-12-15. Short answer: **yes, right now it does.** It uses most of the defaults that Anthropic's and OpenAI's own design guides tell their models to avoid.

## What makes a site look AI-built

AI tools fall back on the most common choices in their training data when nobody tells them otherwise. Anthropic calls this "distributional convergence". The result is sites that look alike, and visitors are starting to notice ("screams AI"). One analysis of 1,590 launch pages found 22% showed four or more of these patterns.

The tells fall into four groups:

1. **Visual defaults.** Inter or similar neutral fonts. Purple or navy themes. A centred headline with two buttons. Rows of identical rounded cards with an icon in a circle on top. The same corner radius and shadow on everything. Hover-lift on every card. Fade-ins.
2. **"Template chrome."** Anthropic's own list for 2026 includes:
   - a small all-caps, widely spaced label above every heading
   - details separated by middle dots (·)
   - an arrow added to link text ("Learn more →")
   - one word in the headline picked out in another colour
   - 01/02/03 or numbered circles on things that aren't really steps
   - big-number-with-small-label stat strips
   - accent bars on cards
   - pills and status dots
3. **Copy tells:**
   - negative parallelism ("people, not equipment")
   - the rule of three everywhere
   - slogans ("we restore what matters most")
   - Title Case On Every Heading
   - bold lead-ins on every list item
   - checkmark bullets everywhere
   - vague promises ("clear communication", "no surprises") instead of specifics
4. **Missing reality.** No owner, no real reviews, no license number, no specific local details, generic stock photos, and a placeholder logo. Real small-business sites are full of specifics that an AI can't invent, so their absence is itself a tell.

## Our site's specific tells

| Tell | Where | Count |
|---|---|---|
| All-caps spaced eyebrow label above headings | Almost every section, every page hero | 15 |
| Middle-dot separators | Top bar, hero eyebrow, footer, contact | 7 |
| Coloured word in the headline ("we restore") | Home hero | 1 |
| Four identical icon-in-circle cards + "Learn More →" | Home services | 4 cards |
| Big-word/small-label stat strip | Trust strip, on 5 pages | 5 |
| Numbered circles | Home process 1-2-3, service-page process lists | 6 pages |
| Cards with accent bar on top | "Why Platinum", About | 2 |
| Pills | County chips on home | 7 |
| Pulsing green status dot | Top bar, every page | 11 |
| Hover-lift on cards, same 10px radius + shadow everywhere | Site-wide | |
| Centred eyebrow → centred H2 → grey intro → grid, repeated | Most sections | |
| Inter body font, Outfit headings, navy + red | Site-wide | |
| Bold lead-in on every numbered item | Service pages | 21 |
| Checkmark bullet lists | All pages | 10 |
| Slogans / negative parallelism | "we restore what matters most", "people, not equipment", "Service You Can Count On", "No surprises" | |
| Title Case headings | Most H2s | |
| Placeholder logo, generic stock photos, no owner, no reviews | Site-wide | |

(Em dashes: none on the site already.)

## Fix plan

### A. Decisions only a person can make (needed first)

These matter more than any CSS. Without them, any redesign is still the AI choosing defaults.

1. **Brand.** Is Platinum Restoration a sister brand of Platinum Tile & Stone (same owner, same phone)? If so, the restoration site should share its logo family and colours so they look like one company. Tile & Stone uses near-black `#16181D`, gold `#B8954A`, warm off-white `#F7F5F1`, Playfair Display + Montserrat. If not, we need a real logo and Myles's own colour choice.
2. **People.** Can we show Myles himself (a headshot, his name, a few sentences in his own words)? That's a portrait, not a job-site photo, so it may not carry the same legal risk. A named, real owner is the strongest single "a person runs this" signal on a local service site.
3. **Specifics Myles can supply:** years in business, his IICRC certifications (e.g. WRT, AMRT), license number if Wisconsin/Illinois issues one for his work, the towns he actually works in most, how he actually handles a typical call, real reviews.

### B. Design changes (no input needed)

- Remove the all-caps eyebrow labels, middle dots, coloured headline word, arrows on links, pills, pulsing dot and accent bars.
- Replace the four identical icon cards with a layout where **water damage is visibly the lead service** (bigger, with its photo) and the others follow. Real businesses aren't four equal boxes.
- Replace the stat strip with one plain line of credentials, set as text.
- Keep numbered steps only where it's truly a sequence (the process), and style them as a plain list, not circles.
- Vary section layouts: left-aligned headings, text beside photos, fewer centred blocks. Not every section gets an intro paragraph.
- Drop hover-lift and use one quieter radius. Fewer shadows.
- Fonts and colours: follow decision A1. Don't stay on Inter + navy/red by default.
- Fewer, better photos, all treated the same way (same crop and the same colour wash) so they look chosen, not pulled from a search.

### C. Copy rewrite rules

- Write like Myles talking to a homeowner on the phone. Short, plain and specific.
- No slogans, no "not X, Y" constructions, no reflexive triplets.
- Sentence case for headings. Headings say something ("We answer the phone at 2 a.m.") rather than label things ("Service You Can Count On").
- Replace every vague promise with a fact. Good: "You'll get a call back within X minutes." Bad: "Clear communication." Use only facts Myles confirms.
- Fewer bold lead-ins and checkmark lists. Use plain paragraphs where a paragraph reads better.
- Keep the AEO structure (answer-first paragraphs, FAQs), because that's about content, not style.

### D. Keep it from drifting back

- Add a `CLAUDE.md` to the repo with these design and writing rules, so every future AI-assisted edit follows them.
- Add a check to `build.js` that fails the build if a banned pattern comes back (middle dots, `&rarr;` in links, eyebrow classes, em dashes, a list of banned phrases).

### E. Code history (FYI)

Commits currently end with a `Co-Authored-By: Claude` line. It isn't visible on the website, only to people who can see the GitHub repo. It can be turned off if you'd rather not have it.

## Sources

- [Falia: How to spot an AI-built website (cites Anthropic's and OpenAI's design guides)](https://falia.co/en/insights/web-design/spot-ai-built-website/)
- [925 Studios: AI slop web design guide](https://www.925studios.co/blog/ai-slop-web-design-guide)
- [Noqode: 10 signs your website was made by AI](https://www.noqode.fr/en/blog/design-ia-generique)
- [Sailop: 21 objective signs](https://sailop.com/blog/detect-ai-generated-site-30-seconds-21-signs-2026)
- [Gigazine: design slop measurement](https://www.gigazine.net/gsc_news/en/20260423-design-slop)
- [Impeccable: anti-patterns](https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns)
- [Search Engine Land: AI writing tics study](https://searchengineland.com/ai-writing-tics-engagement-study-470051)
- [Rolling Stone: are em dashes a sign of AI writing?](https://www.rollingstone.com/culture/culture-features/chatgpt-hypen-em-dash-ai-writing-1235314945/)
