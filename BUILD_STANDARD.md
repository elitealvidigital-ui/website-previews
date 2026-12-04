# Website Preview Build Standard (master prompt)

Every preview in this repo must meet this standard before it is emailed to a business.
Scheduled tasks read this file on every run. If anything else conflicts with it, this file wins.

The goal: when a busy clinic owner opens the link on their phone, the site loads instantly,
looks premium, and is obviously *their* business, so they reply.

---

## 1. Mobile first (most owners open the link on a phone)

- Design for a 390 px wide phone first, then scale up to tablet (768 px) and desktop (1440 px).
- The phone and laptop versions must feel like the same brand and show the same content.
  Never hide the main photo on mobile.
- Hero on mobile: the photo sits on top as its own block (about 60vw high, max 420 px,
  `object-fit: cover`). Below it come the eyebrow, headline, one-line value statement,
  then two full-width buttons (primary booking/call + WhatsApp). No photo under heavy white overlays.
- Hero on desktop: text on the left, photo filling the right/background, with a gradient only
  on the text side so the photo stays clearly visible.
- Headline sizes: mobile `clamp(2rem, 8.6vw, 2.8rem)`, desktop up to about 4.4rem. Body text 16-17 px.
- Tap targets at least 44 px. Floating WhatsApp button (and call button on mobile) never covers
  the main buttons or form fields.
- No horizontal scroll at any width (overflowX must be 0 at 390 px and 1440 px).
- Section padding: about 56 px on mobile, 88 px on desktop.

## 2. Speed (target: first screen visible in under 2 seconds on 4G)

- Total page weight under 1 MB. Each image under 150 KB (hero under 200 KB).
- Never hot-link the raw 2K PNGs that the image generator returns. Always optimise:
  1. Generate with Higgsfield (gpt_image_2_6, quality medium, resolution 2k).
  2. In the Higgsfield sandbox (sandbox_exec, it has internet, Python Pillow and ImageMagick),
     download each result and convert to WebP, quality about 72:
     hero at 1600 px and 800 px wide; other photos at 900 px wide (portrait at 800 px).
  3. Upload the WebP files with media_upload (run the PUT curl inside the same sandbox, with
     headers `Content-Type: image/webp` and `If-None-Match: *`), then media_confirm.
  4. Use the returned `https://d2ol7oe51mr4n9.cloudfront.net/...webp` URLs in the HTML.
- Hero image is a real `<img>` (not a CSS background) with
  `srcset="<800w> 800w, <1600w> 1600w" sizes="100vw" width height fetchpriority="high"`,
  plus `<link rel="preload" as="image" imagesrcset=... imagesizes="100vw">` and
  `<link rel="preconnect" href="https://d2ol7oe51mr4n9.cloudfront.net">` in the head.
- Every other image: `loading="lazy" decoding="async"` with width and height set (no layout jump).
- Fonts: at most 2 Google Font families, `display=swap`. No icon fonts; use inline SVG.
- No heavy libraries. Plain HTML, one CSS file, one small JS file.

## 3. Look and feel (premium, not template-like)

- One clear brand palette per business, picked from its niche and its existing logo colours:
  dental/skin = clean white + teal/mint or white + deep blue; gym = charcoal + one bold accent;
  coaching = navy + warm yellow; restaurant/cafe = warm cream + terracotta or deep green;
  CA/finance = white + navy + gold; interior = warm neutrals + black.
- One display font (serif or strong sans) + one body sans. Consistent spacing scale.
- Real structure, not empty decoration: trust bar (true numbers only), services, how it works,
  why choose us, gallery, reviews (marked Sample until real), strong call-to-action band, footer.
- One subtle motion only (fade-up on scroll, gentle hero zoom on desktop); respect
  `prefers-reduced-motion`.

## 4. Honesty (never risk the owner's trust)

- Every fact (name, services, doctors, credentials, address, phones, hours, email, socials)
  comes from the business's own site or listing. Invent nothing a customer would rely on.
- Unverified reviews, ratings and numbers are visibly labelled "Sample" and wrapped in
  `<!-- SAMPLE -->`. Unconfirmed facts get `<!-- CONFIRM -->`.
- AI people are never labelled as a named doctor or owner. Named people get initials avatars
  until real photos are provided.
- Footer line on every page: "Website preview concept. Not the official website yet."
- Every page has `<meta name="robots" content="noindex, nofollow">`.
- No em or en dashes in customer-facing copy.

## 5. Pages and features

- Pages: index.html, services.html, team.html (or portfolio.html for restaurants, interiors,
  gyms), contact.html. Shared header/footer via app.js.
- Click-to-call, WhatsApp (wa.me link with a prefilled message), Google Maps embed on contact,
  a booking/enquiry form that shows a polite "preview, not connected yet" message on submit.
- Title and meta description with business name + area + city.

## 6. Quality check before publishing (must pass, every preview)

1. Serve locally and run the rebuilder's `scripts/shoot.py` (or, if the shell cannot reach the
   web, use Playwright in the Higgsfield sandbox against the live GitHub Pages URL):
   overflowX = 0 at 390 px and 1440 px, no console errors except blocked third-party fonts.
2. Look at the mobile (390 px) and desktop (1440 px) screenshots of the home page yourself:
   the hero photo is visible on both, the headline is readable, the buttons are obvious,
   nothing overlaps.
3. Confirm all images are the optimised `d2ol7oe51mr4n9.cloudfront.net/...webp` files and the
   home page weighs under 1 MB.
4. Read every page once for wrong facts, typos, leftover template text, or another business's name.
5. Record the result in tracker.csv notes (e.g. "QA ok 2026-12-05").

If a preview fails any check, fix it before its status becomes `built`.
