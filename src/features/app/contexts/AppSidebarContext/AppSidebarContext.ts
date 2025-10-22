import { createContext } from "react";
import { AppSidebarContextType } from "./types";

export const AppSidebarContext = createContext<AppSidebarContextType | undefined>(undefined);