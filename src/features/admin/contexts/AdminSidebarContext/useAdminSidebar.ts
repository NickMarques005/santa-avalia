import { useContext } from "react";
import { AdminSidebarContext } from "./AdminSidebarContext";

export const useAdminSidebar = () => {
  const context = useContext(AdminSidebarContext);
  if (!context) {
    throw new Error("useAdminSidebar deve ser usado dentro de AdminSidebarProvider");
  }
  return context;
};

export default useAdminSidebar;