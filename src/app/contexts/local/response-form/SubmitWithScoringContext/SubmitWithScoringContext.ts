import { createContext } from "react";
import { SubmitWithScoringContextValue } from "./types";

export const SubmitWithScoringContext = createContext<SubmitWithScoringContextValue | null>(null);