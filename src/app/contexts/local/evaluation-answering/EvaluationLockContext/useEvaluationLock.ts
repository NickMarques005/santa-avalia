import { useContext } from "react";
import { EvaluationLockContext } from "./EvaluationLockContext";

export const useEvaluationLock = () => {
  const context = useContext(EvaluationLockContext);

  if (!context) {
    throw new Error(
      "useEvaluationLock deve ser usado dentro de EvaluationLockProvider"
    );
  }

  return context;
};
