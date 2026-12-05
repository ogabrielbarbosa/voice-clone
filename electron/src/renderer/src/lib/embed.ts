// artify: a interface aberta dentro do app de desktop do artify (?embed=1). O hash router perde a
// query ao navegar, então o primeiro carregamento grava a marca na sessão.
const KEY = 'artify-embed';

export const EMBED_HIDDEN: readonly string[] = [
  '/gallery',
  '/transcriptions',
  '/workflows',
  '/integrations',
  '/api-activity',
  '/calls',
  '/pro',
];

export function isEmbedded(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (new URLSearchParams(window.location.search).get('embed') === '1') {
      sessionStorage.setItem(KEY, '1');
      return true;
    }
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Texto mandado pelo artify (`#/clone?text=...`), ou null. */
export function embedPrefill(hash: string): string | null {
  const q = hash.indexOf('?');
  if (q < 0) return null;
  const text = new URLSearchParams(hash.slice(q + 1)).get('text');
  return text ? text : null;
}
