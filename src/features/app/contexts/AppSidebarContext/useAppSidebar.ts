import { useContext } from "react";
import { AppSidebarContext } from "./AppSidebarContext";

export const useAppSidebar = () => {
  const context = useContext(AppSidebarContext);
  if (!context) {
    throw new Error("useAppSidebar deve ser usado dentro de AppSidebarProvider");
  }
  return context;
};

export default useAppSidebar;