import { useContext } from "react";
import { DesktopContentScrollContext } from "./DesktopContentScrollContext";

export const useDesktopContentScroll = () => {
  const context = useContext(DesktopContentScrollContext);
  if (!context) {
    throw new Error("useDesktopContentScroll deve ser usado dentro de DesktopContentScrollProvider");
  }
  return context;
};
