import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AppSidebarContext } from "./AppSidebarContext";

interface AppSidebarProviderProps {
  children: ReactNode;
}

export const AppSidebarProvider = ({ children }: AppSidebarProviderProps) => {
  const appLocation = useLocation();

  return (
    <AppSidebarContext.Provider value={{ appLocation }}>
      {children}
    </AppSidebarContext.Provider>
  );
};

export default AppSidebarProvider;