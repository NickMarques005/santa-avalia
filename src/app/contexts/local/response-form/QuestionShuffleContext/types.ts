import { FormSection } from "@/features/form/types/form.types";

export interface QuestionShuffleContextValue {
  isEnabled: boolean;
  shuffledSections: FormSection[];
  seed: string;
}

export interface QuestionShuffleProviderProps {
  sections: FormSection[];
  isEnabled: boolean;
  seed?: string;
  children: React.ReactNode;
}