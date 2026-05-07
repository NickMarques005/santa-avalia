export interface BaseValidationResult {
  isValid: boolean;
  errors: string[];
}

export type BaseValidationFunction = () => Promise<BaseValidationResult>;