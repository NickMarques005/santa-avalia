// FormResponseRenderer/types.ts
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { FormHeader, FormSection } from "@/shared/types/features/form/form.types";
import {
  FormResponses,
  QuestionNumberingConfig,
  QuestionNavigationConfig,
  SectionNavigationConfig,
  QuestionResponseValue,
  FormScoringData,
  QuestionScoringData,
} from "@/shared/types/features/form/form.response.types";
import { RefObject } from "react";
import { FormScoreResult, QuestionScoreResult } from "@/shared/types/features/form/form-scoring-response.types";

export interface FormResponseRendererProps {
  header?: FormHeader;
  sections: FormSection[];
  responses?: FormResponses;
  onResponseChange?: (questionId: string, value: QuestionResponseValue) => void;
  onSubmit: () => void;
  onClear: () => void;
  themeColor?: FormThemeColor;
  readOnly?: boolean;
  className?: string;
  pageContentRef?: RefObject<HTMLDivElement | null>;

  // Success state
  isSubmitSuccess?: boolean;
  onResetSuccess?: () => void;
  onExitForm?: () => void;

  // Features
  questionNumbering?: QuestionNumberingConfig;
  showProgressBar?: boolean;
  // Navegação dos itens do formulário (ATENÇÃO: utilizado apenas um por vez)
  questionNavigation?: QuestionNavigationConfig;  // Ou é navegação de questões
  sectionNavigation?: SectionNavigationConfig;    // Ou é navegação de seções

  // Scoring
  scoringEnabled?: boolean;
  showWeightsToEvaluator?: boolean;
  getQuestionScore?: (questionId: string) => QuestionScoreResult | null;
  scoringData?: FormScoringData;
  onScoringChange?: (questionId: string, data: QuestionScoringData | null) => void;
  scoreResult?: FormScoreResult | null; // Resultado final de pontuação calculado externamente

  onSeeResultsClick?: () => void;

  // Validação e erros
  showValidation?: boolean;
  validationErrors?: string[];  // Lista plana de erros
  validationErrorMap?: Record<string, string>;  // Mapeamento de mensagem de erro específica por questão
}