import React, { useCallback, useMemo } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { ScreenSidePanelContext } from "./ScreenSidePanelContext";
import {
  ScreenSidePanelContextValue,
  ScreenSidePanelProviderProps,
} from "./types";
import { SIDE_PANEL_SPRING } from "./constants";

// Fica em volta de uma página Screen*-composta que quer poder reservar
// espaço (padding-right) pra um painel lateral em modo "push" renderizado em
// qualquer lugar da árvore abaixo (ver useScreenSidePanelSlot).
export const ScreenSidePanelProvider: React.FC<
  ScreenSidePanelProviderProps
> = ({ topOffset, children }) => {
  const widthMotion = useMotionValue(0);
  const widthSpring = useSpring(widthMotion, SIDE_PANEL_SPRING);

  const setActiveWidth = useCallback(
    (px: number) => widthMotion.set(px),
    [widthMotion],
  );

  const value = useMemo<ScreenSidePanelContextValue>(
    () => ({ widthSpring, setActiveWidth, topOffset }),
    [widthSpring, setActiveWidth, topOffset],
  );

  return (
    <ScreenSidePanelContext.Provider value={value}>
      {children}
    </ScreenSidePanelContext.Provider>
  );
};

ScreenSidePanelProvider.displayName = "ScreenSidePanelProvider";
