import { useContext } from "react";
import { BuilderScoringContext } from "./BuilderScoringContext";
import { BuilderScoringContextValue } from "./types";

export function useBuilderScoring(): BuilderScoringContextValue {
  const context = useContext(BuilderScoringContext);

  if (!context) {
    throw new Error(
      "useBuilderScoring deve ser dentro de BuilderScoringProvider."
    );
  }

  return context;
}