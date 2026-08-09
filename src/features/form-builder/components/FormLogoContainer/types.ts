import { FormType } from "@/features/form/types/form.types";

export interface FormLogoContainerProps {
  formType: FormType;
  formImage?: string;
  projectImage?: string;
  projectName?: string;
}