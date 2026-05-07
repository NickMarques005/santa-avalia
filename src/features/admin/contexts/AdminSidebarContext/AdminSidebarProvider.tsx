import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AdminSidebarContext } from "./AdminSidebarContext";

interface AdminSidebarProviderProps {
  children: ReactNode;
}

export const AdminSidebarProvider = ({ children }: AdminSidebarProviderProps) => {
  const adminLocation = useLocation();

  return (
    <AdminSidebarContext.Provider value={{ adminLocation }}>
      {children}
    </AdminSidebarContext.Provider>
  );
};

export default AdminSidebarProvider;