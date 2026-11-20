/** Palavra no singular ou no plural conforme a contagem: `pluralize(2, "projeto", "projetos")` → "projetos". */
export const pluralize = (count: number, singular: string, plural: string): string =>
  count === 1 ? singular : plural;

/** Contagem com a palavra concordando: `formatCount(1, "pergunta", "perguntas")` → "1 pergunta". */
export const formatCount = (count: number, singular: string, plural: string): string =>
  `${count} ${pluralize(count, singular, plural)}`;
