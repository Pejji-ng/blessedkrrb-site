# BKBC Site &mdash; Ops Runbook (Pejji Internal)

This file is for the Pejji team only. Do not share with clients.

---

## Deployment target
- GitHub: `Pejji-ng/blessedkrrb-site`
- Hosting: Cloudflare Pages
- Domain: `blessedkrrb.com` (apex) + `www.blessedkrrb.com` (www)
- Zone: Cloudflare Registrar (already registered, NS on maeve + walt)

## Placeholders to replace before go-live

Files containing placeholders:
- `index.html` &mdash; `{{BKBC_GA4_ID}}` (x2), `{{BKBC_INSTAGRAM_HANDLE}}` (x2)
- `privacy.html` &mdash; `{{BKBC_GA4_ID}}` (x2), `{{BKBC_CONTACT_EMAIL}}` (x2), `{{BKBC_WHATSAPP_NUMBER}}` (x2), `{{BKBC_BUSINESS_ADDRESS}}` (x1)
- `404.html` &mdash; `{{BKBC_GA4_ID}}` (x2)
- `js/app.js` &mdash; `{{BKBC_WHATSAPP_NUMBER}}` (x1, used for all wa.me links via `BKBC_WHATSAPP_NUMBER` const)

### Sweep commands (after client sends values)
```bash
# Set variables
WA="2348012345678"   # client's real WhatsApp, no +, no spaces
IG="blessedkingbeauty"
GA="G-XXXXXXXXXX"
EMAIL="hello@blessedkrrb.com"
ADDR="12 Adeniran Ogunsanya St, Surulere"

# Batch replace
sed -i "s|{{BKBC_WHATSAPP_NUMBER}}|$WA|g" index.html privacy.html 404.html js/app.js
sed -i "s|{{BKBC_INSTAGRAM_HANDLE}}|$IG|g" index.html privacy.html 404.html
sed -i "s|{{BKBC_GA4_ID}}|$GA|g" index.html privacy.html 404.html
sed -i "s|{{BKBC_CONTACT_EMAIL}}|$EMAIL|g" privacy.html
sed -i "s|{{BKBC_BUSINESS_ADDRESS}}|$ADDR|g" privacy.html

# Verify zero remaining placeholders
grep -r "{{BKBC_" . --include="*.html" --include="*.js" || echo "All placeholders filled."
```

### If client skips GA
```bash
# Remove GA script blocks and drop googletagmanager from CSP
# Manual: delete the 2 <script> blocks at the top of each html head
# Then in _headers CSP, remove 'https://www.googletagmanager.com'
```

## CF Pages deploy checklist

1. Push main branch to Pejji-ng/blessedkrrb-site
2. CF dashboard -> Workers & Pages -> Create -> Connect to Git
3. Select `Pejji-ng/blessedkrrb-site`, branch `main`
4. Build settings: **None** framework preset, **no build command**, output directory = `.` (root, static site)
5. Deploy
6. Once first deploy OK -> Custom domains -> Add `blessedkrrb.com` AND `www.blessedkrrb.com`
7. CF auto-creates both CNAME records
8. Wait ~3 min for SSL provisioning
9. Verify: `curl -I https://blessedkrrb.com/` returns 200 + all 7 security headers

## Post-deploy verification

```bash
# Headers check
curl -sI https://blessedkrrb.com/ | grep -iE "(content-security|x-frame|strict-transport|permissions|referrer|x-content|x-xss)"

# Expect 7 headers. If any missing, _headers file did not deploy properly.

# Placeholder check (should return 0 matches)
curl -s https://blessedkrrb.com/ | grep -c "{{BKBC_"

# NDPA link works
curl -sI https://blessedkrrb.com/privacy.html | head -1
```

## Add to uptime monitor
After go-live, add both URLs to the Securva monitor URL list:
- `https://blessedkrrb.com/`
- `https://www.blessedkrrb.com/`

---

## Known limitations / future upgrades
- Paystack is SIMULATED (JS fakes a 2.5s wait then shows success). Real Paystack wiring requires client account + public key + inline SDK swap in js/app.js.
- "Instagram Live Feed" section uses static product images. Real feed requires IG Graph API token or a 3rd-party widget.
- Contact form on checkout does NOT actually submit anywhere (simulation only). If real orders are needed, either wire Web3Forms / Formspree OR tell client to use WhatsApp flow instead.

## Rollback
If a post-deploy issue appears, CF Pages has per-deploy rollback. Go to the Pages project -> Deployments -> select a previous deployment -> Rollback. Takes ~30 sec.
