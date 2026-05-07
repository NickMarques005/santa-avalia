import { useMemo, useEffect, useState, useRef } from "react";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Replica exatamente o algoritmo do rehype-slug, que por sua vez usa o pacote `github-slugger`.
 * Mantém caracteres unicode (acentos, ç, etc.) — apenas converte para lowercase,
 * substitui espaços por hífens e colapsa hífens duplicados.
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, "-") // en dash (–) e em dash (—) - hífen
    .replace(/[^\p{L}\p{N}\s\-_]/gu, " ") // remove pontuação, preserva letras unicode, números, espaços e hífens
    .trim()
    .replace(/\s+/g, "-");
}

export function useExtractToc(content: string): TocItem[] {
  return useMemo(() => {
    const lines = content.split("\n");
    const items: TocItem[] = [];
    const slugCount: Record<string, number> = {};

    for (const line of lines) {
      const h2 = line.match(/^## (.+)/);

      const h3 = line.match(/^### (.+)/);
      const match = h2 ?? h3;
      if (!match) continue;

      const level = h2 ? 2 : 3;
      // Remove apenas marcação markdown inline (bold, italic, code, links)
      const text = match[1]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links [text](url) → text
        .replace(/[*_`]/g, "") // bold, italic, code
        .trim();

      let id = slugify(text);

      if (slugCount[id] !== undefined) {
        slugCount[id]++;
        id = `${id}-${slugCount[id]}`;
      } else {
        slugCount[id] = 0;
      }

      items.push({ id, text, level });
    }

    return items;
  }, [content]);
}

export function useActiveSection(
  items: TocItem[],
  scrollContainerId?: string,
): string {
  const [activeId, setActiveId] = useState<string>("");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (items.length === 0) return;

    observerRef.current?.disconnect();

    /**
     * Os headings são injetados no DOM pelo ReactMarkdown de forma assíncrona
     * após o content chegar. Aguarda um frame para garantir que o DOM
     * já foi pintado antes de tentar observar os elementos.
     */
    const frameId = requestAnimationFrame(() => {
      const scrollRoot = scrollContainerId
        ? document.getElementById(scrollContainerId)
        : null;

      const headingEls = items
        .map((item) => document.getElementById(item.id))
        .filter(Boolean) as HTMLElement[];

      if (headingEls.length === 0) return;

      // Ativa o primeiro por default ao montar
      setActiveId((prev) => prev || items[0].id);

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
            );

          if (visible.length > 0) {
            setActiveId(visible[0].target.id);
          }
        },
        {
          root: scrollRoot,
          rootMargin: "-10% 0px -80% 0px",
          threshold: 0,
        },
      );

      headingEls.forEach((el) => observer.observe(el));
      observerRef.current = observer;
    });

    return () => {
      cancelAnimationFrame(frameId);
      observerRef.current?.disconnect();
    };
  }, [items, scrollContainerId]);

  // Reseta o activeId quando a lista de itens muda (troca de página)
  useEffect(() => {
    setActiveId("");
  }, [items]);

  return activeId;
}
