/**
 * Serializa um valor para string de forma segura.
 *
 * Diferente de JSON.stringify simples, ordena as chaves de objetos antes
 * de serializar — isso garante que duas representações do mesmo objeto
 * com chaves em ordem diferente produzam a mesma string, tornando
 * comparações de igualdade confiáveis
 *
 * Uso básico:    safeStringify(value)
 * Comparação:    safeStringify(a) === safeStringify(b)
 */
export const safeStringify = (value: unknown): string => {
  try {
    return JSON.stringify(value, sortedReplacer);
  } catch {
    return String(value);
  }
};

/**
 * Replacer que ordena chaves de objetos alfabeticamente.
 * Arrays são preservados na ordem original.
 */
function sortedReplacer(_key: string, val: unknown): unknown {
  if (val !== null && typeof val === "object" && !Array.isArray(val)) {
    return Object.fromEntries(
      Object.entries(val as Record<string, unknown>).sort(([a], [b]) =>
        a.localeCompare(b)
      )
    );
  }
  return val;
}