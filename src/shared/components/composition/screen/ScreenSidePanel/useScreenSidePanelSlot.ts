import { useContext, useEffect } from "react";
import { ScreenSidePanelContext } from "./ScreenSidePanelContext";

// Publica a largura reservada pro modo "push" no ScreenSidePanelProvider mais
// próximo, se houver — NÃO lança fora do provider (diferente de
// useScreenSidePanel): um RetractableSidebar em modo push pode
// legitimamente renderizar fora de uma página que optou por reservar
// espaço; nesse caso simplesmente não reflow nada.
export function useScreenSidePanelSlot(active: boolean, widthPx: number) {
  const context = useContext(ScreenSidePanelContext);

  useEffect(() => {
    if (!context) return;
    context.setActiveWidth(active ? widthPx : 0);
    // some enquanto ainda ativo (ex: unmount abrupto) não deve deixar
    // padding sobrando
    return () => context.setActiveWidth(0);
  }, [context, active, widthPx]);
}

export default useScreenSidePanelSlot;
