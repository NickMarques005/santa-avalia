import React, { useMemo } from "react";
import { QuestionNumberingContext } from "./QuestionNumberingContext";
import { QuestionNumberingProviderProps } from "./types";

export const QuestionNumberingProvider: React.FC<QuestionNumberingProviderProps> = ({
  sections,
  isEnabled,
  children,
}) => {
  // Cria mapeamento de questões para números
  const questionNumberMap = useMemo(() => {
    const map = new Map<string, { global: number; inSection: number }>();
    let globalCounter = 1;

    sections.forEach((section) => {
      let sectionCounter = 1;

      section.content.forEach((content) => {
        if (content.type === "question") {
          const key = `${section.id}-${content.id}`;
          map.set(key, {
            global: globalCounter,
            inSection: sectionCounter,
          });
          globalCounter++;
          sectionCounter++;
        }
      });
    });

    return map;
  }, [sections]);

  const totalQuestions = useMemo(() => questionNumberMap.size, [questionNumberMap]);

  const getQuestionNumber = (sectionId: string, questionId: string): number | null => {
    if (!isEnabled) return null;
    const key = `${sectionId}-${questionId}`;
    return questionNumberMap.get(key)?.global ?? null;
  };

  const getQuestionNumberInSection = (sectionId: string, questionId: string): number | null => {
    if (!isEnabled) return null;
    const key = `${sectionId}-${questionId}`;
    return questionNumberMap.get(key)?.inSection ?? null;
  };

  const value = {
    isEnabled,
    getQuestionNumber,
    getQuestionNumberInSection,
    totalQuestions,
  };

  return (
    <QuestionNumberingContext.Provider value={value}>
      {children}
    </QuestionNumberingContext.Provider>
  );
};

QuestionNumberingProvider.displayName = "QuestionNumberingProvider";