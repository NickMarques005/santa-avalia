import { SectionControl } from "@/shared/types/ui/control.types";

export interface ControlValue {
  // Toggle
  checked?: boolean;
  gradient?: string;

  // Checkbox
  checkboxColor?: string;

  // Number
  value?: number;
  onBlur?: () => void;

  // Stats
  stats?: Array<{
    id: string;
    label: string;
    value: string;
    showWarning?: boolean;
  }>;

  // Validation
  errors?: string[];
  warnings?: string[];
}

export interface BaseControlRendererProps {
  control: SectionControl;
  value?: ControlValue;
  onChange?: (value: ControlValue) => void;
  onAction?: (actionKey: string) => void;
  className?: string;
}