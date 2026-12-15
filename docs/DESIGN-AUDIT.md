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

## Round 2 (2026-12-15): why the rebuild still looks AI-made

The first pass removed the named tells (eyebrows, dots, arrows, stat strip, icon cards). It kept the skeleton underneath, and the skeleton is the tell. A 2015 article describing the template every site had already converged on lists: full-width photo hero, text laid over it, logo left, hamburger right (WebDesignerDepot, Oct 2015). AI tools learned from millions of those sites, so that skeleton is now what reads as "generated". Going back ten years only helps if we copy the **usability** practice of that era, not its trendy template.

### What is still giving it away

| What our site does | Why it reads as AI or template | Source |
|---|---|---|
| Full-bleed stock photo with a dark navy gradient over it, big white headline, red button plus outline button, small grey credentials line | The 2015 Bootstrap hero, now the AI default. Large hero images also push the real task (phone, services) down. | WebDesignerDepot 2015; NN/g Image-Focused Design 2014 |
| Outline ("ghost") secondary button | Weak signifier; NN/g says avoid it | NN/g Flat-Design Best Practices 2017 |
| Hamburger menu up to 860px wide | Hidden nav cuts discoverability; with 4 or fewer top links, show them | NN/g Hamburger Menus 2016 |
| Every section the same: padding, H2, grey intro paragraph, then a block | Uniform rhythm is one of the most cited AI tells | utsubo 2026; rottoways 2026 |
| Grey body text (#4F5F69) on white and grey-blue on navy | Low-contrast text reads as styled, and NN/g found it lowers trust | NN/g Low-Contrast Text 2015 |
| Headlines in one pattern: "Flooded basement or burst pipe? Call us, day or night." / "Filing an insurance claim? We do this every week." / "Water still coming in? Call us tonight." | Same question-then-answer cadence everywhere. Polished vignettes ("A supply line lets go... The sump pump quits... A pipe freezes...") are another rule of three. | Our own review; utsubo on weightless headline copy |
| Stock photos used as backgrounds, thumbnails and decoration on every section | Decorative and stock photos get ignored and signal "template" | NN/g Photos as Web Content |
| "Read more" links | Non-descriptive link text | NN/g F-Shaped Pattern 2017 |
| No people, names, numbers or proof | The biggest single gap. Nothing on the page could only be about this company. | utsubo 2026; wisdmlabs 2026; NN/g Photos as Web Content |

### What a well-made 2014-2017 local service site did (and what still holds up)

- **Header that works like a business card.** Logo left. Phone number large on the right as plain text with "24-hour emergency line" next to it, not hidden in a button. Navigation as a full visible row underneath, on phones too (5 short links fit in two lines or a scrolling row).
- **No photo-overlay hero.** Either a plain panel (headline, two sentences, the phone number, a short list of what you handle) with a contained photo beside it, or no hero image at all.
- **Black text on white.** Body text near-black (#222 range), 17-18px. Grey only for small print.
- **Links that look like links.** One link colour used only for links, underlined in body text. Solid, bordered buttons. Interactive things keep a little depth (border or slight shadow) so they read as clickable.
- **Denser, more uneven pages.** Real paragraphs, headings that start with the informative words, bold for the few key phrases. Sections are as long as their content, not a uniform height.
- **A sidebar on inner pages** with the phone and a short form. (We already have this.)
- **Proof that only fits this company.** Owner's name and photo, the year started, license number, IICRC certificate number, carrier names, real reviews with first name and town. These are the strongest "a person made this" signals and none of them can be faked.
- **Full name, address area and phone in the footer**, identical on every page.

### Changes to make

1. Replace the homepage hero with a contained layout: white or steel panel, headline, short answer, the phone number as large text, and a photo in a box beside it. No gradient overlay anywhere on the site, including inner-page heroes and the call band.
2. Header: phone number as large text on the right, nav as a visible row below on every screen size. Drop the hamburger.
3. Body text to near-black. Keep grey for captions and small print only.
4. Vary section length and background on purpose. Not every section gets an H2 plus intro paragraph.
5. Rewrite headlines as plain statements, mostly not questions. Fewer polished vignettes, more plain facts.
6. Cut photos to the ones that show something (water damage, fire damage, mold). Remove photo backgrounds.
7. Descriptive links ("Water damage cleanup"), solid bordered buttons, no outline buttons.
8. **Needs Myles:** a photo of himself (taken by him or a friend, not a job site), the year he started, his license and IICRC certificate numbers, and 2-3 real reviews (from Google, with permission). Without some of this the site will keep looking generic however it's styled.
9. Add lint rules for the new bans: gradient overlays (`linear-gradient` over images), outline buttons, and more than one question-mark headline per page.

## Sources

- [Falia: How to spot an AI-built website (cites Anthropic's and OpenAI's design guides)](https://falia.co/en/insights/web-design/spot-ai-built-website/)
- [925 Studios: AI slop web design guide](https://www.925studios.co/blog/ai-slop-web-design-guide)
- [Noqode: 10 signs your website was made by AI](https://www.noqode.fr/en/blog/design-ia-generique)
- [Sailop: 21 objective signs](https://sailop.com/blog/detect-ai-generated-site-30-seconds-21-signs-2026)
- [Gigazine: design slop measurement](https://www.gigazine.net/gsc_news/en/20260423-design-slop)
- [Impeccable: anti-patterns](https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns)
- [Search Engine Land: AI writing tics study](https://searchengineland.com/ai-writing-tics-engagement-study-470051)
- [Rolling Stone: are em dashes a sign of AI writing?](https://www.rollingstone.com/culture/culture-features/chatgpt-hypen-em-dash-ai-writing-1235314945/)
- WebDesignerDepot, "Every website looks the same, and that's ok" (Oct 2015): https://www.webdesignerdepot.com/2015/10/every-website-looks-the-same-and-thats-ok/
- NN/g, Hamburger Menus and Hidden Navigation Hurt UX Metrics (2016): https://www.nngroup.com/articles/hamburger-menus/
- NN/g, Flat-Design Best Practices (2017): https://www.nngroup.com/articles/flat-design-best-practices/
- NN/g, Flat UI Elements Attract Less Attention (2017): https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
- NN/g, Beyond Blue Links (2015): https://www.nngroup.com/articles/clickable-elements/
- NN/g, Low-Contrast Text Is Not the Answer (2015): https://www.nngroup.com/articles/low-contrast/
- NN/g, Image-Focused Design (2014): https://www.nngroup.com/articles/image-focused-design/
- NN/g, Photos as Web Content: https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, F-Shaped Pattern (2017): https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- utsubo, The "Built with AI" Tell (2026): https://www.utsubo.com/blog/built-with-ai-trust-signals-2026
- rottoways, Why do all AI websites look the same?: https://rottoways.com/blog/ai-generated-website-looks-generic
- wisdmlabs, AI in Web Design: https://wisdmlabs.com/blog/ai-in-web-design-is-making-sites-look-the-same-what-stays-human-and-trusted/
