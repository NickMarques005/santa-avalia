import { FormSection } from "@/shared/types/features/form/form.types";
import { BuilderCanvasRef, DragActiveItem, DragActiveToolboxItem, OverData } from "../../types/builder-drag.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderDndProviderProps {
    sections: FormSection[];
    children: React.ReactNode;
    theme?: FormThemeColor;
    onDropField: (fieldType: string, targetSectionId?: string, targetItemId?: string) => void;
}

export interface BuilderDndContextValue {
    activeItem: DragActiveItem | null;
    activeToolboxItem: DragActiveToolboxItem | null;
    overId: string | null;
    overData: OverData | null;
    dropOverlayHeight: number | null;
    isDraggingAnySection: boolean;
    isDraggingFromToolbox: boolean;
    isDraggingContent: boolean;
    canvasRef: BuilderCanvasRef | null;
  setCanvasRef: (ref: BuilderCanvasRef) => void;
}