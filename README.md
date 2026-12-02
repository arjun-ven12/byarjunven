# By Arjun Ven

An editorial personal site for arjunven.com. Astro renders its pages at build time. Cloudflare serves those pages as static assets and runs a small TypeScript Worker for newsletter signups and analytics.

## Run locally

Use Node 24 LTS (`nvm use` if you use nvm).

```sh
npm ci
npm run dev
```

Open the URL printed by Astro for live reload. To run the built site and its API on the local Cloudflare runtime:

```sh
npm run check
npm test
npm run build
npm run preview
```

Wrangler uses port 8787 by default. For live MailerLite testing, copy [.dev.vars.example](.dev.vars.example) to `.dev.vars` before starting Wrangler and use a dedicated test group and inbox. Without credentials, the form’s valid submission returns its service-unavailable state. Unit tests mock MailerLite and cover validation, accepted signups, duplicate counting, provider errors, rate limits, and analytics privacy signals.

## Publish or update content

- Essays live in `src/content/essays/`. The Markdown filename determines the URL. A published entry needs a title, description, publication date, body, and `draft: false`. Dates are interpreted in UTC. Set `announce: true` to list an upcoming title publicly. Rebuild after the publication date to publish a scheduled entry. Set `featured: true` on the essay you want to lead the archive. Use tags to influence related essays. Images in `public/images/` can be referenced as `/images/filename.webp`.
- Newsletter branding and metadata live in `src/lib/site.ts`. The standalone landing page is `/letters/`. The homepage, writing archive, and published essays have their own form source values.
- Configure the approved, locally hosted hero and About photos separately in `portraits` in `src/lib/site.ts` with `src`, `width`, and `height`. The hero uses the existing coastal photo until a portrait is configured. Set confirmed LinkedIn and Instagram URLs in the same file.
- Add intentional cross-links using `related` on an essay, product, or the Athena Labs feature. Reference keys take the form `essay:<slug>`, `product:<slug>`, and `research:athena-labs`. Only published essays and known destinations can appear. Research copy and scope live in `src/lib/research.ts`.
- Product descriptions, walkthroughs, and optional launch or waitlist links live in `src/lib/products.ts`. Add an `access` object with `href` and `label` when a public destination is confirmed.
- Case study Markdown lives in `src/pages/work/`. Each page links to the original. The case visuals were imported from the supplied Framer pages.
- Testimonials live in `src/lib/testimonials.ts` and render only when approved quotes are present. Each can include attribution, a photograph or logo, and the original recommendation link.

Example essay frontmatter:

```yaml
---
title: "Your essay title"
description: "A short description for the archive and sharing."
published: 2026-11-30
draft: false
featured: false
tags: [technology, writing]
---
```

Add the essay below the frontmatter and rebuild. The site generates the page, archive entry, and search metadata. It calculates the reading time from the Markdown body.

## Configure MailerLite

