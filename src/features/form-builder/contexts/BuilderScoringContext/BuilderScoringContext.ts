import { createContext } from "react";
import { BuilderScoringContextValue } from "./types";

export const BuilderScoringContext = createContext<BuilderScoringContextValue | null>(null);

BuilderScoringContext.displayName = "BuilderScoringContext";