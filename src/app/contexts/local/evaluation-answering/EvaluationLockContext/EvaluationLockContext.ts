import { createContext } from "react";
import { EvaluationLockContextValue } from "./types";

export const EvaluationLockContext = createContext<EvaluationLockContextValue | null>(null);

EvaluationLockContext.displayName = "EvaluationLockContext";
