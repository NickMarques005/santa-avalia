// features/form-builder/store/slices/scoring.slice.ts

import type { StateCreator } from "zustand";
import type { FormBuilderStore, ScoringActions, ScoringSlice } from "../types";
import {
  FormScoringConfig,
  QuestionRubric,
  RubricLevel,
  DEFAULT_FORM_SCORING_CONFIG,
  DEFAULT_SECTION_WEIGHT,
  DEFAULT_QUESTION_WEIGHT,
  GridWeightConfig,
  WeightItem,
} from "@/features/form/types/form-scoring.types";
import {
  calculateQuestionMaxPoints,
  calculateSectionMaxPoints,
  recalculateAllWeights,
} from "@/shared/lib/scoring/calculations";
import { validateFormScoring } from "@/shared/lib/scoring/validation";
import { withEffectiveScoring } from "@/shared/lib/scoring/sync";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import type { FormQuestion } from "@/features/form/types/form-content.types";
import {
  distributeEnabledSectionWeights,
  distributeSectionQuestionWeights,
  recalculateSectionQuestionsMaxPoints,
  normalizeWeights,
  distributeWeightsEqually as distributeWeightsEquallyArray,
} from "@/shared/lib/scoring/distribution";
import {
  normalizeWeightsAfterChange,
  fixRoundingErrors,
} from "@/shared/lib/scoring/normalization";
import { generateDefaultRubric } from "@/shared/lib/scoring/rubrics";
import { applyQuestionMaxPoints } from "@/shared/lib/scoring/rescale";
import { recordHistory } from "../middlewares/history.middleware";
import { syncSectionsWeightUpdatedToYDoc } from "../middlewares/yjsSync.middleware";
import { getFormSettingsMaxScore } from "../helpers/form-query.helpers";
import { getQuestionScoringType } from "@/shared/lib/scoring/compability";
import {
  questionHasChoiceWeights,
  questionHasGridWeights,
} from "@/features/form/types/form-question-config.types";
import { omitObject } from "@/shared/utils/object/omit";

const initialState: ScoringSlice = {
  config: { ...DEFAULT_FORM_SCORING_CONFIG },
};

