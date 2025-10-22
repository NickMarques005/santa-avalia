/**
 * Hash determinístico simples (FNV-1a)
 */
export function hashStringToIndex(str: string, modulo: number): number {
  let hash = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % modulo;
}