import { FormSection } from "@/shared/types/features/form/form.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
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