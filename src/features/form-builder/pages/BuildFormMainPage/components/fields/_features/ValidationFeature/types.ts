import { ValidationConfig } from "@/shared/types/features/form/form-question-config.types";

export interface ValidationFeatureProps {
  validation?: ValidationConfig;
  onValidationChange: (validation: ValidationConfig) => void;
  themeColor?: string;
  className?: string;
}