import { FormSection } from "@/features/form/types/form.types";

export interface FormProgressBarContextValue {
  isEnabled: boolean;
  totalSections: number;
}

export interface FormProgressBarProviderProps {
  sections: FormSection[];
  isEnabled: boolean;
  children: React.ReactNode;
}
