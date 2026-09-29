import { OverlayLayerContext } from "./OverlayLayerContext";
import { OverlayLayerProviderProps } from "./types";

// Envolve qualquer container flutuante (Modal, Drawer, FloatingPanel) para
// que overlays dentro dele (dropdowns, popovers, balloons) herdem o z-index
// correto automaticamente, ficando acima do container em vez de atrás dele
const OverlayLayerProvider = ({
  zIndex,
  children,
}: OverlayLayerProviderProps) => (
  <OverlayLayerContext.Provider value={{ zIndex }}>
    {children}
  </OverlayLayerContext.Provider>
);

export default OverlayLayerProvider;
