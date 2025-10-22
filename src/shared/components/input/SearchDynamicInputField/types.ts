import { InputSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";

export type SearchDynamicExtraProps = {
  variant?: InputVariant;
  inputSize?: InputSize;
  className?: string;
  showClear?: boolean;
  clearButtonAriaLabel?: string;
};

export type SearchDynanimcInputFieldProps = SearchInputFieldProps & SearchDynamicExtraProps;