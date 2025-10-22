import { createContext } from "react";
import { DesktopSidebarContextType } from "./types";

export const DesktopSidebarContext = createContext<DesktopSidebarContextType | undefined>(undefined);