export const createScoringSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { scoring: ScoringSlice } & ScoringActions
> = (set, get) => ({
  // Estado Inicial
  scoring: {
    config: { ...DEFAULT_FORM_SCORING_CONFIG },
  },

  updateScoringConfig: function (updates: Partial<FormScoringConfig>) {
    set((state) => ({
      ...state,
      config: {
        ...state.scoring.config,
        ...updates,
      },
    }));

    recordHistory(get(), "updateScoringConfig", [updates], undefined);
  },

  toggleAutoDistribute: function () {
    const newValue = !get().scoring.config.autoDistribute;

    set((state) => ({
      ...state,
      config: {
        ...state.scoring.config,
        autoDistribute: newValue,
      },
    }));

    if (newValue) {
      get().distributeWeightsEquallyBetweenSections();
    }

    recordHistory(get(), "toggleAutoDistribute", [], undefined);
  },

  // ========== SEÇÕES COM NORMALIZAÇÃO AUTOMÁTICA ==========

  setSectionWeight: function (sectionId: string, percentage: number) {
    const sections = get().sections.sections;
    const section = sections.find((s) => s.id === sectionId);
    
    if (!section || !section.weight?.enabled) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);

    // 1. Normaliza pesos entre seções
    const sectionsAsWeightItems: WeightItem[] = sections.map((s) => ({
      id: s.id,
      percentage: s.weight?.percentage ?? 0,
      enabled: s.weight?.enabled ?? false,
      manuallySetAt: s.weight?.manuallySetAt,
    }));

    const normalizedWeights = normalizeWeightsAfterChange(
      sectionsAsWeightItems,
      sectionId,
      percentage
    );

    // 2. Aplica pesos normalizados (percentage + trava manual)
    const updatedSections = sections.map((s) => {
      const normalized = normalizedWeights.find((w) => w.id === s.id);
      if (!normalized || !s.weight?.enabled) return s;

      const newPercentage = normalized.percentage;
      const maxPoints = calculateSectionMaxPoints(newPercentage, formMaxScore);

      const updatedSection = {
        ...s,
        weight: {
          ...omitObject(s.weight, "manuallySetAt"),
          percentage: newPercentage,
          maxPoints,
          ...(normalized.manuallySetAt !== undefined
            ? { manuallySetAt: normalized.manuallySetAt }
            : {}),
        },
      };

      // Recalcula maxPoints das questões dessa seção, preservando seus percentuais
      return recalculateSectionQuestionsMaxPoints(updatedSection, formMaxScore);
    });

    // 3. Fix rounding errors
    const fixed = fixRoundingErrors(
      updatedSections.map((s) => ({
        id: s.id,
        percentage: s.weight?.percentage ?? 0,
        enabled: s.weight?.enabled ?? false,
      }))
    );

    const finalSections = updatedSections.map((s) => {
      const fixedWeight = fixed.find((w) => w.id === s.id);
      if (!fixedWeight || !s.weight?.enabled) return s;

      const finalSection = {
        ...s,
        weight: {
          ...s.weight,
          percentage: fixedWeight.percentage,
          maxPoints: calculateSectionMaxPoints(fixedWeight.percentage, formMaxScore),
        },
      };

      return recalculateSectionQuestionsMaxPoints(finalSection, formMaxScore);
    });

    get().setSections(finalSections);
    syncSectionsWeightUpdatedToYDoc(get(), finalSections.map((s) => s.id));

    recordHistory(get(), "setSectionWeight", [sectionId, percentage], undefined);
  },

  enableSectionWeight: function (sectionId: string) {
    const sections = get().sections.sections;
    const section = sections.find((s) => s.id === sectionId);
    
    if (!section) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);

    const enabledCount = sections.filter((s) => s.weight?.enabled).length;
    const defaultPercentage = 100 / (enabledCount + 1);

    // Habilita peso na seção
    const withNewWeight = sections.map((s) =>
      s.id === sectionId
        ? {
            ...s,
            weight: {
              enabled: true,
              percentage: defaultPercentage,
              maxPoints: calculateSectionMaxPoints(defaultPercentage, formMaxScore),
            },
          }
        : s
    );

    // Distribui igualmente entre todas
    const sectionsAsWeightItems: WeightItem[] = withNewWeight.map((s) => ({
      id: s.id,
      percentage: s.weight?.percentage ?? 0,
      enabled: s.weight?.enabled ?? false,
    }));

    const equalWeights = distributeWeightsEquallyArray(sectionsAsWeightItems.filter(w => w.enabled).length);
    let weightIndex = 0;

    const finalSections = withNewWeight.map((s) => {
      if (!s.weight?.enabled) return s;

      const newPercentage = equalWeights[weightIndex++];
      const updatedSection = {
        ...s,
        weight: {
          ...omitObject(s.weight, "manuallySetAt"),
          percentage: newPercentage,
          maxPoints: calculateSectionMaxPoints(newPercentage, formMaxScore),
        },
      };

      return recalculateSectionQuestionsMaxPoints(updatedSection, formMaxScore);
    });

    get().setSections(finalSections);
    syncSectionsWeightUpdatedToYDoc(get(), finalSections.map((s) => s.id));

    recordHistory(get(), "enableSectionWeight", [sectionId], undefined);
  },

  disableSectionWeight: function (sectionId: string) {
    const sections = get().sections.sections;
    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);

    // Desabilita peso na seção alvo
    const withDisabled = sections.map((s) =>
      s.id === sectionId
        ? {
            ...s,
            weight: { ...DEFAULT_SECTION_WEIGHT },
          }
        : s
    );

    // Redistribui igualmente entre restantes
    const sectionsAsWeightItems: WeightItem[] = withDisabled.map((s) => ({
      id: s.id,
      percentage: s.weight?.percentage ?? 0,
      enabled: s.weight?.enabled ?? false,
    }));

    const enabledCount = sectionsAsWeightItems.filter(w => w.enabled).length;
    if (enabledCount === 0) {
      get().setSections(withDisabled);
      syncSectionsWeightUpdatedToYDoc(get(), withDisabled.map((s) => s.id));
      recordHistory(get(), "disableSectionWeight", [sectionId], undefined);
      return;
    }

    const equalWeights = distributeWeightsEquallyArray(enabledCount);
    let weightIndex = 0;

    const finalSections = withDisabled.map((s) => {
      if (!s.weight?.enabled) return s;

      const newPercentage = equalWeights[weightIndex++];
      const updatedSection = {
        ...s,
        weight: {
          ...omitObject(s.weight, "manuallySetAt"),
          percentage: newPercentage,
          maxPoints: calculateSectionMaxPoints(newPercentage, formMaxScore),
        },
      };

      return recalculateSectionQuestionsMaxPoints(updatedSection, formMaxScore);
    });

    get().setSections(finalSections);
    syncSectionsWeightUpdatedToYDoc(get(), finalSections.map((s) => s.id));

    recordHistory(get(), "disableSectionWeight", [sectionId], undefined);
  },

  distributeWeightsEquallyBetweenSections: function () {
    const sections = get().sections.sections;
    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);

    const updated = distributeEnabledSectionWeights(sections);
    const recalculated = recalculateAllWeights(updated, formMaxScore);

    get().setSections(recalculated);
    syncSectionsWeightUpdatedToYDoc(get(), recalculated.map((s) => s.id));

    recordHistory(get(), "distributeWeightsEquallyBetweenSections", [], undefined);
  },

  normalizeSectionWeights: function () {
    const sections = get().sections.sections;
    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);
    const enabledSections = sections.filter((s) => s.weight?.enabled);

    if (enabledSections.length === 0) return;

    const currentPercentages = enabledSections.map(
      (s) => s.weight?.percentage || 0,
    );
    const normalized = normalizeWeights(currentPercentages);

    let normalizedIndex = 0;
    const updatedSections = sections.map((section) => {
      if (!section.weight?.enabled) return section;

      const newPercentage = normalized[normalizedIndex++];
      return {
        ...section,
        weight: {
          ...omitObject(section.weight, "manuallySetAt"),
          percentage: newPercentage,
          maxPoints: calculateSectionMaxPoints(newPercentage, formMaxScore),
        },
      };
    });

    const recalculated = recalculateAllWeights(updatedSections, formMaxScore);
    get().setSections(recalculated);
    syncSectionsWeightUpdatedToYDoc(get(), recalculated.map((s) => s.id));

    recordHistory(get(), "normalizeSectionWeights", [], undefined);
  },

  // ========== QUESTÕES COM NORMALIZAÇÃO AUTOMÁTICA ==========

  setQuestionWeight: function (
    sectionId: string,
    questionId: string,
    percentage: number,
  ) {
    const section = get().getSectionById(sectionId);
    if (!section || !section.weight?.enabled) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);
    const sectionPercentage = section.weight.percentage;

    const questions = section.content.filter(isFormQuestion);

    // 1. Normaliza pesos entre questões
    const questionsAsWeightItems: WeightItem[] = questions.map((q) => ({
      id: q.id,
      percentage: q.weight?.percentage ?? 0,
      enabled: q.weight?.enabled ?? false,
      manuallySetAt: q.weight?.manuallySetAt,
    }));

    const normalizedWeights = normalizeWeightsAfterChange(
      questionsAsWeightItems,
      questionId,
      percentage
    );

    // 2. Aplica pesos normalizados (percentage + trava manual)
    const updatedContent = section.content.map((item) => {
      if (!isFormQuestion(item)) return item;

      const normalized = normalizedWeights.find((w) => w.id === item.id);
      if (!normalized || !item.weight?.enabled) return item;

      const newPercentage = normalized.percentage;
      const maxPoints = calculateQuestionMaxPoints(
        newPercentage,
        sectionPercentage,
        formMaxScore
      );

      const scoringType = getQuestionScoringType(item.questionType);

      const withPercentage: FormQuestion = {
        ...item,
        weight: {
          ...omitObject(item.weight, "manuallySetAt"),
          enabled: true,
          percentage: newPercentage,
          scoringType,
          ...(normalized.manuallySetAt !== undefined
            ? { manuallySetAt: normalized.manuallySetAt }
            : {}),
        },
      };

      return applyQuestionMaxPoints(withPercentage, maxPoints);
    });

    // 3. Fix rounding errors
    const fixed = fixRoundingErrors(
      updatedContent
        .filter(isFormQuestion)
        .map((q) => ({
          id: q.id,
          percentage: q.weight?.percentage ?? 0,
          enabled: q.weight?.enabled ?? false,
        }))
    );

    const finalContent = updatedContent.map((item) => {
      if (!isFormQuestion(item)) return item;

      const fixedWeight = fixed.find((w) => w.id === item.id);
      if (!fixedWeight || !item.weight?.enabled) return item;

      const withPercentage: FormQuestion = {
        ...item,
        weight: {
          ...item.weight,
          percentage: fixedWeight.percentage,
        },
      };

      const maxPoints = calculateQuestionMaxPoints(
        fixedWeight.percentage,
        sectionPercentage,
        formMaxScore
      );

      return applyQuestionMaxPoints(withPercentage, maxPoints);
    });

    get().updateSection(sectionId, { content: finalContent });

    recordHistory(get(), "setQuestionWeight", [sectionId, questionId, percentage], undefined);
  },

  enableQuestionWeight: function (sectionId: string, questionId: string) {
    const section = get().getSectionById(sectionId);
    if (!section || !section.weight?.enabled) return;

    const question = section.content.find(
      (c) => c.id === questionId && isFormQuestion(c)
    ) as FormQuestion | undefined;

    if (!question) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);
    const sectionPercentage = section.weight.percentage;

    const questions = section.content.filter(isFormQuestion);
    const enabledCount = questions.filter((q) => q.weight?.enabled).length;
    const defaultPercentage = 100 / (enabledCount + 1);

    const scoringType = getQuestionScoringType(question.questionType);

    // Habilita peso na questão
    const withNewWeight = section.content.map((item) => {
      if (item.id !== questionId || !isFormQuestion(item)) return item;

      const baseWeight = item.weight
        ? omitObject(item.weight, "manuallySetAt")
        : {};

      const withPercentage: FormQuestion = {
        ...item,
        weight: {
          maxPoints: item.weight?.maxPoints ?? 0,
          ...baseWeight,
          enabled: true,
          percentage: defaultPercentage,
          scoringType,
        },
      };

      return applyQuestionMaxPoints(
        withPercentage,
        calculateQuestionMaxPoints(defaultPercentage, sectionPercentage, formMaxScore),
      );
    });

    // Distribui igualmente
    const questionsAsWeightItems: WeightItem[] = withNewWeight
      .filter(isFormQuestion)
      .map((q) => ({
        id: q.id,
        percentage: q.weight?.percentage ?? 0,
        enabled: q.weight?.enabled ?? false,
      }));

    const enabledQuestionsCount = questionsAsWeightItems.filter(w => w.enabled).length;
    const equalWeights = distributeWeightsEquallyArray(enabledQuestionsCount);
    let weightIndex = 0;

    const finalContent = withNewWeight.map((item) => {
      if (!isFormQuestion(item) || !item.weight?.enabled) return item;

      const newPercentage = equalWeights[weightIndex++];
      const withPercentage: FormQuestion = {
        ...item,
        weight: {
          ...omitObject(item.weight, "manuallySetAt"),
          percentage: newPercentage,
        },
      };

      return applyQuestionMaxPoints(
        withPercentage,
        calculateQuestionMaxPoints(newPercentage, sectionPercentage, formMaxScore),
      );
    });

    get().updateSection(sectionId, { content: finalContent });

    // Se é manual e não tem rubrica, gera uma padrão
    if (scoringType === "manual" && !question.rubric?.enabled) {
      const weight = finalContent.find(
        (c) => c.id === questionId && isFormQuestion(c)
      ) as FormQuestion | undefined;
      if (weight?.weight?.maxPoints) {
        const rubric = generateDefaultRubric(weight.weight.maxPoints);
        get().updateQuestion(sectionId, questionId, { rubric });
      }
    }

    recordHistory(get(), "enableQuestionWeight", [sectionId, questionId], undefined);
  },

  disableQuestionWeight: function (sectionId: string, questionId: string) {
    const section = get().getSectionById(sectionId);
    if (!section) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);
    const sectionPercentage = section.weight?.percentage ?? 0;

    // Desabilita peso na questão alvo
    const withDisabled = section.content.map((item) =>
      item.id === questionId && isFormQuestion(item)
        ? {
            ...item,
            weight: { ...DEFAULT_QUESTION_WEIGHT },
          }
        : item,
    );

    // Redistribui entre restantes
    const questionsAsWeightItems: WeightItem[] = withDisabled
      .filter(isFormQuestion)
      .map((q) => ({
        id: q.id,
        percentage: q.weight?.percentage ?? 0,
        enabled: q.weight?.enabled ?? false,
      }));

    const enabledCount = questionsAsWeightItems.filter(w => w.enabled).length;
    if (enabledCount === 0) {
      get().updateSection(sectionId, { content: withDisabled });
      recordHistory(get(), "disableQuestionWeight", [sectionId, questionId], undefined);
      return;
    }

    const equalWeights = distributeWeightsEquallyArray(enabledCount);
    let weightIndex = 0;

    const finalContent = withDisabled.map((item) => {
      if (!isFormQuestion(item) || !item.weight?.enabled) return item;

      const newPercentage = equalWeights[weightIndex++];
      const withPercentage: FormQuestion = {
        ...item,
        weight: {
          ...omitObject(item.weight, "manuallySetAt"),
          percentage: newPercentage,
        },
      };

      return applyQuestionMaxPoints(
        withPercentage,
        calculateQuestionMaxPoints(newPercentage, sectionPercentage, formMaxScore),
      );
    });

    get().updateSection(sectionId, { content: finalContent });

    recordHistory(get(), "disableQuestionWeight", [sectionId, questionId], undefined);
  },

  distributeSectionQuestionWeightsEqually: function (sectionId: string) {
    const section = get().getSectionById(sectionId);
    if (!section) return;

    const formSettings = get().settings.settings;
    const formMaxScore = getFormSettingsMaxScore(formSettings);

    const recalculated = distributeSectionQuestionWeights(section, formMaxScore);
    get().updateSection(sectionId, recalculated);

    recordHistory(get(), "distributeSectionQuestionWeightsEqually", [sectionId], undefined);
  },

  // ========== RUBRICAS ==========

  enableQuestionRubric: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    const maxPoints = question.weight?.maxPoints || 0;
    const rubric = generateDefaultRubric(maxPoints);

    get().updateQuestion(sectionId, questionId, { rubric });

    recordHistory(get(), "enableQuestionRubric", [sectionId, questionId], undefined);
  },

  disableQuestionRubric: function (sectionId: string, questionId: string) {
    get().updateQuestion(sectionId, questionId, {
      rubric: {
        enabled: false,
        levels: [],
        requireJustification: false,
      },
    });

    recordHistory(get(), "disableQuestionRubric", [sectionId, questionId], undefined);
  },

  updateQuestionRubric: function (
    sectionId: string,
    questionId: string,
    rubric: Partial<QuestionRubric>,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    const currentRubric = question.rubric || {
      enabled: false,
      levels: [],
      requireJustification: false,
    };

    const updated: QuestionRubric = {
      ...currentRubric,
      ...rubric,
      levels:
        rubric.levels !== undefined ? rubric.levels : currentRubric.levels,
    };

    get().updateQuestion(sectionId, questionId, { rubric: updated });

    recordHistory(get(), "updateQuestionRubric", [sectionId, questionId, rubric], undefined);
  },

  addRubricLevel: function (
    sectionId: string,
    questionId: string,
    level: Omit<RubricLevel, "id" | "order">,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question) || !question.rubric) return;

    const newLevel: RubricLevel = {
      ...level,
      id: `level-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      order: question.rubric.levels.length,
    };

    const updated: QuestionRubric = {
      ...question.rubric,
      levels: [...question.rubric.levels, newLevel],
    };

    get().updateQuestion(sectionId, questionId, { rubric: updated });

    recordHistory(get(), "addRubricLevel", [sectionId, questionId, level], undefined);
  },

  updateRubricLevel: function (
    sectionId: string,
    questionId: string,
    levelId: string,
    updates: Partial<RubricLevel>,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question) || !question.rubric) return;

    const updatedLevels = question.rubric.levels.map((level) =>
      level.id === levelId ? { ...level, ...updates } : level,
    );

    const updated: QuestionRubric = {
      ...question.rubric,
      levels: updatedLevels,
    };

    get().updateQuestion(sectionId, questionId, { rubric: updated });

    recordHistory(get(), "updateRubricLevel", [sectionId, questionId, levelId, updates], undefined);
  },

  removeRubricLevel: function (
    sectionId: string,
    questionId: string,
    levelId: string,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question) || !question.rubric) return;

    const filteredLevels = question.rubric.levels
      .filter((level) => level.id !== levelId)
      .map((level, index) => ({ ...level, order: index }));

    const updated: QuestionRubric = {
      ...question.rubric,
      levels: filteredLevels,
    };

    get().updateQuestion(sectionId, questionId, { rubric: updated });

    recordHistory(get(), "removeRubricLevel", [sectionId, questionId, levelId], undefined);
  },

  reorderRubricLevels: function (
    sectionId: string,
    questionId: string,
    levelIds: string[],
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question) || !question.rubric) return;

    const reordered = levelIds
      .map((id) => question.rubric!.levels.find((level) => level.id === id))
      .filter((level): level is RubricLevel => level !== undefined)
      .map((level, index) => ({ ...level, order: index }));

    const updated: QuestionRubric = {
      ...question.rubric,
      levels: reordered,
    };

    get().updateQuestion(sectionId, questionId, { rubric: updated });

    recordHistory(get(), "reorderRubricLevels", [sectionId, questionId, levelIds], undefined);
  },

  // ========== GETTERS ==========

  getScoringConfig: () => {
    return get().scoring.config;
  },

  getSectionWeight: (sectionId: string) => {
    const section = get().getSectionById(sectionId);
    return section?.weight;
  },

  getQuestionWeight: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return undefined;
    return question.weight;
  },

  getQuestionRubric: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return undefined;
    return question.rubric;
  },

  calculateFormTotalPoints: () => {
    const sections = get().sections.sections;

    let total = 0;
    sections.forEach((section) => {
      if (section.weight?.enabled) {
        total += section.weight.maxPoints;
      }
    });

    return total;
  },

  validateScoring: () => {
    const state = get();
    const formData = state.formData;
    if (!formData) {
      return {
        isValid: false,
        errors: ["Formulário não carregado"],
        warnings: [],
      };
    }

    const effectiveForm = withEffectiveScoring(
      formData,
      state.settings.settings,
      state.scoring.config,
    );

    return validateFormScoring(effectiveForm);
  },

  // ========== CHOICE OPTION WEIGHTS ==========

  setOptionWeight: function (
    sectionId: string,
    questionId: string,
    optionId: string,
    points: number,
    isCorrect?: boolean,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) {
      console.warn("Question não encontrado ou tipo inválido");
      return;
    }

    if (!questionHasChoiceWeights(question)) {
      console.warn(
        `Question type ${question.questionType} não suporta choice weights`,
      );
      return;
    }

    const options = question.options || [];

    const updatedOptions = options.map((opt) =>
      opt.id === optionId
        ? {
            ...opt,
            weight: {
              enabled: true,
              points: Math.max(0, points),
              ...(isCorrect !== undefined && { isCorrect }),
            },
          }
        : opt,
    );

    get().updateQuestion(sectionId, questionId, { options: updatedOptions });

    recordHistory(
      get(),
      "setOptionWeight",
      [sectionId, questionId, optionId, points, isCorrect],
      undefined,
    );
  },

  enableOptionWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasChoiceWeights(question)) {
      console.warn(
        `Question type ${question.questionType} não suporta choice weights`,
      );
      return;
    }

    const options = question.options || [];

    const updatedOptions = options.map((opt) => ({
      ...opt,
      weight: {
        enabled: true,
        points: opt.weight?.points ?? 0,
        ...(opt.weight?.isCorrect !== undefined && {
          isCorrect: opt.weight.isCorrect,
        }),
      },
    }));

    get().updateQuestion(sectionId, questionId, { options: updatedOptions });

    recordHistory(get(), "enableOptionWeights", [sectionId, questionId], undefined);
  },

  disableOptionWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasChoiceWeights(question)) return;

    const options = question.options || [];

    const updatedOptions = options.map((opt) => omitObject(opt, "weight"));

    get().updateQuestion(sectionId, questionId, { options: updatedOptions });

    recordHistory(get(), "disableOptionWeights", [sectionId, questionId], undefined);
  },

  distributeOptionWeightsEqually: function (
    sectionId: string,
    questionId: string,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasChoiceWeights(question)) {
      console.warn("Question does not support choice weights");
      return;
    }

    const maxPoints = question.weight?.maxPoints || 0;
    const options = question.options || [];

    if (options.length === 0) {
      console.warn("Sem opções para distribuir pesos");
      return;
    }

    const pointsPerOption = maxPoints / options.length;
    const roundedPoints = Math.round(pointsPerOption * 100) / 100;

    const updatedOptions = options.map((opt) => ({
      ...opt,
      weight: {
        enabled: true,
        points: roundedPoints,
        ...(opt.weight?.isCorrect !== undefined && {
          isCorrect: opt.weight.isCorrect,
        }),
      },
    }));

    get().updateQuestion(sectionId, questionId, { options: updatedOptions });

    recordHistory(get(), "distributeOptionWeightsEqually", [sectionId, questionId], undefined);
  },

  setCorrectOption: function (
    sectionId: string,
    questionId: string,
    optionId: string,
    maxPoints: number,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasChoiceWeights(question)) {
      console.warn("Question não suporta choice weights");
      return;
    }

    const options = question.options || [];

    const updatedOptions = options.map((opt) => ({
      ...opt,
      weight: {
        enabled: true,
        points: opt.id === optionId ? maxPoints : 0,
        isCorrect: opt.id === optionId,
      },
    }));

    get().updateQuestion(sectionId, questionId, { options: updatedOptions });

    recordHistory(
      get(),
      "setCorrectOption",
      [sectionId, questionId, optionId, maxPoints],
      undefined,
    );
  },

  clearAllOptionWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasChoiceWeights(question)) return;

    const options = question.options || [];

    const updatedOptions = options.map((opt) => omitObject(opt, "weight"));

    get().updateQuestion(sectionId, questionId, {
      options: updatedOptions,
      // O peso da opção "Outro" é parte do mesmo conjunto de pesos.
      ...(question.optionsConfig?.otherWeight && {
        optionsConfig: omitObject(question.optionsConfig, "otherWeight"),
      }),
    });

    recordHistory(get(), "clearAllOptionWeights", [sectionId, questionId], undefined);
  },

  // ========== GRID WEIGHTS ==========

  setGridCellWeight: function (
    sectionId: string,
    questionId: string,
    rowId: string,
    colId: string,
    points: number,
  ) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) {
      console.warn("Question não encontrado ou tipo inválido");
      return;
    }

    if (!questionHasGridWeights(question)) {
      console.warn(
        `Question type ${question.questionType} não suporta grid weights`,
      );
      return;
    }

    const currentGridWeights = question.gridWeights || {
      enabled: false,
      weights: {},
    };

    const cellKey = `${rowId}-${colId}`;

    const updatedWeights = {
      ...currentGridWeights.weights,
      [cellKey]: Math.max(0, points),
    };

    const updatedGridWeights: GridWeightConfig = {
      enabled: true,
      weights: updatedWeights,
    };

    get().updateQuestion(sectionId, questionId, {
      gridWeights: updatedGridWeights,
    });

    recordHistory(
      get(),
      "setGridCellWeight",
      [sectionId, questionId, rowId, colId, points],
      undefined,
    );
  },

  enableGridWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasGridWeights(question)) {
      console.warn(
        `Question type ${question.questionType} não suporta grid weights`,
      );
      return;
    }

    const gridWeights: GridWeightConfig = {
      enabled: true,
      weights: question.gridWeights?.weights || {},
    };

    get().updateQuestion(sectionId, questionId, { gridWeights });

    recordHistory(get(), "enableGridWeights", [sectionId, questionId], undefined);
  },

  disableGridWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasGridWeights(question)) return;

    const gridWeights: GridWeightConfig = {
      enabled: false,
      weights: {},
    };

    get().updateQuestion(sectionId, questionId, { gridWeights });

    recordHistory(get(), "disableGridWeights", [sectionId, questionId], undefined);
  },

  clearAllGridWeights: function (sectionId: string, questionId: string) {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return;

    if (!questionHasGridWeights(question)) return;

    const gridWeights: GridWeightConfig = {
      enabled: false,
      weights: {},
    };

    get().updateQuestion(sectionId, questionId, { gridWeights });

    recordHistory(get(), "clearAllGridWeights", [sectionId, questionId], undefined);
  },

  // ========== GETTERS DE PESOS ==========

  getOptionWeights: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return undefined;

    if (!questionHasChoiceWeights(question)) return undefined;

    return question.options;
  },

  getGridWeights: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return undefined;

    if (!questionHasGridWeights(question)) return undefined;

    return question.gridWeights;
  },

  hasOptionWeightsConfigured: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return false;

    if (!questionHasChoiceWeights(question)) return false;

    const options = question.options || [];
    return options.some((opt) => opt.weight?.enabled);
  },

  hasGridWeightsConfigured: (sectionId: string, questionId: string) => {
    const question = get().getContentById(sectionId, questionId);
    if (!question || !isFormQuestion(question)) return false;

    if (!questionHasGridWeights(question)) return false;

    const gridWeights = question.gridWeights;
    return (
      gridWeights?.enabled === true &&
      Object.keys(gridWeights.weights).length > 0
    );
  },
});

export const resetScoringSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0],
) => {
  set((state) => ({
    ...state,
    scoring: initialState,
  }));
};