/**
 * Troca o slug de um evento/projeto no `pathname` preservando o resto (sub-rota). Usada quando a API devolve um
 * `canonicalSlug` diferente do da URL (slug antigo): `/eventos/nome-antigo-a1b2c3d4/projetos` →
 * `/eventos/nome-novo-a1b2c3d4/projetos`. Só troca se `from` for o segmento INTEIRO (não um prefixo de outro slug);
 * se não achar, devolve o pathname intacto.
 */
export const replacePublicSlug = (pathname: string, root: string, from: string, to: string): string => {
  const needle = `/${root}/${from}`;
  const index = pathname.indexOf(needle);
  if (index === -1) return pathname;

  const end = index + needle.length;
  if (end < pathname.length && pathname[end] !== "/") return pathname;

  return `${pathname.slice(0, index)}/${root}/${to}${pathname.slice(end)}`;
};
