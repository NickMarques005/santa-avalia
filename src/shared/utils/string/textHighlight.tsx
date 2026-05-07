// shared/utils/text/highlight.tsx
import React from "react";

/**
 * Quebra uma string em partes e envolve os termos especificados em <strong>.
 * Útil para destacar valores dinâmicos em mensagens de confirmação sem
 * precisar escrever JSX manual a cada uso.
 */
export function textHighlight(
  text: string,
  terms: string[],
  options?: { className?: string; style?: React.CSSProperties },
): React.ReactNode {
  if (!terms.length) return text;

  // Escapa caracteres especiais de regex nos termos
  const escaped = terms
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (!escaped.length) return text;

  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  const termSet = new Set(terms.filter(Boolean));

  return (
    <>
      {parts.map((part, i) =>
        termSet.has(part) ? (
          <strong key={i} className={options?.className} style={options?.style}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
