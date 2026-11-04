import { useFormBuilderStore } from "@/app/stores/form-builder";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { canQuestionHaveWeight } from "@/shared/lib/scoring/compability";

// Mesmas condições em que o QuestionWeightFooter renderiza e a questão vale
// pontos: scoring ligado, tipo com peso, seção com peso e peso da questão ativo.
export const useQuestionHasScoring = (questionId: string): boolean => {
  const { isEnabled } = useBuilderScoring();
  const hasWeight = useFormBuilderStore((state) => {
    for (const section of state.sections.sections) {
      const item = section.content.find((c) => c.id === questionId);
      if (!item) continue;
      return (
        isFormQuestion(item) &&
        canQuestionHaveWeight(item.questionType) &&
        !!section.weight?.enabled &&
        !!item.weight?.enabled
      );
    }
    return false;
  });
  return isEnabled && hasWeight;
};

export const useSectionHasScoring = (sectionId: string): boolean => {
  const { isEnabled } = useBuilderScoring();
  const hasWeight = useFormBuilderStore(
    (state) =>
      !!state.sections.sections.find((s) => s.id === sectionId)?.weight
        ?.enabled,
  );
  return isEnabled && hasWeight;
};
