export type HighlightedSearchInputVariant = "glass" | "solid" | "outlined";
export type HighlightedSearchInputSize = "md" | "lg" | "xl";

export interface HighlightedSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  buttonLabel?: string;
  variant?: HighlightedSearchInputVariant;
  inputSize?: HighlightedSearchInputSize;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
  buttonType?: "submit" | "button";
}