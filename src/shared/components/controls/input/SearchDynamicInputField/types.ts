import { InputFontSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";

export type SearchDynamicExtraProps = {
  variant?: InputVariant;
  inputSize?: InputFontSize;
  className?: string;
  showClear?: boolean;
  clearButtonAriaLabel?: string;
  /** Conteúdo à direita quando o campo está vazio (ex.: dica de atalho). */
  endAdornment?: React.ReactNode;
};

export type SearchDynanimcInputFieldProps = SearchInputFieldProps & SearchDynamicExtraProps;