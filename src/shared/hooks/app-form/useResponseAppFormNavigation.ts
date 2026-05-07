import { useState, useCallback, useMemo } from "react";
import { FormSection } from "@/shared/types/features/form/form.types";
import {
  ResponseFormNavigationMode,
  QuestionPageInfo,
  SectionNavigationConfig,
  QuestionNavigationConfig,
} from "@/shared/types/features/form/form.response.types";
import { FormEndInfo } from "@/app/contexts/local/response-form/FormSectionEndActionContext/types";

export interface UseResponseAppFormNavigationOptions {
  sections: FormSection[];
  mode: ResponseFormNavigationMode;
  formEndInfo: FormEndInfo; // informações sobre término do formulário
  onNavigationChange?: (info: { index: number; isLastPage: boolean }) => void;
}

export interface UseResponseAppFormNavigationReturn {
  sectionNavigation: SectionNavigationConfig | null;
  questionNavigation: QuestionNavigationConfig | null;
  reset: () => void;
  goToIndex: (index: number) => void;
}

export const useResponseAppFormNavigation = ({
  sections,
  mode,
  formEndInfo,
  onNavigationChange,
}: UseResponseAppFormNavigationOptions): UseResponseAppFormNavigationReturn => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Modo navegação por seções:

  const sectionNavigation = useMemo<SectionNavigationConfig | null>(() => {
    if (mode !== "section") return null;

    // Usa effectiveSectionsCount do formEndInfo
    const totalSections = formEndInfo.effectiveSectionsCount;
    const currentSection = sections[currentIndex] || null;
    const canGoBack = currentIndex > 0;

    // Não pode avançar além da seção final efetiva
    const canGoForward = currentIndex < totalSections - 1;

    // É última página se chegou na finalSectionIndex
    const isLastPage = currentIndex === formEndInfo.finalSectionIndex;

    const progress =
      totalSections > 0 ? ((currentIndex + 1) / totalSections) * 100 : 0;

    return {
      enabled: true,
      currentSectionIndex: currentIndex,
      currentSection,
      totalSections,
      canGoBack,
      canGoForward,
      isLastPage,
      progress,
      onBack: () => {
        if (canGoBack) {
          const newIndex = currentIndex - 1;
          setCurrentIndex(newIndex);
          onNavigationChange?.({
            index: newIndex,
            isLastPage: newIndex === formEndInfo.finalSectionIndex,
          });
        }
      },
      onForward: () => {
        if (canGoForward) {
          const newIndex = currentIndex + 1;
          setCurrentIndex(newIndex);
          onNavigationChange?.({
            index: newIndex,
            isLastPage: newIndex === formEndInfo.finalSectionIndex,
          });
        }
      },
    };
  }, [mode, sections, currentIndex, formEndInfo, onNavigationChange]);

  // Modo navegação por questões:

  // Flatten de todas as questões (considerando apenas seções válidas)
  const allQuestions = useMemo<QuestionPageInfo[]>(() => {
    if (mode !== "pagination") return [];

    const questions: QuestionPageInfo[] = [];

    // Itera apenas até effectiveSectionsCount
    const validSections = sections.slice(0, formEndInfo.effectiveSectionsCount);

    validSections.forEach((section, sectionIndex) => {
      let questionIndexInSection = 0;

      section.content.forEach((content) => {
        // Só pagina questões (ignora title-description e images)
        if (content.type === "question") {
          questions.push({
            sectionId: section.id,
            sectionTitle: section.title,
            sectionDescription: section.description,
            sectionIndex,
            content,
            questionIndexInSection,
            globalQuestionIndex: questions.length,
          });
          questionIndexInSection++;
        }
      });
    });

    return questions;
  }, [mode, sections, formEndInfo.effectiveSectionsCount]);

  const questionNavigation = useMemo<QuestionNavigationConfig | null>(() => {
    if (mode !== "pagination") return null;

    const totalQuestions = allQuestions.length;
    const currentQuestionPage = allQuestions[currentIndex] || null;
    const canGoBack = currentIndex > 0;
    const canGoForward = currentIndex < totalQuestions - 1;
    const isLastPage = currentIndex === totalQuestions - 1;
    const progress =
      totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;

    return {
      enabled: true,
      currentQuestionIndex: currentIndex,
      currentSectionIndex: currentQuestionPage?.sectionIndex,
      totalSections: formEndInfo.effectiveSectionsCount, // Usa effectiveSectionsCount
      currentQuestionPage,
      totalQuestions,
      canGoBack,
      canGoForward,
      isLastPage,
      progress,
      onBack: () => {
        if (canGoBack) {
          const newIndex = currentIndex - 1;
          setCurrentIndex(newIndex);
          onNavigationChange?.({
            index: newIndex,
            isLastPage: newIndex === totalQuestions - 1,
          });
        }
      },
      onForward: () => {
        if (canGoForward) {
          const newIndex = currentIndex + 1;
          setCurrentIndex(newIndex);
          onNavigationChange?.({
            index: newIndex,
            isLastPage: newIndex === totalQuestions - 1,
          });
        }
      },
    };
  }, [
    mode,
    allQuestions,
    currentIndex,
    formEndInfo.effectiveSectionsCount,
    onNavigationChange,
  ]);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    onNavigationChange?.({ index: 0, isLastPage: false });
  }, [onNavigationChange]);

  const goToIndex = useCallback(
    (index: number) => {
      const maxIndex =
        mode === "section"
          ? formEndInfo.finalSectionIndex // Usa finalSectionIndex como máximo
          : allQuestions.length - 1;

      if (index < 0 || index > maxIndex) {
        console.warn(`Índice inválido: ${index}`);
        return;
      }

      setCurrentIndex(index);
      onNavigationChange?.({ index, isLastPage: index === maxIndex });
    },
    [
      mode,
      formEndInfo.finalSectionIndex,
      allQuestions.length,
      onNavigationChange,
    ],
  );

  return {
    sectionNavigation,
    questionNavigation,
    reset,
    goToIndex,
  };
};
