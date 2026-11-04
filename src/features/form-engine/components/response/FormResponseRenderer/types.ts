// FormResponseRenderer/types.ts
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { FormHeader, FormSection } from "@/features/form/types/form.types";
import {
  FormResponses,
  QuestionNumberingConfig,
  QuestionNavigationConfig,
  SectionNavigationConfig,
  QuestionResponseValue,
  FormScoringData,
  QuestionScoringData,
} from "@/features/form/types/form.response.types";
import { RefObject } from "react";
import { FormScoreResult, QuestionScoreResult } from "@/features/form/types/form-scoring-response.types";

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
  // Textos da tela de sucesso (default = formulário/prévia); a avaliação real sobrescreve.
  successTitle?: string;
  successDescription?: string;
  exitFormLabel?: string;

  // Features
  questionNumbering?: QuestionNumberingConfig;
  showProgressBar?: boolean;
  // false esconde o "Enviar" da última página (a tela envia por outro caminho); `submitHint` ocupa o lugar dele.
  showSubmitButton?: boolean;
  submitHint?: string;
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