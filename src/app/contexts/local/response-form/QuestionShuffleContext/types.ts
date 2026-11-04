import { FormSection } from "@/features/form/types/form.types";

export interface QuestionShuffleContextValue {
  isEnabled: boolean;
  shuffledSections: FormSection[];
  seed: string;
}

export interface QuestionShuffleProviderProps {
  sections: FormSection[];
  // Formulário completo (com as perguntas hoje ocultas) — define quais perguntas têm lógica condicional. Padrão: `sections`.
  logicSections?: FormSection[];
  isEnabled: boolean;
  seed?: string;
  children: React.ReactNode;
}