import { ViewToggleOption } from "@/shared/types/controls/view.types";

export interface ChoiceButtonListProps<T extends string | number | boolean> {
  options: ViewToggleOption<T>[];
  value?: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}
