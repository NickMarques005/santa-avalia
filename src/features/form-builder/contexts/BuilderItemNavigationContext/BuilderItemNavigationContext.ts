import { createContext } from "react";
import { BuilderItemNavigationContextValue } from "./types";

export const BuilderItemNavigationContext = createContext<BuilderItemNavigationContextValue | null>(null);