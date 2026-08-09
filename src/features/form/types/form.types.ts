//form.types.ts
import { CompactCollaborator } from "../../user/types/user.types";
import { FormThemeColor } from "./form-theme.types";
import { FormContent } from "./form-content.types";
import { FormSettings } from "./form-settings.types";
import { FormScoringConfig, SectionWeight } from "./form-scoring.types";

// Status do formulário
export type FormStatus = "draft" | "published" | "archived";

// Tipo do formulário
export type FormType = "single" | "event";

// Usuário do formulário (alias para melhor semântica)
export type FormUser = CompactCollaborator;

// Header do formulário
export interface FormHeader {
  title: string;
  description?: string;
  bannerUrl?: string;
  imageReferenceUrl?: string;
}

// Tipo de ação após completar a seção
export type SectionEndAction = "continue" | "submit";

// Seção do formulário
export interface FormSection {
  id: string;
  title?: string;
  description?: string;

  content: FormContent[];

  order: number;

  // Configuração de peso da seção
  weight?: SectionWeight;

  settings?: {
    shuffleQuestions?: boolean;
    showProgress?: boolean;
  };

  // Define o que acontece após preencher esta seção
  endAction?: SectionEndAction; // Padrão: "continue"
}

// Estrutura base do formulário (usada para templates e forms)
export interface FormStructure {
  title: string;
  description?: string;
  header?: FormHeader;
  settings?: FormSettings;
  scoring?: FormScoringConfig;
  theme?: {
    color?: FormThemeColor;
  };
  formSnapshotUrl?: string;
  sections: FormSection[];
  collaborators?: FormUser[]; // usuários colaboradores que estão trabalhando (no momento) no formulário
  createdBy?: FormUser;
  updatedBy?: FormUser;
}

// Formulário completo (persisted)
export interface Form extends FormStructure {
  id: string;
  type: FormType;
  eventId?: string;
  projectId?: string;
  isPublished: boolean;
  publishedBy?: FormUser;
  createdAt: string;
  updatedAt?: string;
  status: FormStatus;
}

// Template de formulário
export interface FormTemplate extends FormStructure {
  id: string;
  templateAddedBy?: FormUser;
  createdAt?: string;
  updatedAt?: string;
}

// Obtém todo o conteúdo de uma seção ordenado
export function getSectionContent(section: FormSection): FormContent[] {
  return [...section.content].sort((a, b) => a.order - b.order);
}

// Determina se seção é a última a ser preenchida
export function isFinalSection(section: FormSection): boolean {
  return section.endAction === "submit";
}

// Obtém ação padrão baseada na posição
export function getDefaultEndAction(
  sectionIndex: number,
  totalSections: number
): SectionEndAction {
  return sectionIndex === totalSections - 1 ? "submit" : "continue";
}