1. Create the **Letters from Arjun** subscriber group. For preview and local testing, use a separate group. Copy the group IDs and create an API token in **Integrations → MailerLite API**. See [MailerLite’s API key and group ID guide](https://www.mailerlite.com/help/where-to-find-the-mailerlite-api-key-groupid-and-documentation).
2. In **Subscribers → Fields**, create a text field whose API key is `signup_source`. The Worker records `home`, `newsletter`, `writing`, or `article`. If the field key differs, update `MAILERLITE_SOURCE_FIELD` in both Wrangler environments. Remove that variable to omit the custom field while keeping aggregate analytics.
3. Set **Arjun Ven** and **letters@arjunven.com** as the newsletter sender. Verify the sender and publish the authentication records MailerLite gives you. Enable double opt-in for API and integration signups if intended, and set up the welcome automation in MailerLite. The Worker leaves confirmation to the account configuration. See [MailerLite’s double opt-in guide](https://www.mailerlite.com/help/how-to-use-double-opt-in-when-collecting-subscribers).
4. Set `MAILERLITE_API_KEY` and `MAILERLITE_GROUP_ID` as encrypted Worker secrets. Put preview values on **byarjunven-preview** and production values on **byarjunven**. You can use the Workers dashboard or run these after the named Worker exists:

   ```sh
   npx wrangler secret put MAILERLITE_API_KEY --env preview
   npx wrangler secret put MAILERLITE_GROUP_ID --env preview
   ```

   On production, omit `--env preview` once the production Worker has been approved and created.

5. Use a test inbox to verify signup, the source field, confirmation when enabled, and the welcome email. Verify repeat signup behavior separately from new subscribers. MailerLite retains control of previously unsubscribed or suppressed addresses.

### Homepage embed review

Set `MAILERLITE_EMBED=true` when building the preview for form `p1uxyc`. The default build keeps the existing Worker-backed signup enabled. Use a test inbox you control to submit the embed, verify MailerLite receives the subscriber, and confirm the double opt-in email. Set `MAILERLITE_EMBED=true` in the production build environment only after that live test passes and the rollout is approved.

## Deploy to Cloudflare

### Preview

```sh
npx wrangler login
npx wrangler whoami
npm run check
npm test
npm run build
npm run preview:deploy
```

Enable Workers Analytics Engine in the Cloudflare dashboard before deploying with the configured datasets. The preview script deploys only the named **byarjunven-preview** Worker to a `workers.dev` URL. It uses separate rate-limit and analytics bindings and adds `X-Robots-Tag: noindex` to HTML. Configure preview secrets and test its URL. To validate packaging without uploading, run `npm run preview:deploy -- --dry-run` after building.

### Production domain after approval

1. Confirm **arjunven.com** is an active zone in the Cloudflare account. Review the existing apex and mail DNS records before switching the website.
2. Build again and deploy the production Worker with `npx wrangler deploy`. Configure production secrets on **byarjunven**.
3. In **Workers & Pages → byarjunven → Settings → Domains & Routes**, add **arjunven.com** as a **Custom Domain**. Cloudflare manages the DNS and TLS record for the Worker. If there is a conflicting apex record, coordinate the cutover in the zone. Preserve the existing MX and email authentication records. Redirect `www.arjunven.com` to the apex if both hostnames are in use. See [Cloudflare Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
4. Verify the canonical host, TLS, sitemap, product links, MailerLite subscription, and email delivery after cutover.

### Analytics

Workers Analytics Engine uses separate `arjunven_events` and `arjunven_preview_events` datasets. The Worker records a page path, a coarse referral category, and a product or signup placement where relevant. Browser tracking respects Global Privacy Control and Do Not Track. Newsletter conversion counts represent new subscriptions accepted by MailerLite, including those awaiting a double opt-in confirmation. Use MailerLite for confirmed-subscriber counts.

Run a query in the [Workers Analytics Engine SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/) after the first events arrive:

```sql
SELECT index1 AS event, blob1 AS page, blob2 AS referral, blob3 AS placement_or_product,
       SUM(_sample_interval * double1) AS total
FROM arjunven_events
WHERE timestamp > NOW() - INTERVAL '30' DAY
GROUP BY event, page, referral, placement_or_product
ORDER BY total DESC
```

For campaign links, use values such as `utm_source=instagram` and `utm_source=linkedin`.

## Launch checklist and copy review

### P0 · Prove the newsletter and release environment

- Create or confirm the preview and production MailerLite groups, API token, and `signup_source` field. Configure the sender, domain authentication, API double opt-in, and the welcome automation. Test new, repeated, and previously unsubscribed signups with a dedicated inbox. The Worker contract and browser states were tested with fixtures. Confirmation and email delivery require the live provider.
- Verify that `hello@arjunven.com` receives contact, access, and sales inquiries. Product CTAs currently use this mailbox.
- Set up a persistent preview in the owner’s Cloudflare account and enable Analytics Engine. The temporary Cloudflare preview has analytics disabled. Validate page views, referral categories, product CTAs, and accepted-signup events in the owner’s preview before cutover. Schedule the production DNS change after explicit approval.

### P1 · Approve launch content and product access

- Finalize the bodies, dates, descriptions, and featured selection for **Certainty as a human invention**, **Math of a life unlived**, **When intelligence becomes abundant, what becomes valuable**, **Tyranny of an objective function**, and **Illusion of singularity**. Publish approved essays or approve a launch with the five upcoming titles.
- **Athena** needs the public access or waitlist destination, Free and Pro availability and entitlements, current pricing if displayed, and approved screenshots. Confirm the scope of the privacy-first, enterprise-grade, business deployment, and autonomous execution claims against the release. The current workflow illustration is labeled.
- **Quant’s Trade** needs the public access or waitlist destination, current plans, and approved launch scope. The application repository documents Moomoo paper trading and says live trading is disabled pending external acceptance and explicit activation. “Autonomous live execution” is preserved for review. The portfolio, strategy, validation, and approvals captures use the product’s own Guided Trading Day interface and built-in demo data. Supply approved production captures of the strategy editor, backtesting, and simulation views if they should be shown at launch.
- Confirm the hero claims covering more than 16 products, over 10000 paid users, and collaboration reach in the millions. Review “agentic ai,” “10000,” and “millions of audiences,” Athena’s “objectices” and sentence fragment beginning “Helping.” The redesign standardizes the publication name as “Letters from Arjun.” Confirm the weekly cadence and “forever free” promise. The approved copy remains as supplied.
- **BlackSealed** uses both real-time/live and 15-minute delayed market data language. It also describes FIFO accounting and a weighted-average unrealized P&L example. Confirm their respective scope. **DisplayZen** compares a 5.5% waitlist-to-purchase rate with a 1.5% paid visitor-to-purchase rate. Confirm the denominators and sources for the “industry standard” comparisons. [BlackSealed source](https://arjunaravapalli.framer.website/work/stocks-and-deriavative-options) · [DisplayZen source](https://arjunaravapalli.framer.website/work/product-monetisation-growth)

### P2 · Complete supporting material

- Supply the direct public LinkedIn and Instagram profile URLs and add them in `src/lib/site.ts`. GitHub is visible. The LinkedIn search redirected to login and was omitted.
- Approve any testimonial quotes, attributions, and source links for republication. Supply approved portraits or logos if desired. The testimonial section renders when approved entries are present.

### Homepage source notes

- The original mobile-app case study reports 10,000+ paid Android downloads across seven apps in 12 months. This figure is reported by DisplayZen and is distinct from unique paid users. The homepage also uses wallpaper artwork from that case study. [Mobile-app case study](https://arjunaravapalli.framer.website/work/mobile-app-monetization-ux-optimisation)
- The original portfolio lists Accenture as a business analyst internship. The DisplayZen growth case study separately reports 200+ pre-launch waitlist signups. [Experience](https://arjunaravapalli.framer.website/#experience) · [Growth case study](https://arjunaravapalli.framer.website/work/product-monetisation-growth)

## Editorial palettes

The default palette uses warm white, ivory, and deep navy. On local or `workers.dev` previews, add `?palette=porcelain` or `?palette=original` to review earlier treatments. Use `?palette=editorial-white` to return to the default. The tokens are in `src/styles/palettes.css`.

### Credibility and attribution

- **DisplayZen and Google Play.** The app case study reports 10,000+ paid downloads, a 4.7/5 average across 300+ reviews, and a peak of #2 in Paid Customization. The older portfolio reports a different duration for the ranking, so the preview states the historical peak. These are portfolio-reported figures. [App case study](https://arjunaravapalli.framer.website/work/mobile-app-monetization-ux-optimisation)
- **Accenture.** The original experience section lists Business Analyst Intern. [Original portfolio](https://arjunaravapalli.framer.website/#experience)
- **Collaborations.** Jan Mraz, Sahil Jasuja (`iamsahiljasuja`), `alexrcopy`, `i.copywrite_`, and `yourwallpapers` are listed in the original Framer portfolio. Atheros and The Pause Marketing corroborate Jan’s and Sahil’s professional roles. The other three appear under their archived handles. The Android app case study reports 15+ creator collaborations across DisplayZen’s network. [Original portfolio](https://arjunaravapalli.framer.website/#experience) · [Atheros founding team](https://builder.atheros.ai/about) · [The Pause Marketing](https://thepausemarketing.com/) · [App case study results](https://arjunaravapalli.framer.website/work/mobile-app-monetization-ux-optimisation#results)
- **Testimonials.** Jan Mraz and Angelo Libero reviewed the Market Driven Design eBook. Dave Majka is attributed as Founder, Droidbeauty in the Webflow portfolio. Each quote uses the wording and punctuation of its cited source. [Jan Mraz in the original portfolio](https://arjunaravapalli.framer.website/#experience) · [eBook context and Angelo Libero quote](https://www.displayzendev.com/opbsystem) · [Dave Majka in the older portfolio](https://arjun-aravapalli-portfolio.webflow.io/)

### Awaiting approval

- Confirm republishing permissions for collaborator and testimonial portraits or logos, and confirm current profile destinations for `alexrcopy`, `i.copywrite_`, and `yourwallpapers`. Preet.designs, Skelinrodriguez, and Droidbeauty appear in the older roster. Confirm whether to add them to the new roster.
- Confirm Haris/Hariz Mazhar attribution and the preferred source version of the Amine Tiffrent and Raj Arya testimonials before expanding the selection.
- Athena’s approved copy includes “objectices” and the fragment beginning “Helping individuals.” Its existing Enterprise Grade label stays on the dedicated page pending substantiation before wider use. Confirm the Free To Start and Business Solutions Available labels against the launch scope. The homepage retains the approved Quant’s Trade description, including the live-execution claim. Its dedicated page carries the documented availability context.
