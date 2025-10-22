import { createContext } from "react";
import { ResponsiveContextValue } from "./types";

export const ResponsiveContext = createContext<ResponsiveContextValue | undefined>(undefined);