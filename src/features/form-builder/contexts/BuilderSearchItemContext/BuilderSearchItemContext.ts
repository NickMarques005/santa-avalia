import { createContext } from "react";
import { BuilderSearchItemContextValue } from "./types";

export const BuilderSearchItemContext = createContext<BuilderSearchItemContextValue | null>(null);