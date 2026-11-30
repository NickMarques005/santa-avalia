/**
 * `grid-template-columns` responsivo com teto de colunas: a largura mínima de
 * cada trilha nunca fica abaixo de 1/maxColumns do container, então o
 * `auto-fill` não passa de `maxColumns` colunas em telas largas.
 */
export const cappedGridColumns = (minWidth: number, gap: number, maxColumns?: number) => {
  if (!maxColumns) return `repeat(auto-fill, minmax(${minWidth}px, 1fr))`;
  const share = `calc((100% - ${gap * (maxColumns - 1)}px) / ${maxColumns})`;
  return `repeat(auto-fill, minmax(max(${minWidth}px, ${share}), 1fr))`;
};
