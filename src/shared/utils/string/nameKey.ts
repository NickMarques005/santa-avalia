/** Chave de comparação de nomes ("  Matemática " ≡ "matematica") — mesma regra do `nameKey` do backend. */
export const nameKey = (name: string): string =>
  name
    .trim()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ");
