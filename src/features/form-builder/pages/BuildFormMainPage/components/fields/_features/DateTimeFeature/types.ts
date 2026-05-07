export interface DateTimeFeatureProps {
  includeYear?: boolean;
  includeTime?: boolean;
  onIncludeYearChange?: (value: boolean) => void;
  onIncludeTimeChange?: (value: boolean) => void;
  theme?: string;
  className?: string;
}