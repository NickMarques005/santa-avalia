import { useContext } from "react";
import { EvaluationEventSyncContext } from "./EvaluationEventSyncContext";

export const useEvaluationEventSync = () => {
  const context = useContext(EvaluationEventSyncContext);

  if (!context) {
    throw new Error("useEvaluationEventSync deve ser usado dentro de EvaluationEventSyncProvider");
  }

  return context;
};
