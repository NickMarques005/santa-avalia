import { FormScoringConfig } from "@/features/form/types/form-scoring.types";

// Estado de UI para o editor de rubricas
export interface RubricEditorState {
  sectionId: string;
  questionId: string;
}

export interface ChoiceWeightsEditorState {
  isOpen: boolean;
  sectionId: string | null;
  questionId: string | null;
}

export interface GridWeightsEditorState {
  isOpen: boolean;
  sectionId: string | null;
  questionId: string | null;
}

/**
 * Valor do contexto de scoring do Form Builder
 */
export interface BuilderScoringContextValue {
  // Scoring
  isEnabled: boolean;
  config: FormScoringConfig;
  enableScoring: (maxScore: number) => void;
  disableScoring: () => void;
  updateConfig: (updates: Partial<FormScoringConfig>) => void;
  setScoringMaxScore: (maxScore: number) => void;
  toggleAutoDistribute: () => void;

  // Section Weights
  setSectionWeight: (sectionId: string, percentage: number) => void;
  enableSectionWeight: (sectionId: string) => void;
  disableSectionWeight: (sectionId: string) => void;
  distributeWeightsEqually: () => void;
  normalizeSectionWeights: () => void;

  // Question Weights
  setQuestionWeight: (
    sectionId: string,
    questionId: string,
    percentage: number,
  ) => void;
  enableQuestionWeight: (sectionId: string, questionId: string) => void;
  disableQuestionWeight: (sectionId: string, questionId: string) => void;
  distributeSectionQuestionWeightsEqually: (sectionId: string) => void;

  // Rubric Editor
  openRubricEditor: (sectionId: string, questionId: string) => void;
  closeRubricEditor: () => void;
  enableQuestionRubric: (sectionId: string, questionId: string) => void;
  disableQuestionRubric: (sectionId: string, questionId: string) => void;
  rubricEditorOpen: boolean;
  editingRubric: RubricEditorState | null;

  // Choice Weights Editor
  openChoiceWeightsEditor: (sectionId: string, questionId: string) => void;
  closeChoiceWeightsEditor: () => void;
  choiceWeightsEditorState: ChoiceWeightsEditorState;

  // Grid Weights Editor
  openGridWeightsEditor: (sectionId: string, questionId: string) => void;
  closeGridWeightsEditor: () => void;
  gridWeightsEditorState: GridWeightsEditorState;

  // Scoring Management Panel
  scoringManagementPanelOpen: boolean;
  openScoringManagementPanel: () => void;
  closeScoringManagementPanel: () => void;

  // Weights Overview Panel (visão linear de todos os pesos do form)
  weightsOverviewPanelOpen: boolean;
  openWeightsOverviewPanel: () => void;
  closeWeightsOverviewPanel: () => void;

  calculateFormTotalPoints: () => number;
  validateScoring: () => {
    isValid: boolean;
    errors: string[];
    warnings: string[];
  };
}

/**
 * Props do provider de scoring
 */
export interface BuilderScoringProviderProps {
  children: React.ReactNode;
}
