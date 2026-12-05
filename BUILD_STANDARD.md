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

## 2. Speed and images (target: first screen visible in under 2 seconds on 4G)

RULE: Higgsfield is never used anywhere in this process (no Higgsfield image generation,
sandbox, upload or hosting). Every image comes from the free method below.

- Total page weight under 1 MB. Each image under 150 KB (hero under 200 KB).
- Image source, in this order of preference:
  1. The business's OWN photos (from its old website, Google Business listing or social page).
     Real clinic/shop/team photos convert best and are always honest.
  2. If own photos are missing or too low quality: free stock from Unsplash (unsplash.com/license:
     free, commercial use allowed, no attribution required) or Pexels (same terms).
     Find photos with WebFetch on `https://unsplash.com/s/photos/<niche-keywords>` and take
     `images.unsplash.com/photo-...` URLs only. Never use `plus.unsplash.com` (Unsplash+ is paid).
     Prefer Indian-looking people/settings where possible (search "indian dentist", "indian gym").
  3. No photo fits: use a clean CSS gradient / pattern section instead of a wrong image.
- Optimise every image through a free image CDN, never the raw file:
  - Unsplash photo: `https://images.unsplash.com/photo-<id>?w=1600&q=70&fm=webp&fit=crop&auto=format`
    (use w=800 for the small hero version, w=900 for other photos, add `&h=` + `&crop=faces` for portraits).
  - Any other image (own site, Pexels, Google listing): wrap it in the free wsrv.nl proxy:
    `https://wsrv.nl/?url=<url-encoded image url>&w=1600&output=webp&q=72`
    (w=800 / w=900 the same way; add `&h=900&fit=cover` to crop). wsrv.nl is free,
    Cloudflare-cached and converts to WebP on the fly.
- Hero image is a real `<img>` (not a CSS background) with
  `srcset="<w=800 url> 800w, <w=1600 url> 1600w" sizes="100vw" width height fetchpriority="high"`,
  plus `<link rel="preload" as="image" imagesrcset=... imagesizes="100vw">` and a
  `<link rel="preconnect">` to the image host used (images.unsplash.com or wsrv.nl) in the head.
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
- Stock-photo people are never labelled as a named doctor, owner or real customer. Named people get initials avatars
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
- Link preview card on index.html (so WhatsApp / Gmail / SMS show a rich card with photo when the
  link is shared): og:type, og:title, og:description, og:url (the preview URL) and og:image
  (hero photo as a 1200x630 JPG, e.g. Unsplash `?fm=jpg&fit=crop&w=1200&h=630&q=70`),
  plus `<meta name="twitter:card" content="summary_large_image">`.

## 6. Quality check before publishing (must pass, every preview)

1. Serve locally and run the rebuilder's `scripts/shoot.py` with local Playwright (if the shell
   cannot load the external images, also WebFetch the live GitHub Pages URL after pushing):
   overflowX = 0 at 390 px and 1440 px, no console errors except blocked third-party fonts.
2. Look at the mobile (390 px) and desktop (1440 px) screenshots of the home page yourself:
   the hero photo is visible on both, the headline is readable, the buttons are obvious,
   nothing overlaps.
3. Confirm every image URL is optimised (Unsplash with `w=` + `fm=webp`, or a `wsrv.nl` URL
   with `output=webp`), no `plus.unsplash.com` and no Higgsfield/cloudfront URL anywhere,
   and the home page weighs under 1 MB.
4. Read every page once for wrong facts, typos, leftover template text, or another business's name.
5. Record the result in tracker.csv notes (e.g. "QA ok 2026-12-05").

If a preview fails any check, fix it before its status becomes `built`.
