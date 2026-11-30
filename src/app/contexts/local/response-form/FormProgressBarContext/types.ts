import { FormSection } from "@/shared/types/form/form.types";

export interface FormProgressBarContextValue {
  isEnabled: boolean;
  totalSections: number;
}

export interface FormProgressBarProviderProps {
  sections: FormSection[];
  isEnabled: boolean;
  children: React.ReactNode;
}
