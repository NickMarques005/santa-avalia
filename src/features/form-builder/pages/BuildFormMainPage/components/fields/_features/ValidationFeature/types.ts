import { TextValidationConfig } from "@/shared/types/form/form-question-config.types";

export interface ValidationFeatureProps {
  validation?: TextValidationConfig;
  onValidationChange: (validation: TextValidationConfig) => void;
  themeColor?: string;
  className?: string;
}