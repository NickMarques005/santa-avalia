import { FormType } from "@/shared/types/features/form/form.types";

export interface FormLogoContainerProps {
  formType: FormType;
  formImage?: string;
  projectImage?: string;
  projectName?: string;
}