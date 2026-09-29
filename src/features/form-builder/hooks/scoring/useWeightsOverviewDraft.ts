// hooks/scoring/useWeightsOverviewDraft.ts
import { useState, useEffect, useCallback, useMemo } from "react";
import { FormSection } from "@/features/form/types/form.types";
import { FormQuestion, isFormQuestion } from "@/features/form/types/form-content.types";
import {
  WeightItem,
  DEFAULT_SECTION_WEIGHT,
  DEFAULT_QUESTION_WEIGHT,
} from "@/features/form/types/form-scoring.types";
import {
  calculateSectionMaxPoints,
  calculateQuestionMaxPoints,
} from "@/shared/lib/scoring/calculations";
import {
  recalculateSectionQuestionsMaxPoints,
  distributeSectionQuestionWeights,
  distributeWeightsEqually,
} from "@/shared/lib/scoring/distribution";
import {
  normalizeWeightsAfterChange,
  fixRoundingErrors,
} from "@/shared/lib/scoring/normalization";
import { applyQuestionMaxPoints } from "@/shared/lib/scoring/rescale";
import { getQuestionScoringType } from "@/shared/lib/scoring/compability";
import { generateDefaultRubric } from "@/shared/lib/scoring/rubrics";
import { omitObject } from "@/shared/utils/object/omit";

type SectionsUpdater = (sections: FormSection[]) => FormSection[];

export interface UseWeightsOverviewDraftReturn {
  draftSections: FormSection[];
  hasChanges: boolean;
  setSectionWeight: (sectionId: string, percentage: number) => void;
  toggleSectionWeight: (sectionId: string, enabled: boolean) => void;
  clearSectionManualLock: (sectionId: string) => void;
  distributeSectionQuestionsEqually: (sectionId: string) => void;
  setQuestionWeight: (
    sectionId: string,
    questionId: string,
    percentage: number,
  ) => void;
  toggleQuestionWeight: (
    sectionId: string,
    questionId: string,
    enabled: boolean,
  ) => void;
  clearQuestionManualLock: (sectionId: string, questionId: string) => void;
  reset: () => void;
}

/**
 * Rascunho local (fora do Zustand) das seções, editável livremente dentro do
 * `WeightsOverviewFloatingPanel` — só é aplicado no store real (e persistido)
 * quando o usuário clica em "Salvar" no painel. Reaproveita as MESMAS
 * funções puras de `shared/lib/scoring/*` usadas por
 * `app/stores/form-builder/slices/scoring.slice.ts`, espelhando a mesma
 * orquestração de cada action (set/enable/disable de peso, distribuição
 * igual) — sem `get()/set()`, sem `recordHistory`, sem sync Yjs.
 */
