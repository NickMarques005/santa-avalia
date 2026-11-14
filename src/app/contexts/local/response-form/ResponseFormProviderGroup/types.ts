import { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import { FormSettings } from "@/features/form/types/form-settings.types";
import {
  FormResponses,
  FormScoringData,
  ResponseFormFeatures,
} from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";
import { ReactNode } from "react";

export interface ResponseFormProviderGroupProps {
  // Dados estruturais do formulário
  sections: FormSection[];          // Seções do formulário
  features: ResponseFormFeatures;   // Funcionalidades do formulário
  formSettings: FormSettings;       // Configurações do formulário
  scoringConfig: FormScoringConfig; // Configurações de pontuação
  formId: string | null;            // identificador do formulário
  isPreview?: boolean;              // Verificação se é preview

  // Dados iniciais de respostas e pontuações (ex: restaurar rascunho)
  initialResponses?: FormResponses;
  initialScoringData?: FormScoringData;
  initialGeneralComment?: string;   // Comentário geral já gravado (avaliação reaberta)

  // Auto-save — implementação fornecida externamente por contexto (preview vs real)
  onAutoSave: (responses: FormResponses) => Promise<void>;
  autoSaveDebounceMs?: number;

  // Callbacks de lifecycle — side effects externos ao grupo de providers
  clearAutoSave?: () => void; // limpa rascunho salvo (usado no cleaning e submit)
  markAsSaved?: () => void;   // marca como salvo após submit
  /** Envio real substituível (avaliador externo pelo magic link); ausente = PATCH /evaluations/:id/submit. */
  onSubmit?: import("@/shared/hooks/app-form/useAppFormSubmission").SubmitResponseFormHandler;

  // Seed para shuffle determinístico — resolvida externamente
  shuffleSeed?: string;

  // Callback disparado quando as respostas mudam (logging, sync externo)
  onResponseChange?: (responses: FormResponses) => void;

  children: ReactNode;
}