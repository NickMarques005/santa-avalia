import { InputFontSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";

export type SearchDynamicExtraProps = {
  variant?: InputVariant;
  inputSize?: InputFontSize;
  className?: string;
  showClear?: boolean;
  clearButtonAriaLabel?: string;
};

export type SearchDynanimcInputFieldProps = SearchInputFieldProps & SearchDynamicExtraProps;