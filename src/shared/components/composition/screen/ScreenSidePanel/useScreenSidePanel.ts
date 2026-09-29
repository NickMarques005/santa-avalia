import { useContext } from "react";
import { ScreenSidePanelContext } from "./ScreenSidePanelContext";

// Hook de leitura — use quando a página REALMENTE precisa do offset/slot
// (ex: um painel que vai se registrar nele). Lança fora do provider.
export function useScreenSidePanel() {
  const context = useContext(ScreenSidePanelContext);
  if (!context) {
    throw new Error(
      "useScreenSidePanel deve ser usado dentro de ScreenSidePanelProvider",
    );
  }
  return context;
}

export default useScreenSidePanel;
