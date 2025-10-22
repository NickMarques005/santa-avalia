import { useContext } from "react";
import { DesktopSidebarContext } from "./DesktopSidebarContext";

export const useDesktopSidebar = () => {
  const context = useContext(DesktopSidebarContext);
  if (!context) {
    throw new Error("useDesktopSidebar deve ser usado dentro de DesktopSidebarProvider");
  }
  return context;
};