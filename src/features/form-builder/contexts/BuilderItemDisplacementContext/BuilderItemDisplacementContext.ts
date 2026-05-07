import { createContext } from "react";
import { BuilderItemDisplacementContextValue } from "./types";

export const BuilderItemDisplacementContext = createContext<BuilderItemDisplacementContextValue | null>(null);