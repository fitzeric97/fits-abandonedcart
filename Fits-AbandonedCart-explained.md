# Fits — Free Abandoned Cart for Shopify Brands

A marketing scroll explaining the Fits + Shopify integration to brand prospects. Pitch: *"Free abandoned cart. Ship in a day."*

> ⚠️ **Note on the brand URL:** You said "fitstyle.com" — that domain is a women's fitness training business, not yours. Your real brand site is **fits.style** (tagline: *"Fits means fashion"*) and the PWA lives at **my-fits.app**. I used those for the design language below.

---

## 1. The story this page tells

Three claims in order:

1. **Shopify brands lose ~70% of carts.** Existing recovery tools (Klaviyo flows, Privy, etc.) require email capture, cost money per send, and only re-engage shoppers who already gave you their address.
2. **Shoppers don't have an abandoned-cart problem — they have a fragmentation problem.** Twelve open Safari tabs, three Instagram ads, two carts they forgot about. Save-for-later inside one brand's site only fixes one twelfth of that.
3. **Fits is the consumer's saved-list across every brand they shop.** When a shopper hits *Save* on your Shopify storefront, the item lands in their unified Fits feed. They come back to *Fits*, see your item, tap through, buy. You get the recovery — without sending an email, building a flow, or paying per-conversion.

The pitch to brands isn't "another save-for-later widget." It's "*we own the shopper's saved-list, your job is to be in it.*"

---

## 2. The Lovable prompt

Paste this verbatim into Lovable. It's tuned for Shopify brand prospects, not consumers.

```text
Build a single-page marketing scroll for "Fits" — a Shopify app that gives brands free abandoned-cart recovery by saving products into a unified consumer mobile app.

## Brand
- Name: Fits
- Tagline (this page): "Free abandoned cart. Ship in a day."
- Voice: confident, plain-spoken, ecommerce-operator. No marketing fluff, no exclamation points. Short sentences.
- Visual reference: fits.style and my-fits.app
- Color palette:
  - Primary cream: #F5E6D3
  - Off-white background: #FEFBF6
  - Brown text/headers: #4A3428
  - Brown secondary: #6B4B3B
  - Sky-blue accent (CTAs, active states): #87CEEB
- Typography: -apple-system stack, italic-skewed display for the "Fits" wordmark only, otherwise sans
- Vibe: warm, retro-modern, like a thoughtful indie fashion brand — NOT a SaaS site

## Page structure (top to bottom)

### Section 1 — Hero
- Headline: "Free abandoned cart. Ship in a day."
- Subhead: "Fits is the saved-list app every shopper already wishes they had. Drop our Save button on your Shopify storefront and recover carts you'd otherwise lose — without sending an email or paying per send."
- Primary CTA button: "Install on Shopify" (styled in sky-blue with brown text, large, rounded)
- Secondary CTA: "See it in action" (anchor scroll to the demo)
- To the right or below CTA: a single iPhone mockup showing the Fits app's "Likes" grid — caps from various brands. Slight tilt, soft shadow.

### Section 2 — The problem (3-up)
Headline: "The shopper isn't ignoring your cart. They lost it."
Three cards side-by-side, each cream-filled with brown border:
1. "Twelve open tabs" — short paragraph: shoppers research across dozens of sites at once. Your cart is one of twelve.
2. "Email-gated recovery only reaches signed-up shoppers" — Klaviyo only fires if you have the email. 50–70% of carts never give you one.
3. "Per-message fees stack" — $0.01–0.10 per recovery email. At scale that compounds.

### Section 3 — The flow (the heart of the page)
Headline: "How a saved cart becomes a recovered sale"
Vertical timeline with five frames. Each frame: a phone or browser screenshot on one side, copy on the other. Alternate sides for visual rhythm.

Frame 1 — Storefront save
- Image: Shopify product page on desktop with the "Save for later" button highlighted, just under "Add to cart"
- Copy: "Shopper sees your product, taps Save."
- Caption: "One Shopify app install drops the button on every product page. No theme code."

Frame 2 — App handoff
- Image: iPhone showing a deeplink-style sheet "Opening Fits..."
- Copy: "First-timers are deeplinked to the Fits iOS app."
- Caption: "Apple Sign-In. Five seconds, one tap."

Frame 3 — Saved across every brand
- Image: Fits app "Likes" grid showing items from multiple brands (caps, snowboards, bombas)
- Copy: "Their save lands in their personal Fits feed — alongside saves from every other brand."
- Caption: "This is the magic. Every brand they ever saved, in one place. Your item is one tap away forever."

Frame 4 — Brand surfaces back
- Image: iOS push notification mockup: "Acme dropped 20% off your saved snowboard"
- Copy: "When you change price, restock, or just want to nudge them, Fits surfaces your item."
- Caption: "No email needed. We re-engage on your behalf."

Frame 5 — Recovery attribution
- Image: the Fits Shopify embedded admin dashboard — Saves, Recoveries, Active saved items, Recovery rate
- Copy: "See exactly which saves became orders. Attribution lives inside your Shopify admin."
- Caption: "Powered by the orders/create webhook. We match by customer or email automatically."

### Section 4 — The numbers
Headline: "What you actually get"
Four-column stat row, large numbers in sky-blue:
- "$0" install / monthly fee
- "<24 hr" install-to-live
- "0 lines" of theme code required
- "Yours" — full attribution lives in your Shopify admin

### Section 5 — Why this works (vs. Klaviyo / Privy)
Headline: "Why brands are switching"
3-row comparison table. Header row: Feature | Email-based recovery | Fits.
Rows:
- "Reaches anonymous shoppers" — ❌ / ✅
- "Per-recovery cost" — $0.01–0.10/email / $0
- "Cross-brand surface" — ❌ / ✅
- "Setup time" — Days–weeks / Under a day
- "Theme code required" — Sometimes / Never

### Section 6 — Install
Headline: "Install in under a day"
Three numbered steps in a horizontal row:
1. "Click Install" — link to Shopify App Store
2. "Drop the Save block on your product template" — one-line theme editor change
3. "Watch the dashboard" — recoveries start within hours

Below: Big sky-blue CTA "Install on Shopify" + small "or talk to us first → contact@fits.style"

### Section 7 — Footer
Minimal: Fits wordmark (italic-skewed, brown), "Fits means fashion." tagline, links: Privacy, Terms, Contact.

## Implementation notes
- Mobile-responsive. On mobile, the timeline frames stack with image above copy.
- All section transitions should fade-in on scroll (intersection observer + opacity transition, no parallax).
- Default to system fonts; do not pull in Google Fonts.
- Phone screenshots should have a thin 1px brown rounded frame to feel intentional, not cropped.
- Do not use emoji as load-bearing UI. The check/cross marks in the comparison table should be inline SVGs in the brand's brown.
```

