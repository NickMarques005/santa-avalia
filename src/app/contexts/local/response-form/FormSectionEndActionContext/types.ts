import { FormSection } from "@/shared/types/features/form/form.types";

// Informações sobre onde o formulário termina
export interface FormEndInfo {
  finalSectionIndex: number;
  finalSectionId: string;
  finalSection: FormSection;
  effectiveSectionsCount: number;
  hasEarlyTermination: boolean;
}

// Props do provider
export interface FormSectionEndActionProviderProps {
  sections: FormSection[];
  children: React.ReactNode;
}

// Valor do contexto
export interface FormSectionEndActionContextValue {
  formEndInfo: FormEndInfo;
  isSectionAfterEnd: (sectionIndex: number) => boolean;
  isFinalSection: (sectionIndex: number) => boolean;
  getValidSections: () => FormSection[];
  shouldShowSubmitButton: (sectionIndex: number) => boolean;
}