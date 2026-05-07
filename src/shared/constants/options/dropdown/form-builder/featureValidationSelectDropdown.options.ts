import { TextValidationCategory, TextValidationOperator, LengthValidationOperator, RegexValidationOperator } from "@/shared/types/features/form/form-question-config.types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

// Opções de categoria de validação
import { LuCode, LuRuler, LuText } from "react-icons/lu";
export const textValidationCategoryOptions: SelectDropdownOption<TextValidationCategory>[] = [{
  label: "Texto",
  value: "text",
  icon: LuText
}, {
  label: "Comprimento",
  value: "length",
  icon: LuRuler
}, {
  label: "Expressão Regular",
  value: "regex",
  icon: LuCode
}];

// Opções de operador para validação de texto
export const textValidationOperatorOptions: SelectDropdownOption<TextValidationOperator>[] = [{
  label: "Contém",
  value: "contains"
}, {
  label: "Não contém",
  value: "not_contains"
}, {
  label: "É uma URL",
  value: "is_url"
}];

// Opções de operador para validação de comprimento
export const lengthValidationOperatorOptions: SelectDropdownOption<LengthValidationOperator>[] = [{
  label: "Número mínimo de caracteres",
  value: "min_chars"
}, {
  label: "Número máximo de caracteres",
  value: "max_chars"
}];

// Opções de operador para validação de regex
export const regexValidationOperatorOptions: SelectDropdownOption<RegexValidationOperator>[] = [{
  label: "Contém",
  value: "contains"
}, {
  label: "Não contém",
  value: "not_contains"
}, {
  label: "Corresponde",
  value: "matches"
}, {
  label: "Não corresponde",
  value: "not_matches"
}];