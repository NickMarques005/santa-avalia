import { DropdownLayerContext } from "./DropdownLayerContext";
import { DropdownLayerProviderProps } from "./types";

// Envolve qualquer container flutuante (Modal, Drawer, FloatingPanel, Popover)
// para que dropdowns dentro deles herdem o z-index correto automaticamente
const DropdownLayerProvider = ({
  zIndex,
  children,
}: DropdownLayerProviderProps) => (
  <DropdownLayerContext.Provider value={{ zIndex }}>
    {children}
  </DropdownLayerContext.Provider>
);

export default DropdownLayerProvider;
