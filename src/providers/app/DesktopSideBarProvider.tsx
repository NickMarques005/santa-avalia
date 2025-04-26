import React, { useState, createContext, useContext } from "react";
import { useLocation } from "react-router-dom";

interface DesktopSidebarContextType {
  rtl: boolean;
  collapsed: boolean;
  desktopLocation: ReturnType<typeof useLocation>;
  handleToggleSidebarCollapse: () => void;
  handleToggleSidebarRtl: () => void;
}

interface DesktopSidebarProviderProps {
  children: React.ReactNode;
}

const DesktopSidebarContext = createContext<DesktopSidebarContextType | undefined>(undefined);

export const DesktopSidebarProvider = ({ children }: DesktopSidebarProviderProps) => {
  const [rtl, setRtl] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const desktopLocation = useLocation();

  const handleToggleSidebarCollapse = () => {
    setCollapsed((prev) => !prev);
  };

  const handleToggleSidebarRtl = () => {
    setRtl((prev) => !prev);
  };

  return (
    <DesktopSidebarContext.Provider
      value={{
        rtl,
        collapsed,
        desktopLocation,
        handleToggleSidebarCollapse,
        handleToggleSidebarRtl,
      }}
    >
      {children}
    </DesktopSidebarContext.Provider>
  );
};

// Hook seguro com validação
export const useDesktopSidebar = () => {
  const context = useContext(DesktopSidebarContext);
  if (!context) {
    throw new Error("useDesktopSidebar must be used within a DesktopSidebarProvider");
  }
  return context;
};