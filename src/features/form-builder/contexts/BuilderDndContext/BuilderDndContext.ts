import { createContext } from "react";
import { BuilderDndContextValue } from "./types";

// Context
export const BuilderDndContext = createContext<BuilderDndContextValue | null>(null);
