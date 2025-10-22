import { ReactNode, useState } from "react";
import { useLocation } from "react-router-dom";
import { DesktopSidebarContext } from "./DesktopSidebarContext";

interface DesktopSidebarProviderProps {
  children: ReactNode;
}

export const DesktopSidebarProvider = ({ children }: DesktopSidebarProviderProps) => {
  const [rtl, setRtl] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const desktopLocation = useLocation();

  const handleToggleSidebarCollapse = () => setCollapsed((prev) => !prev);
  const handleToggleSidebarRtl = () => setRtl((prev) => !prev);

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