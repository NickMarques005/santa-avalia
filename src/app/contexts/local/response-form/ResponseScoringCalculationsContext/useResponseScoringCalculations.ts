import { useContext } from "react";
import { ResponseScoringCalculationsContext } from "./ResponseScoringCalculationsContext";

export const useResponseScoringCalculations = () => {
  const context = useContext(ResponseScoringCalculationsContext);

  if (!context) {
    throw new Error(
      "useScoringCalculations deve ser usado dentro de ScoringCalculationsProvider",
    );
  }

  return context;
};
