import { useContext } from "react";
import { ResponseScoringDataContext } from "./ResponseScoringDataContext";
import { ResponseScoringDataContextValue } from "./types";

export const useResponseScoringData = (): ResponseScoringDataContextValue => {
  const context = useContext(ResponseScoringDataContext);
  if (!context) {
    throw new Error("useResponseScoringData deve ser dentro de ResponseScoringDataProvider");
  }
  return context;
};