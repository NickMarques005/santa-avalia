import { useState, useCallback, useMemo, useEffect } from "react";
import { useResponseFormValidation } from "@/app/contexts/local/response-form/ResponseFormValidationContext";
import { FormSection } from "@/features/form/types/form.types";
import {
  ResponseFormNavigationMode,
  QuestionPageInfo,
  SectionNavigationConfig,
  QuestionNavigationConfig,
} from "@/features/form/types/form.response.types";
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

// A questão pode ainda não estar no DOM (página recém-trocada, animação de entrada): tenta por alguns frames.
function scrollToQuestion(questionId: string, delay: number) {
  let frame = 0;
  let raf = 0;
  const attempt = () => {
    const card = document.querySelector<HTMLElement>(
      `[data-question-id="${CSS.escape(questionId)}"]`,
    );
    if (!card) {
      if (++frame < 30) raf = requestAnimationFrame(attempt);
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    card
      .querySelector<HTMLElement>("input:not([type=hidden]), textarea, select")
      ?.focus({ preventScroll: true });
  };
  const timer = window.setTimeout(attempt, delay);
  return () => {
    window.clearTimeout(timer);
    cancelAnimationFrame(raf);
  };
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

  // Envio barrado ou clique num erro do banner: abre a página da questão e rola até ela.
  const { focusRequest } = useResponseFormValidation();
  useEffect(() => {
    if (!focusRequest) return;
    const { questionId } = focusRequest;
    const index =
      mode === "pagination"
        ? allQuestions.findIndex((q) => q.content.id === questionId)
        : sections.findIndex((s) => s.content.some((c) => c.id === questionId));

    const changesPage = index >= 0 && index !== currentIndex;
    if (changesPage) goToIndex(index);
    // Trocando de página, espera o scroll-to-top da troca para não ser sobrescrito por ele.
    return scrollToQuestion(questionId, changesPage ? 250 : 0);
  }, [focusRequest]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    sectionNavigation,
    questionNavigation,
    reset,
    goToIndex,
  };
};
