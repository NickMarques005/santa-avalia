import type { IconType } from "react-icons";

export type ControlSize = "xs" | "sm" | "md" | "lg";

export type ControlType =
  | "toggle"
  | "number"
  | "checkbox"
  | "actions"
  | "stats"
  | "validation";
export interface BaseControl {
  id: string;
  controlType: ControlType;
  label?: string;
  description?: string;
  validation?: {
    min?: number;
    max?: number;
    step?: number;
    required?: boolean;
  };
}

export interface ToggleControl extends BaseControl {
  controlType: "toggle";
  settingKey: "scoring.enabled";
  label: string;
  description: string;
  useGradient: boolean;
  themeClassName?: string;
}

export interface NumberControl extends BaseControl {
  controlType: "number";
  settingKey: "scoring.maxScore";
  label: string;
  helpText: string;
  placeholder?: string;
  themeClassName?: string;
  validation: {
    min: number;
    max: number;
    step: number;
  };
}
export interface CheckboxControl extends BaseControl {
  controlType: "checkbox";
  settingKey: "scoring.autoDistribute";
  label: string;
  helpText: string;
  checkboxColor?: string;
  themeClassName?: string;
  selectedThemeClassName?: string;
}
export interface ActionsControl extends BaseControl {
  controlType: "actions";
  themeClassName?: string;
  actions: {
    id: string;
    label: string;
    icon: IconType;
    actionKey: "distributeAll" | "normalizeWeights";
  }[];
}
export interface StatsControl extends BaseControl {
  controlType: "stats";
  stats: {
    id: string;
    label: string;
    valueKey: "sectionsWithWeight" | "questionsWithWeight" | "totalPoints";
    format?: "fraction" | "decimal" | "percentage";
    showWarning?: boolean;
    warningCondition?: string; // ex: "totalPoints !== maxScore"
  }[];
}
export interface ValidationControl extends BaseControl {
  controlType: "validation";
  showErrors: boolean;
  showWarnings: boolean;
}
export type SectionControl =
  | ToggleControl
  | NumberControl
  | CheckboxControl
  | ActionsControl
  | StatsControl
  | ValidationControl;
