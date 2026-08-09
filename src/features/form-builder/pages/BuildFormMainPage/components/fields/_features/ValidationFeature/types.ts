import { ValidationConfig } from "@/features/form/types/form-question-config.types";

export interface ValidationFeatureProps {
  validation?: ValidationConfig;
  onValidationChange: (validation: ValidationConfig) => void;
  themeColor?: string;
  className?: string;
}