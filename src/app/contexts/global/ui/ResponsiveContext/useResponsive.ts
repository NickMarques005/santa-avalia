import { useContext } from "react";
import { ResponsiveContext } from "./ResponsiveContext";
import { ResponsiveContextValue } from "./types";

export const useResponsive = (): ResponsiveContextValue => {
  const context = useContext(ResponsiveContext);

  if (context === undefined) {
    throw new Error(
      "useResponsive deve ser dentro de ResponsiveProvider. "
    );
  }

  return context;
};
