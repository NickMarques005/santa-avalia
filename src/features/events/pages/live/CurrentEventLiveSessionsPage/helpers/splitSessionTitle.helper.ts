// Muitos títulos de sessão seguem o padrão "Sessão X — Subtítulo" (gerado a
// partir do slot). Quando existe esse separador, mostramos as duas partes em
// linhas distintas no card (título em destaque + subtítulo); senão, o título
// inteiro vai numa linha só.
export interface SplitSessionTitle {
  main: string;
  sub?: string;
}

const SEPARATOR_PATTERN = /\s+[—–-]\s+/;

export function splitSessionTitle(title: string | null | undefined): SplitSessionTitle {
  const trimmed = (title ?? "").trim();
  if (!trimmed) return { main: "Sessão sem nome" };

  const match = trimmed.split(SEPARATOR_PATTERN);
  if (match.length >= 2) {
    return { main: match[0].trim(), sub: match.slice(1).join(" — ").trim() };
  }
  return { main: trimmed };
}

export default splitSessionTitle;
