import { createContext } from "react";
import { EvaluationDataContextValue } from "./types";

export const EvaluationDataContext = createContext<EvaluationDataContextValue | null>(null);

EvaluationDataContext.displayName = "EvaluationDataContext";