---

## 3. Wireframe spec (fallback if Lovable's output needs a redo)

For each section, what the developer needs to know.

### Hero
- Above the fold, two-column on desktop (text left, phone right), single column on mobile.
- Phone mockup is **Fashion Forward Hub 5.png** — the populated Likes grid showing caps. Crop to phone bezel, add subtle drop shadow.
- Primary CTA opens a new tab to the Shopify App Store listing (placeholder URL until live).

### Problem section
- Three equal-width cards, 1px brown border, cream fill, 24px padding, 12px corner radius.
- No icons — just the headline + 1–2 sentence body, brown text.

### Flow timeline (5 frames)
- Vertical timeline with a thin brown vertical line connecting frames, sky-blue dot at each frame's anchor.
- Each frame: 50/50 split of image + copy on desktop, stacked on mobile.
- Image assets needed:
  - Frame 1: a clean Shopify product page screenshot with the "Save for later" button visible. Use the Multi-location Snowboard screenshot we have from the test flow.
  - Frame 2: an iOS-style modal mockup (build in Lovable; "Opening Fits...")
  - Frame 3: **Fashion Forward Hub 5.png** (Likes grid)
  - Frame 4: iOS notification mockup (build in Lovable). Style: Apple system push, brand "Fits", body "Acme dropped 20% off your saved snowboard"
  - Frame 5: the Fits embedded admin dashboard screenshot showing 1 save (we captured this during testing)

### Stats row
- Four equal columns. Numbers 48–64px, sky-blue. Labels 14px brown.

### Comparison table
- Two columns of values (Email-based recovery, Fits) plus a feature label column.
- Sky-blue subtle highlight on the entire Fits column.
- Inline SVG checks/crosses, not emoji.

### Install steps
- Three numbered circles in sky-blue with brown numerals.
- Connecting brown horizontal line on desktop, no line on mobile.

### Footer
- Single row. Cream background, brown text. 80px tall.

---

## 4. Asset checklist

Things to drop into Lovable (or hand to a designer):

- [ ] Fits logo: `~/Desktop/fits/Fits.logo.png` and `Fits written logo. png.png`
- [ ] iOS Likes grid screenshot: `~/Desktop/fits/Fits - Fashion Forward Hub 5.png`
- [ ] iOS Activity Feed screenshot: `~/Desktop/fits/Fits - Fashion Forward Hub.png`
- [ ] Storefront-with-Save-button screenshot: capture from the running dev test (the Multi-location Snowboard with "Save for later" button)
- [ ] Embedded admin dashboard screenshot: capture from the running dev test (Fits dashboard with Saves = 1)

Two new mockups Lovable should generate:
- iOS deeplink "Opening Fits..." sheet
- iOS push notification "Acme dropped 20% off your saved snowboard"

---

## 5. Copy deck — alternates if anything lands flat

**Hero headline alternatives** (pick one):
- "Free abandoned cart. Ship in a day."
- "The Save button your Klaviyo flow wishes it had."
- "Recover carts without sending a single email."

**Hero subhead alternatives:**
- "Fits is the saved-list app every shopper already wishes they had..."
- "Drop one Shopify app on your store. Recover carts you'd otherwise lose. Pay nothing per recovery."
- "70% of carts never get an email. We get the other 70% back."

**Section 3 headline alternatives:**
- "How a saved cart becomes a recovered sale"
- "From Save to Sale, in five frames"

**CTA button alternatives:**
- "Install on Shopify" (most direct)
- "Add Fits to my store"
- "Try it free"

---

## 6. What to *not* do on this page

- Don't pitch Fits as a consumer fashion app. The brand-prospect framing is "we already have the consumer; you just plug in." Talking up the consumer side dilutes the offer.
- Don't show pricing or tiers. The free-forever positioning is the hook. If you tier later (analytics dashboard upsell, etc.) this page needs a real pricing block.
- Don't claim numbers you can't back up. Avoid "boost recovery 3x" or "average lift" until you have a case study.
- Don't ship a desktop save-list view. That's the wrong shape — Fits app is mobile-only, and the storefront integration shouldn't promise consumer-side desktop UX.

---

## 7. Next steps once the page is live

1. **Capture two real screenshots** before launch: the storefront PDP with Save button, and the embedded admin showing real (non-zero) recoveries.
2. **Add a 60s Loom or Mux video** in Section 3 that walks through the actual end-to-end flow (storefront tap → app open → admin updates).
3. **Pre-launch waitlist** if you don't have the App Store listing live — replace the Install CTA with "Get early access" → email capture.
4. **One real brand quote.** As soon as one merchant ships with Fits, get a 2-sentence quote with their store name. That alone moves conversion meaningfully.
