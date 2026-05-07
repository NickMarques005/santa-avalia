import { createContext } from "react";
import { BuilderFormSelectionContextValue } from "./types";

export const BuilderFormSelectionContext =
  createContext<BuilderFormSelectionContextValue | null>(null);