export function useWeightsOverviewDraft(
  isOpen: boolean,
  sections: FormSection[],
  formMaxScore: number,
): UseWeightsOverviewDraftReturn {
  const [draftSections, setDraftSections] = useState<FormSection[]>(sections);

  useEffect(() => {
    if (isOpen) {
      setDraftSections(sections);
    }
    // Só re-sincroniza o draft com o store quando o painel ABRE — depois
    // disso o draft é autônomo até o Salvar/Cancelar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const hasChanges = useMemo(
    () => JSON.stringify(draftSections) !== JSON.stringify(sections),
    [draftSections, sections],
  );

  const update = useCallback((updater: SectionsUpdater) => {
    setDraftSections((prev) => updater(prev));
  }, []);

  // ===== Seções =====

  const setSectionWeight = useCallback(
    (sectionId: string, percentage: number) => {
      update((prev) => {
        const section = prev.find((s) => s.id === sectionId);
        if (!section || !section.weight?.enabled) return prev;

        const weightItems: WeightItem[] = prev.map((s) => ({
          id: s.id,
          percentage: s.weight?.percentage ?? 0,
          enabled: s.weight?.enabled ?? false,
          manuallySetAt: s.weight?.manuallySetAt,
        }));

        const normalized = normalizeWeightsAfterChange(
          weightItems,
          sectionId,
          percentage,
        );

        const updated = prev.map((s) => {
          const n = normalized.find((w) => w.id === s.id);
          if (!n || !s.weight?.enabled) return s;

          const maxPoints = calculateSectionMaxPoints(
            n.percentage,
            formMaxScore,
          );
          const updatedSection = {
            ...s,
            weight: {
              ...omitObject(s.weight, "manuallySetAt"),
              percentage: n.percentage,
              maxPoints,
              ...(n.manuallySetAt !== undefined
                ? { manuallySetAt: n.manuallySetAt }
                : {}),
            },
          };
          return recalculateSectionQuestionsMaxPoints(
            updatedSection,
            formMaxScore,
          );
        });

        const fixed = fixRoundingErrors(
          updated.map((s) => ({
            id: s.id,
            percentage: s.weight?.percentage ?? 0,
            enabled: s.weight?.enabled ?? false,
          })),
        );

        return updated.map((s) => {
          const f = fixed.find((w) => w.id === s.id);
          if (!f || !s.weight?.enabled) return s;

          const finalSection = {
            ...s,
            weight: {
              ...s.weight,
              percentage: f.percentage,
              maxPoints: calculateSectionMaxPoints(f.percentage, formMaxScore),
            },
          };
          return recalculateSectionQuestionsMaxPoints(
            finalSection,
            formMaxScore,
          );
        });
      });
    },
    [update, formMaxScore],
  );

  const toggleSectionWeight = useCallback(
    (sectionId: string, enabled: boolean) => {
      update((prev) => {
        if (enabled) {
          const enabledCount = prev.filter((s) => s.weight?.enabled).length;
          const defaultPercentage = 100 / (enabledCount + 1);

          const withNewWeight = prev.map((s) =>
            s.id === sectionId
              ? {
                  ...s,
                  weight: {
                    enabled: true,
                    percentage: defaultPercentage,
                    maxPoints: calculateSectionMaxPoints(
                      defaultPercentage,
                      formMaxScore,
                    ),
                  },
                }
              : s,
          );

          const equalCount = withNewWeight.filter(
            (s) => s.weight?.enabled,
          ).length;
          const equalWeights = distributeWeightsEqually(equalCount);
          let idx = 0;

          return withNewWeight.map((s) => {
            if (!s.weight?.enabled) return s;
            const newPercentage = equalWeights[idx++];
            const updatedSection = {
              ...s,
              weight: {
                ...omitObject(s.weight, "manuallySetAt"),
                percentage: newPercentage,
                maxPoints: calculateSectionMaxPoints(
                  newPercentage,
                  formMaxScore,
                ),
              },
            };
            return recalculateSectionQuestionsMaxPoints(
              updatedSection,
              formMaxScore,
            );
          });
        }

        const withDisabled = prev.map((s) =>
          s.id === sectionId
            ? { ...s, weight: { ...DEFAULT_SECTION_WEIGHT } }
            : s,
        );

        const enabledCount = withDisabled.filter(
          (s) => s.weight?.enabled,
        ).length;
        if (enabledCount === 0) return withDisabled;

        const equalWeights = distributeWeightsEqually(enabledCount);
        let idx = 0;

        return withDisabled.map((s) => {
          if (!s.weight?.enabled) return s;
          const newPercentage = equalWeights[idx++];
          const updatedSection = {
            ...s,
            weight: {
              ...omitObject(s.weight, "manuallySetAt"),
              percentage: newPercentage,
              maxPoints: calculateSectionMaxPoints(newPercentage, formMaxScore),
            },
          };
          return recalculateSectionQuestionsMaxPoints(
            updatedSection,
            formMaxScore,
          );
        });
      });
    },
    [update, formMaxScore],
  );

  const clearSectionManualLock = useCallback(
    (sectionId: string) => {
      update((prev) =>
        prev.map((s) =>
          s.id === sectionId && s.weight
            ? { ...s, weight: omitObject(s.weight, "manuallySetAt") }
            : s,
        ),
      );
    },
    [update],
  );

  const distributeSectionQuestionsEqually = useCallback(
    (sectionId: string) => {
      update((prev) =>
        prev.map((s) =>
          s.id === sectionId
            ? distributeSectionQuestionWeights(s, formMaxScore)
            : s,
        ),
      );
    },
    [update, formMaxScore],
  );

  // ===== Questões =====

  const setQuestionWeight = useCallback(
    (sectionId: string, questionId: string, percentage: number) => {
      update((prev) =>
        prev.map((section) => {
          if (section.id !== sectionId || !section.weight?.enabled)
            return section;

          const sectionPercentage = section.weight.percentage;
          const questions = section.content.filter(isFormQuestion);

          const weightItems: WeightItem[] = questions.map((q) => ({
            id: q.id,
            percentage: q.weight?.percentage ?? 0,
            enabled: q.weight?.enabled ?? false,
            manuallySetAt: q.weight?.manuallySetAt,
          }));

          const normalized = normalizeWeightsAfterChange(
            weightItems,
            questionId,
            percentage,
          );

          const updatedContent = section.content.map((item) => {
            if (!isFormQuestion(item)) return item;
            const n = normalized.find((w) => w.id === item.id);
            if (!n || !item.weight?.enabled) return item;

            const maxPoints = calculateQuestionMaxPoints(
              n.percentage,
              sectionPercentage,
              formMaxScore,
            );
            const scoringType = getQuestionScoringType(item.questionType);

            const withPercentage: FormQuestion = {
              ...item,
              weight: {
                ...omitObject(item.weight, "manuallySetAt"),
                enabled: true,
                percentage: n.percentage,
                scoringType,
                ...(n.manuallySetAt !== undefined
                  ? { manuallySetAt: n.manuallySetAt }
                  : {}),
              },
            };
            return applyQuestionMaxPoints(withPercentage, maxPoints);
          });

          const fixed = fixRoundingErrors(
            updatedContent
              .filter(isFormQuestion)
              .map((q) => ({
                id: q.id,
                percentage: q.weight?.percentage ?? 0,
                enabled: q.weight?.enabled ?? false,
              })),
          );

          const finalContent = updatedContent.map((item) => {
            if (!isFormQuestion(item)) return item;
            const f = fixed.find((w) => w.id === item.id);
            if (!f || !item.weight?.enabled) return item;

            const withPercentage: FormQuestion = {
              ...item,
              weight: { ...item.weight, percentage: f.percentage },
            };
            const maxPoints = calculateQuestionMaxPoints(
              f.percentage,
              sectionPercentage,
              formMaxScore,
            );
            return applyQuestionMaxPoints(withPercentage, maxPoints);
          });

          return { ...section, content: finalContent };
        }),
      );
    },
    [update, formMaxScore],
  );

  const toggleQuestionWeight = useCallback(
    (sectionId: string, questionId: string, enabled: boolean) => {
      update((prev) =>
        prev.map((section) => {
          if (section.id !== sectionId) return section;
          const sectionPercentage = section.weight?.percentage ?? 0;

          if (enabled) {
            const question = section.content.find(
              (c) => c.id === questionId && isFormQuestion(c),
            ) as FormQuestion | undefined;
            if (!question) return section;

            const questions = section.content.filter(isFormQuestion);
            const enabledCount = questions.filter(
              (q) => q.weight?.enabled,
            ).length;
            const defaultPercentage = 100 / (enabledCount + 1);
            const scoringType = getQuestionScoringType(question.questionType);

            const withNewWeight = section.content.map((item) => {
              if (item.id !== questionId || !isFormQuestion(item)) return item;
              const withPercentage: FormQuestion = {
                ...item,
                weight: {
                  maxPoints: item.weight?.maxPoints ?? 0,
                  ...item.weight,
                  enabled: true,
                  percentage: defaultPercentage,
                  scoringType,
                },
              };
              return applyQuestionMaxPoints(
                withPercentage,
                calculateQuestionMaxPoints(
                  defaultPercentage,
                  sectionPercentage,
                  formMaxScore,
                ),
              );
            });

            const enabledQuestionsCount = withNewWeight.filter(
              (item) => isFormQuestion(item) && item.weight?.enabled,
            ).length;
            const equalWeights = distributeWeightsEqually(
              enabledQuestionsCount,
            );
            let idx = 0;

            const finalContent = withNewWeight.map((item) => {
              if (!isFormQuestion(item) || !item.weight?.enabled) return item;
              const newPercentage = equalWeights[idx++];
              const withPercentage: FormQuestion = {
                ...item,
                weight: {
                  ...omitObject(item.weight, "manuallySetAt"),
                  percentage: newPercentage,
                },
              };
              return applyQuestionMaxPoints(
                withPercentage,
                calculateQuestionMaxPoints(
                  newPercentage,
                  sectionPercentage,
                  formMaxScore,
                ),
              );
            });

            // Se é manual e não tem rubrica, gera uma padrão — mesmo
            // comportamento de `enableQuestionWeight` no store real.
            const finalQuestion = finalContent.find(
              (c) => c.id === questionId && isFormQuestion(c),
            ) as FormQuestion | undefined;

            const contentWithRubric =
              scoringType === "manual" &&
              finalQuestion &&
              !finalQuestion.rubric?.enabled &&
              finalQuestion.weight?.maxPoints
                ? finalContent.map((item) =>
                    item.id === questionId && isFormQuestion(item)
                      ? {
                          ...item,
                          rubric: generateDefaultRubric(
                            item.weight!.maxPoints,
                          ),
                        }
                      : item,
                  )
                : finalContent;

            return { ...section, content: contentWithRubric };
          }

          const withDisabled = section.content.map((item) =>
            item.id === questionId && isFormQuestion(item)
              ? { ...item, weight: { ...DEFAULT_QUESTION_WEIGHT } }
              : item,
          );

          const enabledCount = withDisabled.filter(
            (item) => isFormQuestion(item) && item.weight?.enabled,
          ).length;
          if (enabledCount === 0)
            return { ...section, content: withDisabled };

          const equalWeights = distributeWeightsEqually(enabledCount);
          let idx = 0;

          const finalContent = withDisabled.map((item) => {
            if (!isFormQuestion(item) || !item.weight?.enabled) return item;
            const newPercentage = equalWeights[idx++];
            const withPercentage: FormQuestion = {
              ...item,
              weight: {
                ...omitObject(item.weight, "manuallySetAt"),
                percentage: newPercentage,
              },
            };
            return applyQuestionMaxPoints(
              withPercentage,
              calculateQuestionMaxPoints(
                newPercentage,
                sectionPercentage,
                formMaxScore,
              ),
            );
          });

          return { ...section, content: finalContent };
        }),
      );
    },
    [update, formMaxScore],
  );

  const clearQuestionManualLock = useCallback(
    (sectionId: string, questionId: string) => {
      update((prev) =>
        prev.map((section) => {
          if (section.id !== sectionId) return section;
          return {
            ...section,
            content: section.content.map((item) =>
              item.id === questionId && isFormQuestion(item) && item.weight
                ? { ...item, weight: omitObject(item.weight, "manuallySetAt") }
                : item,
            ),
          };
        }),
      );
    },
    [update],
  );

  const reset = useCallback(() => {
    setDraftSections(sections);
  }, [sections]);

  return {
    draftSections,
    hasChanges,
    setSectionWeight,
    toggleSectionWeight,
    clearSectionManualLock,
    distributeSectionQuestionsEqually,
    setQuestionWeight,
    toggleQuestionWeight,
    clearQuestionManualLock,
    reset,
  };
}
