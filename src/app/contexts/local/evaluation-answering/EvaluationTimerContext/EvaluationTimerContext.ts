import { createContext } from "react";
import { EvaluationTimerContextValue } from "./types";

export const EvaluationTimerContext = createContext<EvaluationTimerContextValue | null>(null);

EvaluationTimerContext.displayName = "EvaluationTimerContext";
