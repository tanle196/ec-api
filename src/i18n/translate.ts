import { type Locale } from './locale';
import { VI_MESSAGES } from './messages.vi';

interface CompiledEntry {
  exact?: string;
  pattern?: RegExp;
  names: string[];
  target: string;
}

const PLACEHOLDER = /\{(\w+)\}/g;

function compile(en: string, target: string): CompiledEntry {
  const names = [...en.matchAll(PLACEHOLDER)].map((m) => m[1]);
  if (names.length === 0) return { exact: en, names, target };
  const source = en
    .split(PLACEHOLDER)
    .map((part, i) =>
      // split() with a capture group alternates literal text / names
      i % 2 === 0 ? part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '(.+?)',
    )
    .join('');
  return { pattern: new RegExp(`^${source}$`, 's'), names, target };
}

const exact = new Map<string, string>();
const patterns: CompiledEntry[] = [];
for (const [en, vi] of VI_MESSAGES) {
  const entry = compile(en, vi);
  if (entry.exact !== undefined) exact.set(entry.exact, vi);
  else patterns.push(entry);
}

const EACH_PREFIX = 'each value in ';

function translateVi(message: string): string {
  const hit = exact.get(message);
  if (hit !== undefined) return hit;

  // class-validator `{ each: true }` messages: "each value in tags must be …"
  if (message.startsWith(EACH_PREFIX)) {
    const rest = translateVi(message.slice(EACH_PREFIX.length));
    return `mỗi giá trị trong ${rest}`;
  }

  for (const entry of patterns) {
    const match = entry.pattern!.exec(message);
    if (!match) continue;
    return entry.names.reduce(
      (out, name, i) => out.split(`{${name}}`).join(match[i + 1]),
      entry.target,
    );
  }
  return message;
}

/**
 * Translates an English API message into `locale`. Messages without a
 * translation are returned unchanged, so a missing entry degrades to English.
 */
export function translateMessage(message: string, locale: Locale): string {
  return locale === 'en' ? message : translateVi(message);
}
