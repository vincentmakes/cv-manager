# CLAUDE.md — AI-Assisted Development Guide

## Project Overview

CV Manager is a self-hosted, Docker-deployed CV/resume management system. It runs two Express servers: an admin interface (port 3000) for editing and a read-only public site (port 3001) for visitors.

**Tech stack:** Node.js 20, Express, SQLite (better-sqlite3), vanilla JS frontend (no frameworks), plain CSS.

## Quick Reference

```bash
npm start              # Production (admin :3000, public :3001)
npm run dev            # Development with --watch
npm test               # Run all tests
npm run test:backend   # Backend tests only
npm run test:frontend  # Frontend tests only
```

There is no linter or formatter configured. Tests use Node's built-in `node:test` module.

## Project Structure

```
src/server.js              # Express server (admin + public), DB schema, all API routes
public/index.html          # Admin interface HTML template
public/shared/admin.js     # Admin UI logic (modals, CRUD, datasets, sections)
public/shared/scripts.js   # Shared frontend utilities (API calls, date formatting, rendering)
public/shared/styles.css   # All CSS (admin toolbar hidden on public via .no-print)
public/shared/i18n.js      # Internationalization module
public/shared/i18n/*.json  # Translation files (en, de, fr, nl, es, it, pt, zh)
public-readonly/index.html # Public-facing HTML template (read-only)
tests/backend.test.js      # Backend API tests (spawns server on random port)
tests/frontend.test.js     # Frontend unit tests
data/                      # SQLite database (created at runtime)
version.json               # Current version (used by update checker)
```

## Architecture

### Dual-Server Model

- **Admin server** (PORT=3000): Full CRUD, file uploads, settings. Serves `public/`.
- **Public server** (PUBLIC_PORT=3001): GET-only, rate-limited (60 req/min), security headers, filters sensitive data (email/phone/IDs). Serves `public-readonly/`.
- **Public-only mode**: Auto-detected when filesystem is read-only, or forced via `PUBLIC_ONLY=true`.

### Database

SQLite with WAL mode. Key tables: `profile`, `experiences`, `certifications`, `education`, `skill_categories`, `skills`, `projects`, `section_visibility`, `saved_datasets`, `custom_sections`, `custom_section_items`, `settings`.

Automatic migrations run on startup — new columns are added dynamically, legacy date formats normalized.

### Dataset System

Multiple CV snapshots can be saved. One is marked "default" and served at `/` on the public site, decoupling live edits from the public page. Other datasets can be made public at `/v/{slug}`.

## Versioning System

