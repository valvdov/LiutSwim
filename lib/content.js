import defaultContent from '@/content/defaults';

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

/**
 * Server-side content loader.
 *
 * Reads the admin-managed overrides from Firestore (document `site/content`,
 * stored as a single JSON string in the `json` field) via the public REST API —
 * no service account needed, the security rules allow public reads of this
 * document. Falls back to the defaults in `content/defaults.js` per section,
 * so the site works even before Firebase is configured.
 *
 * The fetch is tagged `content` and cached with ISR; the admin panel triggers
 * `/api/revalidate` after saving so changes appear within seconds.
 */
export async function getContent() {
    if (!PROJECT_ID) return withoutHidden(defaultContent);

    try {
        const res = await fetch(
            `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/site/content`,
            {next: {revalidate: 3600, tags: ['content']}}
        );
        if (!res.ok) return withoutHidden(defaultContent); // e.g. 404 — nothing saved yet
        const doc = await res.json();
        const json = doc?.fields?.json?.stringValue;
        if (!json) return withoutHidden(defaultContent);
        const saved = JSON.parse(json);
        // Section-level fallback: a section missing in Firestore uses defaults
        return withoutHidden({...defaultContent, ...saved});
    } catch (e) {
        console.error('getContent: falling back to defaults —', e.message);
        return withoutHidden(defaultContent);
    }
}

// Items can be hidden from the admin panel instead of deleted (e.g. a location
// that is temporarily closed). The public site never sees them; the admin
// reads Firestore directly and still does.
function withoutHidden(content) {
    // Normalize legacy wording in saved admin content as well as defaults.
    const normalize = (value) => {
        if (typeof value === 'string') return value
            .replace(/artistic \(synchronised\) swimming/gi, 'artistic swimming')
            .replace(/Synchronised Swimming/g, 'Artistic Swimming')
            .replace(/Synchronised swimming/g, 'Artistic swimming')
            .replace(/synchroni[sz]ed swimming|synchronise swimming/gi, 'artistic swimming');
        if (Array.isArray(value)) return value.map(normalize);
        if (value && typeof value === 'object') return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, normalize(item)]));
        return value;
    };
    const out = normalize(content);
    out.locations = out.locations.map((loc) => loc.id === 'brentford' && (
        /competitive swimming|Our artistic swimming lessons in Brentford run/i.test(loc.description?.en || '') ||
        /спортивное|Уроки синхронного плавания в Brentford проходят/i.test(loc.description?.ru || ''))
        ? {...loc, description: defaultContent.locations.find((item) => item.id === 'brentford').description}
        : loc);
    for (const key of ['services', 'team', 'locations', 'reviews', 'faqs', 'campDiary', 'campActivities', 'campPrices']) {
        if (Array.isArray(out[key])) {
            out[key] = out[key].filter((item) => !item.hidden);
        }
    }
    return out;
}
