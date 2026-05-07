import React, { useState, useMemo, useCallback } from "react";
import { QuestionPaginationContext } from "./QuestionPaginationContext";
import { QuestionPaginationProviderProps } from "./types";
import { QuestionPageInfo } from "@/shared/types/features/form/form.response.types";

export const QuestionPaginationProvider: React.FC<QuestionPaginationProviderProps> = ({
  sections,
  isEnabled,
  children,
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Cria array de páginas (uma questão por página)
  const pages = useMemo<QuestionPageInfo[]>(() => {
    if (!isEnabled) return [];

    const pagesArray: QuestionPageInfo[] = [];

    sections.forEach((section, sectionIndex) => {
      let questionIndexInSection = 0;

      section.content.forEach((content) => {
        // Só pagina questões (ignora title-description e images)
        if (content.type === "question") {
          pagesArray.push({
            sectionId: section.id,
            sectionTitle: section.title,
            sectionDescription: section.description,
            sectionIndex,                  // Índice da seção
            content,
            questionIndexInSection,            // Índice da questão dentro da seção
            globalQuestionIndex: pagesArray.length, // Índice global
          });
          questionIndexInSection++;
        }
      });
    });

    return pagesArray;
  }, [sections, isEnabled]);

  const totalPages = pages.length;
  const currentPageContent = pages[currentPage] ?? null;

  const canGoBack = currentPage > 0;
  const canGoForward = currentPage < totalPages - 1;
  const isLastPage = currentPage === totalPages - 1;
  const progress = totalPages > 0 ? ((currentPage + 1) / totalPages) * 100 : 0;

  const goToNextPage = useCallback(() => {
    if (canGoForward) {
      setCurrentPage((prev) => prev + 1);
    }
  }, [canGoForward]);

  const goToPreviousPage = useCallback(() => {
    if (canGoBack) {
      setCurrentPage((prev) => prev - 1);
    }
  }, [canGoBack]);

  const goToPage = useCallback(
    (page: number) => {
      if (page >= 0 && page < totalPages) {
        setCurrentPage(page);
      }
    },
    [totalPages]
  );

  const value = {
    isEnabled,
    currentPage,
    totalPages,
    currentPageContent,
    canGoBack,
    canGoForward,
    isLastPage,
    progress,
    goToNextPage,
    goToPreviousPage,
    goToPage,
  };

  return (
    <QuestionPaginationContext.Provider value={value}>
      {children}
    </QuestionPaginationContext.Provider>
  );
};

QuestionPaginationProvider.displayName = "QuestionPaginationProvider";