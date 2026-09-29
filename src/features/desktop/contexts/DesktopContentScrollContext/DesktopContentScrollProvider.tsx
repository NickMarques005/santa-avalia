import { ReactNode, useState } from "react";
import { DesktopContentScrollContext } from "./DesktopContentScrollContext";

interface DesktopContentScrollProviderProps {
  children: ReactNode;
}

export const DesktopContentScrollProvider = ({ children }: DesktopContentScrollProviderProps) => {
  const [ownsScroll, setOwnsScroll] = useState(false);

  return (
    <DesktopContentScrollContext.Provider value={{ ownsScroll, setOwnsScroll }}>
      {children}
    </DesktopContentScrollContext.Provider>
  );
};
