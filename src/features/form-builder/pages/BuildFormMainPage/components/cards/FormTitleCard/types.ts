import { FormThemeColor } from "@/shared/types/form/form-theme.types";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

export interface FormTitleCardProps {
  title?: string;
  description?: string;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  theme?: FormThemeColor;
  bannerUrl?: string;
  imageReferenceUrl?: string;
  // Presença: quem está editando o título/descrição agora, e o aviso de foco deste usuário
  editors?: CollaborationEntry<string, string>[];
  onTitleFocusChange?: (isFocused: boolean) => void;
  onDescriptionFocusChange?: (isFocused: boolean) => void;
}