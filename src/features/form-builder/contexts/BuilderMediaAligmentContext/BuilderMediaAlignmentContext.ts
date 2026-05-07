import { createContext } from "react";
import { BuilderMediaAlignmentContextValue } from "./types";

export const BuilderMediaAlignmentContext = createContext<BuilderMediaAlignmentContextValue | null>(null);