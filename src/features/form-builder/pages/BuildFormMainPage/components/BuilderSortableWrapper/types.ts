import { FormThemeColor } from "@/features/form-builder/types/builder-system-themes.types";
import { DragAxis } from "@/shared/types/ui/drag.types";

export interface BuilderSortableWrapperProps {
    id: string;
    children: React.ReactNode;
    theme: FormThemeColor;
    isSection?: boolean;
    showDropIndicator?: boolean;
    axis?: DragAxis;
}