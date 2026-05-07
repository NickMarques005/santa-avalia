import { createContext } from "react";
import { BuilderFormActionContextValue } from "./types";

export const BuilderFormActionsContext = createContext<BuilderFormActionContextValue | null>(null);