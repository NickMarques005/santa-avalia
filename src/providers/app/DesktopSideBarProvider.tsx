import DesktopSidebar from "@/shared-components/sidebar/DesktopSidebar/index";
import React, { useState, createContext, useContext } from "react";
import { ProSidebarProvider } from "react-pro-sidebar";

interface DesktopSidebarProviderProps{
  children: React.ReactNode;
}

const DesktopSidebarContext = createContext({});

export const DesktopSidebarProvider = ({ children }: DesktopSidebarProviderProps) => {
  const [sidebarRTL, setSidebarRTL] = useState(false);
  const [sidebarBackgroundColor, setSidebarBackgroundColor] = useState(undefined);
  const [sidebarImage, setSidebarImage] = useState(undefined);

  return (
    <ProSidebarProvider>
      <DesktopSidebarContext.Provider
        value={{
          sidebarBackgroundColor,
          setSidebarBackgroundColor,

          sidebarImage,
          setSidebarImage,

          sidebarRTL,
          setSidebarRTL,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: sidebarRTL ? "row-reverse" : "row",
          }}
        >
          <DesktopSidebar/>
          {children}
        </div>
      </DesktopSidebarContext.Provider>
    </ProSidebarProvider>
  );
};

export const useSidebarContext = () => useContext(DesktopSidebarContext);