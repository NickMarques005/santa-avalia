import { createContext } from "react";
import { CurrentEvaluationContextValue } from "./types";

export const CurrentEvaluationContext = createContext<CurrentEvaluationContextValue | null>(null);

CurrentEvaluationContext.displayName = "CurrentEvaluationContext";
