// Marcação inline das mensagens de atividade (gerada no backend por `bold()`): `**texto**` = negrito.
// Só isso é interpretado — nada de HTML/markdown geral — e a renderização é por nós React, então um nome de
// evento com "<script>" aparece como texto. `**` sem par fica literal.

export interface ActivityMessagePart {
  text: string;
  bold: boolean;
}

const BOLD_PATTERN = /\*\*(.+?)\*\*/g;

export function splitActivityMessage(message: string): ActivityMessagePart[] {
  const parts: ActivityMessagePart[] = [];
  let cursor = 0;

  for (const match of message.matchAll(BOLD_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) parts.push({ text: message.slice(cursor, start), bold: false });
    parts.push({ text: match[1], bold: true });
    cursor = start + match[0].length;
  }

  if (cursor < message.length) parts.push({ text: message.slice(cursor), bold: false });
  return parts;
}

/** Texto puro (sem a marcação): para `title`, CSV, busca e qualquer lugar que não renderiza nós React. */
export function stripActivityMarkup(message: string): string {
  return message.replace(BOLD_PATTERN, "$1");
}
