import { createContext } from "react";
import { BuilderTabNavigationContextValue } from "./types";

export const BuilderTabNavigationContext = createContext<BuilderTabNavigationContextValue | null>(null);