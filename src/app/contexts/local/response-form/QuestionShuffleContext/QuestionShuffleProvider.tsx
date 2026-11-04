import React, { useMemo } from "react";
import { QuestionShuffleContext } from "./QuestionShuffleContext";
import { QuestionShuffleProviderProps } from "./types";
import { FormSection } from "@/features/form/types/form.types";
import { FormContent } from "@/features/form/types/form-content.types";
import { collectLogicQuestionIds } from "@/shared/lib/form-flow/formFlow";

class SeededRandom {
  private seed: number;

  constructor(seed: string) {
    this.seed = this.hashString(seed);
  }

  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
}

/**
 * Fisher-Yates shuffle com seeded random
 */
function shuffleArray<T>(array: T[], random: SeededRandom): T[] {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random.next() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export const QuestionShuffleProvider: React.FC<QuestionShuffleProviderProps> = ({
  sections,
  logicSections = sections,
  isEnabled,
  seed,
  children,
}) => {
  // Gera seed se não fornecido
  const finalSeed = useMemo(() => {
    return seed ?? `${Date.now()}-${Math.random()}`;
  }, [seed]);

  const shuffledSections = useMemo<FormSection[]>(() => {
    if (!isEnabled) return sections;

    const random = new SeededRandom(finalSeed);
    // Perguntas com lógica condicional (ou usadas por ela) ficam onde estão: a dependente nunca sobe acima da origem.
    // Calculado no formulário inteiro, não só no que está visível, para a ordem não pular quando uma pergunta aparece.
    const pinned = collectLogicQuestionIds(logicSections);

    return sections.map((section) => {
      // Separa questões de outros conteúdos
      const questions: FormContent[] = [];
      const otherContent: FormContent[] = [];

      section.content.forEach((content) => {
        if (content.type === "question") {
          questions.push(content);
        } else {
          otherContent.push(content);
        }
      });

      // Embaralha só as questões livres, que ocupam as posições das livres
      const shuffledFree = shuffleArray(
        questions.filter((question) => !pinned.has(question.id)),
        random,
      );
      let nextFree = 0;
      const shuffledQuestions = questions.map((question) =>
        pinned.has(question.id) ? question : shuffledFree[nextFree++],
      );

      // Reconstrói content mantendo outros itens no início
      const newContent = [...otherContent, ...shuffledQuestions];

      return {
        ...section,
        content: newContent,
      };
    });
  }, [sections, logicSections, isEnabled, finalSeed]);

  const value = {
    isEnabled,
    shuffledSections,
    seed: finalSeed,
  };

  return (
    <QuestionShuffleContext.Provider value={value}>
      {children}
    </QuestionShuffleContext.Provider>
  );
};

QuestionShuffleProvider.displayName = "QuestionShuffleProvider";