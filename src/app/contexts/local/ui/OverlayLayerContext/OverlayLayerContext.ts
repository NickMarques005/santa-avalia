import { createContext } from "react";
import { DEFAULT_OVERLAY_Z_INDEX, OverlayLayerContextValue } from "./types";

export const OverlayLayerContext = createContext<OverlayLayerContextValue>({
  zIndex: DEFAULT_OVERLAY_Z_INDEX,
});
