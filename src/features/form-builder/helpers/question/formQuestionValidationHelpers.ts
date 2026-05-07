import { TextValidationConfig } from "@/shared/types/features/form/form-question-config.types";
import { isValidUrl } from "@/shared/utils/validation/urlValidation";
import {
  testRegexPattern,
  matchesFullPattern,
} from "@/shared/utils/validation/regexValidation";
import {
  containsText,
  notContainsText,
  hasMinimumLength,
  hasMaximumLength,
  trimText,
  isEmptyOrWhitespace,
} from "@/shared/utils/validation/textValidation";

export interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
}

// Valida um valor de texto baseado na configuração de validação da questão
export const validateQuestionTextValue = (
  value: string,
  validation: TextValidationConfig
): ValidationResult => {
  // Ignora validação para valores vazios (use isRequired na questão)
  if (isEmptyOrWhitespace(value)) {
    return { isValid: true };
  }

  const trimmedValue = trimText(value);

  // validação de texto
  if (validation.category === "text") {
    const { textOperator, textValue } = validation;

    if (!textOperator) {
      return { isValid: true };
    }

    switch (textOperator) {
      case "contains":
        if (!textValue) {
          return { isValid: true };
        }
        if (!containsText(trimmedValue, textValue)) {
          return {
            isValid: false,
            errorMessage:
              validation.message || `O texto deve conter "${textValue}"`,
          };
        }
        break;

      case "not_contains":
        if (!textValue) {
          return { isValid: true };
        }
        if (!notContainsText(trimmedValue, textValue)) {
          return {
            isValid: false,
            errorMessage:
              validation.message || `O texto não deve conter "${textValue}"`,
          };
        }
        break;

      case "is_url":
        if (!isValidUrl(trimmedValue)) {
          return {
            isValid: false,
            errorMessage:
              validation.message ||
              "O texto deve ser uma URL válida (ex: https://exemplo.com)",
          };
        }
        break;
    }
  }

  // validação de comprimento
  if (validation.category === "length") {
    const { lengthOperator, lengthValue } = validation;

    if (!lengthOperator || lengthValue === undefined) {
      return { isValid: true };
    }

    switch (lengthOperator) {
      case "min_chars":
        if (!hasMinimumLength(trimmedValue, lengthValue)) {
          return {
            isValid: false,
            errorMessage:
              validation.message ||
              `O texto deve ter no mínimo ${lengthValue} caractere${
                lengthValue > 1 ? "s" : ""
              }`,
          };
        }
        break;

      case "max_chars":
        if (!hasMaximumLength(trimmedValue, lengthValue)) {
          return {
            isValid: false,
            errorMessage:
              validation.message ||
              `O texto deve ter no máximo ${lengthValue} caractere${
                lengthValue > 1 ? "s" : ""
              }`,
          };
        }
        break;
    }
  }

  // validação de regex
  if (validation.category === "regex") {
    const { regexOperator, regexPattern } = validation;

    if (!regexOperator || !regexPattern) {
      return { isValid: true };
    }

    try {
      switch (regexOperator) {
        case "contains":
          if (!testRegexPattern(trimmedValue, regexPattern)) {
            return {
              isValid: false,
              errorMessage:
                validation.message || "O texto não contém o padrão esperado",
            };
          }
          break;

        case "not_contains":
          if (testRegexPattern(trimmedValue, regexPattern)) {
            return {
              isValid: false,
              errorMessage:
                validation.message || "O texto contém um padrão não permitido",
            };
          }
          break;

        case "matches":
          if (!matchesFullPattern(trimmedValue, regexPattern)) {
            return {
              isValid: false,
              errorMessage:
                validation.message ||
                "O texto não corresponde ao padrão esperado",
            };
          }
          break;

        case "not_matches":
          if (matchesFullPattern(trimmedValue, regexPattern)) {
            return {
              isValid: false,
              errorMessage:
                validation.message || "O texto não deve corresponder ao padrão",
            };
          }
          break;
      }
    } catch (error) {
      console.error("Erro na validação regex:", error);
      return {
        isValid: false,
        errorMessage: "Erro na validação: expressão regular inválida",
      };
    }
  }

  return { isValid: true };
};

// Gera uma mensagem de dica de validação para exibir ao usuário
export const getValidationHint = (
  validation?: TextValidationConfig
): string => {
  if (!validation) {
    return "";
  }

  switch (validation.category) {
    case "text":
      if (validation.textOperator === "contains" && validation.textValue) {
        return `Deve conter: "${validation.textValue}"`;
      }
      if (validation.textOperator === "not_contains" && validation.textValue) {
        return `Não deve conter: "${validation.textValue}"`;
      }
      if (validation.textOperator === "is_url") {
        return "Deve ser uma URL válida (https://...)";
      }
      break;

    case "length":
      if (
        validation.lengthOperator === "min_chars" &&
        validation.lengthValue !== undefined
      ) {
        return `Mínimo de ${validation.lengthValue} caractere${
          validation.lengthValue > 1 ? "s" : ""
        }`;
      }
      if (
        validation.lengthOperator === "max_chars" &&
        validation.lengthValue !== undefined
      ) {
        return `Máximo de ${validation.lengthValue} caractere${
          validation.lengthValue > 1 ? "s" : ""
        }`;
      }
      break;

    case "regex":
      if (validation.regexOperator === "matches" && validation.regexPattern) {
        return `Formato: ${validation.regexPattern}`;
      }
      if (
        validation.regexOperator === "not_matches" &&
        validation.regexPattern
      ) {
        return `Não deve seguir: ${validation.regexPattern}`;
      }
      if (validation.regexOperator === "contains" && validation.regexPattern) {
        return `Deve conter padrão: ${validation.regexPattern}`;
      }
      if (
        validation.regexOperator === "not_contains" &&
        validation.regexPattern
      ) {
        return `Não deve conter padrão: ${validation.regexPattern}`;
      }
      break;
  }

  return "";
};