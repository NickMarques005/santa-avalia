import type React from "react";
import { ViewToggleOption } from "@/shared/types/controls/view.types";

export interface ToggleGroupProps<T extends string | number | boolean> {
  options: ViewToggleOption<T>[];
  value?: T;
  onChange: (value: T) => void;
  buttonStyle?: React.CSSProperties;
  containerClassName?: string;
  toggleClassName?: string;
  variant?: "default" | "square" | "circle";
}
