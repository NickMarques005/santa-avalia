import { Z_INDEX } from "@/shared/styles/utils/z-index";

// z-index base que overlays (dropdowns, popovers, balloons) devem usar quando
// não estão dentro de nenhum layer especial (FloatingPanel/Modal)
export const DEFAULT_OVERLAY_Z_INDEX = Z_INDEX.dropdown;

export interface OverlayLayerContextValue {
  zIndex: number;
}

export interface OverlayLayerProviderProps {
  zIndex: number;
  children: React.ReactNode;
}
