# Changelog

All notable changes to CV Manager will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/), versioning follows [Semantic Versioning](https://semver.org/).

## [1.53.1] - 2026-12-30

### Fixed
- **Updated two transitive dependencies to clear two new moderate advisories** (#201, #202; `npm audit` reports 0 vulnerabilities again). `minimatch` moves from 11.0.10 to 11.0.31, fixing GHSA-p9q2-3w37-w9wr (superlinear compile time for crafted patterns, affecting 11.0.0 to 11.0.24); its helpers `brace-expansion` and `@isaacs/nonrecursive-glob-match` move to 5.1.6 and 1.1.14. It comes in through `archiver@8.0.0` → `readdir-glob@3.0.0`, and CV Manager's static-site export only calls archiver's `.append()` and `.file()`, never `.glob()` or `.directory()`, so the matcher was never fed attacker-controlled patterns. `semver` moves from 7.7.4 to 7.8.6, fixing GHSA-rfgr-cjwv-66j6 (regular-expression denial of service in range parsing, affecting 7.0.0 to 7.8.5); it is only used while `better-sqlite3` is installed (`prebuild-install` → `node-abi`), not by the running app.

### Changed
- **Releases are now published automatically.** Merging a version bump to `main` builds the image, pushes it to Docker Hub as `vincentmakes/cv-manager` and creates the GitHub release from this changelog (`.github/workflows/release.yml`). Besides `latest`, every release now also has version tags (`1.53.1`, `1.53`, `1`), so a specific version can be pinned or rolled back to. The image name, architecture and manifest format are unchanged, so existing installs, including Unraid, keep updating as before.

## [1.53.0] - 2026-12-15

### Added
- **Start and end dates on Featured Projects** (#196). The project edit dialog has optional **Start Date** / **End Date** fields, which take the same formats as work experience and education (`2023-04`, `Apr 2023`, `2023`) and are validated the same way. The dates show under the project title on the admin card, the public site (including the server-rendered HTML and the static-site export) and in print, inline after the title in compact print, as a `Period:` line in the ATS plain-text export, and under the project title in the ATS PDF. A start date with no end date reads `Apr 2023 - Present` (localized); with no dates, nothing is shown. The `projects` table gains `start_date` / `end_date` columns through an automatic migration, and the dates are kept through dataset save/load, JSON import/export, undo/redo and the public API.

### Changed
- **Certifications now show their validity range when an expiry date is set** (#197). The expiry date could already be entered but was never displayed. Certification cards (admin, public site, server-rendered HTML, static-site export), the ATS plain-text export and the ATS PDF now read `Jan 2023 - Jan 2026`. A certification without an expiry date still shows only its issue date, never "Present". The expiry date carries the schema.org `expires` itemprop.

### Fixed
- **The `datetime` attribute of rendered date ranges is now attribute-escaped.** `formatDateRange()` wrote the raw stored date into `<time datetime="…">`, so a date string containing a double quote (possible through JSON import) could break out of the attribute. This affected experience and education dates and would now also have affected certification and project dates.

## [1.52.2] - 2026-12-02

### Fixed
- **Moved the forced `minimatch` from 11.0.3 to 11.0.10, clearing three new advisories** (`npm audit` now reports 0 vulnerabilities again). minimatch 11.0.3 came in through `archiver@8.0.0` → `readdir-glob@3.0.0` via the `package.json` override and was affected by GHSA-cf2h-pxjq-68xw (CVE-2026-140008, high: quadratic compile time for long wildcard patterns), GHSA-c859-jr93-m5j4 (`minimatch.escape()` output matching more or less than the literal input) and GHSA-hqmv-qgp3-jx75 (the global pattern cache retaining large expansions, leading to memory exhaustion); 11.0.8 is the first release fixing all three. Its helper `@isaacs/nonrecursive-glob-match` moves from 1.0.3 to 1.1.0. CV Manager's static-site export only calls archiver's `.append()` and `.file()`, never `.glob()` or `.directory()`, so the matcher was never fed attacker-controlled patterns. The override floor in `package.json` moved from `^11.0.1` to `^11.0.8`. archiver 8.0.0 is still the newest release and still pins `readdir-glob ^3.0.0`, which asks for minimatch 10, so the override stays.

## [1.52.1] - 2026-11-01

### Fixed
- **Cleared the last outstanding `npm audit` advisory** (`npm audit` now reports 0 vulnerabilities). `minimatch` 10.2.6 (GHSA-g3hv-75wg-m249, moderate: globparts amplification denial of service) was pinned by `readdir-glob@3.0.0`, the newest release, whose `^10.2.2` range cannot reach the fix in 11.0.1. `package.json` now carries an npm `overrides` entry forcing `minimatch` to `^11.0.1`. `readdir-glob` only uses the `Minimatch` constructor and `.match()`, both unchanged in minimatch 11, and archiver's `.append()`, `.file()`, `.glob()` and `.directory()` were verified to still work with the override — CV Manager's static-site export only uses the first two. The override can be removed once `readdir-glob` moves to minimatch 11 upstream.

## [1.52.0] - 2026-11-01

### Changed
- **Upgraded `archiver` from 7.0.1 to 8.0.0 and adapted the static-site export to its new API** (#192). archiver 8 is ESM-only and no longer exports the `archiver(format, options)` factory — it exports `ZipArchive` / `TarArchive` / `JsonArchive` classes instead. The Dependabot bump alone left `GET /api/export/static-site` throwing `TypeError: archiver is not a function` (surfaced as a 500 "Failed to generate static site"), which CI did not catch because the endpoint had no test. `src/server.js` now does `const { ZipArchive } = require('archiver')` and `new ZipArchive({ zlib: { level: 9 } })`, and attaches an `error` listener to the archive so a failure mid-stream is logged and the response is ended instead of becoming an unhandled rejection. Loading an ESM package via `require()` needs Node 20.19+ (or 22.12+); `package.json` now declares `"engines": { "node": ">=20.19.0" }`. The Dockerfile (`node:20-alpine`) and CI already run a qualifying 20.x. The upgrade also drops `archiver-utils`, `glob` and the old `minimatch` 5 / 9 trees from the dependency graph.
- **Bumped `body-parser` from 2.3.0 to 2.4.0** (#192) to patch CVE-2026-111181 (GHSA-27r3-jxmh-p828, high severity): a single unauthenticated request with `Content-Encoding: gzip` whose body is one valid compressed frame followed by trailing bytes crashed the Node.js process via an unhandled error on the finished inflate stream. Default options were affected, and the admin server mounts `express.json({ limit: '10mb' })` globally, so this path was reachable. Also bumps `qs` 6.16.0 → 6.17.1 (GHSA-6pq8-jhm2-2vcw, moderate: `qs.stringify` with `arrayFormat: 'comma'` throwing on a non-callable `toString`; CV Manager never calls `qs.stringify` and Express 5 uses the simple query parser, so not reachable) and removes `glob` entirely (GHSA-3g3m-2fjr-6pw4), which only ever came in through archiver's unused glob support.
- **Remaining advisory, documented:** `npm audit` still reports `minimatch` 10.2.6 (GHSA-g3hv-75wg-m249, moderate, globparts amplification) because `readdir-glob@3.0.0` — the newest release — pins `minimatch ^10.2.2` and the fix is in 11.0.1. It is only reachable through `archive.glob()` / `archive.directory()`, which CV Manager does not use; it will clear when readdir-glob moves to minimatch 11.

### Added
- **Regression test for the static-site ZIP export** (`tests/backend.test.js`, `Static site export (ZIP)` block): asserts a 200, `application/zip`, the `PK` magic bytes and the presence of `index.html`, `data.json` and the shared CSS/JS/i18n entries. This endpoint had no coverage before, which is how the archiver 8 breakage got past CI.

## [1.51.3] - 2026-10-31

### Fixed
- **Bumped `multer` from 2.4.0 to 2.5.0** (#191) to patch CVE-2026-113872 (GHSA-q7qp-rjg7-q26m, high severity): a single unauthenticated request that is aborted while an asynchronous `fileFilter` is still pending could resume an already torn-down parsing stream and crash the Node.js process with an unhandled `'error'` event. CV Manager's five upload handlers in `src/server.js` all use synchronous `fileFilter` callbacks, so the crash path was not reachable, but the dependency is now patched regardless. 2.5.0 also accepts a field value of exactly `limits.fieldSize` bytes and no longer attempts to unlink an undefined path after a `LIMIT_FILE_SIZE` abort. No code changes required.

## [1.51.2] - 2026-10-14

### Fixed
- **Cleared all outstanding `npm audit` advisories** (`npm audit` now reports 0 vulnerabilities). `multer` 2.3.0 → 2.4.0 patches GHSA-3pph-fpjx-jg34 (disk-fill denial of service from orphaned writes on aborted uploads), which affected the admin server's image upload endpoints. The transitive `proxy-addr` 2.0.7 → 2.0.8 (via `express`) patches the critical GHSA-jqcg-44mw-7w3h (IP spoofing via IPv4-mapped IPv6 trust subnets); CV Manager does not enable `trust proxy`, so the vulnerable path was not reachable, but the per-IP rate limiters depend on `req.ip` being correct if it ever is. The transitive `brace-expansion` 2.1.4 → 2.1.7 (via `archiver`) patches GHSA-q2hr-2g5m-vwhr, GHSA-qhr7-859c-m2p7 and GHSA-6j4f-fj2g-mc7p (CPU/stack-exhaustion denial of service); it only ever expanded glob patterns supplied by the app itself.

## [1.51.1] - 2026-10-14

### Fixed
- Hint text under Key Highlights and Bullet Points fields no longer tells users to start a line with `-` for a bullet; these fields always render each line as a bullet (#186).

## [1.51.0] - 2026-09-09

### Changed
- **Upgraded `express` from 4.22.2 to 5.2.1 and `multer` from 2.2.0 to 2.3.0**, clearing all four outstanding security advisories (`npm audit` now reports 0 vulnerabilities). `multer` 2.3.0 patches three denial-of-service issues: GHSA-wc9g-mqfw-jrwm (crafted multipart field names), GHSA-qfvm-cv95-jqjf (file-descriptor leak on aborted uploads) and GHSA-535w-7cp7-47q4 (oversized array index in field names), plus the low-severity GHSA-qvfw-j98x-7q72 file-size-limit bypass. The `express` upgrade pulls in `qs` 6.16.0, which patches GHSA-4mjr-xmp4-gh2g (DoS via attacker-controlled `isBuffer`) and GHSA-x5fp-wj9c-mxmx (array-limit bypass); `qs` 6.16.0 is the first release fixing the former, and no `express` 4.x release ships it, so the major upgrade was the only clean route. Node 18 or newer is now required — the Dockerfile (`node:20-alpine`) and CI already satisfy this.
- **Adapted the routers in `src/server.js` to Express 5.** Three changes were needed, all behaviour-preserving: the three bare `'*'` catch-all routes became `'/{*splat}'` (path-to-regexp v8 rejects a bare `*` and the server would not boot); the two `'/:lang([a-z]{2})'` clean-language-URL routes became `'/:lang'` with the two-letter check moved into the handler (inline regex params were removed in path-to-regexp v8), with non-matching segments falling through to the same catch-all rendering as before; and `servePublicIndex()` now takes an explicit `langOverride` argument instead of the handler assigning to `req.query.lang`, which Express 5 exposes as a read-only getter — that assignment silently no-ops, which would have made `/de` and friends quietly serve the default language.

### Added
- **Regression tests for public site routing** (`tests/backend.test.js`, `Public site routing` block) covering the clean language URLs (`/de` serves the German sibling of the default dataset), the `?lang=` query equivalent, a non-language single segment falling back to the default, the admin and public catch-alls serving the SPA for unknown deep paths, and the catch-alls not shadowing the real public API routes or the non-GET rejection. None of these routes had test coverage before, which is why the Express 5 breakage surfaced only as a failed server boot.

## [1.50.4] - 2026-08-17

### Changed
- **Larger profile picture on screen and in print.** The header photo was noticeably small, especially on a printed CV where it rendered at 70px against a 110px on-screen size. `.profile-image` in `public/shared/styles.css` now sizes to 140px on desktop (was 110px), 110px on mobile (was 90px) and 100px when printing (was 70px), with the fallback initials scaled proportionally (44px / 34px / 30px). The change is confined to that one stylesheet, so it applies identically to the admin view, the public read-only site and the static-site export. Saved picture crops are unaffected — `applyProfilePictureCrop()` derives its transform from the image's natural dimensions, not from the rendered circle size — and the "open to work" ring, which is sized in percentages, scales with the photo.

## [1.50.3] - 2026-08-03

### Changed
- **Bumped transitive dependencies `brace-expansion` (2.0.3 → 2.1.4) and `body-parser` (1.20.5 → 1.20.6)** (#178) to patch security advisories: GHSA-mh99-v99m-4gvg and CVE-2026-13149 (ReDoS in `brace-expansion`, reached via `minimatch` → `readdir-glob` → `archiver`), and CVE-2026-12590 / GHSA-v422-hmwv-36x6 in `body-parser`, reached via `express`. No code changes required — `body-parser` 1.20.6 now throws on unparseable `limit` values instead of silently disabling size enforcement, and the only body-parser call site, `express.json({ limit: '10mb' })` in `src/server.js`, already passes a valid limit string.

## [1.50.2] - 2026-07-07

### Fixed
- **Empty education/experience dates no longer render "- Present"** (#172). When both the start and end date of an education, experience, or timeline entry were left blank, the date slot showed a stray "- Present" (or a lone dash). Dates are now rendered through a shared `formatDateRange()` helper (client) and updated `formatPeriod()` / `fmtRange()` logic (server) that render nothing at all when both dates are empty, show "start - Present" for ongoing entries, and show just the end date when only an end date is set. Applies consistently across the admin editor, the public read-only site, server-side rendered pages, and the ATS text/PDF exports.

## [1.50.1] - 2026-06-20

### Changed
- **Bumped `multer` from 2.1.1 to 2.2.0** (#170) to patch two security advisories: CVE-2026-5038 (GHSA-3p4h-7m6x-2hcm) and CVE-2026-5079 (GHSA-72gw-mp4g-v24j). No code changes required — the file-upload handlers in `src/server.js` use only stable multer APIs unaffected by the upgrade.

## [1.50.0] - 2026-05-27

### Added
- **Date of birth field on profile** (#167). Common on CVs in many European countries, especially Germany. A new `birthdate` column on the `profile` table (added via automatic migration), edited from the profile modal with a native `<input type="date">` sized to half the modal width (matching the email and phone fields) and forced to a white background so it visually matches the other text inputs. When set, it renders as a contact badge in the admin view and as a localized "Born / Geb. / Né(e) le / …" line on the ATS PDF and static-site exports, formatted via `Intl.DateTimeFormat` in the active locale (e.g. "14. März 1990" in DE, "March 14, 1990" in EN). When empty, nothing renders anywhere. Treated as sensitive PII: the public read-only server strips `birthdate` from `/api/profile`, `/api/datasets/slug/:slug`, and `/api/datasets/id/:id`, and the static-site export also excludes it — so it is never exposed on the public site even when a dataset is explicitly marked public. `form.birthdate`, `form.birthdate_hint`, and `contact.born` translation keys added to all 8 locale files.

### Fixed
- **Project link disappeared in compact print mode** (#168). When the Projects section had the "print compact" toggle on, `#section-projects.print-compact .project-link { display: none !important }` in `public/shared/styles.css` hid the link icon during printing, even though the same link was always rendered by the ATS PDF export and by the non-compact print view. Removed `.project-link` from that selector list so the link icon now appears next to the project title in compact print mode — consistent with the ATS export.

## [1.49.5] - 2026-05-06

### Fixed
- **Googlebot reported `Blocked by robots.txt` for public read-only API endpoints** (e.g. `/api/datasets/id/:id`, `/api/settings/language`). The public site hydrates client-side from `/api/*` JSON, so a JS-rendering crawler that can't fetch those endpoints sees the SSR shell only and skips re-render — degrading indexing. The public server's `robots.txt` previously had a blanket `Disallow: /api/`, which blocked all of it. The public server only ever exposes a curated set of GET-only, rate-limited, sensitive-field-filtered endpoints, so it's safe to expose those to crawlers. `robots.txt` now emits explicit `Allow:` rules for each public read-only API path (`/api/profile`, `/api/sections`, `/api/settings`, `/api/experiences`, `/api/certifications`, `/api/education`, `/api/skills`, `/api/projects`, `/api/timeline`, `/api/custom-sections`, `/api/layout-types`, `/api/social-platforms`, `/api/cv`, `/api/datasets/slug/`, `/api/datasets/id/`) before the trailing `Disallow: /api/`, so the longest-prefix-wins rule keeps anything not on the allow-list blocked by default. Both `robots.txt` handlers (the dual-server and PUBLIC_ONLY paths) now share a single `buildRobotsTxt(req)` helper in `src/server.js` so they can't drift, with regression tests covering both the indexable and `noindex` branches.

## [1.49.4] - 2026-05-06

### Added
- **`<link rel="canonical">` on public CV pages.** Crawlers were free to index the same CV under multiple URL variants (http vs https, with/without trailing query strings, alternate hostnames behind reverse proxies). The public root and the live-CV fallback now emit a canonical link derived from the request — honoring `X-Forwarded-Proto` and `X-Forwarded-Host` the same way `/sitemap.xml` and `/robots.txt` already do, so no extra config is required. `/v/:slug` pages emit a canonical only when `slugsIndex` is enabled; when slugs are `noindex`, the tag is intentionally omitted. Implemented as a single `buildCanonicalTag(req)` helper in `src/server.js` reused at all three SSR sites.

## [1.49.3] - 2026-05-05

### Fixed
- **Public site was being deindexed by Google after the multi-language rollout.** Two issues combined into a strong "don't index" signal:
    1. The admin "Preview Mode — This is a saved version and not publicly accessible" banner was hardcoded into `public-readonly/index.html` and only hidden via CSS. Crawlers read hidden text, so every public page advertised itself as not publicly accessible — a textbook soft-404 signal that caused Google to drop the URL even after re-indexing requests.
    2. The public homepage was a near-empty shell server-side: `<h1>Loading…</h1>` with empty section containers. All CV content was hydrated client-side, but Googlebot frequently skips the second render pass on low-authority subdomains and treated the page as thin content.

  The preview banner DOM is now built and inserted from JavaScript only when `window.DATASET_PREVIEW` is true (admin preview context), so its text never appears in HTML served to public visitors. `servePublicIndex` and `serveDatasetPage` in `src/server.js` now server-render the profile, about, experience, certifications, education, skills, and projects sections into the HTML before sending — the client JS still hydrates the same nodes on load, so behaviour is unchanged for users while crawlers see real CV content on first byte. Also set `<html lang>` correctly in the live-DB fallback path (it was already correct on the default-dataset path).

## [1.49.2] - 2026-05-04

### Fixed
- **Missing translations on admin item-row controls and custom-section UI ([#161](https://github.com/vincentmakes/cv-manager/issues/161)).** Several user-visible strings in `public/shared/admin.js` bypassed the i18n system and stayed in English regardless of the user's selected locale — and leaked into browser-printed PDFs. The admin-side renderer had drifted from the public-side renderer in `public/shared/scripts.js`, which already routed the same strings through `t(...)`. All call sites now go through `t(...)`:
    - The "View →" link on grid- and list-layout custom-section items (reused existing `view_link` key).
    - The "Learn More →" link on cards-layout custom-section items (reused existing `learn_more` key).
    - The "Manage Items" button at the bottom of every custom section.
    - The `title` tooltips on the per-row action controls — Toggle Visibility (reused existing `action.toggle_visibility` key), Edit, Delete, and the drag handle — across Experience, Certifications, Education, Skills, Projects, and custom-section item rows.

  Added four new keys (`action.manage_items`, `action.edit`, `action.delete`, `action.drag_to_reorder`) to all 8 locale files (en, de, fr, nl, es, it, pt, zh) so key parity is preserved (enforced by `tests/frontend.test.js`).

## [1.49.1] - 2026-05-02

### Changed
- **Importing a CV now opens the Save As modal automatically.** Imported data wholesale-replaces the live state and is unattached to any saved dataset, so the obvious next step is to save it under a name. After a successful import the CV Manager / Save As modal opens with the name input pre-filled to the imported file's filename (without the `.json` extension), focused and selected so the user can either confirm or type over it. The language picker is already preselected to the imported file's `language` field by the existing `openCvManager` flow.

## [1.49.0] - 2026-04-27

### Added
- **Extended markdown notation in description text fields.** The `**bold**` shortcut introduced in 1.48.0 has been generalized into a small two-mode renderer (`renderMarkdown` in `public/shared/scripts.js`) that now also handles `*italic*` / `_italic_`, turns single newlines into `<br>` so paragraphs no longer collapse into one run-on block, and renders any line starting with `- ` / `* ` / `• ` as a themed bullet item by collapsing consecutive bullet lines into a `<ul class="custom-bullet-list">` — reusing the class the custom bullet-list section layout already uses, so `themeBulletStyle` CSS selectors apply with zero new rules. Affects bio, experience summary, education / project / custom-section description, and free-text fields. The `<p>`-wrapped description containers (`.project-description`, `.custom-item-description`, `.custom-card-description`, `.custom-free-text-content`, `.about-text`) were switched to `<div>` because a `<ul>` cannot be nested in a `<p>` (browsers auto-close the paragraph and break the layout). The line-split contexts that already render one bullet per line (work-experience highlights, custom-section bullet-list layout) additionally strip a single leading `- ` / `* ` / `• ` from each line so users typing `- foo` no longer see a literal "▹ - foo" double bullet — the theme-level bullet glyph stays the only marker. Server-side parity is preserved end-to-end: a shared `parseMarkdownBlocks` in `src/server.js` mirrors the client parser; SEO meta descriptions strip italic markers via `stripMarkdown`; the ATS PDF builder picks `Helvetica-Oblique` / `Helvetica-BoldOblique` for italic runs via `splitInlineRuns`; a new `addMarkdownDescription` helper routes paragraph blocks through `addParagraph` and list blocks through `addBulletList` so bio, experience summary, education / project / custom-section descriptions all render markdown bullets in the PDF too; and the bio path no longer flattens `\n+` to spaces so soft line breaks survive into the PDF. The form hint string was renamed `form.bold_hint` → `form.markdown_hint` and retranslated across all 8 locales (en, de, fr, nl, es, it, pt, zh). Existing data with `**markers**` continues to render exactly as before — the change is additive.

## [1.48.4] - 2026-04-24

### Fixed
- **Certification credential link button is now preserved when printing.** The small "open in new tab" icon rendered next to each certification name (`.cert-link`) was hidden by `.cert-link { display: none; }` inside the `@media print` block of `public/shared/styles.css`, so users printing their CV — or exporting a PDF via the browser print dialog — lost the visual cue indicating that a certification has a credential URL attached. Removed the rule so the link element participates in the printed layout like every other item inside `.cert-header`, keeping print output consistent with the on-screen rendering used on both the admin preview and the public read-only page. Affects both the edit/view mode in `public/index.html` and the public-facing `public-readonly/index.html`, which share the same stylesheet. No HTML, JS, or server-side changes required; the cert-link's existing 22×22 box and inner 12px Material icon already print cleanly at the reduced cert-card size used by the print media query.

## [1.48.3] - 2026-04-23

### Fixed
- **Per-section "compact print" toggle is now honored when printing from public URLs.** The Skills / Projects compact-print flag (stored in `section_visibility.print_compact`) was correctly applied on the admin page and on the public page's live-DB fallback, but any public URL that renders from a saved dataset — the default dataset served at `/`, the versioned `/v/:slug` (+ `/v/:slug/:lang`) routes, and static-site exports — ignored it, because `print_compact` (and, same shape, `print_visible`) was dropped at three points in the dataset pipeline: `gatherCvData()` in `src/server.js` didn't include the fields when building `sectionOrder` entries, and the two client-side mappers in `public-readonly/index.html` (`loadDatasetPreview` and `loadStaticData`) further stripped them while reshaping the snapshot. `renderSectionsInOrder()` reads the flag correctly — it just never saw a value, so the `.print-compact` CSS class (and its inline-text layout in `public/shared/styles.css`) was never applied and printed pages always rendered the full card grid. Added the fields to `gatherCvData()`'s snapshot and to both client mappers. While in the area, also propagated the fields through `propagateStructure()` so language-sibling datasets share the same structural choice, and preserved them on `POST /api/datasets/:id/load` and `POST /api/import` (mirroring the `section.print_compact !== undefined ? … : existing` pattern already used by `PUT /api/sections/order`) so the roundtrip stays honest. Datasets saved before this release have no flag stored and render non-compact until re-saved, which is the correct default. No schema changes, no new endpoints, no i18n strings — the CSS rules and the admin UI were already in place. Covered by a new backend test that saves a public dataset with `print_compact=true` on Skills and asserts the flag reaches `GET /api/datasets/slug/:slug` on the public port.

## [1.48.2] - 2026-04-23

### Fixed
- **`ReferenceError: escapeHtmlWithBold is not defined` on the public read-only page after upgrading from a version prior to 1.48.0.** The `public-readonly/index.html` template's inline `renderProfileFromData`, `renderEducationFromData`, and `renderProjectsFromData` functions call `escapeHtmlWithBold`, a helper added in 1.48.0 to `public/shared/scripts.js`. The template is read from disk on every request, so returning visitors always got the new HTML that calls the helper, but `/shared/scripts.js` was served by `express.static` with no cache-buster, so their browsers kept serving the pre-1.48.0 cached copy — and the first call to `escapeHtmlWithBold` inside `loadDatasetPreview` blew up, leaving the public page blank with only the console error visible. Cache-busted both shared scripts by rewriting the `<script src>` tags in `public-readonly/index.html` to include `?v=__APP_VERSION__`, and substituting the current `package.json` version in a new `readPublicIndexHtml()` helper that now fronts all six server paths that render the template (default-dataset `/`, live-DB `/` fallback, `/` error fallback, public `/v/:slug`, admin preview `/v/:slug`, and the static-site ZIP export). Because every release is required to bump `package.json` / `version.json`, the query string changes on every upgrade and the HTML/JS pair can no longer drift for returning visitors — a stale cached `scripts.js` can never satisfy a request for the new versioned URL. No client-side changes required; the static-site export also inherits the cache-buster, so offline-hosted exports stay consistent.

## [1.48.1] - 2026-04-23

### Fixed
- **`**bold**` markers now render in the admin preview for Education, Projects, and custom-section description/bullet fields.** The 1.48.0 feature shipped with a gap: only the public read-only page ran descriptions through the bold-aware HTML escaper. The admin page rebuilds the CV preview using a parallel set of renderers in `public/shared/admin.js` (`renderGridLayout`, `renderListLayout`, `renderCardsLayout`, `renderBulletListLayout`, `renderFreeTextLayout`, `loadEducation`, `loadProjects`) that were still calling plain `escapeHtml`, so users would type `**foo**` into an education description or a custom-section card and see the literal asterisks in the admin preview until they opened the public page. Switched those seven call sites to `escapeHtmlWithBold` — the same XSS-safe helper already used by `scripts.js` (escapes first, then replaces `**…**` with `<strong>…</strong>` via a non-greedy same-line regex). About (bio), Experience, and the custom-section timeline layout already routed through shared scripts.js helpers and needed no change; certifications and skills have no bold-eligible textareas.

## [1.48.0] - 2026-04-23

### Added
- **Bold text formatting via `**double asterisks**` in long-form text fields.** Professional summary (bio), experience summary and highlights, education description, project description, and every custom-section description (grid / list / cards / bullet-list / free-text / timeline summary+highlights) now render `**word**` as **word** on both the admin preview and the public read-only site. New shared `escapeHtmlWithBold` helper in `public/shared/scripts.js` applies HTML-entity escaping first and only then swaps `**…**` for `<strong>…</strong>`, so the transformation is XSS-safe: a bio of `<script>**x**</script>` renders as escaped text containing a bold "x", never as an executing script. The regex refuses to span newlines so an unclosed `**` on one line cannot bleed across fields. On the server side, a matching `stripBoldMarkers` is applied to the SEO meta description / `og:description` tags (including the static-site export) so the `**` never leaks into search previews, and the ATS PDF export's `addParagraph` / `addBulletList` helpers now parse bold runs and render them with `Helvetica-Bold`, keeping a single tagged `<P>`/`<LI>` PDF struct per paragraph so accessibility tagging does not regress. A small hint — "Tip: wrap text in \*\*double asterisks\*\* to make it bold." — sits under every affected textarea, translated across all 8 supported locales (`form.bold_hint` in en/de/fr/nl/es/it/pt/zh). Non-goals: italics, links, lists, headings, and auto-`\n`→`<br>` conversion are intentionally out of scope for this release.

## [1.47.3] - 2026-04-22

### Fixed
- **Rendered profile picture no longer drifts and appears "more zoomed in" than the cropper box for off-centre crops.** `applyProfilePictureCrop` in `public/shared/scripts.js` was combining `object-position: P% Q%` with a matching `transform-origin: P% Q%` and `transform: scale(zoom)`. That combination is geometrically correct only when the crop is centred on the image — for any other crop, `object-position` anchors the chosen image point at the *element's* P% position (not the container's centre), and the matching `transform-origin` keeps it there through the scale, so the rendered crop sits off-axis, gets clipped on one side, and shows image content from outside the crop on the other side (visually "more zoomed and shifted"). Replaced with the correct model: keep the image centred via default `object-position`, then translate+scale from the element centre with `tx% = -zoom·(W/L)·offsetX`, `ty% = -zoom·(H/L)·offsetY` where `L = min(W,H)`. This makes the crop centre land exactly at the container centre for any aspect ratio. Requires `naturalWidth`/`naturalHeight`, so the helper now defers via a one-shot `load` listener when the image hasn't finished loading yet — using `addEventListener` rather than `.onload` so callers that wired their own `pic.onload` display toggle aren't clobbered. The stored crop encoding is unchanged, so existing datasets and DB rows render correctly on first load without migration. Added six regression tests covering the new math across landscape, portrait, and square images and the deferred-load path.

## [1.47.2] - 2026-04-21

### Fixed
- **Profile-picture crop was not reflected on the public site when a default dataset existed.** The public page has two render paths: the live-profile path goes through `scripts.js`'s shared `loadProfile` (which was already updated to apply the crop), but when a default dataset is configured the page instead calls `loadDatasetPreview` → `renderProfileFromData` — a separate inline copy of the render logic in `public-readonly/index.html` that had no knowledge of `picture_crop`. Added the `applyProfilePictureCrop(pic, p.picture_crop)` call alongside the `pic.src` assignment in `renderProfileFromData` so the crop is applied on the dataset-snapshot render path too. Snapshots created before 1.47.0 have no `picture_crop` field and render at the neutral default, so there's no visual regression for existing installs.

## [1.47.1] - 2026-04-21

### Fixed
- **Profile-picture cropper modal no longer bleeds through to the form behind it.** The outer dialog was named `.cropper-modal`, which collides with Cropper.js's own `.cropper-modal` class — the library's internal dark overlay (the mask outside the crop box) was inheriting our `position: fixed; inset: 0;` rules and getting stretched across the viewport, pushing the form and the original modal backdrop through the dialog area. Renamed the outer wrapper + inner panel + header to `.pp-crop-modal*` so Cropper.js's internal elements keep their intended sizing and our dialog chrome stays opaque.

## [1.47.0] - 2026-04-21

### Added
- **LinkedIn-style profile-picture adjustment (zoom + pan).** Uploading or re-opening a profile picture now opens a circular cropper (powered by [Cropper.js](https://github.com/fengyuanchen/cropperjs), loaded via CDN) with a drag-to-reposition stage and a zoom slider (1× to 4×). The original upload is preserved untouched on disk; only normalized crop metadata (`offsetX`, `offsetY`, `zoom`) is stored, applied on every render via CSS `object-position` + `transform: scale()`, and honoured by both the admin page and the public read-only page. A new **Adjust** button in the profile modal lets users re-frame the saved picture at any time without re-uploading. New `picture_crop TEXT` column on `profile` with auto-migration; new `PUT /api/profile/picture/crop` endpoint (values are clamped server-side); uploading, selecting, or removing a picture resets the crop to defaults. Crop propagation follows the existing `picture_propagate` flag semantics: ON mirrors into every dataset snapshot, OFF mirrors only into language siblings of the active dataset, exactly mirroring how the filename already propagates. Seven new i18n keys (`form.adjust_picture`, `form.adjust_hint`, `form.zoom`, `modal.adjust_picture`, `btn.reset_crop`, `toast.crop_saved`, `toast.no_picture`) translated across all 8 supported locales. Existing installs render exactly as before because the default crop `{offsetX:0, offsetY:0, zoom:1}` is visually identical to today's centered `object-fit: cover` baseline.

## [1.46.0] - 2026-04-21

### Added
- **Compact print layout for Featured Projects.** The Projects section header now has the same `compress` icon button as Skills. When enabled, printing collapses the three-column project-card grid into inline `**Title** — description` lines and hides the technology tags and link icon entirely, reclaiming the most vertical space of any layout on the page. The flag reuses the existing `section_visibility.print_compact` column and the generic `PUT /api/sections/:name/print-compact` endpoint shipped in 1.45.0, so no schema or API changes were needed — just the new CSS rules under `#section-projects.print-compact` and a button wire-up in `public/index.html`.
- **Hover tooltips on section-action buttons.** Every icon button in the admin section headers (Rename, Copy, Toggle Visibility, Toggle Print Visibility, Toggle Compact Print) now shows a styled dark tooltip bubble above the button on mouse hover and keyboard focus, reading from the existing `title` attribute via CSS `attr()`. The tooltip appears instantly, tracks locale changes automatically (since `title` is already rewritten by the i18n refresh), and is scoped to `.section-actions .icon-btn` so it doesn't affect other icon buttons elsewhere in the UI.

## [1.45.0] - 2026-04-21

### Added
- **Compact print layout for Skills & Expertise.** The Skills section header in the admin UI gains a new `compress` icon button next to the existing visibility and print-visibility toggles. When enabled, printing the CV (Ctrl/Cmd-P) or exporting the public page collapses the four-column card grid into inline text lines (`**Category:** skill1, skill2, skill3`), reclaiming significant vertical space on long CVs. The on-screen rendering is untouched — the layout only changes inside `@media print`. The flag is stored as a new `print_compact` column on the `section_visibility` table (defaults to 0 on existing installs, so no visual change for anyone who doesn't opt in) and is surfaced in the `GET /api/sections/order` response plus a new `PUT /api/sections/:name/print-compact` endpoint. The bulk `PUT /api/sections/order` also round-trips the flag so dataset import/export preserves it. The public read-only page mirrors the class on load so visitors printing from `/` or `/v/{slug}` see the same compact layout. Two new i18n keys (`action.toggle_print_compact`, `toast.section_print_compact_updated`) translated across all 8 supported locales. Current scope is the Skills section only; the column is generic so other sections can opt in later by adding CSS rules.

## [1.44.0] - 2026-04-21

### Added
- **Copy a section between CVs.** Every editable section header in the admin UI (About, Experience, Certifications, Education, Skills, Projects, and every custom section) gains a new Copy icon button between the Edit and Visibility buttons. Clicking it opens a target picker that lists every other saved dataset with its Language, Version, and Public chips — the same badges used in the CV Manager list — so the current CV can never appear as its own target. For built-in sections the target dataset's stored JSON for that section is wholesale replaced with the currently loaded live content. For custom sections the target is matched first by `section_key`, then by case-insensitive name; a match is overwritten (items, layout, icon, metadata, visibility) while preserving the target's `sort_order`, and a miss appends the section to the target with a fresh `sort_order` plus entries in `sectionVisibility` and `sectionOrder`. A warning banner and a confirmation dialog make the overwrite explicit. Timeline has no copy button because it has no content of its own — it's a derived view of `show_on_timeline` flags stored on other sections' items. The live DB is never mutated; only the selected target dataset's stored snapshot changes. New `POST /api/datasets/:id/copy-section-from-live` endpoint (admin only). Ten new i18n keys (`action.copy_to_dataset`, `copy_section.title`, `copy_section.subtitle`, `copy_section.warning`, `copy_section.choose_target`, `copy_section.empty`, `copy_section.loading`, `copy_section.confirm`, `copy_section.toast_success`, `copy_section.toast_error`) translated across all 8 supported locales.

## [1.43.0] - 2026-04-21

### Added
- **Undo / Redo for the admin UI.** Two new icon-only toolbar buttons (Undo, Redo) sit at the start of the admin toolbar, and the standard keyboard shortcuts (`Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl+Y`) revert or replay the most recent content change. Coverage: profile edits, full CRUD on experiences / certifications / education / skills / projects, custom-section + item CRUD, section visibility and print-visibility toggles, and section reordering. The "Show all items" bulk action collapses into a single undo step. Implementation captures a snapshot of the live CV state via `GET /api/cv` after each successful mutation and restores via `POST /api/import` (the same atomic-replace path used by user import), so no new backend endpoints were added. History caps at 50 entries and is in-memory only — it's wiped when you load, create, or delete a saved dataset, or run the user-facing Import (those operations replace the live state wholesale, so older history would no longer refer to anything coherent). Page reload also clears history. Modals, text inputs, and `contenteditable` elements opt out of the shortcut so native form undo continues to work mid-edit. Theme, settings, section rename, file uploads (logos, profile pictures), and dataset operations are intentionally **not** undoable in this release. Six new toast / button labels (`toolbar.undo`, `toolbar.redo`, `toast.undone`, `toast.redone`, `toast.nothing_to_undo`, `toast.nothing_to_redo`) translated across all 8 supported locales.

### Fixed
- Toast notifications no longer appear in the printed PDF / Print preview. The toast element gained the `no-print` class and `@media print` now hides `.toast` outright, so an auto-save (or any of the new undo/redo) toast that happens to be on-screen when the user hits Print is excluded from the output.

## [1.42.0] - 2026-04-20

### Added
- New **Require cookie consent** toggle in Settings → Advanced (next to the Tracking Code field). When enabled, the public CV page shows a GDPR consent banner and only loads the configured analytics snippet after the visitor clicks *Accept*; the snippet is also withheld from the public `/api/settings/trackingCode` endpoint and stripped from the bulk `/api/settings` response so it can't be fetched pre-consent. The visitor's choice is stored in `localStorage` and can be revoked via a "Cookie preferences" link that appears once consent has been required on a visit. Default is off, so existing installs behave exactly as before. Banner strings and the new settings labels are translated across all 8 supported locales.
- Inline "Tip: prefer cookieless analytics" info box in the Tracking Code settings field recommending Plausible, Umami, or Matomo cookieless mode — these typically don't require a consent banner under GDPR/ePrivacy, providing a simpler alternative to the opt-in consent flow.

## [1.41.2] - 2026-04-20

### Fixed
- Section reorder overlay: the dashed placeholder that marks the dragged pill's slot no longer collapses to a thin strip on desktop. It was sized from `getBoundingClientRect().height`, which could return an intermediate value when the pill was measured while the overlay was still committing its `display:none → display:flex` handoff (the entrance animation is in its delay/FROM state, so computed layout hadn't settled). The drag now takes dimensions from `pill.offsetWidth` / `pill.offsetHeight` — both transform-free and force-layout — and applies width as well as height to the placeholder so the slot can't collapse if the flex container reflows. A CSS safety net (`min-height: 44px; flex-shrink: 0;`) also prevents the placeholder from being crushed on short viewports (≤ 90vh dialog cap). Mobile behavior is unchanged.
- Bullet picker alignment: Material Symbols icon bullets (37 styles) now sit on the text baseline instead of floating a couple pixels above it. The shared icon rule gained `top: 2px` to account for Material Symbols' built-in top padding, replacing the former `.custom-bullet-list`-only 1px nudge that didn't fix `.item-highlights`. The `small_square` glyph also now uses `font-size: 11px; top: 1px` to match the other small Unicode bullets (`bullet`, `hollow_circle`, `square`). `triangle`, `arrow`, `diamond`, and `dash` already sat correctly and are unchanged.
- Bullet picker `dash` glyph is now visibly shorter: the em-dash `—` (U+2014) was replaced with an en-dash `–` (U+2013) in both the rendered CSS and the picker preview so they match.

## [1.41.1] - 2026-04-19

### Fixed
- Hiding the timeline section (via the section-visibility toggle, `.is-hidden`) now correctly omits it from printed output instead of printing it as a faded, dashed-border block. The mobile-width print override — which re-enables the timeline in print to counteract the `@media (max-width: 768px)` mobile hide — used `#section-timeline:not(.hidden-print)` and had higher CSS specificity than the generic `.is-hidden { display: none !important; }` rule, so the override won in print and the dimmed `.is-hidden` box still printed. The override now also excludes `.is-hidden`, so genuinely hidden timelines are absent from print output on every viewport width. Hiding non-timeline sections was already correct; this bug was specific to the timeline because it is the only section with a mobile-print re-enable rule.

## [1.41.0] - 2026-04-19

### Added
- Theme picker now exposes a **Custom section corner radius** option. A toggle reveals a slider (0–32px, integer steps, default 16px) that controls the border-radius of every section box — both built-in (About, Experience, Certifications, Education, Skills, Projects, Timeline) and custom — via the new `--section-radius` CSS variable. When the toggle is off, sections fall back to the pre-1.41 `--radius-lg` value and are visually unchanged. The chosen radius is stored alongside the other theme fields in the per-dataset `data.theme` blob, follows the same `PUT /api/theme` propagation rules (applyToAll, language siblings) and is restored on dataset load. Print styles also honor the custom radius so the printed PDF matches the on-screen look.
- The top CV header's corner radius scales in proportion to the section radius slider (1.5× the section value — matches the baseline 24px header : 16px section ratio) via a new `--header-radius` CSS variable. Picking 0px yields fully square corners on both sections and header; picking 32px yields heavily rounded corners throughout. When the toggle is off, the header keeps its pre-1.41 `--radius-xl` look via the CSS fallback. The scaling applies on the admin preview, the public read-only page, and printed PDFs.

### Fixed
- When a custom gradient is configured in the theme picker, the `--primary-dark` and `--accent` CSS variables now both follow the user's chosen gradient end color instead of staying derived from the primary. `--primary-dark` drives every item title in the CV (Experience job titles, Certification names, custom-section item titles and bullet titles); `--accent` drives the timeline branch strokes and the item-card highlight pulse. The gradient end is typically the darker of the two endpoints (matching the bundled pair presets), so this keeps body-text titles legible while pulling them inside the chosen palette. When no custom gradient is set, both variables continue to auto-derive from primary as before.
- The admin top toolbar (and its mobile-menu drawer) now use `--header-gradient-start` / `--header-gradient-end` instead of the literal `--primary-dark` / `--dark` variables. In the default theme these resolve to the same colors so the toolbar looks identical, but when a custom gradient is set the toolbar adopts the user's start → end colors — matching the CV header — instead of mixing a custom start color with the default primary-derived dark end.

## [1.40.0] - 2026-04-19

### Added
- Theme picker now exposes a **Custom section title color** option. A toggle reveals a dedicated color wheel with a brightness slider, hex input, and 12 preset swatches chosen to read well as heading text (black, charcoal, slate, gray, navy, dark blue, midnight, dark green, dark red, dark purple, brown, steel). When off, section titles continue to track the primary color as before — the new `--section-title-color` CSS variable falls back to `var(--primary)` so existing themes are visually unchanged. The chosen color applies to every built-in section heading (About, Experience, Certifications, Education, Skills, Projects, Timeline) and every custom section heading on both the admin preview and the public read-only CV page. The color is stored alongside the other theme fields in the per-dataset `data.theme` blob and follows the same propagation rule as the rest of the theme: `applyToAll: true` writes it into every saved dataset; `applyToAll: false` writes it into the current dataset and its language siblings only.

## [1.39.0] - 2026-04-19

### Added
- Theme picker now exposes a **Bullets** option to change the style of list bullets used in experience highlights and custom bullet-list sections. The picker is a compact 6-column icon grid offering 55 choices: 8 Unicode glyphs (triangle default, filled/hollow circle, square, small square, diamond, arrow, dash) and 47 CV-relevant Material Symbols icons including achievement markers (check, check_circle, done_all, task_alt, star, kid_star, verified, workspace_premium, emoji_events, military_tech), impact (bolt, trending_up, insights, analytics, leaderboard, rocket_launch, local_fire_department, auto_awesome), tools (build, engineering, construction, terminal, code), arrows (arrow_forward, arrow_right_alt, double_arrow, chevron_right, north_east), globes (public, language, travel_explore), education (school, menu_book, lightbulb, psychology), work (business_center, edit_note, fact_check), markers (flag, bookmark, key, favorite, thumb_up), creativity (palette), and social (hub, groups, handshake). Hovering a cell shows the style name as a tooltip. Bullet style is stored alongside primary color, gradient, and font in the per-dataset `data.theme` blob, propagates to language siblings via the existing theme pipeline, and applies on both the admin preview and the public read-only CV page. Reset returns to the default triangle.

## [1.38.1] - 2026-04-19

### Fixed
- Theme picker: the dropdown is now fully scrollable on mobile viewports. Previously the mobile override set `top: auto` on the `position: fixed` dropdown, which left the dropdown anchored to its static position inside the hamburger menu and pushed the Apply/Reset buttons off-screen with no way to scroll to them. The dropdown is now pinned below the mobile toolbar with a bounded height so its entire content (including the Apply button) is always reachable.

## [1.38.0] - 2026-04-19

### Added
- Theme picker now exposes a font selection of seven Google Fonts (Inter, Roboto, Open Sans, Lato, Merriweather, Playfair Display, JetBrains Mono). Each option is rendered in its own face inside the dropdown so the choice can be made by sight. The selected font drives a new `--font-family` CSS variable that the CV content (admin preview and public site) uses; the admin chrome stays in Inter.
- Theme picker now exposes a "Use custom gradient" toggle. When enabled, a second color wheel with a Start/End tab switcher lets you pick BOTH endpoints of the gradient explicitly — fully decoupled from the primary color. When disabled, the gradient continues to be auto-derived (start = primary, end = +15° hue rotation) so existing behavior is preserved. New `--gradient-start` and `--gradient-end` CSS variables power the profile-image avatar gradient and the timeline track gradient.
- Per-dataset theme changes also propagate to language siblings (datasets in the same `language_group`), so the visual identity stays consistent across language variants of the same CV regardless of the "Apply to all saved datasets" toggle state.
- Eight extra preset color swatches in the theme picker (slate, gray, amber, lime, green, teal, violet, rose) bringing the total from 8 to 16, arranged in two rows.
- Per-dataset theme: each saved dataset now stores its own `{ primary, gradientEnd, fontFamily }` snapshot inside `data.theme`. Loading a dataset applies its theme. A new "Apply to all saved datasets" toggle in the theme picker (on by default) controls whether changing the theme bulk-updates every saved dataset and the global fallback, or only the currently-loaded dataset. New endpoint `PUT /api/theme` performs the atomic write.

### Fixed
- Theme picker: the cursor dot on the color wheel now sits at the position of the currently-selected color whenever the picker opens. Previously the cursor stayed at its last click position (or at the wheel origin on first open), making the indicator misleading.
- Theme picker: moving the brightness slider now updates the live preview swatch, the hex input, and the theme being edited — not just the wheel background. The new color is recomputed directly from the stored hue and saturation, avoiding canvas resampling drift, so the brightness slider behaves like a true lightness control.

## [1.37.1] - 2026-04-18

### Fixed
- Section reorder overlay: the dashed placeholder renders at its full height the moment a drag starts instead of animating up from zero, so it matches the height of the floating pill again. A stale `transition: height .2s ease` on `.reorder-placeholder` was firing on insertion (the placeholder is created detached with its target height set inline, then inserted into the list), making the placeholder visibly grow over 200 ms every time a drag began. The transition served no purpose since the placeholder's height is set once at creation and never changes.

## [1.37.0] - 2026-04-18

### Removed
- The Settings → **Sections & Headlines** tab is gone. Every feature it hosted — reorder, visibility, print-visibility, rename — now lives on the section header of the active dataset (reorder handle, eye icon, printer icon, pencil icon). The Settings modal now opens directly on **Print & Export**. Orphan i18n keys (`settings.tab.sections`, `settings.sections.info`, `settings.sections.click_to_edit`, `settings.sections.reset_default`) and the CSS for the removed list are removed too. User documentation in all 8 locales is rewritten to reflect the inline workflow.

## [1.36.0] - 2026-04-18

### Added
- Granular section renames, triggered from the section itself rather than from Settings. Every built-in section header (timeline, experience, certifications, education, skills, projects) and every custom section header gains a rename pencil icon next to its visibility toggle. The "Professional Summary" section, which already hosts an Edit icon, instead picks up the rename flow as a new "Section heading" field inside the profile modal. Each rename modal includes an "Apply to all datasets in this language" toggle, on by default. Language-wide renames are stored in a new `section_title_overrides` table keyed by `(section_key, language)`; siblings with a different language in the same language group are never affected.

### Changed
- Resolution order for section titles is now **per-dataset override → per-language override → i18n `section.<key>` → built-in default**. `GET /api/sections/order` accepts `?dataset_id=` and/or `?language=` and returns the already-resolved `name`, so the client no longer duplicates the precedence logic.
- Settings → Sections no longer renames; the name input is read-only and points users to the per-section pencil icon on the main page. Existing global `section_visibility.display_name` values are migrated once into the new per-language table for every language present in `saved_datasets`. The ATS PDF export and server-side title rendering now use the same resolution helper.

## [1.35.0] - 2026-04-18

### Added
- Inline print-visibility toggle on every section header of the active dataset. A printer icon sits next to the existing visibility eye on built-in and custom sections, mirroring the control that previously lived only inside Settings > Sections & Headlines. The icon flips to `print_disabled` when the section is excluded from print, and is disabled while the section itself is hidden.

### Fixed
- Hiding a section from print no longer dims it on the admin screen. Previously, "visible=off" and "print=off" both applied the same `.hidden-print` class, so toggling print off made the section look as if it had been hidden entirely. Print-only hiding now shows the section at full opacity with a small "no print" badge on its title; "fully hidden" keeps the existing 50% dashed treatment via the new `.is-hidden` class.

## [1.34.1] - 2026-04-18

### Fixed
- Section reorder overlay: the dashed placeholder now matches the height of the floating pill instead of reading shorter than it. The pill no longer scales up while dragged, so the slot it leaves behind and the slot it returns to line up.
- CV Manager modal on phones: each dataset row now wraps so the action-bearing essentials (radio, language, version, name, LOAD, ⋮) stay on the first line and the state/metadata (EDITING / DEFAULT pill, PUBLIC / MAKE PUBLIC, URL, last-modified date) drops to a second line underneath the name. The `+ New version` and `Add language` buttons in each group header collapse to icon-only, and the redundant "Existing CVs" subtitle is dropped (the modal title already labels the section).
- Active dataset banner in portrait: the dataset name now sits on its own row, with version / language / public-status badges stacked underneath it and the language-variants row below that. The `+ Add language` button collapses to an icon and the "Switch other variants of this CV:" label is dropped on narrow screens.

## [1.34.0] - 2026-04-17

### Added
- Inline custom section creation: a dashed "+ Create custom section" placeholder appears when hovering the gap between two sections (and stays visible below the last section as a discoverability hint). Clicking it opens the creation dialog and inserts the new section directly after the one above it. No more round-trip through Settings.
- Inline rename and delete controls on every custom section header (pencil + trash icons), alongside the existing visibility toggle.

### Removed
- Custom Sections tab in Settings — the inline placeholder and header controls cover every path that tab used to provide.
- Ability to change a custom section's layout type after creation. Layout is chosen once on creation; if a different layout is needed, create a new section and move the items over.

## [1.33.3] - 2026-04-17

### Changed
- Section reorder overlay: when a drag is started from a section-heading handle, the floating pill now snaps under the cursor (centered on the pointer) instead of preserving the pointer→pill offset. The handle can be far from the overlay's center, which previously required dragging the cursor a long way before the pill caught up — painful on small trackpads.

## [1.33.2] - 2026-04-17

### Fixed
- Section reorder overlay: the new order is now also synced into the active dataset snapshot, matching how the Settings → Sections Save button behaves. Without this, the live `section_visibility` table was updated but the active dataset kept the old order, and a page reload restored it — making the reorder appear not to persist.

## [1.33.1] - 2026-04-17

### Fixed
- Section reorder overlay: the drop-position indicator now tracks the floating pill's midpoint instead of the cursor, so grabbing a pill near its top or bottom edge no longer puts the placeholder one slot off from where the pill is actually shown.

## [1.33.0] - 2026-04-17

### Added
- In-place section reorder overlay. A drag handle now appears next to every section heading; activating it opens a floating overlay with each section's title over a dimmed, blurred CV. Drag pills to reorder with animated transitions, then click OK to save or Cancel to revert. Hidden sections appear dimmed so their position can still be adjusted. The Settings → Sections & Headlines panel is unchanged and remains available.

## [1.32.0] - 2026-04-17

### Added
- Profile picture library: upload multiple pictures, reuse any of them from a picker grid, and delete unused entries. Mirrors the company-logo library pattern.
- "Apply this picture to all datasets" toggle in the profile modal (enabled by default). When on, uploading or selecting a picture mirrors the change into every saved dataset snapshot; when off, each dataset keeps its own picture and uploading/selecting/removing a picture while editing a localized dataset also syncs every language sibling in the same `language_group` (unrelated datasets remain untouched).
- New backend endpoints: `GET /api/profile-pictures`, `DELETE /api/profile-pictures/:filename`, `PUT /api/profile/picture/select`, `POST /api/profile-pictures/apply-global`. Each picture mutation accepts an optional `current_dataset_id` so the server can resolve siblings.
- Legacy `uploads/picture.jpeg` is promoted into the new library format on first run so existing installs keep their picture.

### Fixed
- Public site now honors the "Show profile picture" toggle. The picture was previously always rendered on `/`, `/<lang>`, and `/v/<slug>` regardless of the setting. Public `/api/cv`, `/api/profile`, and the dataset-load endpoint now carry the toggle and filename, and the public renderer respects both.
- Turning off "Show profile picture" now truly hides the profile picture circle on both admin and public views, even when "Open to Work" is enabled. The OTW overlay used to force the container visible (which shows the colored gradient circle) to give the badge a host; the badge is now suppressed together with the picture so disabling the picture actually removes the whole header circle.

## [1.31.0] - 2026-04-17

### Added
- Active dataset banner surfaces sibling language variants as right-aligned clickable pill chips with circular flag images, loading the sibling on click.
- Dedicated "Add language" button (filled primary pill) opens a dropdown listing languages not yet present in the group, pre-fills and locks the Save As flow for the chosen language.
- Current-language pill is always visible when a dataset is open, with the same pill shape and circular flag as the sibling chips.
- Version pill shows `v{N}` in a high-contrast amber pill when the dataset has multiple versions in its `version_group`.
- Intro label "Switch other variants of this CV:" precedes the sibling chips when siblings exist.

### Fixed
- Defensive fallback: if a loaded dataset has no `language` value, the current UI locale is used and persisted back to the dataset via the existing language API.

## [1.30.1] - 2026-04-16

### Changed
- Added indexes on `saved_datasets.language_group`, `saved_datasets.version_group`, `saved_datasets.is_default` (partial), and `saved_datasets(slug, language)` to speed up sibling, version, default, and slug lookups on public page loads and dataset opens.
- Tuned SQLite pragmas on the admin connection: `synchronous = NORMAL`, `cache_size = -16000` (16 MB), `temp_store = MEMORY`. Reduces commit latency and eliminates disk-backed temp sorts on the dataset list.

## [1.30.0] - 2026-04-16

### Changed
- Unified CV Manager modal replaces the separate Open and Save As modals. A single "CV Manager" button in the toolbar opens one modal with a save-as form at the top and the full dataset list below.
- Each dataset row now shows: default radio, language badge, version badge, name, URL, date, Load button, and a ⋮ overflow menu for secondary actions (share/private, change language, preview, copy URL, delete).
- Flat row layout per language variant — no intermediate version headers for single-language versions, eliminating redundant name repetition.
- Group headers show base name, "+ New version" button, and version count on one line.
- Compact legend moved to the modal footer.

### Fixed
- "New version" button now correctly passes version_group UUID instead of language_group, fixing version grouping for new versions.
- Startup fixup consolidates orphaned version_groups created by the previous bug.
- Default dataset siblings now hide the public/private toggle and show the correct `/{lang}` URL.
- Language is now included in JSON export/import for proper round-tripping.

### Added
- Per-dataset language editor: clickable language badge on each row opens a picker to reassign a dataset's language.
- `PUT /api/datasets/:id/language` endpoint with conflict validation.

## [1.29.0] - 2026-04-16

### Added
- Proper backend versioning: `version_group` (UUID) and `version` (integer) columns on `saved_datasets`. Version grouping now uses database UUIDs instead of parsing "Name vN" from dataset names, making it resilient to renaming.
- Creating a new version automatically copies all language variants from the previous version.
- New backend tests for version increment, language sibling carry-over, slug sharing across versions, and version fields in API responses.

### Changed
- Frontend dataset hierarchy (`groupDatasetsHierarchy`) now groups by `version_group` from the API instead of regex name parsing. Display names still use the parsed base name for human readability.
- `suggestNextVersion` uses `version_group` and the `version` field to find the max version, falling back to name parsing for legacy datasets.
- "New version" buttons pass `version_group` UUID to the backend instead of `source_group`.

### Fixed
- Active language in the banner language switcher dropdown now has white text on blue background for proper contrast
- "Add language" item in the language switcher dropdown is now clickable and opens the Save As modal pre-filled for adding a new language variant

## [1.28.0] - 2026-04-16

### Added
- Per-dataset CV localization: save language-specific variants of each CV (e.g. English + German) that share the same structure but have independent content. Language variants are linked via a `language_group` and share the same URL slug.
- Public language switcher: visitors can switch between available language variants at `/v/{slug}/{lang}`. A translate button appears on the public site when multiple languages are available (hidden during printing).
- Admin language switcher: when editing a dataset with language siblings, a language switcher in the active-dataset banner lets you quickly switch between variants. New languages are added via the Save As modal.
- Structural propagation: changes to section order, visibility, custom section layout, and item count automatically sync across all language siblings. Content (text, titles, descriptions) stays independent per language.
- Language-specific URL routing: `/v/{slug}/{lang}` for versioned datasets, `/?lang=xx` for the root URL. Single-language datasets continue to work at `/v/{slug}`.
- Group-wide default and public toggles: setting a dataset as default or toggling public visibility applies to all language variants in the group.
- New i18n keys for language management UI in all 8 locale files (en, de, fr, nl, es, it, pt, zh).
- Database migration adds `language` and `language_group` columns to `saved_datasets` with composite unique constraints on `(slug, language)` and `(name, language)`.
- Backend tests for language variant creation, sibling management, structural propagation, and group-wide operations.

## [1.27.0] - 2026-04-15

### Changed
- "Save As…" now opens a rich modal instead of a browser prompt. Existing CVs are shown grouped by base name so sibling versions (`My CV`, `My CV v2`, `My CV v3`) appear visually attached under a shared parent. Clicking a CV in the list pre-fills the name input so overwriting is explicit, and the primary button flips between "Save as new" and "Overwrite" (with a warning color) as you type. Every group has a "+ New version" shortcut that auto-suggests the next free `vN` name. Overwriting an existing CV now requires confirming a dialog.
- The "Open…" modal now uses the same grouped tree view: sibling versions of the same base CV are wrapped under a shared header and indented with tree connectors, each tagged with a small `v1`/`v2`/`v3` badge. All existing controls (default radio, public-share toggle, preview eye, load/reload, delete, slug URL copy) are preserved per row. Standalone CVs with no siblings continue to render as a single row.

### Added
- New `datasets.save_as_title`, `datasets.name_label`, `datasets.name_placeholder`, `datasets.save_as_hint`, `datasets.existing_datasets`, `datasets.no_existing`, `datasets.new_version`, `datasets.versions_count`, `datasets.save_new`, `datasets.save_new_empty`, `datasets.overwrite`, and `confirm.overwrite_dataset` i18n keys in all 8 locale files (`en`, `de`, `fr`, `nl`, `es`, `it`, `pt`, `zh`).

## [1.26.7] - 2026-04-15

### Fixed
- ATS PDF export is now fully localized to the selected UI language. Section headings (Work Experience, Education, Skills, etc.), the "Present" label for current roles, the "Technologies:" prefix in projects, the PDF document language tag, and PDF metadata (Title, Subject) now follow the active locale instead of always appearing in English.

### Added
- Server-side i18n loader that reads the existing `public/shared/i18n/*.json` files so server-generated output can be localized.
- New `ats.technologies_label`, `ats.pdf_title_suffix`, `ats.pdf_subject`, and `ats.name_fallback` i18n keys in all 8 locale files (`en`, `de`, `fr`, `nl`, `es`, `it`, `pt`, `zh`).

## [1.26.6] - 2026-04-15

### Fixed
- Month names in displayed dates now follow the selected UI language (e.g. "Januar 2024" in German, "mars 2024" in French) instead of always appearing in English. Affects Experience, Education, Certification, and Timeline dates in the admin and public views.
- ATS document export now also uses the selected UI language for month names (previously always English).

### Added
- New `month.short.*` and `month.long.*` i18n keys (24 total) in all 8 locale files (`en`, `de`, `fr`, `nl`, `es`, `it`, `pt`, `zh`).

## [1.26.5] - 2026-04-14

### Fixed
- Certification link icon no longer shows an underline on hover/focus
- Certification link icon is hidden in print output (previously it printed as a small rendered box)
- Dataset view (`/v/:slug`) now also renders the certification credential URL as a link icon (only the live `/` public view did before)

## [1.26.4] - 2026-04-14

### Fixed
- Certifications: the credential field is now treated as a URL and renders a link icon (opens in a new tab) on both the admin and public views, matching the Projects section. Previously the value was stored but never rendered, and was stripped from the public API.

### Added
- Client- and server-side URL validation for certification credential URLs (http/https only).
- Renamed the field label to "Credential URL" across all 8 locales and added a URL placeholder.
- New i18n keys: `form.credential_url`, `form.credential_url_placeholder`, `toast.credential_url_invalid`, `view_credential`.

### Changed
- Demo data: sample `credential_id` values in `demo-cv-data.json` are now example verification URLs so fresh installs demonstrate the link-icon feature.

## [1.26.3] - 2026-04-03

### Fixed
- Certification badge logos disappearing on admin page refresh due to missing logo_filename and logo_propagate fields when loading datasets

## [1.26.2] - 2026-03-30

### Fixed
- Security: updated path-to-regexp to 0.1.13 (CVE-2026-4867, ReDoS via multiple route parameters)
- Security: updated brace-expansion to fix process hang vulnerability (GHSA-f886-m6hf-6m8v)

## [1.26.1] - 2026-03-19

### Fixed
- Static site export button now uses proper contrast styling (was white on light background)
- Improved description text explaining the feature's purpose
- Added documentation link in the export section

## [1.26.0] - 2026-03-19

### Added
- Static site export: download your CV as a standalone static website (HTML, CSS, JS, JSON) that can be deployed to GitHub Pages, Cloudflare Pages, Netlify, or any static hosting provider — no server required
- New "Static Site Export" option in Settings → Print & Export with one-click ZIP download
- Documentation with step-by-step deployment guides for GitHub Pages, Cloudflare Pages, and Netlify

## [1.25.1] - 2026-03-18

### Fixed
- Certification and education logos now always display when uploaded, independent of the "Experience: Show Logos" setting
- Reverted "Experience: Show Logos" setting description to its original experience-only scope

## [1.25.0] - 2026-03-18

### Added
- Logo support for certifications — upload, reuse, and propagate logos by provider, using the same modal and features as work experience and education
- Certification card layout updated: date now displays below the title for a cleaner compact grid layout

## [1.24.2] - 2026-03-10

### Fixed
- Improved ATS PDF export to prevent job entry merging by Workday and similar ATS parsers — job title, company name, and dates are now on separate lines instead of combined, and thin separator lines are added between entries for clear boundary detection

## [1.24.1] - 2026-03-07

### Changed
- Increased all modal widths to 900px on desktop for a more spacious editing experience, with responsive fallback to 95vw on mobile

## [1.24.0] - 2026-03-07

### Added
- Optional summary text field for work experiences — a free-text block displayed between location and bullet highlights, useful for brief role descriptions that don't fit the bullet format
- Summary included in ATS text output, PDF generation, dataset save/load, and public CV rendering

## [1.23.0] - 2026-03-06

### Added
- ATS-friendly PDF document generator: generate clean, structured, tagged PDFs (with StructTreeRoot) optimized for Applicant Tracking Systems using pdfkit (no Chromium required)
- ATS Document button visible in mobile hamburger menu
- PDF export modal with live preview, adjustable scale (50%–150%), and paper size selection (A4/Letter)
- New "ATS Document" button in the admin toolbar for quick access
- Translations for ATS export feature in all 8 supported languages

## [1.22.1] - 2026-03-06

### Fixed
- ATS-friendly content block now included in PDF print output (was incorrectly hidden with `display: none`)
- Added `aria-hidden` to decorative icon elements for better screen reader and ATS parser compatibility

## [1.22.0] - 2026-03-05

### Added
- Open to Work badge: toggle in profile editor to display a green "Open to Work" badge on your public CV header (hidden in print)
- Translations for Open to Work feature in all 8 supported languages

### Fixed
- Bluesky social link icon now displays the correct butterfly logo instead of a spade shape
- Open to Work toggle now persists when saving profile
- Moved Open to Work toggle to top of profile modal for better visibility

## [1.21.0] - 2026-03-05

### Added
- Education logos: upload and display institution logos next to education entries, with the same modal and features as experience logos (upload, reuse, propagate across matching institution names)
- Bluesky social link platform option in Social Links custom sections

## [1.20.4] - 2026-03-05

### Fixed
- Fix timeline card click-to-scroll on public page by including experience `id` in the public API response

## [1.20.3] - 2026-03-05

### Fixed
- Fix timeline card click-to-scroll not working on saved dataset previews and public versioned URLs

## [1.20.2] - 2026-03-05

### Changed
- Redesign icon picker as a full-screen overlay popup instead of an inline dropdown to eliminate double scrollbars and cramped layout
- Migrate icon library from Google Material Icons to Google Material Symbols Outlined
- Use `view_column_2` icon for 2-column grid custom section layout

## [1.20.1] - 2026-03-05

### Changed
- Redesign skill category icon picker as a popup dropdown with trigger button instead of embedded grid
- Use `splitscreen` icon for 2-column grid custom section layout (replaces invalid `view_column_2`)

## [1.20.0] - 2026-03-05

### Added
- Visual icon picker grid for skill categories with 30 Material Icons to choose from
- 20 new skill category icons: Security, Web, Mobile, Terminal, API, Analytics, Science, Build, Design, Education, Protection, Performance, Communication, Testing, Health, Music, Photography, Sports, Sustainability, Finance
- Auto-detection mappings for new icon categories based on skill category names

### Fixed
- Toolbar Language and Help buttons not showing icons (btn-icon-only hiding Material Icons spans)
- Custom section 2-column grid using wrong icon (view_column → view_column_2)
- Material Icons being too small in buttons, add-buttons, and modal close buttons
- Mobile toolbar menu not showing text labels alongside icons

## [1.19.0] - 2026-03-05

### Changed
- Migrate all UI icons from inline SVGs to Google Material Icons font
- Add `materialIcon()` helper function for consistent icon rendering in JavaScript
- Update CLAUDE.md with icon library guidelines and usage patterns

## [1.18.0] - 2026-03-05

### Added
- Reorder work experiences with up/down arrow buttons shown on hover
- Experience ordering now uses user-defined sort order (instead of only date-based sorting)
- Experiences included in the generic reorder API endpoint

## [1.17.0] - 2026-03-05

### Added
- Backend endpoints for reusing and removing logos on custom section items (PUT/DELETE)

### Changed
- Renamed "Timeline" layout type to "Additional Experiences" with Material Design WorkHistory icon (briefcase with clock)
- Revamped Additional Experiences item modal to match Work Experience: full logo management with Choose Image, Use Existing, and Remove buttons
- Moved "Show on Career Timeline" toggle from section settings to items management view for easier access
- Extracted shared `renderExperienceCard()` in scripts.js — single source of truth for all experience-style cards (admin/public, experiences/timeline)
- Extracted shared `logoUploadHtml()` — single source of truth for logo upload UI (Experience and Additional Experiences modals)
- Additional Experiences cards now show duration and logos, matching Work Experience behavior
- Additional Experiences logos respect the "Experience: Show Logos" setting
- Increased settings modal width from 560px to 640px and sub-modals from 600px to 680px

### Removed
- Removed unused "Section Icon" dropdown from custom section settings (was stored but never rendered)

## [1.16.0] - 2026-03-05

### Added
- Timeline layout type for custom sections: create experience-like entries (job title, company, dates, location, highlights, logo) in custom sections
- "Show on Career Timeline" toggle: when enabled, timeline custom section items appear on the Career Timeline alongside standard work experiences, including branching support
- Full i18n support for the new timeline layout across all 8 languages

## [1.15.0] - 2026-03-05

### Added
- Work experience logos: optional setting to display company logos alongside experience entries (disabled by default)
- Timeline logos toggle: setting to show/hide company logos in timeline cards (enabled by default)
- Experience duration display: optional setting to show job duration (e.g. "2 yrs 3 mos") next to dates, similar to LinkedIn (disabled by default)
- All three new settings available in Settings > Advanced with full i18n support across all 8 languages

## [1.14.2] - 2026-03-05

### Fixed
- Security: Update multer from 2.1.0 to 2.1.1 to fix high-severity DoS vulnerability via uncontrolled recursion (CVE-2026-3520)

## [1.14.1] - 2026-03-04

### Fixed
- Picture grid column setting lost on dataset save/load — metadata was not included in gatherCvData or the dataset restore INSERT
- Picture grid images no longer stretch beyond their natural size in 1 and 2-column modes (use auto-sized grid columns instead of 1fr)

## [1.14.0] - 2026-03-04

### Added
- Picture Grid layout type for custom sections — upload images displayed in a responsive 3-column grid, centered when fewer than 3 pictures are present
- Full CRUD for picture grid items with file upload, optional captions, and automatic file cleanup on deletion

## [1.13.0] - 2026-03-03

### Added
- Timeline branching toggle in Settings > Advanced — allows disabling the branch visualization for overlapping experiences, rendering a flat timeline instead (enabled by default)

## [1.12.3] - 2026-03-03

### Fixed
- Timeline branches not displaying when printing from iPhone — iOS Safari doesn't render SVGs in print, so restored the CSS fallback branch line that was removed in the revert
- Timeline cards overlapping with the section header on iPhone print — restored CSS-based centering (`left: 50%; transform: translateX(-50%)`) for print since JS-computed inline positioning doesn't apply reliably on iOS Safari's print renderer

## [1.12.1] - 2026-03-03

### Fixed
- Timeline no longer creates visual branches for brief transitional overlaps (e.g. starting a new role a few months before leaving the old one); only genuinely concurrent positions trigger branching

## [1.12.0] - 2026-03-03

### Changed
- Reorganized toolbar button order: Open, Save As, Theme, Settings, Export, Import, Language, Help, Print/PDF
- Language and Help buttons are now icon-only (no text label) to save toolbar space
- Help button now links to the documentation site (docs-cv-manager.verdet.me)

## [1.11.5] - 2026-03-03

### Fixed
- Timeline branches that don't have enough horizontal space for S-curves now collapse gracefully to the main line instead of rendering distorted curves

## [1.11.4] - 2026-03-03

### Fixed
- Item visibility now persists correctly when saving/loading datasets and importing data (strict comparison `!== false` failed for SQLite integer `0`, changed to loose `!= false`)
- `gatherCvData()` now stores `visible` as boolean for all section types, consistent with API responses

## [1.11.3] - 2026-03-03

### Fixed
- Hiding an experience now dynamically removes it from the timeline instead of leaving a dimmed entry
- Timeline is regenerated when experience visibility is toggled, ensuring layout recalculates correctly

## [1.11.2] - 2026-03-03

### Fixed
- Timeline parallel experience detection now checks all overlapping items instead of only the nearest, preventing incorrect track assignments when 3+ jobs overlap
- Timeline overlap threshold uses actual months instead of raw YYYYMM subtraction, with adaptive minimum so short-duration items (e.g. 1-month acting roles) are correctly detected as parallel
- Timeline cards no longer overflow the container — bidirectional clamping keeps cards within bounds
- Timeline container height calculation accounts for full branch offset (28px) instead of partial (8px)
- Timeline chevrons now appear on the branch line for branch-track items (moved into .timeline-items to share coordinate system with dots)
- Timeline chevrons render between branch lines and dots (z-index layering: SVG lines 1 → chevrons 2 → dots/flags 3)
- Timeline card offsets use percentage-based left positioning so they scale correctly across container sizes
- Timeline print: removed double branch line caused by both SVG curves and CSS fallback rendering simultaneously
- Timeline hover no longer breaks card centering (transform now preserves translateX(-50%))

## [1.11.1] - 2026-03-02

### Added
- User Guide: documented company logo management (upload, reuse, auto-fill, global propagation)
- User Guide: documented timeline branching for parallel/concurrent job experiences
- User Guide: documented language picker, version display, update notifications
- User Guide: documented profile Languages field, custom section icons, skill category auto-detection

## [1.11.0] - 2026-03-02

### Added
- Version display in Settings modal footer showing the current running version
- Language picker button in toolbar for quick language switching

### Changed
- Removed "Show All" button from toolbar
- Moved language selection from Settings tab to toolbar dropdown

### Fixed
- Update banner text was hardcoded in English instead of using the i18n translation system

## [1.10.6] - 2026-03-02

### Fixed
- Global logo endpoints not syncing `logo_propagate` flag to saved dataset JSON. `POST /api/logos/apply-global` updated `logo_filename` in datasets but never set `logo_propagate = 1`. `POST /api/logos/set-propagate` only updated the live DB, ignoring datasets entirely. Both now sync the flag to all saved datasets, so the toggle persists across dataset loads and server restarts.

## [1.10.5] - 2026-03-02

### Fixed
- Global logo propagation toggle (`logo_propagate`) not persisting across dataset loads and imports. The INSERT statements for experiences in both `POST /api/datasets/:id/load` and `POST /api/import` were missing the `logo_propagate` column, causing it to reset to 0 (default) every time a dataset was loaded — including the automatic default dataset load on page startup.

## [1.10.4] - 2026-03-02

### Fixed
- Branch dot forced onto main line in print: the `#section-timeline .timeline-dot { top: 50% }` print override (specificity 1,2,0) was overriding `.timeline-item.timeline-branch-track .timeline-dot { top: calc(50% - var(--branch-offset-pct)) }` (specificity 0,3,0). Removed `top`/`left`/`transform`/`position` from print dot/flag rules — only size needs overriding.
- Branch card overlapping header: with the dot incorrectly on the main line but the card correctly elevated, the visual disconnect made the card appear to float into the header. Fixed by the dot specificity correction above.
- CSS branch line fallback positioned in wrong reference frame: was appended to `.timeline-container` (padding box) but `top: 50%` needs to reference `.timeline-items` (content box). Moved to `itemsContainer`.
- Increased print padding from 65px to 70px (matching screen) for branch card clearance.

## [1.10.3] - 2026-03-02

### Fixed
- Timeline print layout on Safari iOS: dots misaligned from track, cards overlapping the line, branch curves invisible.
- Root cause for dot/card misalignment: asymmetric padding (`80px top / 50px bottom`) — the track uses `top: 50%` of the padding box while dots/cards reference 50% of the content box, causing a 15px vertical offset. Restored symmetric padding.
- Root cause for invisible branches: Safari iOS doesn't render inline SVGs with `preserveAspectRatio="none"` in print. Added CSS-based branch line elements (`div.timeline-branch-line`) as a print fallback — hidden on screen, shown via `@media print`, positioned using the same percentage coordinates as the SVG.
- Added explicit CSS `stroke` property on SVG branch paths (more reliable than SVG attribute for CSS variable resolution in print).
- Disabled card hover transitions in print.

## [1.10.1] - 2026-03-02

### Fixed
- Server-side `formatDateShort()` fallback used `new Date(dateStr)` which is locale-dependent and could misparse non-ISO date strings. Replaced with a regex year extraction.

## [1.10.0] - 2026-03-02

### Changed
- Logo propagation is now a persistent toggle instead of a one-time checkbox. When enabled, the toggle state is saved on all matching company experiences and automatically pre-enabled on new/existing experiences for the same company.
- Removing a logo with the toggle on removes it from all matching experiences (logo file stays available in the picker).
- Disabling the toggle stops future propagation without affecting logos already applied.
- Toggle uses the same switch UI as other settings for visual consistency.
- Print timeline container uses asymmetric padding so branch-track cards above the line have proper clearance from the section header.

## [1.9.0] - 2026-03-02

### Added
- **Global logo apply**: Toggle in the experience modal to apply a logo to all experiences with the same company name across all CV variants (current + saved datasets).
- **Auto-fill logo**: Typing a company name that already has a logo in any experience or dataset automatically pre-fills the logo preview.
- New API endpoints `POST /api/logos/apply-global` and `GET /api/logos/by-company?name=...`.

## [1.8.0] - 2026-03-02

### Added
- **Logo reuse across CV datasets**: The logo picker now shows all previously uploaded logos (not just those in the current dataset), with company names displayed beneath each thumbnail for easy identification.
- **Delete unused logos**: A delete button appears on logos not referenced by any current experience or saved dataset.

### Changed
- Logo files are no longer deleted when removing or replacing a logo on an experience — files persist on disk for reuse via the logo picker. Only the explicit delete button in the picker removes files.
- Logo in-use check considers all saved datasets, not just current experiences.

## [1.7.0] - 2026-03-02

### Added
- **Timeline branching**: Overlapping experiences now visually fork into parallel tracks with S-curves and merge back, showing concurrent roles side by side. Overlaps shorter than 1 month are ignored as transition noise.
- **Time-scale timeline positioning**: Timeline items are positioned proportionally based on actual dates rather than equally spaced, with automatic card overlap detection and nudging via angled connector lines.
- **Company logo upload**: Upload a logo per experience via the admin form (JPEG, PNG, WebP up to 5MB). Logos replace the company name on timeline cards and appear alongside experience cards.
- **Logo reuse picker**: "Use Existing" button in the experience form shows a grid of previously uploaded logos, so the same logo can be assigned to multiple positions without re-uploading. Shared logo files are only deleted when no other experience references them.
- **Start-date chevrons**: White chevron arrows mark each experience's start date on the timeline track.

### Changed
- After a branch merges, the next card is always placed above the timeline before resuming regular alternation, taking advantage of the visual space created by the S-curve.
- Timeline track lines and branch lines use 5px width with rounded caps for better visual weight.
- Branch-track dots use a proportional CSS variable (`--branch-offset-pct`) instead of hardcoded pixels, staying aligned at any container size including print.
- Admin and public views share a single `renderTimelineItems()` implementation instead of duplicating logic.
- Export/import preserves `logo_filename` per experience; logos work after import as long as files exist in the uploads folder.
- Print layout scales timeline card widths and branch offset down to match reduced print elements.

## [1.6.11] - 2026-03-01

### Fixed
- **Imported custom sections not appearing in admin settings**: Custom sections imported via JSON were displayed in the CV but missing from Settings > Sections, making them impossible to reorder or toggle. All `/api/sections/order` endpoints now auto-repair missing `section_visibility` entries for custom sections
- **Large JSON imports silently failing**: Express default 100KB body limit could silently reject large CV imports. Increased limit to 10MB
- **Import errors not shown to user**: The frontend import flow never checked the API response for errors — it always showed a success toast even when the import failed server-side

## [1.6.10] - 2026-03-01

### Fixed
- **JSON export missing custom sections**: The JSON export (`/api/cv`) did not include custom sections or their items, so exported files lost all custom section data. Export now includes full custom section metadata (name, layout type, icon, visibility) and all items with their fields
- **JSON import not restoring custom sections**: Importing a JSON file did not restore custom sections. Import now re-creates custom sections with their items and section visibility entries, preserving layout type, icons, sort order, and item metadata
- **Dataset load not restoring custom sections**: Loading a saved dataset snapshot did not restore the custom sections that were captured when the dataset was saved. Dataset load now properly restores custom sections alongside all other CV data

## [1.6.9] - 2026-02-25

### Fixed
- **Custom section labels showing raw keys on public site**: Custom sections displayed internal keys (e.g. `custom_1769874871263`) instead of user-defined labels. `gatherCvData()` was not including `name`/`default_name` in dataset snapshots, so the public site's dataset rendering path had no label to display. Also added a fallback name lookup from custom section data for old datasets saved before this fix.

## [1.6.8] - 2026-02-23

### Fixed
- **Cloudflare Insights beacon blocked by CSP**: Added `https://static.cloudflareinsights.com` to `script-src`, `script-src-elem`, and `connect-src` directives so Cloudflare's auto-injected `beacon.min.js` is no longer blocked by Content Security Policy
- **Rate limit too low for normal page loads**: Increased public server rate limit from 60 to 200 requests per minute — a single page load generates ~30+ requests (assets + API calls), so the previous limit could block legitimate visitors

### Changed
- **Bulk settings API for public site**: Added `GET /api/settings` endpoint to the public server and updated the frontend to fetch all settings in a single request instead of ~10 individual `/api/settings/:key` calls, reducing initial page load API traffic

## [1.6.7] - 2026-02-23

### Fixed
- **CSP**: Allow Cloudflare Insights 
- **Rate limit**: 60 → 200 req/min
- **Bulk /api/settings endpoint** 

### Fixed
- **Section headings not translated on public site**: The public-facing template (`public-readonly/index.html`) had hardcoded English section headings without `data-i18n` attributes, so they never updated when a non-English language was selected. Added `data-i18n="section.*"` attributes to all seven built-in section headings, matching the admin template

### Added
- **i8n localization**: the application is now fully localized for 8 languagues: en,fr,de,pt,it,es,zh,nl
- **CLAUDE.md**: Added AI-assisted development guide with project architecture, i18n walkthrough (including step-by-step instructions for adding a new language), versioning policy, and key patterns reference

## [1.6.6] - 2026-02-23

### Added
- **"Present" display for Education**: Education end dates now display "Present" when left empty, matching the existing Experience behavior. Form placeholder updated to indicate "Leave empty for Present". ATS text output also reflects the change

## [1.6.5] - 2026-02-18

### Fixed
- **Google Analytics data collection blocked by CSP**: The CSP extractor only whitelisted domains found in the tracking snippet (e.g., `googletagmanager.com`), but analytics providers make requests to additional companion domains not present in the snippet (e.g., `google-analytics.com`, `region1.google-analytics.com`). Added automatic companion domain detection for Google Analytics, Plausible, and Matomo. Refactored CSP domain extraction into a single shared function used by both server modes

### Changed
- **Tracking code now injected server-side**: Tracking code is now written directly into the HTML response right after `<head>`, instead of being injected client-side via JavaScript. This ensures Google Tag Assistant and other verification tools can detect the tracking snippet in the raw page source. Client-side injection is skipped when server-side injection is present to avoid duplicate scripts

## [1.6.4] - 2026-02-14

### Fixed
- **Tracking code (Google Analytics, etc.)**: Fixed two issues preventing tracking scripts from loading on the public site. The dual-server CSP was hardcoded without tracking domain support, blocking external scripts. Additionally, the dataset rendering path was missing the `loadTrackingCode()` call. Both paths now dynamically extract domains from the tracking snippet and add them to the Content-Security-Policy

## [1.6.3] - 2026-02-13

### Fixed
- **Custom sections on public site**: Custom sections (social links, grids, lists, etc.) were missing from the public site when served from a saved dataset. The `gatherCvData()` snapshot now includes custom sections with their items, and the dataset rendering path now renders them on the public page. Older datasets without custom section data fall back to loading from the live database

## [1.6.2] - 2026-02-13

### Fixed
- **Timeline periods on public site**: Fixed empty year/period text in the career timeline when served from a saved dataset. Legacy date formats (e.g., "Jan 2020") are now automatically migrated to ISO format ("2020-01") in the database and inside saved dataset snapshots on first startup. The `formatTimelinePeriod` function also handles non-ISO dates gracefully as a safety net

## [1.6.1] - 2026-02-13

### Changed
- **Mobile toolbar**: Replaced icon-only buttons with a hamburger menu that opens a full-width dropdown with labeled actions. Print button remains always visible in the toolbar for quick access
- **Mobile modals**: Restructured modal layout so header and footer stay fixed while only the body scrolls, preventing the close button from being clipped by border-radius. Uses `dvh` units for proper sizing on iOS Safari with the bottom address bar

### Fixed
- **Datasets modal legend**: Added visual legend explaining the three controls (radio button, toggle, eye icon) with miniature icon previews
- **Toggle labels**: Public/private toggle in datasets modal now shows an explicit "Shared" / "Private" text label next to the switch
- **Banner opacity**: Active dataset banner background changed from semi-transparent to opaque so content doesn't bleed through when scrolling

## [1.6.0] - 2026-02-11

### Added
- **Default dataset**: Datasets can now be designated as the "default" via a radio button in the Open modal. The default dataset is served at the root URL `/` on the public site, decoupling the public CV from live admin edits
- **Active dataset banner**: Persistent banner below the toolbar shows which dataset is currently being edited, with auto-save status indicator
- **Auto-save**: Every edit (save, delete, reorder, visibility toggle) automatically saves back to the active dataset after a short debounce, eliminating the need for a separate "save to dataset" step
- **Save to dataset**: New `POST /api/datasets/:id/save` endpoint writes the current live CV state back into any existing dataset without creating a new one
- **Auto-migration**: On first startup, a "Default" dataset is automatically created from the current CV data so the Open modal is never empty
- **Dataset state tracking**: Admin tracks which dataset is loaded, updates the banner on load/save/import, and shows "Editing" badge in the datasets modal

### Changed
- **Public page serving**: Root URL `/` now serves from the frozen default dataset JSON instead of live database tables, isolating the public CV from in-progress edits
- **Datasets modal redesign**: Radio button column for default selection, visual badges for "Default" and "Editing" states, slug URLs hidden for default dataset, disabled delete on default
- **Banner stacking**: Update banner and active dataset banner stack dynamically with proper margin calculation
- **CV data gathering**: Extracted `gatherCvData()` helper to eliminate duplicated snapshot logic across save, load, and migration code paths

### Fixed
- **Delete protection**: Default dataset cannot be deleted — server returns a clear error message, delete button is disabled in the UI

## [1.5.0] - 2026-02-11

### Added
- **Show profile picture toggle**: Profile picture can be toggled to be shown or disabled.

## [1.4.0] - 2025-02-11

### Added
- **Versioned URL indexing control**: New "Index Versioned URLs" toggle in Advanced settings. When off (default), public `/v/slug` pages get `noindex, nofollow` to prevent search engine crawling

## [1.3.0] - 2025-02-11

### Added
- **Public versioned CVs**: Datasets can now be toggled as "public" via the Open modal, making them accessible at `/v/{slug}` on the public site with proper OG meta tags and SEO
- **Public toggle in datasets modal**: Toggle switch per dataset to control public visibility, with "Public" badge indicator
- **Public dataset API**: `/api/datasets/slug/:slug` endpoint on public server for public datasets (is_public=1 only)

### Changed
- **Preview banner**: Only shows on admin preview, not on publicly shared versioned URLs
- **Copy URL toast**: Differentiates between "Public URL copied" and "Preview URL copied"

## [1.2.0] - 2025-02-10

### Added
- **Favicon and icons**: Admin and public sites now show distinct favicons and apple-touch-icons (pencil badge for admin, eye badge for public), served via Express routes from repo-root icon files

### Fixed
- **Update banner positioning**: Banner now renders below the fixed toolbar instead of hidden behind it, with dynamic container margin adjustment

## [1.1.0] - 2025-02-09

### Added
- **Custom section layouts**: Bullet list and free-text layout types for custom sections
- **Free-text title support**: Optional title field with hide toggle (hidden by default) for free-text layout items
- **Timeline year-only toggle**: Independent setting to display only years in timeline regardless of global date format
- **Date normalization**: Automatic conversion of various date formats (Jan 2020, 01/2020, etc.) to ISO format on save, with validation errors for unrecognized formats
- **Help button**: Toolbar link to GitHub User Guide documentation
- **Version check**: Non-blocking update notification banner on admin page load, checking against `version.json` on GitHub
- **MMM YY date format**: Added short month-year format option (e.g., "Jan 20")

### Fixed
- **Sort order preservation**: Editing items no longer resets their position — all PUT endpoints now preserve existing `sort_order` and `visible` values when not explicitly provided
- **Section reorder on edit**: Custom sections no longer jump to bottom of page after editing items (DOM reorder extracted into reusable function)
- **Timeline flag logic**: Flags now only appear when multiple countries exist, with first entry showing its flag; removed hardcoded 'ch' default from country code field and all server fallbacks
- **Timeline date display**: Non-ISO dates (e.g., "Jan 1989") no longer show garbled text in timeline — falls back to server-provided period string
- **Theme button height**: Color picker wrapper now uses `display: flex` to match toolbar button heights

## [1.0.0] - 2025-02-08

### Added
- Initial release
- 7 built-in sections: About, Timeline, Experience, Certifications, Education, Skills, Projects
- Custom sections with 5 layout types: grid-2, grid-3, list, cards, social-links
- Dual-server architecture (admin port 3000, public port 3001)
- ATS-optimized HTML output with Schema.org markup
- Print/PDF export with page number support
- Theme color picker with presets
- Dataset save/load for multiple CV versions
- Import/export as JSON
- Profile picture upload
- Docker deployment with Unraid support
- Cloudflare Tunnel compatible
