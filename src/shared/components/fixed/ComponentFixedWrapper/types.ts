import { UIPosition } from "@/shared/types/ui/placement.types";
import { FixedSpacingDefinitions } from "@/shared/types/ui/size.types";

export interface ComponentFixedWrapperProps {
    children: React.ReactNode;
    position?: UIPosition;
    spacing?: FixedSpacingDefinitions
    zIndex?: number;
    className?: string;
    style?: React.CSSProperties;
}