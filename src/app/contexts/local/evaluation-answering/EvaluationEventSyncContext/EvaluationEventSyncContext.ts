import { createContext } from "react";
import type { EvaluationEventSyncContextValue } from "./types";

export const EvaluationEventSyncContext = createContext<EvaluationEventSyncContextValue | undefined>(undefined);
