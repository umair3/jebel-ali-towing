# Jebel Ali Towing

Fast, static Astro website for urgent towing enquiries in Jebel Ali, Dubai. Includes
sticky call/WhatsApp actions, nine local coverage pages, eight service pages,
location-sharing instructions, an optional map, local business schema, sitemap
and a transparent quote checklist. No external fonts, analytics SDKs or stock
photos presented as real fleet photos.

## Run and publish

Requires Node.js 22.12+ (or supported newer Node) and npm.

```sh
npm ci
cp .env.example .env
npm run dev
```

Set `SITE_URL` to your owned HTTPS origin and `PUBLIC_PHONE` / `PUBLIC_WHATSAPP`
to your real dispatch numbers (`+971` followed by 8 or 9 digits, no spaces).
These values are public, not secrets. The WhatsApp number must have an active
WhatsApp account. Set `DISPATCH_24_7_CONFIRMED=true` only after verifying
round-the-clock dispatch. A production build refuses missing/invalid contact
details or unconfirmed 24/7 availability.

```sh
npm run build
npm run preview
```

Deploy `dist/` to a static host with HTTPS and a custom 404 page. Keep trailing
slashes in page URLs. For a **non-public preview only**, run
`PREVIEW_SITE=true npm run build`; preview pages are noindex and robots disallows
crawling. Disable that flag and rebuild for production. Submit `/sitemap.xml`
to Google Search Console after connecting the real domain.

Before launch, confirm all listed services, areas and 24/7 dispatch availability.
Edit `src/data/business.js` if equipment or coverage differs. No fixed arrival
time, prices, review scores, street address or storefront are invented.
Only set `PUBLIC_RESPONSE_TIME` after measuring a supportable local estimate.
Add owned truck photos to `public/` and the `business.photos` array
(`{ src: '/your-photo.webp', alt: 'Accurate description' }`); compress them and
preserve the displayed aspect ratio. The default artwork is labelled as an
illustration. Add genuine, permissioned reviews to `business.reviews`
(`{ text, author, url }`, with the original HTTPS review URL). Never invent reviews
or ratings. Publish verified rates if available; otherwise keep the quote-first
rules. No structured ratings or unverified opening hours are emitted.

There was no existing test/lint infrastructure. Validate with `npm run build`,
`npm audit`, and browser checks on desktop and mobile. Check every tel/WhatsApp
link on a real phone, deep links, map, keyboard focus, sticky controls, and
production sitemap/robots/canonical URLs. Measure cold mobile loading using
Lighthouse or PageSpeed Insights after deployment; a sub-two-second load is a
target, not a guarantee.

## External launch checklist

These account/operational steps cannot be completed by website code:

- Register the chosen domain; provision a dedicated Dubai dispatch line with
  reliable 24/7 answering and missed-call alerts. Confirm fleet capacity and
  service-zone access, including JAFZA gates.
- Claim and verify Google Business Profile. Use **Towing Service** as the primary
  category; choose only accurate available secondary categories. Set real hours,
  service areas (Jebel Ali, JAFZA, Al Furjan, Discovery Gardens and nearby routes),
  phone and URL. Do not list a fictitious storefront. Upload real fleet/service
  photos and request honest reviews from actual customers.
- Keep name, area/address where applicable, and phone consistent across GBP,
  this site and reputable UAE directories. Link campaigns to the matching local
  or service page. Verify Search Console and submit the sitemap.
- Launch geographically targeted Google Search campaigns for “towing near me”,
  “24/7 recovery Jebel Ali”, “flatbed towing Sheikh Zayed Road” and “JAFZA breakdown
  recovery”. Use call assets and call-focused formats currently offered by Google,
  exclude unrelated searches, and schedule ads only when calls can be answered.
  Check Local Services Ads eligibility for this category and UAE market first;
  availability is not assumed.
- Choose a call-tracking provider and configure duration, connected calls,
  missed calls, source attribution and callback reporting. Keep the primary NAP
  number consistent; any dynamic number insertion must update **all** tel links
  and visible numbers and be tested. Comply with UAE privacy rules and disclose
  tracking/recording before enabling it.

Call and WhatsApp links emit a `towing:contact` browser event with
`{ channel, placement, path }`. A consent-aware analytics integration can listen
to it without blocking navigation. No data is sent by default; clicks are not
connected calls. Do not add location pins, phone numbers or message contents to
analytics. Update `/privacy/` if tracking or recording is introduced.

No organic listing, map-pack placement, ad impression, arrival time or call
volume is guaranteed. Track actual calls and refine service areas and campaigns.

## Dependency security

The package overrides select patched versions of Astro's transitive CSS
selector dependencies. Retain them until upstream dependency ranges resolve
the audited advisories without overrides; check compatibility and `npm audit`
when updating Astro.
