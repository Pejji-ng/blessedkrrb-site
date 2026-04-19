# BKBC Website &mdash; Client Review Package

Welcome to your Pejji-standard website for **BlessedKing BEAUTY CONCEPT (BKBC)**.

This package is ready for your review. Below is everything you need to know before we connect it to your domain `blessedkrrb.com`.

---

## 1. What's in this package

A complete, fast, secure Nigerian e-commerce website featuring:
- Premium dark + gold luxury aesthetic
- Retail collection with 3 products (Raw Bone Straight, Luxury Deep Wave, Vietnamese Pixie Curl)
- B2B Wholesale Hub for Balogun Market vendors
- Grading masterclass (Single Drawn / Double Drawn / Super Double Drawn)
- Instagram-style product showcase
- Full NDPA 2023 compliant privacy policy
- Floating WhatsApp concierge (mobile + desktop)
- Client-side shopping cart with live sub-total
- Demo checkout flow (ready to upgrade to real Paystack)
- 404 page, sitemap, robots, cookie consent banner

---

## 2. Things WE need from YOU before go-live

Please reply with the following values so we can replace all placeholders:

### REQUIRED (site will not fully work until these are provided)

| Placeholder | What to send us |
|---|---|
| `{{BKBC_WHATSAPP_NUMBER}}` | Your active WhatsApp Business number in international format WITHOUT the `+`. Example: `2348012345678` (not `+234 8012345678`) |
| `{{BKBC_INSTAGRAM_HANDLE}}` | Your Instagram username (just the handle, no `@`). Example: `blessedkingbeauty` |
| `{{BKBC_CONTACT_EMAIL}}` | Email address for privacy + data requests. Example: `hello@blessedkrrb.com` |
| `{{BKBC_BUSINESS_ADDRESS}}` | Your physical business address for the privacy policy. Example: `12 Adeniran Ogunsanya Street, Surulere` |

### OPTIONAL (skip if not using)

| Placeholder | What to send us |
|---|---|
| `{{BKBC_GA4_ID}}` | Google Analytics 4 Measurement ID if you want traffic analytics. Format: `G-XXXXXXXXXX`. If you don't want analytics, tell us and we'll remove the 3 GA script blocks + drop `googletagmanager` from the CSP. |

### OPTIONAL (future upgrade)

| Feature | Status |
|---|---|
| Real Paystack checkout | Currently SIMULATED (demo only). If you have a Paystack account, send us your Public Key and we'll wire the real flow. |
| Real Instagram live feed | Currently uses static product images. If you want a real IG embed, confirm and we'll add it. |

---

## 3. How to Add a New Product

Since this website is built flawlessly without a clunky backend, you can scale it infinitely by just copying and pasting existing code!

To add a new bundle to the "Retail Collection", open `index.html` and copy an existing `<div class="product-card">...</div>` block inside the `<div class="horizontal-scroll">` section.

When pasted, you ONLY need to change these details:
1. **The Image Link:** Change `assets/images/bone_straight.webp` to your new image.
2. **The Display Price:** Change the visual price like `₦65,000`.
3. **The Data Title:** Change `data-title="Raw Bone Straight"` to match your precise product name.
4. **The Data Price:** Change `data-price="65000"`. **(CRITICAL: This must be numbers only! No commas or symbols!)**
5. **The Data ID:** Change `data-id="1"` to a unique number for the new product (like `4`, `5`, etc.).

### Master Example of a Product Block:
```html
<div class="product-card">
    <div class="product-image">
        <img src="assets/images/new_hair.webp" alt="Your New Hair Description" />
    </div>
    <div class="product-info">
        <h3 class="product-title">New Premium Hair Name</h3>
        <p class="product-price">₦80,000</p>
        <button class="btn btn-black add-to-cart-btn"
                data-id="4"
                data-title="New Premium Hair Name"
                data-price="80000"
                data-img="assets/images/new_hair.webp">
            Add to Cart
        </button>
    </div>
</div>
```

---

## 4. Advanced Features Included

- **Dynamic Slide-Out Cart:** Client-side engine automatically reads your `data-price` HTML tags to calculate sub-totals and handle quantities without ever needing a server.
- **NDPA 2023 Compliant Privacy Policy:** 13 sections covering data subject rights, retention periods, lawful basis, breach notification &mdash; fully aligned with Nigeria Data Protection Act 2023 and NDPR 2019.
- **Strong Security Headers:** CSP, HSTS preload, X-Frame-Options, Permissions-Policy, and more &mdash; auto-applied by Cloudflare via `_headers`.
- **Cookie Consent Banner:** LocalStorage-tracked, shown once, linked to full Privacy Policy.
- **Cloudflare Ready:** `_headers`, `sitemap.xml`, `robots.txt`, `404.html` all configured for immediate CF Pages deployment.

---

## 5. Review and Sign-Off

Please look through:
- [ ] Homepage (`index.html`) &mdash; branding, copy, products, prices
- [ ] Wholesale section &mdash; MOQ language, bullet points
- [ ] Grading Masterclass &mdash; technical accuracy of Single/Double/Super Double descriptions
- [ ] Privacy Policy (`privacy.html`) &mdash; 13 sections, check the `{{BKBC_*}}` placeholders where you want your data inserted
- [ ] 404 page (`404.html`) &mdash; fallback page when someone hits a bad URL
- [ ] Cookie banner &mdash; bottom of homepage

Once you're happy and have sent us the placeholder values, we'll:
1. Replace all `{{...}}` placeholders with your real data
2. Push to Cloudflare Pages
3. Wire your domain `blessedkrrb.com` + `www.blessedkrrb.com`
4. SSL + DNS activates within ~5 minutes
5. Your site is live

---

## 6. Questions?

Reach out to **Pejji Agency** on WhatsApp: +234 904 452 6924

---

**Built with precision by Pejji Agency.**
