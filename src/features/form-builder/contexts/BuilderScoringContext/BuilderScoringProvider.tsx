// contexts/BuilderScoringContext/BuilderScoringProvider.tsx
import React, { useState, useCallback, useMemo } from "react";
import { BuilderScoringContext } from "./BuilderScoringContext";
import {
  BuilderScoringProviderProps,
  RubricEditorState,
  ChoiceWeightsEditorState,
  GridWeightsEditorState,
} from "./types";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import {
  getMaxScoreFromSettings,
  getScoringModeFromSettings,
  isScoringEnabled,
} from "@/shared/lib/scoring/sync";
import { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import { useBuilderScoringSync } from "../../hooks/scoring/useBuilderScoringSync";

export const BuilderScoringProvider: React.FC<BuilderScoringProviderProps> = ({
  children,
}) => {
  // Hook de sincronização automática - observa mudanças em maxScore
  useBuilderScoringSync();

  const [rubricEditorOpen, setRubricEditorOpen] = useState(false);
  const [editingRubric, setEditingRubric] = useState<RubricEditorState | null>(
    null
  );
  const [scoringManagementPanelOpen, setScoringManagementPanelOpen] =
    useState(false);
  const [weightsOverviewPanelOpen, setWeightsOverviewPanelOpen] =
    useState(false);

  // Estados dos editores de pesos
  const [choiceWeightsEditorState, setChoiceWeightsEditorState] =
    useState<ChoiceWeightsEditorState>({
      isOpen: false,
      sectionId: null,
      questionId: null,
    });

  const [gridWeightsEditorState, setGridWeightsEditorState] =
    useState<GridWeightsEditorState>({
      isOpen: false,
      sectionId: null,
      questionId: null,
    });

  // Sincronização Externa com Form Settings
  const formSettings = useFormBuilderStore((state) => state.settings.settings);
  const updateFormSetting = useFormBuilderStore(
    (state) => state.updateSetting
  );

  // Derivar dados de scoring de formSettings (fonte única de verdade)
  const scoringMode = getScoringModeFromSettings(formSettings);
  const maxScore = getMaxScoreFromSettings(formSettings);
  const isEnabled = isScoringEnabled(scoringMode);

  // Config interna (scale, autoDistribute)
  const scoringConfig = useFormBuilderStore((state) => state.scoring.config);

  // Config completa sincronizada
  const config: FormScoringConfig = useMemo(
    () => ({
      enabled: isEnabled,
      maxScore,
      scoringMode,
      ...scoringConfig,
      scale: { min: 0, max: maxScore },
    }),
    [isEnabled, maxScore, scoringMode, scoringConfig]
  );

  // Actions sincronizadas
  const updateScoringConfig = useFormBuilderStore(
    (state) => state.updateScoringConfig
  );

  const enableScoring = useCallback(
    (newMaxScore: number) => {
      updateFormSetting("evaluation.scoringMode", "enabled");
      // Com pontuação a nota é calculada: a nota manual deixa de existir (não deixa valor órfão nas settings).
      updateFormSetting("evaluation.requireManualFinalGrade", false);
      updateFormSetting("evaluation.maxScore", newMaxScore);
      // useScoringSync vai pegar a mudança e recalcular automaticamente
    },
    [updateFormSetting]
  );

  const disableScoring = useCallback(() => {
    updateFormSetting("evaluation.scoringMode", "none");
  }, [updateFormSetting]);

  const setScoringMaxScore = useCallback(
    (newMaxScore: number) => {
      updateFormSetting("evaluation.maxScore", newMaxScore);
      // useScoringSync vai pegar a mudança e recalcular automaticamente
    },
    [updateFormSetting]
  );

  // Actions de config interno
  const toggleAutoDistribute = useFormBuilderStore(
    (state) => state.toggleAutoDistribute
  );
  const updateConfig = useCallback(
    (updates: Partial<typeof scoringConfig>) => {
      updateScoringConfig(updates);
    },
    [updateScoringConfig]
  );

  // Actions de seções
  const setSectionWeight = useFormBuilderStore(
    (state) => state.setSectionWeight
  );
  const enableSectionWeight = useFormBuilderStore(
    (state) => state.enableSectionWeight
  );
  const disableSectionWeight = useFormBuilderStore(
    (state) => state.disableSectionWeight
  );
  const distributeWeightsEquallyBetweenSections = useFormBuilderStore(
    (state) => state.distributeWeightsEquallyBetweenSections
  );
  const normalizeSectionWeights = useFormBuilderStore(
    (state) => state.normalizeSectionWeights
  );

  // Actions de questões
  const setQuestionWeight = useFormBuilderStore(
    (state) => state.setQuestionWeight
  );
  const enableQuestionWeight = useFormBuilderStore(
    (state) => state.enableQuestionWeight
  );
  const disableQuestionWeight = useFormBuilderStore(
    (state) => state.disableQuestionWeight
  );
  const distributeSectionQuestionWeightsEqually = useFormBuilderStore(
    (state) => state.distributeSectionQuestionWeightsEqually
  );

  // Actions de rubricas
  const enableQuestionRubric = useFormBuilderStore(
    (state) => state.enableQuestionRubric
  );
  const disableQuestionRubric = useFormBuilderStore(
    (state) => state.disableQuestionRubric
  );

  // Helpers
  const calculateFormTotalPoints = useFormBuilderStore(
    (state) => state.calculateFormTotalPoints
  );
  const validateScoring = useFormBuilderStore((state) => state.validateScoring);

  // Rubric Editor
  const openRubricEditor = useCallback(
    (sectionId: string, questionId: string) => {
      setEditingRubric({ sectionId, questionId });
      setRubricEditorOpen(true);
    },
    []
  );

  const closeRubricEditor = useCallback(() => {
    setRubricEditorOpen(false);
    setEditingRubric(null);
  }, []);

  // Choice Weights Editor
  const openChoiceWeightsEditor = useCallback(
    (sectionId: string, questionId: string) => {
      setChoiceWeightsEditorState({ isOpen: true, sectionId, questionId });
    },
    []
  );

  const closeChoiceWeightsEditor = useCallback(() => {
    setChoiceWeightsEditorState({
      isOpen: false,
      sectionId: null,
      questionId: null,
    });
  }, []);

  // Grid Weights Editor
  const openGridWeightsEditor = useCallback(
    (sectionId: string, questionId: string) => {
      setGridWeightsEditorState({ isOpen: true, sectionId, questionId });
    },
    []
  );

  const closeGridWeightsEditor = useCallback(() => {
    setGridWeightsEditorState({
      isOpen: false,
      sectionId: null,
      questionId: null,
    });
  }, []);

  // Scoring Management Panel
  const openScoringManagementPanel = useCallback(() => {
    setScoringManagementPanelOpen(true);
  }, []);

  const closeScoringManagementPanel = useCallback(() => {
    setScoringManagementPanelOpen(false);
  }, []);

  // Weights Overview Panel
  const openWeightsOverviewPanel = useCallback(() => {
    setWeightsOverviewPanelOpen(true);
  }, []);

  const closeWeightsOverviewPanel = useCallback(() => {
    setWeightsOverviewPanelOpen(false);
  }, []);

  const distributeWeightsEqually = useCallback(() => {
    distributeWeightsEquallyBetweenSections();
  }, [distributeWeightsEquallyBetweenSections]);

  const contextValue = useMemo(
    () => ({
      // Estado sincronizado
      isEnabled,
      config,

      // Actions globais
      enableScoring,
      disableScoring,
      updateConfig,
      setScoringMaxScore,
      toggleAutoDistribute,

      // Seções
      setSectionWeight,
      enableSectionWeight,
      disableSectionWeight,
      distributeWeightsEqually,
      normalizeSectionWeights,

      // Questões
      setQuestionWeight,
      enableQuestionWeight,
      disableQuestionWeight,
      distributeSectionQuestionWeightsEqually,

      // Rubricas
      openRubricEditor,
      closeRubricEditor,
      enableQuestionRubric,
      disableQuestionRubric,
      rubricEditorOpen,
      editingRubric,

      // Choice Weights Editor
      openChoiceWeightsEditor,
      closeChoiceWeightsEditor,
      choiceWeightsEditorState,

      // Grid Weights Editor
      openGridWeightsEditor,
      closeGridWeightsEditor,
      gridWeightsEditorState,

      // Scoring Management Panel
      scoringManagementPanelOpen,
      openScoringManagementPanel,
      closeScoringManagementPanel,

      // Weights Overview Panel
      weightsOverviewPanelOpen,
      openWeightsOverviewPanel,
      closeWeightsOverviewPanel,

      // Helpers
      calculateFormTotalPoints,
      validateScoring,
    }),
    [
      isEnabled,
      config,
      enableScoring,
      disableScoring,
      updateConfig,
      setScoringMaxScore,
      toggleAutoDistribute,
      setSectionWeight,
      enableSectionWeight,
      disableSectionWeight,
      distributeWeightsEqually,
      normalizeSectionWeights,
      setQuestionWeight,
      enableQuestionWeight,
      disableQuestionWeight,
      distributeSectionQuestionWeightsEqually,
      openRubricEditor,
      closeRubricEditor,
      enableQuestionRubric,
      disableQuestionRubric,
      rubricEditorOpen,
      editingRubric,
      openChoiceWeightsEditor,
      closeChoiceWeightsEditor,
      choiceWeightsEditorState,
      openGridWeightsEditor,
      closeGridWeightsEditor,
      gridWeightsEditorState,
      scoringManagementPanelOpen,
      openScoringManagementPanel,
      closeScoringManagementPanel,
      weightsOverviewPanelOpen,
      openWeightsOverviewPanel,
      closeWeightsOverviewPanel,
      calculateFormTotalPoints,
      validateScoring,
    ]
  );

  return (
    <BuilderScoringContext.Provider value={contextValue}>
      {children}
    </BuilderScoringContext.Provider>
  );
};

BuilderScoringProvider.displayName = "BuilderScoringProvider";