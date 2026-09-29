import { FormThemeColor } from "@/features/form/types/form-theme.types";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";
import type {
  FormBuilderField,
  FormBuilderTargetType,
} from "@/features/form-builder/types/awareness.types";

export interface BuilderItemTitleHeaderProps {
  title?: string;
  description?: string;
  isSelected?: boolean;
  isCollapsed?: boolean;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  // Publica/limpa awareness por campo (Fase 3) — `isFocused=true` ao entrar
  // em modo de edição do campo, `false` ao sair (blur/Enter/Escape).
  onTitleFocusChange?: (isFocused: boolean) => void;
  onDescriptionFocusChange?: (isFocused: boolean) => void;
  titleEditors?: CollaborationEntry<FormBuilderTargetType, FormBuilderField>[];
  descriptionEditors?: CollaborationEntry<FormBuilderTargetType, FormBuilderField>[];
  titlePlaceholder?: string;
  descriptionPlaceholder?: string;
  className?: string;
  themeColor?: FormThemeColor;
}