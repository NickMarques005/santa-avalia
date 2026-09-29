import { useContext } from "react";
import { EvaluationTimerContext } from "./EvaluationTimerContext";

export const useEvaluationTimer = () => {
  const context = useContext(EvaluationTimerContext);

  if (!context) {
    throw new Error(
      "useEvaluationTimer deve ser usado dentro de EvaluationTimerProvider"
    );
  }

  return context;
};
