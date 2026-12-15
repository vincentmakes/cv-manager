/* CV Manager - Shared JavaScript */

// Map ISO 639-1 language codes to ISO 3166-1 alpha-2 country codes for flag images
const LANG_TO_COUNTRY = {
    en: 'gb', de: 'de', fr: 'fr', nl: 'nl', es: 'es', it: 'it', pt: 'pt', zh: 'cn',
    ja: 'jp', ko: 'kr', ar: 'sa', hi: 'in', ru: 'ru', pl: 'pl', sv: 'se', da: 'dk',
    fi: 'fi', no: 'no', cs: 'cz', ro: 'ro', hu: 'hu', el: 'gr', tr: 'tr', uk: 'ua',
    th: 'th', vi: 'vn', id: 'id', ms: 'my', he: 'il', bg: 'bg', hr: 'hr', sk: 'sk',
    sl: 'si', sr: 'rs', lt: 'lt', lv: 'lv', et: 'ee', ca: 'es', gl: 'es'
};
function langToCountryCode(lang) { return LANG_TO_COUNTRY[(lang || '').toLowerCase()] || null; }
function langFlagImg(lang, size) {
    const cc = langToCountryCode(lang);
    if (!cc) return '';
    const s = size || 20;
    return `<img src="https://flagcdn.com/w40/${cc}.png" alt="${(lang || '').toUpperCase()}" class="lang-flag-img" style="width:${s}px;height:${s}px;" onerror="this.style.display='none'">`;
}

// Material Icon helper function
function materialIcon(name, size = 16) {
    return `<span class="material-symbols-outlined" aria-hidden="true" style="font-size:${size}px">${name}</span>`;
}

// Icons for contact badges and skill categories
const icons = {
    email: materialIcon('email', 14),
    phone: materialIcon('phone', 14),
    location: materialIcon('location_on', 14),
    birthday: materialIcon('cake', 14),
    linkedin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    languages: materialIcon('language', 14),
    link: materialIcon('open_in_new', 14),
    // Skill category icons
    code: materialIcon('code', 16),
    server: materialIcon('dns', 16),
    database: materialIcon('storage', 16),
    cloud: materialIcon('cloud', 16),
    settings: materialIcon('settings', 16),
    users: materialIcon('group', 16),
    briefcase: materialIcon('work', 16),
    cpu: materialIcon('memory', 16),
    layers: materialIcon('layers', 16),
    security: materialIcon('security', 16),
    web: materialIcon('language', 16),
    mobile: materialIcon('phone_iphone', 16),
    terminal: materialIcon('terminal', 16),
    api: materialIcon('api', 16),
    analytics: materialIcon('analytics', 16),
    science: materialIcon('science', 16),
    build: materialIcon('build', 16),
    palette: materialIcon('palette', 16),
    school: materialIcon('school', 16),
    shield: materialIcon('shield', 16),
    rocket: materialIcon('rocket_launch', 16),
    chat: materialIcon('chat', 16),
    bug: materialIcon('bug_report', 16),
    heart: materialIcon('favorite', 16),
    music: materialIcon('music_note', 16),
    photo: materialIcon('photo_camera', 16),
    sports: materialIcon('sports_soccer', 16),
    eco: materialIcon('eco', 16),
    finance: materialIcon('account_balance', 16),
    default: materialIcon('info', 16)
};

// Get skill icon based on category name or icon hint
function getSkillIcon(iconHint, categoryName) {
    // Map common category names to icons
    const categoryMap = {
        'programming': 'code', 'development': 'code', 'languages': 'code', 'coding': 'code',
        'infrastructure': 'server', 'devops': 'server', 'systems': 'server',
        'database': 'database', 'data': 'database', 'sql': 'database',
        'cloud': 'cloud', 'aws': 'cloud', 'azure': 'cloud', 'gcp': 'cloud',
        'tools': 'settings', 'methodologies': 'settings', 'frameworks': 'settings',
        'leadership': 'users', 'management': 'users', 'soft skills': 'users', 'team': 'users',
        'business': 'briefcase', 'enterprise': 'briefcase', 'strategy': 'briefcase',
        'architecture': 'layers', 'design': 'layers',
        'ai': 'cpu', 'machine learning': 'cpu', 'artificial intelligence': 'cpu',
        'security': 'security', 'compliance': 'security', 'cyber': 'security',
        'web': 'web', 'frontend': 'web', 'html': 'web', 'css': 'web',
        'mobile': 'mobile', 'ios': 'mobile', 'android': 'mobile',
        'testing': 'bug', 'qa': 'bug', 'quality': 'bug',
        'analytics': 'analytics', 'metrics': 'analytics', 'reporting': 'analytics',
        'ci/cd': 'build', 'pipeline': 'build', 'automation': 'build',
        'api': 'api', 'integration': 'api', 'microservices': 'api',
        'ui': 'palette', 'ux': 'palette', 'graphic': 'palette',
        'education': 'school', 'training': 'school', 'teaching': 'school',
        'finance': 'finance', 'banking': 'finance', 'accounting': 'finance'
    };
    
    // Check if iconHint matches an icon name directly (new format)
    if (iconHint && icons[iconHint]) {
        return icons[iconHint];
    }
    
    // Try to match category name for auto-detection (works for legacy emoji icons too)
    const lowerName = (categoryName || '').toLowerCase();
    for (const [key, value] of Object.entries(categoryMap)) {
        if (lowerName.includes(key)) {
            return icons[value];
        }
    }
    
    return icons.default;
}

// API Base
const API = '';

// API Helper
async function api(endpoint, options = {}) {
    const internal = options && options._undoInternal === true;
    const fetchOptions = { ...(options || {}) };
    delete fetchOptions._undoInternal;
    const method = (options && options.method) || 'GET';
    const willCapture = !internal
        && typeof UndoManager !== 'undefined'
        && UndoManager.shouldCapture(endpoint, method);
    // Capture the pre-mutation snapshot synchronously on the first mutation of
    // the session, so the very first undo has somewhere to roll back to.
    if (willCapture) {
        await UndoManager.ensureInitialSnapshot();
    }
    const res = await fetch(API + endpoint, {
        headers: { 'Content-Type': 'application/json' },
        ...fetchOptions,
        body: fetchOptions.body ? JSON.stringify(fetchOptions.body) : undefined
    });
    const data = await res.json();
    if (willCapture && res.ok && (!data || !data.error)) {
        UndoManager.recordAfter().catch(() => { /* non-fatal */ });
    }
    return data;
}

