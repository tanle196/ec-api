export const SUPPORTED_LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'vi';

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

/**
 * Picks the best supported locale from an Accept-Language header
 * ("en-US,en;q=0.9,vi;q=0.8"), honouring q-weights. Falls back to the default.
 */
export function resolveLocale(header: string | string[] | undefined): Locale {
  const raw = Array.isArray(header) ? header.join(',') : header;
  if (!raw) return DEFAULT_LOCALE;

  const candidates = raw
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      const weight = q ? Number(q.slice(2)) : 1;
      return {
        lang: tag.toLowerCase().split('-')[0],
        weight: Number.isFinite(weight) ? weight : 0,
        index,
      };
    })
    .filter((c) => c.lang && c.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  return (
    (candidates.find((c) => isLocale(c.lang))?.lang as Locale) ?? DEFAULT_LOCALE
  );
}
