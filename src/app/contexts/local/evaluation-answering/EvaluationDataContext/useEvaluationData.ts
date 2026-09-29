import { useContext } from "react";
import { EvaluationDataContext } from "./EvaluationDataContext";

export const useEvaluationData = () => {
  const context = useContext(EvaluationDataContext);

  if (!context) {
    throw new Error(
      "useEvaluationData deve ser usado dentro de EvaluationDataProvider"
    );
  }

  return context;
};
