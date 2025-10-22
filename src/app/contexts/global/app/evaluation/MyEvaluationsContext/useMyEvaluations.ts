import { useContext } from "react";
import { MyEvaluationsContext } from "./MyEvaluationsContext";

export const useMyEvaluations = () => {
  const context = useContext(MyEvaluationsContext);

  if (!context) {
    throw new Error("useMyEvaluations deve ser usado dentro de MyEvaluationsProvider");
  }

  return context;
};