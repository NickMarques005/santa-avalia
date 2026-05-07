import { NavListItem, PageNavigationItem } from "@/shared/types/navigation/page.navigation.types";
import { useMemo } from "react";

interface UsePageNavigationResult {
  prev: PageNavigationItem | undefined;
  next: PageNavigationItem | undefined;
}

/**
 * Hook genérico de navegação sequencial entre itens de uma lista flat.
 *
 * @param list  - Lista ordenada de itens navegáveis
 * @param currentSlug - Slug do item atual
 *
 * @example
 * const { prev, next } = usePageNavigation(docFlatList, slug);
 * <PageNavigation prev={prev} next={next} />
 */
const usePageNavigation = (
  list: NavListItem[],
  currentSlug: string
): UsePageNavigationResult => {
  return useMemo(() => {
    const index = list.findIndex((item) => item.slug === currentSlug);

    if (index === -1) return { prev: undefined, next: undefined };

    const prevItem = list[index - 1];
    const nextItem = list[index + 1];

    return {
      prev: prevItem ? { label: prevItem.title, path: prevItem.path } : undefined,
      next: nextItem ? { label: nextItem.title, path: nextItem.path } : undefined,
    };
  }, [list, currentSlug]);
};

export default usePageNavigation;