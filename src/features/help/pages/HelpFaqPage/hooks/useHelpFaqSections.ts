import { useState, useMemo } from "react";
import { HelpFaqItem } from "@/shared/types/features/help/help-faq.types";

interface UseHelpFaqSectionsProps {
  items: HelpFaqItem[];
  searchQuery: string;
}

interface FaqCategory {
  id: string;
  label: string;
}

interface UseHelpFaqSectionsReturn {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categories: FaqCategory[];
  filtered: HelpFaqItem[];
  hasResults: boolean;
  reset: () => void;
}

/**
 * Gerencia a filtragem dos itens de FAQ por categoria e por busca textual.
 * A busca é normalizada (sem acento, lowercase) para melhor matching.
 */
const useHelpFaqSections = ({
  items,
  searchQuery,
}: UseHelpFaqSectionsProps): UseHelpFaqSectionsReturn => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = useMemo<FaqCategory[]>(() => {
    const unique = Array.from(new Set(items.map((f) => f.category)));
    return [
      { id: "all", label: "Todas" },
      ...unique.map((cat) => ({ id: cat, label: cat })),
    ];
  }, [items]);

  const normalize = (str: string) =>
    str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const filtered = useMemo(() => {
    const normalizedQuery = normalize(searchQuery.trim());

    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;

      const matchesSearch =
        !normalizedQuery ||
        normalize(item.question).includes(normalizedQuery) ||
        normalize(item.answer).includes(normalizedQuery) ||
        normalize(item.category).includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  const reset = () => {
    setActiveCategory("all");
  };

  return {
    activeCategory,
    setActiveCategory,
    categories,
    filtered,
    hasResults: filtered.length > 0,
    reset,
  };
};

export default useHelpFaqSections;