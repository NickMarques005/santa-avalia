import { useContext } from "react";
import { CurrentEvaluationContext } from "./CurrentEvaluationContext";

export const useCurrentEvaluation = () => {
  const context = useContext(CurrentEvaluationContext);

  if (!context) {
    throw new Error(
      "useCurrentEvaluation deve ser usado dentro de CurrentEvaluationProvider"
    );
  }

  return context;
};
