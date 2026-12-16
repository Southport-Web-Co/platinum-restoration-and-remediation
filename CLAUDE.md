# Platinum Restoration & Remediation website

Plain HTML/CSS/JS. Pages live in `src/pages/`, shared parts in `src/partials/` and `src/layout.html`. `node build.js` writes the site to `dist/` and **fails if a banned pattern below appears**. See README.md for how pages work.

Work on `main`. Do not invent facts, credentials, reviews, numbers or response times.

## Confirmed facts (only state these)

- Platinum Restoration & Remediation, based in Kenosha County, WI
- Phone (262) 945-7568, answered 24/7
- IICRC certified, licensed and insured
- Serves Southeast Wisconsin & Northeast Illinois (county list on /service-area/, still to be confirmed by Myles)
- Works with all major insurance carriers
- Homes and businesses

Anything else (years in business, specific IICRC certs, response times, equipment, sewage cleanup, board-up) needs Myles's confirmation first.

## Brand

The original design (Dec 2026 decision: the user preferred it over the later rebrands).

- Colours: navy `#0E2235` (and `#16314B`), red `#D6322B`, platinum `#D9DEE5`, ice `#EEF3F7`, white. Red is for calls to action and the one thing that matters in a section. No other accent colours.
- Type: Outfit (600/700/800) for headings, Source Sans 3 (400/600/700) for text. Never Inter, Roboto or Arial as the design font.
- Logo: the hexagon outline with a water drop + "PLATINUM" wordmark (inline in `src/layout.html`, also `src/favicon.svg`).
- Shapes: 4px radius. Shadows only where something floats (dropdown, sticky call box, images in the insurance/tabs sections).

## Photos

**Licensed stock only** (legal requirement). Never photos from other websites, search results or Myles's job sites. Log every image in CREDITS.md.

## Design rules: don't make it look AI-built

Never use:
- small all-caps / letter-spaced labels above headings ("eyebrows")
- middle-dot separators (·)
- arrows appended to link or button text (→)
- a word in the headline picked out in another colour or style
- rows of identical cards with an icon in a circle on top
- big-number + small-label stat strips
- pills/chips, status dots, pulsing dots
- coloured accent bars on cards
- hover-lift on cards or buttons, image zoom on hover, fade-in-on-scroll, decorative animation
- uppercase, letter-spaced button and heading text
- centred section headings over a grey intro paragraph
- grey body text; body text stays near-black, grey only for small print
- "Read more" / "Learn more" links; link text says where it goes
- more than one question headline per page
- 01/02/03 markers (numbers only for a real sequence of steps)
- the same centred eyebrow → heading → grey intro → grid pattern in every section
- an intro sentence under a section heading that only restates the heading; if it says nothing the section doesn't, cut it

Do instead:
- vary section layouts and lengths: text beside a photo, ruled lists, boxed asides, left-aligned headings
- real proof over styling: owner name and photo, license and certificate numbers, real reviews (once Myles confirms)
- let what matters most be bigger (water damage leads; the other services follow)
- plain text for credentials

## Writing rules

- Write the way Myles would explain it on the phone: plain, short, specific.
- Sentence case for every heading. Headings say something, not label something.
- No slogans. No "not X, but Y" / "X, not Y" constructions. Don't default to lists of three.
- No em dashes or en dashes in copy.
- Banned words and phrases (the build checks these): peace of mind, what matters most, you can count on, rest easy, no surprises, seamless, hassle-free, top-notch, state-of-the-art, cutting-edge, look no further, delve, elevate, unparalleled, tailored, comprehensive, robust, we've got you covered.
- Few bold lead-ins and checkmark lists. Use a paragraph when a paragraph reads better.
- Keep the AEO structure: an answer-first paragraph under each service page H1, and visible FAQs.
