import { useEffect } from "react";

const APP_NAME = "Santa Avalia";

/**
 * Define o `document.title` da página enquanto o componente está montado e restaura o título anterior ao sair.
 * `title` vazio/`null`/`undefined` (ex.: dado ainda carregando) não mexe no título — fica o padrão do app.
 * O nome do app é acrescentado: `usePageTitle("Semana de TI")` → "Semana de TI · Santa Avalia".
 *
 * Só título: preview de link (Open Graph) por evento/projeto exige prerender/endpoint no servidor — fora do SPA.
 */
export function usePageTitle(title?: string | null): void {
  useEffect(() => {
    const trimmed = title?.trim();
    if (!trimmed) return;

    const previous = document.title;
    document.title = `${trimmed} · ${APP_NAME}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
