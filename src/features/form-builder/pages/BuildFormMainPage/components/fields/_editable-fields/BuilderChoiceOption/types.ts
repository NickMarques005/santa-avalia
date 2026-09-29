import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { ReactNode } from "react";

// Tipo do ícone de leading da opção: rádio, checkbox, número, ou nenhum
export type ChoiceLeadingType = "radio" | "checkbox" | "number" | "none";
// Tipo da opção: choice (padrão), grid-row, ou grid-col
export type ChoiceOptionType = "choice" | "grid-row" | "grid-col";

export interface BuilderChoiceOptionProps {
  id: string;
  label: string;
  index?: number;
  leadingType?: ChoiceLeadingType;
  isEditing: boolean;
  disabled?: boolean;
  controlSize?: number;
  onStartEdit?: () => void;
  onSaveEdit?: (newLabel: string) => void;
  onCancelEdit?: () => void;
  onRemove?: () => void;
  imageUrl?: string;
  imageUploading?: boolean;
  onImageSelect?: (file: File) => void;
  onImageRemove?: () => void;
  customActions?: ReactNode;
  showImageButton?: boolean;
  showRemoveButton?: boolean;
  removeDisabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
  questionId?: string;
  optionType?: ChoiceOptionType;
}