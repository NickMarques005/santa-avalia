import { createContext } from "react";
import { AdminSidebarContextType } from "./types";

export const AdminSidebarContext = createContext<AdminSidebarContextType | undefined>(undefined);