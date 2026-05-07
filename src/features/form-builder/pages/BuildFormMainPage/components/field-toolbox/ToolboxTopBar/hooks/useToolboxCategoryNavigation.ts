import { useState, useCallback, useMemo } from "react";
import { BUILDER_TOOLBOX_CATEGORIES } from "../../../../../../constants/toolbox.categories.options";

interface UseToolboxCategoryNavigationReturn {
  activeCategory: string | null;
  activeCategoryIndex: number;
  selectCategory: (categoryId: string) => void;
  goToNextCategory: () => void;
  goToPreviousCategory: () => void;
  clearCategory: () => void;
  isFirstCategory: boolean;
  isLastCategory: boolean;
  totalCategories: number;
}

export const useToolboxCategoryNavigation = (): UseToolboxCategoryNavigationReturn => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const activeCategoryIndex = useMemo(() => {
    if (!activeCategory) return -1;
    return BUILDER_TOOLBOX_CATEGORIES.findIndex((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  const totalCategories = BUILDER_TOOLBOX_CATEGORIES.length;

  const selectCategory = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
  }, []);

  const goToNextCategory = useCallback(() => {
    if (activeCategoryIndex === -1) {
      // Se não há categoria ativa, vai para a primeira
      setActiveCategory(BUILDER_TOOLBOX_CATEGORIES[0].id);
    } else {
      // Navegação circular: se está no último, vai para o primeiro
      const nextIndex = (activeCategoryIndex + 1) % totalCategories;
      setActiveCategory(BUILDER_TOOLBOX_CATEGORIES[nextIndex].id);
    }
  }, [activeCategoryIndex, totalCategories]);

  const goToPreviousCategory = useCallback(() => {
    if (activeCategoryIndex === -1) {
      // Se não há categoria ativa, vai para a última
      setActiveCategory(BUILDER_TOOLBOX_CATEGORIES[totalCategories - 1].id);
    } else {
      // Navegação circular: se está no primeiro, vai para o último
      const prevIndex =
        activeCategoryIndex === 0 ? totalCategories - 1 : activeCategoryIndex - 1;
      setActiveCategory(BUILDER_TOOLBOX_CATEGORIES[prevIndex].id);
    }
  }, [activeCategoryIndex, totalCategories]);

  const clearCategory = useCallback(() => {
    setActiveCategory(null);
  }, []);

  const isFirstCategory = activeCategoryIndex === 0;
  const isLastCategory = activeCategoryIndex === totalCategories - 1;

  return {
    activeCategory,
    activeCategoryIndex,
    selectCategory,
    goToNextCategory,
    goToPreviousCategory,
    clearCategory,
    isFirstCategory,
    isLastCategory,
    totalCategories,
  };
};