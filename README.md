# MLSA-AAU website
Static HTML, shared CSS and minimal JavaScript. No build or dependencies. Serve from the root of a static web server (not by double-clicking HTML). Each page has its own directory and canonical URL. To add News later, create news/index.html, add the navigation link to each page, and update sitemap.xml. No blog or admin panel is included.

## Deploy
1. Extract this archive. Create a GitHub repository and upload the contents of the extracted folder to its root (index.html must be at the root). Commit to main.
2. In Vercel choose Add New > Project, import the GitHub repository, select Other as framework preset, leave build command and output directory unset, and deploy. Root directory is the repository root.
3. In the project Settings > Domains add mlsa-aau.pro.et. Copy the exact DNS record type, name and value Vercel displays.
4. In Yegarahost open the DNS zone for mlsa-aau.pro.et and add or update those records. Remove conflicting records for the same host only; preserve unrelated records such as mail records. If DNS is hosted elsewhere, edit the authoritative DNS provider instead.
5. Return to Vercel and verify the domain. Wait for DNS propagation and automatic HTTPS certificate issuance. Open https://mlsa-aau.pro.et/ and test all pages and links. No DNS values are guessed here.

## Fill before launch
- [EMAIL] in all footers and contact page; use a mailto link once confirmed.
- [ADDRESS: Department of Medical Laboratory Sciences, College of Health Sciences, AAU] in all footers and contact page.
- [GOOGLE FORM] on Join; replace with actual form link.
- [REAL PHOTO NEEDED] on Home: association group photo and fundraising movie night photo or real event artwork.
- Date TBA on Home: replace when confirmed.
- Review the purpose-derived mission and vision wording; no official mission/vision text was supplied.
- Add later: official core values, partners, gallery, News and admin panel.

## Checks
All six pages rendered in Chromium at 375px and 1440px using inlined local CSS, JS and image bytes because browser URL navigation is blocked in this environment. All 12 combinations passed one H1, no horizontal overflow, image decoding, mobile menu and Escape behavior, and no JavaScript console errors in this harness. Internal link target files exist. External Telegram and LinkedIn links match source exactly; live destinations and production deployment not verified. Full WCAG conformance and real-device testing are not certified. Posters open as direct image links, with browser Back to return. Photos and posters converted to WebP; logo and favicon preserved. The three brand colors are logo-derived navy, white and muted blue; other colors are neutral greys. No gradients, pill buttons, animations, icon packs, reviews or three-column grids in the new interface. Only supplied membership counts and dates are used in copy. Mission and vision are proposed wording derived from supplied purpose, not verified official statements.
