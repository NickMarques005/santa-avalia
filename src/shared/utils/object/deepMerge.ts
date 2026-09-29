// Merge profundo controlado: `partial` sobrescreve `defaults` campo a campo,
// recursivamente. undefined em `partial` preserva o valor de `defaults`
// (nunca apaga um grupo inteiro por causa de um documento salvo/carregado
// parcial); null é tratado como valor explícito (sobrescreve); arrays são
// substituídos, não mesclados por índice. Espelha mergeSettingsWithDefaults
// do backend (normalizeEventSettings.ts) pra manter o mesmo comportamento
// nos dois lados.
export function deepMergeWithDefaults<T>(defaults: T, partial: unknown): T {
  if (partial === undefined) return defaults;
  if (partial === null) return partial as T;
  if (Array.isArray(partial)) return partial.slice() as T;
  if (typeof partial !== "object") return partial as T;

  const target = (defaults ?? {}) as Record<string, unknown>;
  const source = partial as Record<string, unknown>;
  const result: Record<string, unknown> = { ...target };

  for (const key of Object.keys(source)) {
    result[key] = deepMergeWithDefaults(target[key], source[key]);
  }

  return result as T;
}
