# Samuel Williams: portfolio site

Personal portfolio site for Samuel Williams, a second-year Politics & IR student at the University of Bath, looking for a placement year in 2027/28. The audience is broad: policy, the public sector, communications, operations, risk or wider corporate teams. The site must not suggest Samuel is *only* targeting political risk. The site is a hub: the single link on the CV and LinkedIn. Weekly risk briefs live on Substack (https://basecases.substack.com/). This site links to them and does not host them.

Samuel is a beginner. When something needs doing by hand, explain it in plain, numbered steps.

Publishing (Dec 2026, Samuel's request): push and merge site changes yourself once the checks below pass. Open a PR, then merge it; don't wait for Samuel to merge.

## Hard rules

### Contact and personal details
- The only contact email is **samuelwilliams2502@gmail.com**. Never use, add or suggest the University of Bath email address anywhere on the site.
- Contact is by `mailto:` link only. No contact forms.
- `materials/` holds private working files (CV source, links). It is in `.gitignore` and must never be pushed to GitHub. The public copy of the CV is `files/Samuel_Williams_CV.pdf`.

### Name
- The name is **Samuel Williams** everywhere on the site: header, page titles, footer and metadata.
- Exceptions:
  - The byline on the Published work page stays **"By Sam Williams"**, exactly as it appears in the Geopolitical Monitor article.
  - The schema.org JSON-LD in `index.html` (a Person, plus the Wexit Article with that Person as author) uses `name` **"Samuel C. Williams"** and `alternateName` **"Sam Williams"**, and the home page meta description starts **"Samuel C. Williams, University of Bath"**. These are for search engines; keep them.

### Wording
- **UK English spelling throughout** (organisation, analyse, summarise, centre, programme, colour, practise as a verb, licence as a noun). Don't change proper names, publication names, article titles or quoted text.
- The home page intro and the bio are Samuel's own words. Do not reword them; only layout fixes are allowed. On the Tools page, paragraphs marked with a "Samuel's own wording" comment must not be reworded.
- Never use the phrase "AI workflows", on any page, in any form.
- The Tools page is now **AI-powered projects** (`tools.html`, still at the `tools` URL; nav label "AI projects"). Its content comes from Samuel's own list (Dec 2026), grouped as: Career and portfolio (this website, PRI peril scorecard, Base Case, placement scanners), Client work (European PE Deal Alert, European PE Litigation Alert, SEO for sallykillick.co.uk). Never name the client for the two PE alerts, or link to them: the work may have gone through a consultancy, Uni and learning (academic research tool, revision quiz pages, Harf), Watts Wrong (public website, internal operations site, sourcing automation, Android hub) and For fun (Now Playing). Section headings on this page are full-size h2s (not gold kickers), at Samuel's request. Keep each entry short: title, one meta line, one or two sentences. Unfinished projects carry "(Ongoing)" after the title, explained by a one-line note under the page intro. Describe them accurately and never invent figures or outcomes. The PRI scorecard is a peril screening tool; never call it "pricing". The morning briefing was removed; do not add it back.
- Describe the Wexit pickup exactly as follows, with no stronger wording (not "cited by", "praised by", etc.):
  - Featured on RealClearWorld (never "syndicated by": RealClearWorld linked to and curated the piece, it did not republish it)
  - Linked as a source in a TriplePundit article (June 2026)
  - Listed in Refdesk.ca sources alongside The Globe and Mail, CBC and The Walrus
- Do not mention the University of Calgary anywhere on the site. It was removed by choice.
- The weekly series is called **Base Case**. Its Substack is exactly `https://basecases.substack.com/` (subscribe page: `https://basecases.substack.com/subscribe`). Use that exact URL for every Substack link. "Base Case" is linked in the footer of every page.
- The Weekly series page description is Samuel's own words: "A weekly political risk brief: one development, what it means, and a forecast I'm held to." Don't reword it.

### Forecast data
- Sample forecast data (`data/sample-forecasts.csv`) is for **local preview only**. `js/scorecard.js` loads it only on localhost, and the file is git-ignored.
- Before anything is published, `FORECASTS_CSV_URL` in `js/scorecard.js` must point to the empty `data/forecasts.csv` (headers only) or to Samuel's real published Google Sheet CSV. The live site must never show sample forecasts. With no real data it must show "currently 0 resolved".
- Live source (since Nov 2026): Samuel's published Google Sheet CSV, set in `FORECASTS_CSV_URL`. `data/forecasts.csv` stays as the empty fallback.
- Never put sample or made-up rows into `data/forecasts.csv`.
- CSV columns: `id, question, probability, date_made, resolve_by, outcome (1/0/blank), brief_url`.
- Headline Brier score and hit rate appear only once 10 or more forecasts have resolved. Hit rate: a forecast above 50% that happened, or below 50% that didn't, is a hit; exactly 50% is excluded.

### Design: risk consultancy research publication (Control Risks / Eurasia Group reports)
All values live as CSS variables at the top of `css/style.css`.

Colours
- Page background: warm off-white `#F2EFE7` (deepened from #F7F5F0 in Nov 2026 so it reads clearly as off-white, not white)
- Body text: `#1E2430`
- Primary: deep navy `#14213D` for the header band, footer band and headings
- Accent: muted gold `#A8823A`, used sparingly for kicker labels, thin rules and the active nav underline. Never use it for large areas.
- Panels (featured items, scorecard stats): background `#ECEAE3`, 1px border `#D9D5CA`
- Section rules: 1px `#D9D5CA`
- Links: navy. Links in running text (paragraphs and lists in `main`) have a 1px underline in muted `#A8A49A` that turns navy on hover. Do not make them semibold. Other links (headings, nav, footer, tables) are underlined on hover only.

Dark mode (Dec 2026, Sam's request)
- Starts in the visitor's system setting; a small sun/moon switch at the end of the header nav overrides it. A one-line script in each page's `<head>` sets `data-theme` on `<html>` before the page draws (copy it into any new page); `js/nav.js` handles the switch and saves the choice in a `theme` cookie on `.samuelcwilliams.co.uk`, so it carries across both sites. Dark colours live in `@media screen { :root[data-theme="dark"] { … } }` in `css/style.css`, so print stays light. Without JavaScript the site shows light.
- Palette swap only: page `#12161D`, text `#DAD7CF`, headings and links warm cream `#ECE6D6` (the `--navy` variable), gold lifted to `#C39A4E`, panels `#1A1F28`, rules `#2D3440`, muted `#9BA2AE`. Header and footer bands stay navy `#14213D` (`--band`). Primary button turns cream with dark text.
- Use the variables for any new colour so it works in both modes, and check changes in light and dark. The scorecard site has a matching dark theme: change both together.

Typography (self-hosted in `/fonts`, nothing loads from external servers)
- Headings and body: **Source Serif 4** (`fonts/source-serif-4-latin-wght-*.woff2`)
- Navigation, small labels, dates, table headers and stat figures: **Inter** (`fonts/inter-latin-wght-normal.woff2`)
- Body 18px, line-height 1.65. H1 40px, H2 26px (H1 32px and H2 23px below 640px).
- Kicker labels above headings: Inter, 12px, uppercase, letter-spacing 0.08em, gold (e.g. PUBLISHED ANALYSIS, FORECAST RECORD, WEEKLY SERIES).
- Tabular figures for all numbers in the scorecard.

Layout
- Full-width navy header band: "Samuel Williams" in Source Serif 4, white, on the left, with the Inter subtitle "Politics & International Relations, University of Bath" beneath. Nav links in white Inter on the right. It wraps cleanly on mobile. Nav order: Home, Published work, Weekly series ▾ (dropdown: Base Case briefs → `briefs`, Forecast record → `scorecard`), PRI scorecard (hidden for now, see below), AI projects, CV & contact. The dropdown is a button driven by `js/nav.js` (click/tap, Esc, outside click; opens in place on phones); the same markup, CSS and script are on the scorecard site. There is a 2px gold rule along the bottom.
- A 1360px page frame (`.container`) for the header, content and footer, the same width as pri.samuelcwilliams.co.uk (widened Dec 2026 at Samuel's request). Sections, panels, stat grids and tables use the full frame; paragraphs and text lists keep a 72ch reading measure (`--measure`), the home intro 60ch. The header must stay pixel-identical to the scorecard site's header: change both together.
- The featured Wexit item on the home page goes in a panel with a 3px gold left border: title, publication and date, a one-line summary, and the pickup list.
- Scorecard: headline stats in 2–3 panels side by side, stacking on mobile, with large Inter figures and small uppercase labels. Tables use thin horizontal rules only, never vertical lines. Below 640px, tables become stacked rows so nothing scrolls sideways.
- Thin `#D9D5CA` rules between sections, with generous white space.
- Full-width navy footer band: email, LinkedIn and CV link in small white Inter.

Keep out
- No images, maps, globes, gradients, shadows heavier than a hairline, rounded "app-style" cards or animations/transitions.

General
- Must work well on mobile. Check every change at phone width (about 375px) for sideways scrolling.
- Must look credible to firms like Control Risks or Eurasia Group: understated, precise, no hype.

### Tech
- Plain HTML, CSS and JavaScript only. No frameworks, libraries, package managers or build steps.
- Hosted on GitHub Pages from the repository root. All links are relative.
- Clean URLs (Dec 2026): internal links, canonical/og URLs and `sitemap.xml` use pages without `.html` (`published`, `briefs`, `scorecard`, `tools`, `cv`, and `./` for home). The files keep their `.html` names, so old `.html` links on CVs and elsewhere still work. Never link with `.html` again. `_config.yml` stops Pages from publishing CLAUDE.md, README.md and .claude/.
- Custom domain: **samuelcwilliams.co.uk** (apex is the main address; www redirects to it via GitHub Pages). The `CNAME` file in the root must contain exactly `samuelcwilliams.co.uk`. Never delete it, rename it or add it to `_config.yml` exclude or `.gitignore`. DNS setup steps are in README.md.
- One stylesheet: `css/style.css`, linked as `css/style.css?v=YYYYMMDD-N` in all six pages. Bump that version in every page whenever the CSS changes, or returning visitors keep the old cached file for a while. The header band and footer band are repeated in each page, so change them in all six pages together.

## PRI scorecard: hidden (Dec 2026)
Samuel asked to hide the PRI scorecard until its write-up is finished. The subdomain (pri.samuelcwilliams.co.uk) stays live and attached; only the links to it from this site are hidden. The one exception: the AI-powered projects page lists it as "PRI peril scorecard (Ongoing)" with a link to its GitHub repo only. Don't link to the subdomain until Samuel asks. To restore:
1. Remove the `<!-- PRI-HIDDEN ... -->` comment wrappers (nav link in all six pages; the "Built" fact and the Country risk section in `index.html`; the "open the scorecard" link in `tools.html`). Search the files for `PRI-HIDDEN`.
2. Swap `images/og-card-with-pri.png` back to `images/og-card.png`.
3. Put back "the PRI peril scorecard, " in the og/twitter image alt text on all six pages, and in the `tools.html` meta descriptions put back "country risk, " and "a political risk insurance peril scorecard, ".
4. Restore the nav link on the scorecard site too if it was hidden there.

## Layout
- `index.html`: home (intro, featured Wexit panel, scorecard link, bio)
- `published.html`, `briefs.html`, `scorecard.html`, `tools.html`, `cv.html`
- `briefs.html`: the list of Substack briefs is hand-written static HTML (no JavaScript), so crawlers that don't run JavaScript can read it. Substack's feed can't be read from the browser.
- `js/scorecard.js`, `data/forecasts.csv`, `data/sample-forecasts.csv` (local only)
- `fonts/`: self-hosted woff2 files plus their OFL licences
- `sitemap.xml` and `robots.txt`: for Google Search Console. If a page is added, removed or renamed, update `sitemap.xml` too and bump its `lastmod` dates.

## Local preview
`python serve.py` from the project root, then open http://localhost:8000. (`serve.py` is a small local server that, like GitHub Pages, serves `/published` from `published.html`; plain `python -m http.server` would 404 on the clean links.) Add `?live` to scorecard.html to preview the live (non-sample) state.

## Checks before finishing any change
- The only email is samuelwilliams2502@gmail.com, and there is no Bath address.
- "Samuel Williams" everywhere, apart from the "By Sam Williams" byline and the home page JSON-LD and meta description (see Name).
- UK spelling throughout the site text.
- No "AI workflows", no University of Calgary and no morning briefing anywhere in the site files.
- Sample data is still local-only (`?live` shows "currently 0 resolved" unless real data is connected).
- No sideways scrolling at 375px, and no console errors.