The project follows [Semantic Versioning](https://semver.org/):

- **MAJOR** (X.0.0): Breaking changes or major architectural shifts
- **MINOR** (x.Y.0): New features (new sections, new settings, new capabilities)
- **PATCH** (x.y.Z): Bug fixes, translation fixes, small improvements

**Version must be updated in three files:**
1. `package.json` → `"version"` field
2. `version.json` → `"version"` field
3. `package-lock.json` → `"version"` field (appears twice: top-level and inside `packages[""]`)

All three must always match. The admin UI checks `version.json` on GitHub to show update notifications.

**Changelog:** `CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/) format. Every version bump must have a corresponding changelog entry with the date in `YYYY-MM-DD` format. Use categories: `Added`, `Changed`, `Fixed`, `Removed`.

### MANDATORY: Version Bump Checklist

**Every code change that is committed MUST include a version bump.** This is not optional — skipping it breaks the update notification system and makes releases untrackable.

**Exception — documentation-only and test/CI-only changes do NOT get a version bump.** Changes to `docs/`, `mkdocs.yml`, `requirements-docs.txt`, `USER_GUIDE.md`, `TRANSLATING.md`, `README.md`, `CHANGELOG.md`, `tests/`, or `.github/workflows/` (without an accompanying app change) must **not** bump `package.json` or `version.json`. The version number is used by the admin UI to detect app updates — bumping it for docs-only or test/CI-only changes would create false update notifications for users.

Before committing, always complete these steps:

1. **Determine bump type** — Bug fix → PATCH, new feature → MINOR, breaking change → MAJOR
2. **Update `package.json`** — Increment the `"version"` field
3. **Update `package-lock.json`** — Increment the `"version"` field in both the top-level object and inside `packages[""]`
4. **Update `version.json`** — Increment the `"version"` field (must match `package.json`)
5. **Update `CHANGELOG.md`** — Add a new `## [x.y.z] - YYYY-MM-DD` entry at the top with a description of the change under the appropriate category (`Added`, `Changed`, `Fixed`, `Removed`)

**Do not** batch multiple unrelated changes into a single version bump — each logical change set gets its own version.

### Releases Are Automated

`.github/workflows/release.yml` runs on every push to `main`. When the version in `package.json` has no `vX.Y.Z` git tag yet, it runs the CI jobs, builds the image, pushes it to Docker Hub as `vincentmakes/cv-manager` with the tags `latest`, `X.Y.Z`, `X.Y` and `X`, and creates the GitHub release `vX.Y.Z` with that version's `CHANGELOG.md` section as its notes. Pushes without a version bump publish nothing.

- **Do not** push images or create tags and releases by hand — merging the version bump is the release.
- The release fails before publishing anything if the three version files disagree or `CHANGELOG.md` has no `## [x.y.z]` entry for the version.
- It needs the `DOCKERHUB_TOKEN` repository secret (a Docker Hub access token with Read & Write scope).
- The image stays `linux/amd64` with a Docker v2 manifest (no attestations, `oci-mediatypes=false`). Unraid installs track `vincentmakes/cv-manager:latest`, and old Unraid versions cannot check OCI manifests for updates — do not change the image name, registry or manifest format without a migration plan for them.

## Internationalization (i18n)

### How It Works

1. **`I18n` module** (`public/shared/i18n.js`): Loads the user's language preference from `/api/settings/language`, fetches English as fallback, then loads the active locale's JSON file.

2. **`t(key, params)`** — Global translation function:
   ```js
   t('banner.update', { latest: '2.0.0', current: '1.0.0' })
   // → "Update available: v2.0.0 (you're on v1.0.0)"
   ```
   Lookup order: active locale → English fallback → returns key as-is.

3. **HTML attributes** — Static text in HTML uses:
   - `data-i18n="key"` → sets `textContent`
   - `data-i18n-title="key"` → sets `title` attribute
   - `data-i18n-placeholder="key"` → sets `placeholder` attribute

4. **JS strings** — Dynamic text in JavaScript uses `t('key')` directly.

5. **`I18n.refreshUI()`** — Called after locale change, walks the DOM and updates all `data-i18n*` elements.

### Currently Supported Languages (8)

| Code | Language   | Native     |
|------|-----------|------------|
| en   | English   | English    |
| de   | German    | Deutsch    |
| fr   | French    | Français   |
| nl   | Dutch     | Nederlands |
| es   | Spanish   | Español    |
| it   | Italian   | Italiano   |
| pt   | Portuguese| Português  |
| zh   | Chinese   | 中文       |

### How to Add a New Language

Follow these steps to add a new language (example: Japanese `ja`):

#### Step 1: Create the translation file

Copy `public/shared/i18n/en.json` to `public/shared/i18n/ja.json` and translate every value (keep the keys identical):

```json
{
    "toolbar.settings": "設定",
    "toolbar.theme": "テーマ",
    ...
}
```

The file must have the exact same keys as `en.json`. Missing keys will fall back to English automatically, but all keys should be translated for a complete experience.

#### Step 2: Register the language in i18n.js

In `public/shared/i18n.js`, add an entry to the `languages` array:

```js
languages: [
    { code: 'en', name: 'English', native: 'English' },
    // ... existing languages ...
    { code: 'ja', name: 'Japanese', native: '日本語' }
],
```

- `code`: ISO 639-1 two-letter code (must match the JSON filename)
- `name`: English name (shown as fallback)
- `native`: Name in the language itself (shown in the language picker)

That's it. No other code changes are needed — the language picker in Settings > Language automatically lists all entries from the `languages` array, and the `setLocale()` / `loadTranslations()` functions handle loading the JSON file by code.

#### Step 3: Translate section headings in server.js

In `src/server.js`, the `SECTION_DISPLAY_NAMES` object and `DEFAULT_SECTION_ORDER` define the built-in sections. Section display names shown on the public site are rendered server-side using these defaults but are overridable via `section_visibility.display_name` in the database.

The **public-facing HTML** (`public-readonly/index.html`) uses `data-i18n="section.*"` attributes so section headings are translated client-side by the i18n module. Ensure your new translation file includes all `section.*` keys.

#### Translation Key Conventions

Keys use dot-separated namespaces:
- `toolbar.*` — Toolbar buttons
- `theme.*` — Theme picker
- `banner.*` — Notification banners
- `section.*` — Section headings
- `action.*` — Action buttons (add/edit/toggle)
- `btn.*` — Generic buttons (save/cancel/delete)
- `modal.*` — Modal titles
- `form.*` — Form labels and placeholders
- `icon.*` — Icon category labels
- `settings.*` — Settings panel
- `datasets.*` — Dataset management
- `custom_section.*` / `custom_item.*` — Custom section UI
- `toast.*` — Toast notification messages
- `confirm.*` — Confirmation dialogs

Parameter interpolation uses `{{variable}}` syntax.

### i18n Checklist for Code Changes

Every PR that adds or modifies user-visible strings **must** follow this checklist:

**Before you start:** enumerate every string the feature emits to the user — UI label, toast, confirmation dialog, exported file contents, PDF heading, filename fragment, email subject, document metadata. For each one, decide whether it's rendered client-side or server-side, then pick the matching mechanism below. Missing this step is the most common way localization regressions ship.

1. **No hardcoded English in JS** — Use `t('key')` for every user-visible string in `admin.js` and `scripts.js`. This includes button labels, titles, placeholders, empty-state messages, toasts, and confirmation dialogs.

2. **No hardcoded English in HTML** — Use `data-i18n="key"` (text), `data-i18n-title="key"` (title attribute), or `data-i18n-placeholder="key"` (placeholder) on every element with static English text.

3. **No hardcoded English in server-generated user output** — Anything `src/server.js` writes into a user-facing response must go through the server-side translation helper, not be a string literal. This covers:
   - PDF / document exports (e.g. `/api/export/ats-pdf`)
   - Downloadable file contents (ZIP manifests, CSV headers, etc.)
   - Document metadata written into generated files (PDF Title, Subject, `/Lang` tag)
   - Any API response field shown to the user verbatim (error messages, labels)

   Use the `serverT(key, locale)` helper and `resolveLocale(requested)` — both live near the top of `src/server.js`. The client passes `locale: I18n.locale` in the request body; the server falls back to the stored `language` setting, then English. For PDFs, set the document `lang` metadata to the resolved locale for accessibility.

   ```js
   // In src/server.js — WRONG:
   doc.text('Work Experience', ...);

   // In src/server.js — RIGHT:
   const locale = resolveLocale(req.body.locale);
   const t = (key) => serverT(key, locale);
   doc.text(t('section.experience'), ...);
   ```

4. **Add the key to `en.json` first** — Add the new key to `public/shared/i18n/en.json` under the appropriate namespace. This is the source of truth — used by both client `t()` and server `serverT()`.

5. **Add the key to every other locale file** — All translation files must have the exact same set of keys. Add the translated value to each of: `de.json`, `fr.json`, `nl.json`, `es.json`, `it.json`, `pt.json`, `zh.json`. If you don't know the correct translation, use the English value as a placeholder — it will still be functional since English is the fallback.

6. **Key parity is enforced by tests** — `npm run test:frontend` validates that every locale file has the same keys as `en.json` and no extra keys. The CI will fail if keys are missing or mismatched.

7. **Server-side output localization is enforced by tests** — When adding a new server-rendered artifact (PDF/file export, email, etc.), add a regression test in `tests/backend.test.js` that requests the artifact in two different locales and asserts the outputs differ. See the `ATS PDF export localization` describe block for the pattern. A test that only asserts status 200 won't catch a missing `serverT()` call.

8. **Namespace your keys** — Follow the existing conventions (`toolbar.*`, `section.*`, `form.*`, `toast.*`, etc.). For new feature areas, create a new namespace.

**Quick example — adding a new button:**
```js
// In admin.js — WRONG:
button.title = "Duplicate";

// In admin.js — RIGHT:
button.title = t('action.duplicate');
```
Then add to **all 8** JSON files:
```json
"action.duplicate": "Duplicate"          // en.json
"action.duplicate": "Duplizieren"        // de.json
"action.duplicate": "Dupliquer"          // fr.json
// ... etc for nl, es, it, pt, zh
```

## Key Patterns

### API Conventions

- Success: `{ success: true }` or `{ id: 123 }`
- Errors: `{ error: "message" }` with appropriate HTTP status
- Admin API: full CRUD at `/api/*`
- Public API: GET-only, filters out sensitive fields

### Frontend Utilities (`scripts.js`)

- `api(endpoint, options)` — Fetch wrapper with JSON headers
- `escapeHtml(text)` — XSS prevention (use for all user content in HTML)
- `normalizeDate(dateStr)` — Parse flexible date formats to `YYYY-MM`
- `formatDate(dateStr)` — Display dates per user's format setting

### Section System

Built-in sections: `about`, `timeline`, `experience`, `certifications`, `education`, `skills`, `projects`. Custom sections use `layout_type` from: `social-links`, `grid-2`, `grid-3`, `list`, `cards`, `bullet-list`, `free-text`.

Visibility and ordering are controlled via the `section_visibility` table and the Settings > Sections panel.

### Theme System

The theme picker in the toolbar is the single entry point for any visual setting that is part of the CV's identity (currently: primary color, gradient start/end, font family, bullet style). Theme state is stored in three places and the pipeline between them enforces a consistent propagation rule — **every theme feature must follow it**.

**Storage:**
- `settings` table — rows `themeColor`, `themeGradientStart`, `themeGradientEnd`, `themeFontFamily`, `themeBulletStyle`, plus `applyThemeToAllDatasets`. Represents the currently-active theme and powers SSR / new-dataset defaults.
- `saved_datasets.data.theme` — per-dataset JSON blob: `{ primary, gradientStart, gradientEnd, fontFamily, bulletStyle }`. Loaded when a dataset is opened; copied back to `settings` at load time.
- Client `themeState` in `public/shared/admin.js` (seeded from `THEME_DEFAULTS` and populated by `loadTheme()`).

**Propagation rule (applies to every theme field):**
- **"Apply to all saved datasets" checkbox ON** → `PUT /api/theme` writes the new theme blob into every dataset's `data.theme` AND into the `settings` table.
- **Checkbox OFF** → `PUT /api/theme` writes the new blob into the current dataset's `data.theme` AND into every sibling that shares its `language_group` (so language variants of the same CV stay visually in sync), plus into `settings`. Unrelated datasets are untouched.

This rule is implemented once, centrally, in the `PUT /api/theme` handler in `src/server.js` (around line 2023). Every theme field is threaded through the same `themeBlob` object and written via the shared `writeTheme(id, dataStr)` helper — so as long as a new field goes into that blob, it inherits the propagation rule for free.

**Checklist for adding a new theme feature** (e.g. `letterSpacing`, `cornerRadius`, `headerStyle`):
1. Add the field + default to `THEME_DEFAULTS` in `public/shared/admin.js`.
2. Read it in `loadTheme()`, send it in `applyThemeColor()` and `resetThemeColor()` PUT bodies.
3. Apply it in `applyThemeToCSS(theme)` (client) — set a CSS variable or data-attribute on `:root` / `<body>`.
4. Thread it through `src/server.js`:
   - Destructure from `req.body` in `PUT /api/theme` and validate (mirror the existing `bulletStyle` whitelist / hex regex / trim-string patterns depending on type).
   - Add `upsert.run('themeXxx', value)` in the settings write block.
   - Include it in the `themeBlob` literal so `writeTheme()` propagates it automatically — **do not write a parallel propagation loop**.
   - Add it to `gatherTheme()` (used by `GET /api/theme` and SSR).
   - Copy it back to `settings` in the dataset-load handler (`POST /api/datasets/:id/load`, inside the `if (data.theme && ...)` block).
5. Mirror the application in `public-readonly/index.html` → `applyThemePublic(theme)` so the public read-only page honors it.
6. Add regression tests in `tests/backend.test.js` inside `describe('Theme management', ...)`:
   - Validation rejection for invalid values.
   - `applyToAll: true` writes the field into every dataset.
   - `applyToAll: false` + a language-sibling group writes the field into the current dataset and its siblings but leaves unrelated datasets alone.
7. If the feature is user-visible in the picker UI, add `theme.*` i18n keys to all 8 locale files (`en`, `de`, `fr`, `nl`, `es`, `it`, `pt`, `zh`) — key parity is enforced by `tests/frontend.test.js`.

**Anti-pattern:** adding a new API endpoint just for a theme field (e.g. `PUT /api/theme/letterSpacing`) bypasses the shared propagation logic and will drift out of sync with the checkbox. Always fold new fields into `PUT /api/theme`.

### Date Formats

Dates are stored as `YYYY-MM` or `YYYY`. Display format is configurable per user: `MMM YYYY`, `MMMM YYYY`, `MM/YYYY`, `YYYY`, `MMM YY`.

## Icons

The project uses **Google Material Symbols Outlined** as the standard icon library, loaded via CDN in both HTML files.

### Usage

**In HTML:**
```html
<span class="material-symbols-outlined">edit</span>
```

**In JavaScript (use the helper function):**
```js
materialIcon('edit', 14)  // Returns: <span class="material-symbols-outlined" style="font-size:14px">edit</span>
```

**Icon reference:** Browse available icons at https://fonts.google.com/icons (filter by "Material Symbols Outlined").

### Exceptions

- **Brand/social icons** (LinkedIn, GitHub, Twitter, Instagram, YouTube, Dribbble, Behance) remain as inline SVGs because Material Symbols does not include brand logos. These are defined in `src/server.js` (`SVG_ICONS` object) and `public/shared/scripts.js` (`icons` object).
- **Timeline connector SVGs** (`scripts.js` lines ~816–1001) are structural drawing elements for the career timeline visualization, not icons. These remain as programmatically generated SVGs.
- **Timeline chevron** (`scripts.js`) is a custom decorative arrow element, not a standard icon.

### Adding New Icons

1. Find the icon name at https://fonts.google.com/icons
2. Use `<span class="material-symbols-outlined">icon_name</span>` in HTML
3. Use `materialIcon('icon_name', size)` in JavaScript
4. CSS classes like `.icon-btn .material-symbols-outlined`, `.item-btn .material-symbols-outlined` automatically size icons to match their containers

### CSS Integration

The base `.material-symbols-outlined` class is defined in `styles.css` with `vertical-align: middle` and `line-height: 1`. Context-specific sizing is handled via parent selectors (e.g., `.icon-btn .material-symbols-outlined { font-size: 16px; }`).

## Environment Variables

```
PORT=3000              # Admin server port
PUBLIC_PORT=3001       # Public server port
DB_PATH=/app/data/cv.db  # SQLite database path
PUBLIC_ONLY=true       # Force read-only mode (auto-detected if filesystem is read-only)
NODE_ENV=production
```

## Documentation

User-facing documentation lives in `docs/` and is built with [MkDocs Material](https://squidfund.github.io/mkdocs-material/) + the [mkdocs-static-i18n](https://github.com/ultrabug/mkdocs-static-i18n) plugin. The live site is at `https://docs-cv-manager.verdet.me/`.

### Structure

```
docs/
├── index.md                    # Home page
├── getting-started/            # Installation & first steps
│   ├── index.md
│   ├── installation.md
│   └── first-steps.md
├── guide/                      # User guide (main content)
│   ├── index.md                # Guide overview with topic list
│   ├── sections.md
│   ├── editing.md
│   ├── custom-sections.md
│   ├── timeline.md
│   ├── theme.md
│   ├── language.md
│   ├── datasets.md
│   ├── print-pdf.md
│   ├── import-export.md
│   └── static-site.md
├── advanced/                   # Advanced topics
│   ├── settings.md
│   ├── security.md
│   └── ats.md
└── reference/                  # Reference & support
    ├── faq.md
    ├── keyboard-shortcuts.md
    └── support.md
```

### Translation (suffix-based i18n)

Every `.md` file has 7 translated variants using a **suffix convention**:

```
page.md          # English (default)
page.de.md       # German
page.fr.md       # French
page.nl.md       # Dutch
page.es.md       # Spanish
page.it.md       # Italian
page.pt.md       # Portuguese
page.zh.md       # Chinese (Simplified)
```

The i18n plugin (`mkdocs.yml`) automatically maps suffixed files to the correct locale. Only the English filenames appear in the `nav:` section — translations are resolved by suffix.

### How to Add a New Documentation Page

1. **Create the English page** — e.g., `docs/guide/my-feature.md`
2. **Add to `mkdocs.yml` nav** — under the appropriate section:
   ```yaml
   nav:
     - User Guide:
         - My Feature: guide/my-feature.md
   ```
3. **Add `nav_translations`** — in `mkdocs.yml`, add the nav title translation to **every locale** block:
   ```yaml
   - locale: de
     nav_translations:
       My Feature: Meine Funktion
   - locale: fr
     nav_translations:
       My Feature: Ma fonctionnalité
   # ... repeat for nl, es, it, pt, zh
   ```
4. **Update the section index** — add a link to the new page in both the English `index.md` and all 7 translated `index.{locale}.md` files for that section
5. **Create all 7 translations** — create `my-feature.de.md`, `my-feature.fr.md`, etc.

### Translation Guidelines for Docs

- Translate all prose into natural, fluent target language
- Keep markdown formatting, code blocks, URLs, file paths, and technical product names (GitHub Pages, Cloudflare, Docker, etc.) unchanged
- Keep `!!! tip` / `!!! note` / `!!! warning` admonition syntax as-is
- Keep bash code block comments in English (they're code)
- Translate UI labels to match the app's i18n strings for that language (e.g., "Settings" → "Einstellungen" in German)
- Use the appropriate formality level consistent with existing translations for that language (e.g., formal "Sie" in German)

### Docs-Only Changes

Documentation-only changes (`docs/`, `mkdocs.yml`, `requirements-docs.txt`) do **not** require a version bump — see the versioning exception above.

## Testing

Tests spawn a server on a random port (13000–14000) with a temporary database. Run with:

```bash
npm test                    # All tests
npm run test:backend        # API endpoint tests
npm run test:frontend       # Frontend unit tests
```

Tests auto-clean up their temporary databases.
