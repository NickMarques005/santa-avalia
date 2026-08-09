import { FormSection } from "@/features/form/types/form.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { DragActiveItem } from "../../types/builder-drag.types";

export interface FormBuilderDndProviderProps {
  sections: FormSection[];
  onReorder: (newSections: FormSection[]) => void;
  children: React.ReactNode;
  theme?: FormThemeColor;
}

export interface FormBuilderDndContextValue {
  activeItem: DragActiveItem | null;
  overId: string | null;
  dropOverlayHeight: number | null;
  isDraggingAnySection: boolean;
}