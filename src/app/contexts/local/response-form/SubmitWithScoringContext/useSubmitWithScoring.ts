import { useContext } from "react";
import { SubmitWithScoringContext } from "./SubmitWithScoringContext";
import { SubmitWithScoringContextValue } from "./types";

export const useSubmitWithScoring = (): SubmitWithScoringContextValue => {
  const context = useContext(SubmitWithScoringContext);
  
  if (!context) {
    throw new Error("useSubmitWithScoring deve ser usado dentro de SubmitWithScoringProvider");
  }
  
  return context;
};