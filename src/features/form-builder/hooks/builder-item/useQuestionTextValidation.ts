
import { useState, useCallback, useEffect } from "react";
import { TextValidationConfig } from "@/shared/types/features/form/form-question-config.types";
import {
  validateQuestionTextValue,
  getValidationHint,
  ValidationResult,
} from "../../helpers/question/formQuestionValidationHelpers";

export interface UseQuestionTextValidationOptions {
  validation?: TextValidationConfig;
  onValidationChange?: (isValid: boolean, errorMessage?: string) => void;
  validateOnChange?: boolean; // Valida enquanto digita
  validateOnBlur?: boolean; // Valida ao sair do campo (padrão: true)
}

export interface UseQuestionTextValidationReturn {
  // Estado
  error: string | undefined;
  isTouched: boolean;
  isValid: boolean;
  validationHint: string;
  showError: boolean;

  // Métodos
  validate: (value: string) => ValidationResult;
  handleBlur: () => void;
  clearError: () => void;
  resetValidation: () => void;
}

// Gerenciamento de validação de texto em questões
export const useQuestionTextValidation = (
  options: UseQuestionTextValidationOptions = {}
): UseQuestionTextValidationReturn => {
  const {
    validation,
    onValidationChange,
    //validateOnChange = false,
    //validateOnBlur = true,
  } = options;

  const [error, setError] = useState<string | undefined>();
  const [isTouched, setIsTouched] = useState(false);
  const [isValid, setIsValid] = useState(true);

  // Gera dica de validação
  const validationHint = getValidationHint(validation);

  // Reseta validação quando a config mudar
  useEffect(() => {
    setError(undefined);
    setIsTouched(false);
    setIsValid(true);
  }, [validation]);

  // Valida um valor de texto
  const validate = useCallback(
    (value: string): ValidationResult => {
      if (!validation) {
        setError(undefined);
        setIsValid(true);
        onValidationChange?.(true);
        return { isValid: true };
      }

      const result = validateQuestionTextValue(value, validation);

      setIsValid(result.isValid);
      setError(result.errorMessage);
      onValidationChange?.(result.isValid, result.errorMessage);

      return result;
    },
    [validation, onValidationChange]
  );

  // Marca campo como touched e valida se configurado
  const handleBlur = useCallback(() => {
    setIsTouched(true);
  }, []);

  // Limpa erro de validação
  const clearError = useCallback(() => {
    setError(undefined);
    setIsValid(true);
  }, []);

  // Reseta todo o estado de validação
  const resetValidation = useCallback(() => {
    setError(undefined);
    setIsTouched(false);
    setIsValid(true);
  }, []);

  // Determina se deve mostrar erro
  const showError = isTouched && !!error;

  return {
    error,
    isTouched,
    isValid,
    validationHint,
    showError,

    validate,
    handleBlur,
    clearError,
    resetValidation,
  };
};

// Valida automaticamente quando o valor muda
export const useRealtimeValidation = (
  value: string,
  validation?: TextValidationConfig,
  onValidationChange?: (isValid: boolean) => void
) => {
  const validationHook = useQuestionTextValidation({
    validation,
    onValidationChange,
    validateOnChange: true,
  });

  // Valida automaticamente quando o valor muda
  useEffect(() => {
    if (validationHook.isTouched && validation) {
      validationHook.validate(value);
    }
  }, [value, validation, validationHook.isTouched]);

  return validationHook;
};