// ===========================
// Undo / Redo manager
// ===========================
//
// Snapshot-based undo for the admin UI. After every successful mutation that
// matches CAPTURE_RULES, we fetch /api/cv and push it onto a history stack.
// Undo / Redo restore a snapshot via POST /api/import, which atomically replaces
// the relevant DB tables in a single transaction. The internal call passes
// `_undoInternal: true` so it isn't recaptured.
//
// Coverage: profile + experiences/certifications/education/skills/projects CRUD,
// custom sections + items CRUD, section visibility/print toggles, section reorder.
// Out of scope: theme, settings, section rename, file uploads, dataset ops, import.
const UndoManager = (() => {
    const MAX_HISTORY = 50;
    const CAPTURE_RULES = [
        { method: 'PUT',    pattern: /^\/api\/profile(\?.*)?$/ },
        { method: 'POST',   pattern: /^\/api\/(experiences|certifications|education|skills|projects)(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/(experiences|certifications|education|skills|projects)\/\d+(\?.*)?$/ },
        { method: 'DELETE', pattern: /^\/api\/(experiences|certifications|education|skills|projects)\/\d+(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/sections\/order(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/sections\/[^/]+\/print(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/sections\/[^/?]+(\?.*)?$/ },
        { method: 'POST',   pattern: /^\/api\/custom-sections(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/custom-sections\/\d+(\?.*)?$/ },
        { method: 'DELETE', pattern: /^\/api\/custom-sections\/\d+(\?.*)?$/ },
        { method: 'POST',   pattern: /^\/api\/custom-sections\/\d+\/items(\?.*)?$/ },
        { method: 'PUT',    pattern: /^\/api\/custom-sections\/\d+\/items\/\d+(\?.*)?$/ },
        { method: 'DELETE', pattern: /^\/api\/custom-sections\/\d+\/items\/\d+(\?.*)?$/ },
    ];

    let history = [];   // array of snapshot strings (JSON.stringify of /api/cv)
    let redoStack = []; // forward stack
    let initialized = false;
    let batchDepth = 0;
    let captureQueue = Promise.resolve();
    let opQueue = Promise.resolve();

    function shouldCapture(endpoint, method) {
        if (!endpoint || typeof endpoint !== 'string') return false;
        if (batchDepth > 0) return false;
        const m = (method || 'GET').toUpperCase();
        for (const rule of CAPTURE_RULES) {
            if (rule.method === m && rule.pattern.test(endpoint)) return true;
        }
        return false;
    }

    async function fetchSnapshot() {
        try {
            const res = await fetch(API + '/api/cv');
            if (!res.ok) return null;
            const data = await res.json();
            return JSON.stringify(data);
        } catch {
            return null;
        }
    }

    function pushSnapshot(snap) {
        if (!snap) return;
        const top = history.length ? history[history.length - 1] : null;
        if (top === snap) return; // dedupe no-op mutations
        history.push(snap);
        if (history.length > MAX_HISTORY) history.shift();
        redoStack = [];
        updateButtons();
    }

    // Capture the pre-mutation state on the first capture-eligible call. Awaited
    // synchronously by api() so undo on the very first mutation has somewhere
    // to roll back to. After init, this is a no-op.
    async function ensureInitialSnapshot() {
        if (initialized) return;
        initialized = true;
        const snap = await fetchSnapshot();
        pushSnapshot(snap);
    }

    function recordAfter() {
        // Serialize snapshot fetches so they push in the right order even when
        // many mutations fire in quick succession.
        captureQueue = captureQueue.then(async () => {
            const snap = await fetchSnapshot();
            pushSnapshot(snap);
        }).catch(() => { /* swallow */ });
        return captureQueue;
    }

    function canUndo() { return history.length >= 2; }
    function canRedo() { return redoStack.length > 0; }

    function updateButtons() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        if (undoBtn) undoBtn.disabled = !canUndo();
        if (redoBtn) redoBtn.disabled = !canRedo();
    }

    async function restore(snapStr) {
        const data = JSON.parse(snapStr);
        await api('/api/import', { method: 'POST', body: data, _undoInternal: true });
        if (typeof initAdmin === 'function') {
            await initAdmin();
        }
        if (typeof autoSaveActiveDataset === 'function') {
            try { autoSaveActiveDataset(); } catch { /* non-fatal */ }
        }
        updateButtons();
    }

    function undo() {
        opQueue = opQueue.then(async () => {
            await captureQueue; // wait for any in-flight capture
            if (!canUndo()) {
                if (typeof toast === 'function' && typeof t === 'function') {
                    toast(t('toast.nothing_to_undo'));
                }
                return;
            }
            const current = history.pop();
            redoStack.push(current);
            const target = history[history.length - 1];
            await restore(target);
            if (typeof toast === 'function' && typeof t === 'function') {
                toast(t('toast.undone'));
            }
        }).catch((err) => {
            console.error('Undo failed:', err);
        });
        return opQueue;
    }

    function redo() {
        opQueue = opQueue.then(async () => {
            await captureQueue;
            if (!canRedo()) {
                if (typeof toast === 'function' && typeof t === 'function') {
                    toast(t('toast.nothing_to_redo'));
                }
                return;
            }
            const target = redoStack.pop();
            history.push(target);
            await restore(target);
            if (typeof toast === 'function' && typeof t === 'function') {
                toast(t('toast.redone'));
            }
        }).catch((err) => {
            console.error('Redo failed:', err);
        });
        return opQueue;
    }

    function clear() {
        history = [];
        redoStack = [];
        initialized = false;
        updateButtons();
    }

    async function batch(fn) {
        // Capture pre-batch state once so the batch collapses into a single
        // undo step.
        await ensureInitialSnapshot();
        batchDepth++;
        try {
            return await fn();
        } finally {
            batchDepth--;
            if (batchDepth === 0) {
                await recordAfter();
            }
        }
    }

    return {
        shouldCapture,
        ensureInitialSnapshot,
        recordAfter,
        undo,
        redo,
        clear,
        batch,
        canUndo,
        canRedo,
        updateButtons
    };
})();

function undoAction() { return UndoManager.undo(); }
function redoAction() { return UndoManager.redo(); }

// Utility Functions
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Render the small markdown subset we support in CV text fields.
//
//   - bold     **text**
//   - italic   *text*  or  _text_
//   - bullet line (block mode only): a line starting with "- " or "* " becomes
//     a <ul class="custom-bullet-list"><li>…</li></ul> entry; consecutive bullet
//     lines collapse into one <ul>. The class is shared with the bullet-list
//     custom layout, so the theme bullet (themeBulletStyle) applies for free.
//   - soft line break (block mode, non-bullet lines): a single newline in the
//     textarea renders as <br>; two newlines render as a blank line.
//
// HTML is always escaped first, so only safe entities exist before we inject
// the <strong>/<em>/<br> tags. Bold runs first so its asterisks are consumed
// before italic, preventing **word** being misparsed as italic.
//
// Modes:
//   - 'inline' (default): used inside containers that already supply structure
//     (e.g. each <li> in a line-split list). Strips a single leading bullet
//     marker ("- ", "* ", "• ") from the input so contexts that auto-bullet
//     each line don't render a literal "▹ - foo" double bullet.
//   - 'block': used for free-form description fields. Bullet lines become a
//     themed <ul>; non-bullet lines become inline content joined by <br>.
function renderMarkdownInline(escaped) {
    let out = escaped.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, '$1<em>$2</em>');
    out = out.replace(/(^|[^A-Za-z0-9_])_(?!\s)([^_\n]+?)(?<!\s)_(?![A-Za-z0-9_])/g, '$1<em>$2</em>');
    return out;
}

// Split block-level markdown into an array of { type: 'list' | 'paragraph', lines: string[] }.
// Consecutive lines starting with "- " / "* " collapse into one list block; the
// bullet marker is stripped from each entry (so the list <li> can supply its own
// themed bullet without doubling). Everything else collects into paragraph blocks
// preserving newlines so the renderer can join them with <br>.
function parseMarkdownBlocks(text) {
    const blocks = [];
    if (text == null || text === '') return blocks;
    let current = null;
    for (const rawLine of String(text).split('\n')) {
        const m = /^\s*[-*•]\s+(.*)$/.exec(rawLine);
        if (m) {
            if (!current || current.type !== 'list') {
                if (current) blocks.push(current);
                current = { type: 'list', lines: [] };
            }
            current.lines.push(m[1]);
        } else {
            if (!current || current.type !== 'paragraph') {
                if (current) blocks.push(current);
                current = { type: 'paragraph', lines: [] };
            }
            current.lines.push(rawLine);
        }
    }
    if (current) blocks.push(current);
    return blocks;
}

function renderMarkdown(text, options) {
    if (text == null || text === '') return '';
    const mode = options && options.mode === 'block' ? 'block' : 'inline';
    let s = String(text);
    if (mode === 'inline') {
        s = s.replace(/^\s*(?:[-*•])\s+/, '');
        return renderMarkdownInline(escapeHtml(s));
    }
    const out = [];
    for (const block of parseMarkdownBlocks(s)) {
        if (block.type === 'list') {
            const items = block.lines.map(line => `<li>${renderMarkdownInline(escapeHtml(line))}</li>`).join('');
            out.push(`<ul class="custom-bullet-list">${items}</ul>`);
        } else {
            out.push(block.lines.map(line => renderMarkdownInline(escapeHtml(line))).join('<br>'));
        }
    }
    return out.join('');
}

// Backwards-compatible alias for the inline-mode renderer. Existing call sites
// that used to do "escape + bold" continue to work; they additionally pick up
// italic and the leading-bullet-marker strip for free.
function escapeHtmlWithBold(text) {
    return renderMarkdown(text, { mode: 'inline' });
}

// Apply stored crop metadata to a profile-picture <img>. The crop is expressed as
// percent offsets (-100..100 of the image's own W/H) and a scale factor (1..4,
// equal to L/s where L = min(W,H) and s is the crop-box side). The <img> uses
// object-fit:cover, which first scales the image uniformly by S/L and centres
// it in the container. We then apply translate+scale around the element centre
// so the crop's centre lands at the container centre regardless of aspect ratio.
// Formula: tx% = -z·(W/L)·offsetX, ty% = -z·(H/L)·offsetY.
// Requires naturalWidth/naturalHeight, so we defer via a one-shot load listener
// when the image hasn't finished loading yet — addEventListener (not .onload)
// so callers that wired their own pic.onload for display toggling aren't clobbered.
// Accepts either a JSON string (as stored in DB) or a parsed object; null/invalid
// clears all crop-related inline styles so default framing is restored.
function applyProfilePictureCrop(imgEl, crop) {
    if (!imgEl) return;
    let c = null;
    if (crop) {
        try { c = typeof crop === 'string' ? JSON.parse(crop) : crop; } catch { c = null; }
    }
    if (!c || typeof c !== 'object') {
        imgEl.style.objectPosition = '';
        imgEl.style.transform = '';
        imgEl.style.transformOrigin = '';
        return;
    }
    const ox = Number.isFinite(c.offsetX) ? c.offsetX : 0;
    const oy = Number.isFinite(c.offsetY) ? c.offsetY : 0;
    const z = Number.isFinite(c.zoom) && c.zoom > 0 ? c.zoom : 1;
    if (ox === 0 && oy === 0 && z === 1) {
        imgEl.style.objectPosition = '';
        imgEl.style.transform = '';
        imgEl.style.transformOrigin = '';
        return;
    }
    const W = imgEl.naturalWidth;
    const H = imgEl.naturalHeight;
    if (!W || !H) {
        imgEl.addEventListener('load', () => applyProfilePictureCrop(imgEl, crop), { once: true });
        return;
    }
    const L = Math.min(W, H);
    const tx = -z * (W / L) * ox;
    const ty = -z * (H / L) * oy;
    imgEl.style.objectPosition = '';
    imgEl.style.transformOrigin = '';
    imgEl.style.transform = `translate(${tx}%, ${ty}%) scale(${z})`;
}

// Validate that a string is an http(s) URL. Used for optional URL fields.
function isValidUrl(v) {
    if (!v) return false;
    try {
        const u = new URL(v);
        return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
        return false;
    }
}

// Global date format setting - loaded from settings API
let dateFormatSetting = 'MMM YYYY'; // default: "Jan 2020"
let timelineYearOnly = true; // default: show years only in timeline
let timelineBranching = true; // default: show branching for overlapping items
let showExperienceLogos = false; // default: don't show logos in experience cards
let showTimelineLogos = true; // default: show logos in timeline cards
let showExperienceDuration = false; // default: don't show duration in experience cards

const DATE_FORMAT_OPTIONS = [
    { value: 'MMM YYYY', label: 'Jan 2020', example: 'Jan 2020' },
    { value: 'MMM YY', label: 'Jan 20', example: 'Jan 20' },
    { value: 'MMMM YYYY', label: 'January 2020', example: 'January 2020' },
    { value: 'MM/YYYY', label: '01/2020', example: '01/2020' },
    { value: 'MM.YYYY', label: '01.2020', example: '01.2020' },
    { value: 'MM-YYYY', label: '01-2020', example: '01-2020' },
    { value: 'YYYY-MM', label: '2020-01', example: '2020-01' },
    { value: 'YYYY', label: '2020 (year only)', example: '2020' }
];

// Normalize a date string to ISO format (YYYY-MM or YYYY)
// Returns { value: normalizedString } on success, { error: message } on failure
function normalizeDate(dateStr) {
    if (!dateStr) return { value: '' };
    const s = dateStr.trim();
    if (!s) return { value: '' };

    // Already ISO: YYYY-MM
    if (/^\d{4}-\d{2}$/.test(s)) {
        const m = parseInt(s.split('-')[1]);
        if (m >= 1 && m <= 12) return { value: s };
        return { error: `Invalid month in "${s}". Use 01-12.` };
    }

    // Year only: YYYY
    if (/^\d{4}$/.test(s)) return { value: s };

    const monthsShort = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    const monthsFull = ['january','february','march','april','may','june','july','august','september','october','november','december'];

    // MMM YYYY or MMMM YYYY (e.g., "Jan 2020", "January 2020")
    const wordMonth = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
    if (wordMonth) {
        const mName = wordMonth[1].toLowerCase();
        let idx = monthsShort.indexOf(mName.substring(0, 3));
        if (idx === -1) idx = monthsFull.indexOf(mName);
        if (idx >= 0) {
            return { value: `${wordMonth[2]}-${String(idx + 1).padStart(2, '0')}` };
        }
        return { error: `Unrecognized month "${wordMonth[1]}". Use e.g. Jan, February, etc.` };
    }

    // MM/YYYY, MM.YYYY, MM-YYYY, MM YYYY (e.g., "01/2020", "01.2020")
    const numMonth = s.match(/^(\d{1,2})[\/.\-\s](\d{4})$/);
    if (numMonth) {
        const m = parseInt(numMonth[1]);
        if (m >= 1 && m <= 12) {
            return { value: `${numMonth[2]}-${String(m).padStart(2, '0')}` };
        }
        return { error: `Invalid month "${numMonth[1]}". Use 01-12.` };
    }

    // YYYY/MM, YYYY.MM (e.g., "2020/01")
    const reverseNum = s.match(/^(\d{4})[\/.](\d{1,2})$/);
    if (reverseNum) {
        const m = parseInt(reverseNum[2]);
        if (m >= 1 && m <= 12) {
            return { value: `${reverseNum[1]}-${String(m).padStart(2, '0')}` };
        }
        return { error: `Invalid month "${reverseNum[2]}". Use 01-12.` };
    }

    return { error: `Unrecognized date format "${s}". Use YYYY-MM (e.g. 2020-01), MMM YYYY (e.g. Jan 2020), or YYYY.` };
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    if (dateStr.match(/^\d{4}$/)) return dateStr;
    if (dateStr.match(/^\d{4}-\d{2}$/)) {
        const [y, m] = dateStr.split('-');
        const monthIdx = parseInt(m) - 1;
        // Month name translations — keys live in public/shared/i18n/*.json under month.short.* and month.long.*
        const shortKeys = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const longKeys  = ['january','february','march','april','may','june','july','august','september','october','november','december'];
        const mShort = t(`month.short.${shortKeys[monthIdx]}`);
        const mLong  = t(`month.long.${longKeys[monthIdx]}`);

        switch (dateFormatSetting) {
            case 'MMMM YYYY': return `${mLong} ${y}`;
            case 'MMM YY': return `${mShort} ${y.slice(-2)}`;
            case 'MM/YYYY': return `${m}/${y}`;
            case 'MM.YYYY': return `${m}.${y}`;
            case 'MM-YYYY': return `${m}-${y}`;
            case 'YYYY-MM': return `${y}-${m}`;
            case 'YYYY': return y;
            case 'MMM YYYY':
            default: return `${mShort} ${y}`;
        }
    }
    return dateStr;
}

// Format date for ATS - consistent format: "Month YYYY" or "YYYY"
// Uses the active locale's long month names (month.long.*) so ATS exports
// match the user's selected UI language.
function formatDateATS(dateStr) {
    if (!dateStr) return '';
    if (dateStr.match(/^\d{4}$/)) return dateStr;
    if (dateStr.match(/^\d{4}-\d{2}$/)) {
        const [y, m] = dateStr.split('-');
        const longKeys = ['january','february','march','april','may','june','july','august','september','october','november','december'];
        return `${t(`month.long.${longKeys[parseInt(m)-1]}`)} ${y}`;
    }
    return dateStr;
}

// Build the inner content for an item's start–end date slot.
// Returns '' when BOTH dates are empty, so nothing (no dash, no "Present") is
// rendered — see issue #172. When only a start date is present the range reads
// "start - Present" (ongoing role); when only an end date is present just the
// end date is shown (no leading dash).
//
// opts:
//   wrapTime  — wrap each part in a <time> element (for schema.org / semantic HTML)
//   startProp / endProp — itemprop values for the <time> elements (requires wrapTime)
//   formatter — date formatting function (defaults to formatDate)
//   ongoing   — when false, a start-only range shows just the start date instead
//               of "start - Present" (used for certification validity, #197)
function formatDateRange(startDate, endDate, opts = {}) {
    const { wrapTime = false, startProp = '', endProp = '', formatter = formatDate, ongoing = true } = opts;
    const hasStart = !!startDate;
    const hasEnd = !!endDate;
    if (!hasStart && !hasEnd) return '';

    const fmt = (d) => formatter(d) || escapeHtml(d || '');
    const timeEl = (prop, dateAttr, text) => {
        const propAttr = prop ? ` itemprop="${prop}"` : '';
        const attr = String(dateAttr || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<time${propAttr} datetime="${attr}">${text}</time>`;
    };

    const startHtml = wrapTime ? timeEl(startProp, startDate, fmt(startDate)) : fmt(startDate);

    if (hasEnd) {
        const endHtml = wrapTime ? timeEl(endProp, endDate, fmt(endDate)) : fmt(endDate);
        return hasStart ? `${startHtml} - ${endHtml}` : endHtml;
    }
    if (!ongoing) return startHtml;
    // start present, end empty → ongoing
    const presentHtml = wrapTime ? timeEl(endProp, '', t('present')) : t('present');
    return `${startHtml} - ${presentHtml}`;
}

// Certification validity range (#197): "issue - expiry", or just the issue
// date when no expiry is set (never "Present").
function formatCertPeriod(issueDate, expiryDate, opts = {}) {
    return formatDateRange(issueDate, expiryDate, { wrapTime: true, startProp: 'dateCreated', endProp: 'expires', ongoing: false, ...opts });
}

// Parse date string into comparable numeric value for sorting
// Handles formats: "2020", "2020-01", "Jan 2020", etc.
function parseDateForSort(dateStr) {
    if (!dateStr) return 0;
    
    // Format: "YYYY" (year only)
    if (/^\d{4}$/.test(dateStr)) {
        return parseInt(dateStr) * 100; // e.g., 2020 -> 202000
    }
    
    // Format: "YYYY-MM" (ISO month)
    if (/^\d{4}-\d{2}$/.test(dateStr)) {
        const [year, month] = dateStr.split('-');
        return parseInt(year) * 100 + parseInt(month); // e.g., 2020-03 -> 202003
    }
    
    // Format: "Mon YYYY" (e.g., "Jan 2020")
    const monthMatch = dateStr.match(/^([A-Za-z]+)\s+(\d{4})$/);
    if (monthMatch) {
        const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const monthIdx = months.indexOf(monthMatch[1].toLowerCase().substring(0, 3));
        const year = parseInt(monthMatch[2]);
        return year * 100 + (monthIdx >= 0 ? monthIdx + 1 : 0);
    }
    
    // Fallback: try to extract year
    const yearMatch = dateStr.match(/(\d{4})/);
    if (yearMatch) {
        return parseInt(yearMatch[1]) * 100;
    }
    
    return 0;
}

// Get the translated default name for a built-in section, or fall back to the English default
function getTranslatedSectionName(key, fallback) {
    const i18nKey = `section.${key}`;
    const translated = t(i18nKey);
    return translated !== i18nKey ? translated : (fallback || key);
}

// Apply section titles from section order data to the DOM. The server now
// returns `name` already resolved through the per-dataset → per-language →
// i18n → default precedence chain, so the client simply writes it.
function applySectionTitles(sectionOrderData) {
    if (!sectionOrderData || !sectionOrderData.length) return;
    sectionOrderData.forEach(section => {
        const el = document.getElementById(`section-${section.key}`);
        if (el) {
            const titleEl = el.querySelector('.section-title');
            if (titleEl) {
                titleEl.textContent = section.name || getTranslatedSectionName(section.key, section.default_name);
            }
        }
    });
}

// Load date format setting from API
async function loadDateFormatSetting(allSettings) {
    try {
        if (allSettings && allSettings.dateFormat !== undefined) {
            if (allSettings.dateFormat) dateFormatSetting = allSettings.dateFormat;
        } else {
            const result = await api('/api/settings/dateFormat');
            if (result.value) {
                dateFormatSetting = result.value;
            }
        }
    } catch (err) {
        // Use default format
    }
    try {
        if (allSettings && allSettings.timelineYearOnly !== undefined) {
            timelineYearOnly = allSettings.timelineYearOnly !== 'false';
        } else {
            const result = await api('/api/settings/timelineYearOnly');
            timelineYearOnly = result.value !== 'false';
        }
    } catch (err) {
        // Use default (false)
    }
    try {
        if (allSettings && allSettings.timelineBranching !== undefined) {
            timelineBranching = allSettings.timelineBranching !== 'false';
        } else {
            const result = await api('/api/settings/timelineBranching');
            timelineBranching = result.value !== 'false';
        }
    } catch (err) {
        // Use default (true)
    }
    try {
        if (allSettings && allSettings.showExperienceLogos !== undefined) {
            showExperienceLogos = allSettings.showExperienceLogos === 'true';
        } else {
            const result = await api('/api/settings/showExperienceLogos');
            showExperienceLogos = result.value === 'true';
        }
    } catch (err) {
        // Use default (false)
    }
    try {
        if (allSettings && allSettings.showTimelineLogos !== undefined) {
            showTimelineLogos = allSettings.showTimelineLogos !== 'false';
        } else {
            const result = await api('/api/settings/showTimelineLogos');
            showTimelineLogos = result.value !== 'false';
        }
    } catch (err) {
        // Use default (true)
    }
    try {
        if (allSettings && allSettings.showExperienceDuration !== undefined) {
            showExperienceDuration = allSettings.showExperienceDuration === 'true';
        } else {
            const result = await api('/api/settings/showExperienceDuration');
            showExperienceDuration = result.value === 'true';
        }
    } catch (err) {
        // Use default (false)
    }
}

// Calculate duration between two dates, returns "X yrs Y mos" format
function calculateDuration(startDate, endDate) {
    if (!startDate) return '';
    const parseDate = (d) => {
        if (!d) return new Date();
        if (/^\d{4}-\d{2}$/.test(d)) {
            const [y, m] = d.split('-').map(Number);
            return new Date(y, m - 1);
        }
        if (/^\d{4}$/.test(d)) return new Date(parseInt(d), 0);
        const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const match = d.match(/^([A-Za-z]+)\s+(\d{4})$/);
        if (match) {
            const mi = months.indexOf(match[1].toLowerCase().substring(0, 3));
            return new Date(parseInt(match[2]), mi >= 0 ? mi : 0);
        }
        return new Date();
    };
    const start = parseDate(startDate);
    const end = parseDate(endDate);
    let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    if (months < 0) months = 0;
    // Add 1 month to include the current/end month (LinkedIn convention)
    months += 1;
    const yrs = Math.floor(months / 12);
    const mos = months % 12;
    if (yrs === 0) return t('duration.months', { count: mos });
    if (mos === 0) return t('duration.years', { count: yrs });
    return t('duration.years_months', { years: yrs, months: mos });
}

// Format timeline period - uses year only if setting enabled, otherwise global date format
// Handles ISO dates (YYYY-MM, YYYY), legacy formats (MMM YYYY, Jan 2020), and period fallback
function formatTimelinePeriod(item) {
    const isISODate = (d) => d && /^\d{4}(-\d{2})?$/.test(d);
    
    // Extract a 4-digit year from any date string (ISO, legacy, or freeform)
    const extractYear = (d) => {
        if (!d) return null;
        const m = d.match(/\d{4}/);
        return m ? m[0] : null;
    };
    
    if (item.start_date) {
        if (isISODate(item.start_date)) {
            if (timelineYearOnly) {
                const startYear = item.start_date.substring(0, 4);
                const endYear = item.end_date ? item.end_date.substring(0, 4) : t('present');
                return `${startYear} - ${endYear}`;
            }
            const startFormatted = formatDate(item.start_date);
            const endFormatted = item.end_date ? formatDate(item.end_date) : t('present');
            return `${startFormatted} - ${endFormatted}`;
        }
        // Non-ISO date (legacy format like "Jan 2020") — extract year or use as-is
        if (timelineYearOnly) {
            const startYear = extractYear(item.start_date);
            const endYear = item.end_date ? extractYear(item.end_date) || t('present') : t('present');
            if (startYear) return `${startYear} - ${endYear}`;
        }
        // Use the raw date strings as-is for non-ISO when not year-only
        const endStr = item.end_date || t('present');
        return `${item.start_date} - ${endStr}`;
    }
    return item.period || '';
}

// Format an ISO YYYY-MM-DD birthdate for display using the active locale.
// Returns '' for empty/invalid input so callers can skip rendering entirely.
function formatBirthdate(value, locale) {
    if (!value || typeof value !== 'string') return '';
    const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    const year = Number(m[1]), month = Number(m[2]), day = Number(m[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return '';
    // Construct date in UTC to avoid timezone shifting the day.
    const date = new Date(Date.UTC(year, month - 1, day));
    const loc = locale || (typeof I18n !== 'undefined' && I18n.locale) || 'en';
    try {
        return new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
    } catch (_e) {
        return new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
    }
}

// Load Profile (shared between admin and public)
async function loadProfile(includePrivate = false) {
    const p = await api('/api/profile');
    document.getElementById('profileInitials').textContent = p.initials || 'CV';
    document.getElementById('profileName').textContent = p.name || '';
    document.getElementById('profileTitle').textContent = p.title || '';
    document.getElementById('profileSubtitle').textContent = p.subtitle || '';
    
    // Bio - block mode renders **bold**, *italic*, and turns newlines into <br>.
    document.getElementById('aboutText').innerHTML = renderMarkdown(p.bio || '', { mode: 'block' });
    
    // Update page title
    if (p.name) document.title = `${p.name} - CV`;
    
    // Profile picture
    const profileImg = document.getElementById('profileImage');
    const pic = document.getElementById('profilePicture');
    const initials = document.getElementById('profileInitials');
    if (p.profile_picture_enabled == 1) {
        const fname = p.picture_filename || 'picture.jpeg';
        pic.onload = () => { pic.style.display = 'block'; initials.style.display = 'none'; };
        pic.onerror = () => { pic.style.display = 'none'; initials.style.display = 'block'; };
        pic.src = '/uploads/' + encodeURIComponent(fname) + '?' + new Date().getTime();
        applyProfilePictureCrop(pic, p.picture_crop);
        profileImg.style.display = 'flex';
    } else {
        pic.onload = null;
        pic.onerror = null;
        pic.removeAttribute('src');
        pic.style.display = 'none';
        initials.style.display = 'block';
        profileImg.style.display = 'none';
    }

    // Open to Work overlay on profile picture — only when the picture is shown,
    // since the overlay has no host circle to sit on otherwise.
    const existingOtw = document.querySelector('.open-to-work-overlay');
    if (existingOtw) existingOtw.remove();
    if (p.open_to_work == 1 && p.profile_picture_enabled == 1) {
        const overlay = document.createElement('div');
        overlay.className = 'open-to-work-overlay';
        profileImg.appendChild(overlay);
    }

    // Build contact badges
    const badges = [];
    if (includePrivate && p.email) badges.push(`<a href="mailto:${escapeHtml(p.email)}" class="contact-badge" itemprop="email">${icons.email} ${escapeHtml(p.email)}</a>`);
    if (includePrivate && p.phone) badges.push(`<a href="tel:${escapeHtml(p.phone)}" class="contact-badge" itemprop="telephone">${icons.phone} ${escapeHtml(p.phone)}</a>`);
    if (includePrivate && p.birthdate) {
        const formatted = formatBirthdate(p.birthdate);
        if (formatted) badges.push(`<span class="contact-badge" itemprop="birthDate" content="${escapeHtml(p.birthdate)}">${icons.birthday} ${escapeHtml(formatted)}</span>`);
    }
    if (p.location) badges.push(`<span class="contact-badge" itemprop="address">${icons.location} ${escapeHtml(p.location)}</span>`);
    if (p.linkedin) badges.push(`<a href="${escapeHtml(p.linkedin)}" class="contact-badge" target="_blank" rel="noopener" itemprop="url">${icons.linkedin} LinkedIn</a>`);
    if (p.languages) badges.push(`<span class="contact-badge">${icons.languages} ${escapeHtml(p.languages)}</span>`);
    document.getElementById('contactBadges').innerHTML = badges.join('');
}

// Detect overlapping timeline items and assign branch tracks
function computeTimelineBranches(items) {
    if (items.length <= 1) return { branches: [], segments: items.map(item => ({ item, track: 0, branchGroup: null })) };

    const now = new Date();
    const currentNumeric = now.getFullYear() * 100 + (now.getMonth() + 1);

    const getEnd = (item) => {
        if (item.end_date) return parseDateForSort(item.end_date);
        return currentNumeric; // "Present" = current date
    };
    const getStart = (item) => parseDateForSort(item.start_date);

    // Convert YYYYMM to absolute months for accurate overlap calculation
    const toMonths = (yyyymm) => Math.floor(yyyymm / 100) * 12 + (yyyymm % 100);

    const segments = items.map(item => ({
        item,
        track: 0,
        branchGroup: null,
        startNum: getStart(item),
        endNum: getEnd(item),
        startMonths: toMonths(getStart(item)),
        endMonths: toMonths(getEnd(item))
    }));

    const branches = [];

    for (let i = 1; i < segments.length; i++) {
        // Find ALL preceding items that genuinely overlap.
        // Two conditions (either one triggers branching):
        // 1. >= 3 months overlap — filters brief 1-2 month transitions
        // 2. Overlap covers the item's entire duration — short items that fall
        //    entirely within another item's range (e.g. a 2-month acting role
        //    during a long parallel employment) should always branch.
        const durationI = segments[i].endMonths - segments[i].startMonths;
        const overlapping = [];
        for (let j = 0; j < i; j++) {
            const overlapMonths = Math.min(segments[j].endMonths, segments[i].endMonths) - segments[i].startMonths;
            if (overlapMonths >= 3 || (durationI > 0 && overlapMonths >= durationI)) {
                overlapping.push(j);
            }
        }

        if (overlapping.length === 0) continue;

        // Determine which tracks are occupied by overlapping items
        const tracksOccupied = new Set(overlapping.map(j => segments[j].track));

        // Assign to the track that avoids conflicts
        if (tracksOccupied.has(0) && !tracksOccupied.has(1)) {
            segments[i].track = 1;
        } else if (!tracksOccupied.has(0) && tracksOccupied.has(1)) {
            segments[i].track = 0;
        } else {
            // Both tracks occupied — prefer branch track to keep main line cleaner
            segments[i].track = 1;
        }

        // Branch grouping: find the nearest item on the opposite track as the branch partner
        const oppositeTrack = segments[i].track === 0 ? 1 : 0;
        let branchPartner = -1;
        for (let k = overlapping.length - 1; k >= 0; k--) {
            if (segments[overlapping[k]].track === oppositeTrack) {
                branchPartner = overlapping[k];
                break;
            }
        }
        if (branchPartner === -1) branchPartner = overlapping[overlapping.length - 1];

        const existingBranch = branches.find(b => {
            const bIdx = branches.indexOf(b);
            // Extend if immediately adjacent and same group
            if (b.mergeAfterIdx >= i - 1 && segments[branchPartner].branchGroup === bIdx) return true;
            // Also extend if branching from the same main-track anchor item.
            // This keeps one continuous branch for parallel employment (e.g. a
            // long-running side job alongside multiple sequential main positions)
            // even when short intermediate items don't meet the overlap threshold.
            if (b.forkBeforeIdx === branchPartner) return true;
            return false;
        });
        if (existingBranch) {
            existingBranch.mergeAfterIdx = i;
            segments[i].branchGroup = branches.indexOf(existingBranch);
        } else {
            segments[i].branchGroup = branches.length;
            segments[branchPartner].branchGroup = branches.length;
            branches.push({ forkBeforeIdx: branchPartner, mergeAfterIdx: i });
        }
    }

    return { branches, segments };
}

// Compute time-scale positions for timeline items
// Each item's dot is placed at the midpoint of its duration
// Returns an array of { leftPct, widthPct, startPct, endPct } for each segment
function computeTimePositions(segments) {
    if (!segments.length) return [];
    const allStarts = segments.map(s => s.startNum);
    const allEnds = segments.map(s => s.endNum);
    const minTime = Math.min(...allStarts);
    const maxTime = Math.max(...allEnds);
    const span = maxTime - minTime || 1;

    const itemWidthPct = Math.max(100 / segments.length * 0.6, 100 / segments.length);
    // Minimal padding so items spread across nearly the full width
    const pad = Math.min(itemWidthPct / 4, 2);
    const usable = 100 - pad * 2;

    return segments.map(seg => {
        const startPct = pad + ((seg.startNum - minTime) / span) * usable;
        const endPct = pad + ((seg.endNum - minTime) / span) * usable;
        const midPct = (startPct + endPct) / 2;
        return {
            leftPct: midPct,
            widthPct: itemWidthPct,
            startPct,
            endPct
        };
    });
}

// Load Timeline
// Sorted by start_date ASC (oldest first - left to right)
async function loadTimeline() {
    const timeline = await api('/api/timeline');

    // Sort by start_date ascending (oldest first for timeline)
    timeline.sort((a, b) => {
        const getStartFromPeriod = (item) => {
            if (item.start_date) return parseDateForSort(item.start_date);
            if (item.period) {
                const startPart = item.period.split(' - ')[0];
                return parseDateForSort(startPart);
            }
            return 0;
        };
        return getStartFromPeriod(a) - getStartFromPeriod(b);
    });

    renderTimelineItems(timeline, { interactive: true });
}

// Shared timeline rendering used by both admin and public views.
// Items must have: { company, role, countryCode, logo, visible, id, start_date, end_date }
// Options: interactive (adds click handlers to scroll to experience cards)
function renderTimelineItems(items, options) {
    const interactive = options && options.interactive;
    const container = document.getElementById('timelineItems');
    const timelineContainer = container.closest('.timeline-container');

    // Filter out hidden experiences so the timeline is regenerated dynamically
    const visibleItems = items.filter(item => item.visible !== false);

    let { branches, segments } = timelineBranching
        ? computeTimelineBranches(visibleItems)
        : { branches: [], segments: visibleItems.map(item => ({ item, track: 0, branchGroup: null, startNum: parseDateForSort(item.start_date), endNum: item.end_date ? parseDateForSort(item.end_date) : (new Date().getFullYear() * 100 + (new Date().getMonth() + 1)) })) };

    const positions = computeTimePositions(segments);

    // Collapse branches that don't have enough horizontal space for S-curves.
    // Each S-curve needs curveW (24px); fork + merge need at least ~2.5× that.
    const containerW = container.offsetWidth;
    if (containerW > 0) {
        const minBranchSpanPx = 60; // ~2.5 × curveW (24px)
        branches.forEach(branch => {
            let firstBranchIdx = -1, lastBranchIdx = -1;
            for (let i = branch.forkBeforeIdx; i <= branch.mergeAfterIdx; i++) {
                if (segments[i].track === 1) {
                    if (firstBranchIdx === -1) firstBranchIdx = i;
                    lastBranchIdx = i;
                }
            }
            if (firstBranchIdx === -1) return;
            const forkPx = (positions[firstBranchIdx].startPct / 100) * containerW;
            const lastOngoing = !segments[lastBranchIdx].item.end_date;
            const mergePx = lastOngoing
                ? containerW
                : (positions[lastBranchIdx].endPct / 100) * containerW;
            if (mergePx - forkPx < minBranchSpanPx) {
                branch.collapsed = true;
                for (let i = branch.forkBeforeIdx; i <= branch.mergeAfterIdx; i++) {
                    if (segments[i].track === 1) {
                        segments[i].track = 0;
                        segments[i].branchGroup = null;
                    }
                }
            }
        });
        branches = branches.filter(b => !b.collapsed);
    }

    const hasBranches = branches.length > 0;

    if (timelineContainer) {
        timelineContainer.classList.toggle('has-branches', hasBranches);
    }

    const uniqueCountries = new Set(visibleItems.map(i => (i.countryCode || '').toLowerCase()).filter(Boolean));
    const showFlags = uniqueCountries.size > 1;

    let mainTrackIdx = 0;
    let lastCountry = null;
    // Pre-compute merge indices: after a branch merges, the next card should go on top
    // because the S-curve creates visual space above the timeline
    const mergeIndices = new Set();
    branches.forEach(branch => {
        let lastBranchIdx = -1;
        for (let i = branch.forkBeforeIdx; i <= branch.mergeAfterIdx; i++) {
            if (segments[i].track === 1) lastBranchIdx = i;
        }
        // Only applies when the branch actually merges (not ongoing)
        if (lastBranchIdx !== -1 && segments[lastBranchIdx].item.end_date) {
            mergeIndices.add(branch.mergeAfterIdx);
        }
    });
    let forceTopAfterMerge = false;
    container.innerHTML = segments.map((seg, idx) => {
        const item = seg.item;
        let pos;
        if (seg.track === 1) {
            pos = 'top';
        } else if (seg.branchGroup !== null) {
            pos = 'bottom';
            mainTrackIdx++;
        } else {
            if (forceTopAfterMerge) {
                // Ensure mainTrackIdx is even so this card goes on top
                if (mainTrackIdx % 2 !== 0) mainTrackIdx++;
                forceTopAfterMerge = false;
            }
            pos = mainTrackIdx % 2 === 0 ? 'top' : 'bottom';
            mainTrackIdx++;
        }
        // After processing the last segment in a completed branch, force next regular card to top
        if (mergeIndices.has(idx)) {
            forceTopAfterMerge = true;
        }
        const countryCode = (item.countryCode || '').toLowerCase();
        const isFirstOrChanged = countryCode && (lastCountry === null || countryCode !== lastCountry);
        lastCountry = countryCode || lastCountry;

        const marker = showFlags && isFirstOrChanged && countryCode
            ? `<img src="https://flagcdn.com/w40/${countryCode}.png" class="timeline-flag" alt="${countryCode.toUpperCase()}" onerror="this.outerHTML='<div class=\\'timeline-dot\\'></div>'">`
            : '<div class="timeline-dot"></div>';

        const branchClass = seg.track === 1 ? 'timeline-branch-track' : '';

        const { leftPct, widthPct } = positions[idx];
        const itemLeft = leftPct - widthPct / 2;

        const companyLine = (showTimelineLogos && item.logo)
            ? `<img src="/uploads/${encodeURIComponent(item.logo)}" class="timeline-card-logo" alt="${escapeHtml(item.company)}" onerror="this.outerHTML='<div class=\\'timeline-company\\'>${escapeHtml(item.company)}</div>'">`
            : `<div class="timeline-company">${escapeHtml(item.company)}</div>`;

        const interactiveAttrs = interactive
            ? `onclick="scrollToExperience(this)" data-exp-id="${item.id || ''}" data-company="${escapeHtml(item.company)}" data-role="${escapeHtml(item.role)}" style="cursor: pointer; left: ${itemLeft}%; width: ${widthPct}%;"`
            : `style="left: ${itemLeft}%; width: ${widthPct}%;"`;

        return `
            <div class="timeline-item ${pos} ${branchClass}" ${interactiveAttrs}>
                <div class="timeline-content">
                    ${companyLine}
                    <div class="timeline-role">${escapeHtml(item.role)}</div>
                    <div class="timeline-period">${escapeHtml(formatTimelinePeriod(item))}</div>
                </div>
                ${marker}
            </div>
        `;
    }).join('');

    resizeTimelineContainer();

    // Trim the main track line — extend to full time range
    const track = timelineContainer.querySelector('.timeline-track');
    if (track && positions.length) {
        const overshoot = 3;
        const firstStart = positions[0].startPct;
        const lastEnd = positions[positions.length - 1].endPct;
        track.style.left = Math.max(0, firstStart - overshoot) + '%';
        track.style.right = Math.max(0, 100 - lastEnd - overshoot) + '%';
    }

    // Add white chevrons at the start date of each experience
    // Placed inside .timeline-items so they share the same coordinate system as dots
    // Branch-track items get their chevron on the branch line, not the main track
    container.querySelectorAll('.timeline-chevron').forEach(el => el.remove());
    if (track) {
        positions.forEach((pos, idx) => {
            const chevron = document.createElement('div');
            const isBranch = segments[idx].track === 1;
            chevron.className = 'timeline-chevron' + (isBranch ? ' timeline-chevron-branch' : '');
            chevron.innerHTML = `<svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1 L8 7 L1 13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>`;
            chevron.style.left = pos.startPct + '%';
            container.appendChild(chevron);
        });
    }

    layoutTimelineCards(timelineContainer);
    renderBranchCurves(timelineContainer, segments, branches, positions);

}

// Detect overlapping timeline cards and offset them, drawing angled connector lines
function layoutTimelineCards(timelineContainer) {
    if (!timelineContainer) return;
    const itemsContainer = timelineContainer.querySelector('.timeline-items');
    if (!itemsContainer) return;

    // Remove existing connector SVG
    const existingConnectors = itemsContainer.querySelector('.timeline-connectors');
    if (existingConnectors) existingConnectors.remove();

    const allItems = itemsContainer.querySelectorAll('.timeline-item');
    if (!allItems.length) return;

    // Reset to base positioning (centered on dot via left:50% + translateX(-50%))
    allItems.forEach(item => {
        const content = item.querySelector('.timeline-content');
        if (content) {
            content.style.left = '50%';
            content.style.transform = 'translateX(-50%)';
        }
    });

    const containerRect = itemsContainer.getBoundingClientRect();
    const containerW = itemsContainer.offsetWidth;
    const containerH = itemsContainer.offsetHeight;
    if (!containerW || !containerH) return;

    // Collect card positions after centering
    const cards = [];
    allItems.forEach((item, idx) => {
        const content = item.querySelector('.timeline-content');
        if (!content) return;
        const isTop = item.classList.contains('top');
        const isBranch = item.classList.contains('timeline-branch-track');
        const rect = content.getBoundingClientRect();
        cards.push({
            idx, item, content, isTop, isBranch,
            naturalX: rect.left - containerRect.left + rect.width / 2,
            width: rect.width,
            left: rect.left - containerRect.left,
            right: rect.left - containerRect.left + rect.width,
            offsetX: 0
        });
    });

    // Resolve overlaps within each side (top / bottom) with bidirectional clamping
    ['top', 'bottom'].forEach(side => {
        const sideCards = cards.filter(c => c.isTop === (side === 'top')).sort((a, b) => a.left - b.left);
        if (sideCards.length === 0) return;
        const gap = 6;

        // Forward pass: push right to resolve overlaps
        for (let i = 1; i < sideCards.length; i++) {
            const prev = sideCards[i - 1];
            const curr = sideCards[i];
            const prevRight = prev.left + prev.offsetX + prev.width;
            const currLeft = curr.left + curr.offsetX;
            const overlap = prevRight + gap - currLeft;
            if (overlap > 0) {
                curr.offsetX += overlap;
            }
        }

        // Backward pass: pull back from right container edge
        const lastCard = sideCards[sideCards.length - 1];
        const rightOverflow = (lastCard.left + lastCard.offsetX + lastCard.width) - containerW;
        if (rightOverflow > 0) {
            lastCard.offsetX -= rightOverflow;
            for (let i = sideCards.length - 2; i >= 0; i--) {
                const curr = sideCards[i];
                const next = sideCards[i + 1];
                const currRight = curr.left + curr.offsetX + curr.width;
                const nextLeft = next.left + next.offsetX;
                if (currRight + gap > nextLeft) {
                    curr.offsetX -= (currRight + gap - nextLeft);
                }
            }
        }

        // Clamp first card to left edge
        const firstCard = sideCards[0];
        const leftOverflow = -(firstCard.left + firstCard.offsetX);
        if (leftOverflow > 0) {
            firstCard.offsetX += leftOverflow;
            for (let i = 1; i < sideCards.length; i++) {
                const prev = sideCards[i - 1];
                const curr = sideCards[i];
                const prevRight = prev.left + prev.offsetX + prev.width;
                const currLeft = curr.left + curr.offsetX;
                if (prevRight + gap > currLeft) {
                    curr.offsetX += (prevRight + gap - currLeft);
                }
            }
        }
    });

    // Apply offsets and build connector SVG
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'timeline-connectors');
    svg.setAttribute('viewBox', `0 0 ${containerW} ${containerH}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible;';

    const mainY = containerH * 0.5;

    cards.forEach(card => {
        if (Math.abs(card.offsetX) > 1) {
            // Use percentage-based left offset so positioning scales for print
            const itemWidth = card.item.offsetWidth;
            const offsetPct = (card.offsetX / itemWidth) * 100;
            card.content.style.left = `calc(50% + ${offsetPct}%)`;

            // Draw angled connector from dot to card center
            // SVG viewBox uses pixel coords that scale via preserveAspectRatio="none"
            const dotX = card.item.offsetLeft + itemWidth / 2;
            const dotY = card.isBranch ? mainY - 28 : mainY;
            const cardCenterX = dotX + card.offsetX;
            const cardY = card.isTop ? dotY - 16 : dotY + 16;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', dotX);
            line.setAttribute('y1', dotY);
            line.setAttribute('x2', cardCenterX);
            line.setAttribute('y2', cardY);
            line.setAttribute('stroke', 'var(--gray-300)');
            line.setAttribute('stroke-width', '1');
            line.setAttribute('vector-effect', 'non-scaling-stroke');
            svg.appendChild(line);
        }
    });

    itemsContainer.appendChild(svg);
}

// Render SVG branch visualization: parallel branch track + fork/merge curves
// positions[] contains { startPct, endPct } for time-accurate fork/merge placement
function renderBranchCurves(timelineContainer, segments, branches, positions) {
    if (!timelineContainer) return;
    const existing = timelineContainer.querySelector('.timeline-branch-curves');
    if (existing) existing.remove();
    // Clean up CSS-based print fallback lines from previous renders
    timelineContainer.querySelectorAll('.timeline-branch-line').forEach(el => el.remove());
    if (!branches.length) return;

    const itemsContainer = timelineContainer.querySelector('.timeline-items');
    if (!itemsContainer) return;

    const containerW = itemsContainer.offsetWidth;
    const containerH = itemsContainer.offsetHeight;
    if (!containerW || !containerH) return;

    // Read the track element's actual right edge in .timeline-items coordinates
    // (the track is positioned in .timeline-container's padding box, which is wider)
    const track = timelineContainer.querySelector('.timeline-track');
    const itemsRect = itemsContainer.getBoundingClientRect();
    const trackRightX = track ? (track.getBoundingClientRect().right - itemsRect.left) : containerW;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'timeline-branch-curves');
    svg.setAttribute('viewBox', `0 0 ${containerW} ${containerH}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible;';

    const mainY = containerH * 0.5;
    const branchOffset = 28;
    const branchY = mainY - branchOffset;

    // Set proportional branch offset so CSS dots match SVG curves at any size (e.g. print)
    const branchPct = (branchOffset / containerH) * 100;
    timelineContainer.style.setProperty('--branch-offset-pct', branchPct + '%');
    // Fixed horizontal extent for the S-curve
    const curveW = 24;

    const makePath = (d) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'var(--accent)');
        path.setAttribute('stroke-width', '5');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('vector-effect', 'non-scaling-stroke');
        return path;
    };

    // Convert a time percentage to pixel X
    const pctToX = (pct) => (pct / 100) * containerW;

    // Small gap so S-curves don't start/end right on a main-track dot
    const dotClearance = 10;

    branches.forEach(branch => {
        // Find the first and last branch-track items in this branch
        let firstBranchIdx = -1, lastBranchIdx = -1;
        for (let i = branch.forkBeforeIdx; i <= branch.mergeAfterIdx; i++) {
            if (segments[i].track === 1) {
                if (firstBranchIdx === -1) firstBranchIdx = i;
                lastBranchIdx = i;
            }
        }
        if (firstBranchIdx === -1) return;
        if (!positions[firstBranchIdx] || !positions[lastBranchIdx]) return;

        // Fork position: branch item's start date on time axis
        let forkX = pctToX(positions[firstBranchIdx].startPct);

        // If a main-track dot is near the fork point, nudge the fork past it
        const forkMainDotX = pctToX(positions[branch.forkBeforeIdx].leftPct);
        if (Math.abs(forkX - forkMainDotX) < dotClearance) {
            forkX = forkMainDotX + dotClearance;
        }

        // Ensure the branch line (after the S-curve) reaches the first branch dot.
        // For short items on a long timeline, the curveW + dotClearance nudge can
        // push branchStartX past the first dot, leaving it floating.
        const firstBranchDotX = pctToX(positions[firstBranchIdx].leftPct);
        if (forkX + curveW > firstBranchDotX) {
            forkX = firstBranchDotX - curveW;
        }

        const branchStartX = forkX + curveW;

        // Fork S-curve: from main track, curves up to branch track
        svg.appendChild(makePath(
            `M ${forkX},${mainY} C ${forkX + curveW / 2},${mainY} ${forkX + curveW / 2},${branchY} ${branchStartX},${branchY}`
        ));

        const lastBranchOngoing = !segments[lastBranchIdx].item.end_date;
        let branchEndX;

        if (lastBranchOngoing) {
            // Align branch endpoint with the main track line's actual right edge
            branchEndX = trackRightX;
            if (branchStartX < branchEndX) {
                svg.appendChild(makePath(`M ${branchStartX},${branchY} L ${branchEndX},${branchY}`));
            }
        } else {
            // Merge position: last branch item's end date on time axis
            let mergeX = pctToX(positions[lastBranchIdx].endPct);

            // If a main-track dot is near the merge point, nudge the merge before it
            for (let i = branch.mergeAfterIdx + 1; i < segments.length && i <= branch.mergeAfterIdx + 2; i++) {
                if (positions[i] && segments[i].track === 0) {
                    const mergeDotX = pctToX(positions[i].leftPct);
                    if (Math.abs(mergeX - mergeDotX) < dotClearance) {
                        mergeX = mergeDotX - dotClearance;
                    }
                }
            }

            // Ensure the branch line reaches the last branch dot (mirror of fork clamp)
            const lastBranchDotX = pctToX(positions[lastBranchIdx].leftPct);
            if (mergeX - curveW < lastBranchDotX) {
                mergeX = lastBranchDotX + curveW;
            }

            const branchLineEnd = mergeX - curveW;
            branchEndX = branchLineEnd;

            // Branch track line
            if (branchStartX < branchLineEnd) {
                svg.appendChild(makePath(`M ${branchStartX},${branchY} L ${branchLineEnd},${branchY}`));
            }

            // Merge S-curve: from branch track down to main track
            svg.appendChild(makePath(
                `M ${branchLineEnd},${branchY} C ${branchLineEnd + curveW / 2},${branchY} ${branchLineEnd + curveW / 2},${mainY} ${mergeX},${mainY}`
            ));
        }

        // CSS-based branch line fallback for print (Safari iOS doesn't render SVGs reliably)
        // Hidden on screen via CSS, shown in @media print.
        // Appended to itemsContainer so top:50% uses the same reference frame as dots/cards.
        if (branchStartX < branchEndX) {
            const line = document.createElement('div');
            line.className = 'timeline-branch-line';
            line.style.left = (branchStartX / containerW * 100) + '%';
            line.style.width = ((branchEndX - branchStartX) / containerW * 100) + '%';
            itemsContainer.appendChild(line);
        }
    });

    itemsContainer.appendChild(svg);
}

// Dynamically resize timeline container based on content height
function resizeTimelineContainer() {
    const container = document.querySelector('.timeline-container');
    if (!container) return;

    let maxTopHeight = 0;
    let maxBottomHeight = 0;
    const hasBranches = container.classList.contains('has-branches');

    container.querySelectorAll('.timeline-item').forEach(item => {
        const content = item.querySelector('.timeline-content');
        if (!content) return;
        const contentHeight = content.offsetHeight;
        const isBranch = item.classList.contains('timeline-branch-track');
        // Branch-track top cards need extra room for the branch offset (28px vs 16px for main)
        const extra = isBranch ? 28 : 0;
        if (item.classList.contains('top')) {
            maxTopHeight = Math.max(maxTopHeight, contentHeight + extra);
        } else {
            maxBottomHeight = Math.max(maxBottomHeight, contentHeight + extra);
        }
    });

    // Gap between content and track on each side, plus breathing room
    const neededHeight = maxTopHeight + maxBottomHeight + (hasBranches ? 70 : 50);
    const minHeight = 220;
    container.style.height = Math.max(minHeight, neededHeight) + 'px';
}

// Scroll to matching experience card when timeline item is clicked
function scrollToExperience(timelineItem) {
    const expId = timelineItem.dataset.expId;
    const company = timelineItem.dataset.company;
    const role = timelineItem.dataset.role;
    
    let targetCard = null;

    // Try to find by ID first
    if (expId && expId.toString().startsWith('cs_')) {
        // Custom section timeline item - search in custom section containers
        targetCard = document.querySelector(`.custom-section .item-card[data-id="${expId}"]`);
    } else if (expId) {
        // Standard experience - search in experience section
        targetCard = document.querySelector(`#experienceList .item-card[data-id="${expId}"]`);
    }

    // Fall back to matching by company and role
    if (!targetCard && company && role) {
        // Search both experience and custom section containers
        const allCards = document.querySelectorAll('.item-card');
        for (const card of allCards) {
            const cardCompany = card.querySelector('.item-subtitle span')?.textContent || '';
            const cardRole = card.querySelector('.item-title')?.textContent || '';
            if (cardCompany === company && cardRole === role) {
                targetCard = card;
                break;
            }
        }
    }
    
    if (targetCard) {
        // Scroll to card with offset for toolbar
        const offset = 100;
        const targetPosition = targetCard.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        
        // Add highlight effect
        targetCard.classList.remove('highlight-pulse');
        void targetCard.offsetWidth; // Force reflow to restart animation
        targetCard.classList.add('highlight-pulse');
        
        // Remove class after animation completes
        setTimeout(() => {
            targetCard.classList.remove('highlight-pulse');
        }, 1500);
    }
}

// Load Experiences (read-only version)
// Sorted by start_date DESC (newest first)
async function loadExperiencesReadOnly() {
    const experiences = await api('/api/experiences');
    const container = document.getElementById('experienceList');
    
    container.innerHTML = experiences.map(exp => `
        <article class="item-card" data-id="${exp.id}" itemscope itemtype="https://schema.org/OrganizationRole">
            <div class="item-header">
                <div>
                    <h3 class="item-title" itemprop="roleName">${escapeHtml(exp.job_title)}</h3>
                    <div class="item-subtitle" itemprop="memberOf" itemscope itemtype="https://schema.org/Organization">
                        <span itemprop="name">${escapeHtml(exp.company_name)}</span>
                    </div>
                </div>
                <span class="item-date">${formatDateRange(exp.start_date, exp.end_date, { wrapTime: true, startProp: 'startDate', endProp: 'endDate' })}</span>
            </div>
            ${exp.location ? `<div class="item-location">${escapeHtml(exp.location)}</div>` : ''}
            ${exp.highlights && exp.highlights.length ? `
                <ul class="item-highlights" itemprop="description">
                    ${exp.highlights.map(h => `<li>${escapeHtmlWithBold(h)}</li>`).join('')}
                </ul>
            ` : ''}
        </article>
    `).join('');
}

// Load Certifications (read-only version)
async function loadCertificationsReadOnly() {
    const certs = await api('/api/certifications');
    const container = document.getElementById('certGrid');
    
    container.innerHTML = certs.map(cert => {
        const hasLogo = !!cert.logo_filename;
        const hasLink = isValidUrl(cert.credential_id);
        return `
        <article class="cert-card${hasLogo ? ' has-logo' : ''}" itemscope itemtype="https://schema.org/EducationalOccupationalCredential">
            ${hasLogo ? `<img src="/uploads/${encodeURIComponent(cert.logo_filename)}" class="cert-logo" alt="${escapeHtml(cert.provider || '')}" onerror="this.style.display='none'">` : ''}
            <div class="cert-content">
                <div class="cert-header">
                    <div class="cert-name" itemprop="name">${escapeHtml(cert.name)}</div>
                    ${hasLink ? `<a href="${escapeHtml(cert.credential_id)}" class="cert-link" target="_blank" rel="noopener" itemprop="url" title="${t('view_credential')}">${icons.link}</a>` : ''}
                </div>
                <span class="cert-date">${formatCertPeriod(cert.issue_date, cert.expiry_date)}</span>
                <div class="cert-provider" itemprop="issuedBy">${escapeHtml(cert.provider || '')}</div>
            </div>
        </article>`;
    }).join('');
}

// Load Education (read-only version)
async function loadEducationReadOnly() {
    const education = await api('/api/education');
    const container = document.getElementById('educationList');
    
    container.innerHTML = education.map(edu => `
        <article class="item-card${edu.logo_filename ? ' has-logo' : ''}" itemscope itemtype="https://schema.org/EducationalOccupationalCredential">
            <div class="item-header">
                ${edu.logo_filename ? `<img src="/uploads/${encodeURIComponent(edu.logo_filename)}" class="experience-logo" alt="${escapeHtml(edu.institution_name)}" onerror="this.style.display='none'">` : ''}
                <div>
                    <h3 class="item-title" itemprop="name">${escapeHtml(edu.degree_title)}</h3>
                    <div class="item-subtitle" itemprop="recognizedBy" itemscope itemtype="https://schema.org/EducationalOrganization">
                        <span itemprop="name">${escapeHtml(edu.institution_name)}</span>
                    </div>
                </div>
                <span class="item-date">${formatDateRange(edu.start_date, edu.end_date, { wrapTime: true })}</span>
            </div>
            ${edu.description ? `<div class="item-location" itemprop="description">${renderMarkdown(edu.description, { mode: 'block' })}</div>` : ''}
        </article>
    `).join('');
}

// Load Skills (read-only version)
async function loadSkillsReadOnly() {
    const skills = await api('/api/skills');
    const container = document.getElementById('skillsGrid');
    
    container.innerHTML = skills.map(cat => `
        <div class="skill-category">
            <div class="skill-category-title">
                <span class="skill-icon">${getSkillIcon(cat.icon, cat.name)}</span>
                ${escapeHtml(cat.name)}
            </div>
            <div class="skill-tags" itemscope itemtype="https://schema.org/ItemList">
                ${cat.skills.map(s => `<span class="skill-tag" itemprop="itemListElement">${escapeHtml(s)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

// Date line under a project title (#196): "start - end", "start - Present",
// or nothing when no dates are set.
function projectDateHtml(proj) {
    const range = formatDateRange(proj.start_date, proj.end_date, { wrapTime: true });
    return range ? `<span class="project-date">${range}</span>` : '';
}

// Load Projects (read-only version)
async function loadProjectsReadOnly() {
    const projects = await api('/api/projects');
    const container = document.getElementById('projectsGrid');
    
    container.innerHTML = projects.map(proj => `
        <article class="project-card" itemscope itemtype="https://schema.org/CreativeWork">
            <div class="project-header">
                <h3 class="project-title" itemprop="name">${escapeHtml(proj.title)}</h3>
                ${proj.link ? `<a href="${escapeHtml(proj.link)}" class="project-link" target="_blank" rel="noopener" itemprop="url" title="${t('view_project')}">${icons.link}</a>` : ''}
            </div>
            ${projectDateHtml(proj)}
            <div class="project-description" itemprop="description">${renderMarkdown(proj.description || '', { mode: 'block' })}</div>
            <div class="tech-tags">
                ${(proj.technologies || []).map(t => `<span class="tech-tag" itemprop="keywords">${escapeHtml(t)}</span>`).join('')}
            </div>
        </article>
    `).join('');
}

// Load Sections visibility
async function loadSections() {
    const sections = await api('/api/sections');
    Object.keys(sections).forEach(section => {
        const el = document.getElementById(`section-${section}`);
        if (el) {
            if (!sections[section]) {
                el.classList.add('is-hidden');
                el.style.display = 'none';
            } else {
                el.classList.remove('is-hidden');
                el.style.display = '';
            }
        }
    });
    return sections;
}

// Generate ATS-friendly content
// Improved version with better structure for ATS parsing
async function generateATSContent() {
    const cv = await api('/api/cv');
    const p = cv.profile;
    
    let ats = [];
    
    // Header section - clear labels for ATS field mapping
    ats.push('=== PERSONAL INFORMATION ===');
    ats.push(`Full Name: ${p.name || ''}`);
    if (p.title) ats.push(`Job Title: ${p.title}`);
    if (p.location) ats.push(`Location: ${p.location}`);
    if (p.email) ats.push(`Email: ${p.email}`);
    if (p.phone) ats.push(`Phone: ${p.phone}`);
    if (p.linkedin) ats.push(`LinkedIn: ${p.linkedin}`);
    if (p.languages) ats.push(`Languages: ${p.languages}`);
    ats.push('');
    
    // Professional Summary
    if (p.bio) {
        ats.push('=== PROFESSIONAL SUMMARY ===');
        ats.push(p.bio.replace(/\n+/g, ' ').trim());
        ats.push('');
    }
    
    // Skills - critical for ATS keyword matching
    if (cv.skills && cv.skills.length > 0) {
        ats.push('=== SKILLS ===');
        cv.skills
            .filter(cat => cat.visible !== false)
            .forEach(cat => {
                ats.push(`${cat.name}: ${cat.skills.join(', ')}`);
            });
        // Also add a flat keyword list for better ATS matching
        const allSkills = cv.skills
            .filter(cat => cat.visible !== false)
            .flatMap(cat => cat.skills);
        ats.push('');
        ats.push(`Keywords: ${allSkills.join(', ')}`);
        ats.push('');
    }
    
    // Work Experience - structured format for ATS
    if (cv.experiences && cv.experiences.length > 0) {
        ats.push('=== WORK EXPERIENCE ===');
        cv.experiences
            .filter(exp => exp.visible !== false)
            .forEach(exp => {
                ats.push('');
                ats.push(`Position: ${exp.job_title}`);
                ats.push(`Company: ${exp.company_name}`);
                const expDuration = formatDateRange(exp.start_date, exp.end_date, { formatter: formatDateATS });
                if (expDuration) ats.push(`Duration: ${expDuration}`);
                if (exp.location) ats.push(`Location: ${exp.location}`);
                if (exp.summary) ats.push(`Summary: ${exp.summary}`);
                if (exp.highlights && exp.highlights.length > 0) {
                    ats.push('Responsibilities and Achievements:');
                    exp.highlights.forEach(h => ats.push(`- ${h}`));
                }
            });
        ats.push('');
    }
    
    // Education - structured format
    if (cv.education && cv.education.length > 0) {
        ats.push('=== EDUCATION ===');
        cv.education
            .filter(edu => edu.visible !== false)
            .forEach(edu => {
                ats.push('');
                ats.push(`Degree: ${edu.degree_title}`);
                ats.push(`Institution: ${edu.institution_name}`);
                const eduDuration = formatDateRange(edu.start_date, edu.end_date, { formatter: formatDateATS });
                if (eduDuration) ats.push(`Duration: ${eduDuration}`);
                if (edu.description) ats.push(`Details: ${edu.description}`);
            });
        ats.push('');
    }
    
    // Certifications - structured format
    if (cv.certifications && cv.certifications.length > 0) {
        ats.push('=== CERTIFICATIONS ===');
        cv.certifications
            .filter(cert => cert.visible !== false)
            .forEach(cert => {
                let certLine = `${cert.name}`;
                if (cert.provider) certLine += ` - ${cert.provider}`;
                const certPeriod = formatCertPeriod(cert.issue_date, cert.expiry_date, { wrapTime: false, formatter: formatDateATS });
                if (certPeriod) certLine += ` (${certPeriod})`;
                ats.push(certLine);
            });
        ats.push('');
    }
    
    // Projects - structured format
    if (cv.projects && cv.projects.length > 0) {
        ats.push('=== PROJECTS ===');
        cv.projects
            .filter(proj => proj.visible !== false)
            .forEach(proj => {
                ats.push('');
                ats.push(`Project: ${proj.title}`);
                const projPeriod = formatDateRange(proj.start_date, proj.end_date, { formatter: formatDateATS });
                if (projPeriod) ats.push(`Period: ${projPeriod}`);
                if (proj.description) ats.push(`Description: ${proj.description}`);
                if (proj.technologies && proj.technologies.length > 0) {
                    ats.push(`Technologies: ${proj.technologies.join(', ')}`);
                }
                if (proj.link) ats.push(`Link: ${proj.link}`);
            });
        ats.push('');
    }
    
    const atsEl = document.getElementById('ats-content');
    if (atsEl) atsEl.textContent = ats.join('\n');
}

// ===========================
// Shared Experience Card Renderer
// ===========================
// Single source of truth for rendering experience-style item cards.
// Used by: admin experiences, admin timeline layout, public experiences, public timeline layout.
//
// opts: {
//   id, title, subtitle, startDate, endDate, location, logo,
//   highlights (array of strings), visible (bool),
//   showLogo (bool), showDuration (bool), schemaOrg (bool),
//   actionsHtml (string, optional - admin action buttons),
//   extraClasses (string, optional)
// }
function renderExperienceCard(opts) {
    const {
        id = '', title = '', subtitle = '', startDate = '', endDate = '',
        location = '', logo = '', summary = '', highlights = [], visible = true,
        showLogo = false, showDuration = false, schemaOrg = false,
        actionsHtml = '', extraClasses = ''
    } = opts;

    const hasLogo = showLogo && logo;
    const visClass = visible ? '' : 'hidden-print';
    const logoClass = showLogo ? 'has-logo' : '';
    const schemaAttrs = schemaOrg ? ' itemscope itemtype="https://schema.org/OrganizationRole"' : '';

    const logoHtml = hasLogo
        ? `<img src="/uploads/${encodeURIComponent(logo)}" class="experience-logo" alt="${escapeHtml(subtitle)}" onerror="this.style.display='none'">`
        : '';

    const titleHtml = schemaOrg
        ? `<h3 class="item-title" itemprop="roleName">${escapeHtml(title)}</h3>`
        : `<h3 class="item-title">${escapeHtml(title)}</h3>`;

    const subtitleHtml = schemaOrg
        ? `<div class="item-subtitle" itemprop="memberOf" itemscope itemtype="https://schema.org/Organization"><span itemprop="name">${escapeHtml(subtitle)}</span></div>`
        : `<div class="item-subtitle"><span>${escapeHtml(subtitle)}</span></div>`;

    let dateHtml = schemaOrg
        ? formatDateRange(startDate, endDate, { wrapTime: true, startProp: 'startDate', endProp: 'endDate' })
        : formatDateRange(startDate, endDate);
    if (showDuration && dateHtml) {
        dateHtml += ` <span class="item-duration">${calculateDuration(startDate, endDate)}</span>`;
    }

    const locationHtml = location
        ? `<div class="item-location">${escapeHtml(location)}</div>`
        : '';

    const summaryHtml = summary
        ? `<div class="item-summary">${renderMarkdown(summary, { mode: 'block' })}</div>`
        : '';

    let highlightsHtml = '';
    if (highlights.length) {
        const itemProp = schemaOrg ? ' itemprop="description"' : '';
        highlightsHtml = `<ul class="item-highlights"${itemProp}>${highlights.map(h => `<li>${escapeHtmlWithBold(h)}</li>`).join('')}</ul>`;
    }

    const classes = ['item-card', visClass, logoClass, extraClasses].filter(Boolean).join(' ');

    return `<article class="${classes}" data-id="${id}"${schemaAttrs}>
        ${actionsHtml}
        <div class="item-header">
            ${logoHtml}
            <div>
                ${titleHtml}
                ${subtitleHtml}
            </div>
            <span class="item-date">${dateHtml}</span>
        </div>
        ${locationHtml}
        ${summaryHtml}
        ${highlightsHtml}
    </article>`;
}

// ===========================
// Shared Custom Section Rendering (Public)
// ===========================

// Render custom sections for public view
async function renderCustomSectionsPublic(container) {
    const customSections = await api('/api/custom-sections');
    const layoutTypes = await api('/api/layout-types');
    const socialPlatforms = await api('/api/social-platforms');
    
    customSections.forEach(section => {
        const sectionHtml = renderCustomSectionPublic(section, layoutTypes, socialPlatforms);
        container.insertAdjacentHTML('beforeend', sectionHtml);
    });
}

function renderCustomSectionPublic(section, layoutTypes, socialPlatforms) {
    const items = section.items || [];
    let contentHtml = '';
    
    switch (section.layout_type) {
        case 'social-links':
            contentHtml = renderSocialLinksPublic(items, socialPlatforms);
            break;
        case 'grid-2':
            contentHtml = renderGridPublic(items, 2);
            break;
        case 'grid-3':
            contentHtml = renderGridPublic(items, 3);
            break;
        case 'list':
            contentHtml = renderListPublic(items);
            break;
        case 'cards':
            contentHtml = renderCardsPublic(items);
            break;
        case 'bullet-list':
            contentHtml = renderBulletListPublic(items);
            break;
        case 'free-text':
            contentHtml = renderFreeTextPublic(items);
            break;
        case 'picture-grid':
            contentHtml = renderPictureGridPublic(items, section.metadata?.columns || 3);
            break;
        case 'timeline':
            contentHtml = renderTimelineLayoutPublic(items);
            break;
        default:
            contentHtml = renderGridPublic(items, 3);
    }
    
    return `
        <section class="section custom-section" id="section-${section.section_key}">
            <div class="section-header">
                <h2 class="section-title">${escapeHtml(section.name)}</h2>
            </div>
            <div class="custom-section-content" data-layout="${section.layout_type}">
                ${contentHtml}
            </div>
        </section>
    `;
}

function renderSocialLinksPublic(items, socialPlatforms) {
    if (items.length === 0) return '';
    
    return `<div class="social-links-grid">${items.map(item => {
        const platform = item.metadata?.platform || 'custom';
        const platformData = socialPlatforms.find(p => p.id === platform) || {};
        const icon = platformData.icon || '🔗';
        const color = platformData.color || 'var(--primary)';
        const displayUrl = item.link ? item.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : '';
        
        return `
            <a href="${escapeHtml(item.link || '#')}" class="social-link-item" target="_blank" rel="noopener" style="--social-color: ${color}">
                <span class="social-link-icon">${icon}</span>
                <div class="social-link-text">
                    <span class="social-link-name">${escapeHtml(item.title)}</span>
                    ${displayUrl ? `<span class="social-link-url">${escapeHtml(displayUrl)}</span>` : ''}
                </div>
            </a>
        `;
    }).join('')}</div>`;
}

function renderGridPublic(items, cols) {
    if (items.length === 0) return '';
    
    return `<div class="custom-grid custom-grid-${cols}">${items.map(item => {
        const hideTitle = item.metadata?.hideTitle || false;
        return `
        <div class="custom-grid-item">
            ${item.title && !hideTitle ? `<h3 class="custom-item-title">${escapeHtml(item.title)}</h3>` : ''}
            ${item.subtitle ? `<div class="custom-item-subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
            ${item.description ? `<div class="custom-item-description">${renderMarkdown(item.description, { mode: 'block' })}</div>` : ''}
            ${item.link ? `<a href="${escapeHtml(item.link)}" class="custom-item-link" target="_blank" rel="noopener">${t('view_link')}</a>` : ''}
        </div>
    `;
    }).join('')}</div>`;
}

function renderListPublic(items) {
    if (items.length === 0) return '';
    
    return `<div class="custom-list">${items.map(item => {
        const hideTitle = item.metadata?.hideTitle || false;
        return `
        <div class="custom-list-item">
            <div class="custom-list-content">
                ${item.title && !hideTitle ? `<h3 class="custom-item-title">${escapeHtml(item.title)}</h3>` : ''}
                ${item.subtitle ? `<div class="custom-item-subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
                ${item.description ? `<div class="custom-item-description">${renderMarkdown(item.description, { mode: 'block' })}</div>` : ''}
            </div>
            ${item.link ? `<a href="${escapeHtml(item.link)}" class="custom-item-link" target="_blank" rel="noopener">${t('view_link')}</a>` : ''}
        </div>
    `;
    }).join('')}</div>`;
}

function renderCardsPublic(items) {
    if (items.length === 0) return '';
    
    return `<div class="custom-cards">${items.map(item => {
        const hideTitle = item.metadata?.hideTitle || false;
        return `
        <div class="custom-card">
            ${item.title && !hideTitle ? `<h3 class="custom-card-title">${escapeHtml(item.title)}</h3>` : ''}
            ${item.subtitle ? `<div class="custom-card-subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
            ${item.description ? `<div class="custom-card-description">${renderMarkdown(item.description, { mode: 'block' })}</div>` : ''}
            ${item.link ? `<a href="${escapeHtml(item.link)}" class="custom-card-link" target="_blank" rel="noopener">${t('learn_more')}</a>` : ''}
        </div>
    `;
    }).join('')}</div>`;
}

// Bullet list layout for public view
function renderBulletListPublic(items) {
    if (items.length === 0) return '';
    
    return `<div class="custom-bullet-lists">${items.map(item => {
        const visible = item.visible !== false;
        const hideTitle = item.metadata?.hideTitle || false;
        const bullets = (item.description || '').split('\n').filter(line => line.trim());
        
        if (!visible) return '';
        
        return `
            <div class="custom-bullet-group">
                ${item.title && !hideTitle ? `<h3 class="custom-bullet-title">${escapeHtml(item.title)}</h3>` : ''}
                ${bullets.length > 0 ? `
                    <ul class="custom-bullet-list">
                        ${bullets.map(bullet => `<li>${escapeHtmlWithBold(bullet)}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `;
    }).join('')}</div>`;
}

// Adjust timeline container height for print so branch track stays proportional.
// Print CSS reduces vertical padding from 70+70=140px to 50+50=100px (40px less).
// Timeline elements also shrink ~80% in print (fonts 11→9px, dots 12→10px), so
// we reduce height by 66px (40px padding + 26px extra) to scale the branch offset
// proportionally with the smaller elements.
(function() {
    let savedHeight = null;
    window.addEventListener('beforeprint', function() {
        const container = document.querySelector('.timeline-container');
        if (!container || !container.classList.contains('has-branches')) return;
        const h = parseInt(container.style.height);
        if (!h) return;
        savedHeight = container.style.height;
        container.style.height = (h - 66) + 'px';
    });
    window.addEventListener('afterprint', function() {
        if (savedHeight === null) return;
        const container = document.querySelector('.timeline-container');
        if (!container) return;
        container.style.height = savedHeight;
        savedHeight = null;
    });
})();

// Free text layout for public view
function renderFreeTextPublic(items) {
    if (items.length === 0) return '';
    
    return `<div class="custom-free-text-blocks">${items.map(item => {
        const visible = item.visible !== false;
        if (!visible) return '';
        const hideTitle = item.metadata?.hideTitle !== false; // default true for free-text
        const showTitle = item.title && !hideTitle;
        
        return `
            <div class="custom-free-text">
                ${showTitle ? `<div class="custom-item-title">${escapeHtml(item.title)}</div>` : ''}
                <div class="custom-free-text-content">${renderMarkdown(item.description || '', { mode: 'block' })}</div>
            </div>
        `;
    }).join('')}</div>`;
}

// Picture grid layout for public view
function renderTimelineLayoutPublic(items) {
    if (items.length === 0) return '';

    const visibleItems = items.filter(item => item.visible !== false);
    if (visibleItems.length === 0) return '';

    // Sort by start_date DESC (newest first)
    visibleItems.sort((a, b) => {
        const dateA = parseDateForSort(a.metadata?.start_date || '');
        const dateB = parseDateForSort(b.metadata?.start_date || '');
        return dateB - dateA;
    });

    return visibleItems.map(item => {
        const meta = item.metadata || {};
        return renderExperienceCard({
            id: `cs_${item.id}`,
            title: item.title,
            subtitle: item.subtitle,
            startDate: meta.start_date,
            endDate: meta.end_date,
            location: meta.location,
            logo: item.image,
            summary: meta.summary,
            highlights: item.description ? item.description.split('\n').filter(h => h.trim()) : [],
            showLogo: showExperienceLogos && !!item.image,
            showDuration: showExperienceDuration
        });
    }).join('');
}

function renderPictureGridPublic(items, columns = 3) {
    if (items.length === 0) return '';

    const visibleItems = items.filter(item => item.visible !== false && item.image);
    if (visibleItems.length === 0) return '';

    return `<div class="custom-picture-grid custom-picture-grid-${columns}">${visibleItems.map(item => `
        <div class="custom-picture-item">
            <img src="/uploads/${escapeHtml(item.image)}" alt="${escapeHtml(item.title || '')}" class="custom-picture-img">
            ${item.title ? `<div class="custom-picture-caption">${escapeHtml(item.title)}</div>` : ''}
        </div>
    `).join('')}</div>`;
}
