import { createContext } from "react";
import { DesktopContentScrollContextType } from "./types";

export const DesktopContentScrollContext = createContext<DesktopContentScrollContextType | undefined>(undefined);
