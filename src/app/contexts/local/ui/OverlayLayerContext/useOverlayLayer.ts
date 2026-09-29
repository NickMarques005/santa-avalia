import { useContext } from "react";
import { OverlayLayerContext } from "./OverlayLayerContext";

export const useOverlayLayer = () => {
  const context = useContext(OverlayLayerContext);
  if (!context) {
    throw new Error("useOverlayLayer deve ser usado dentro de OverlayLayerProvider");
  }
  return context;
};
