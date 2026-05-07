import { useContext } from "react";
import { ResponseFormCleaningContext } from "./ResponseFormCleaningContext";
import { ResponseFormCleaningContextValue } from "./types";

export const useResponseFormCleaning = (): ResponseFormCleaningContextValue => {
  const context = useContext(ResponseFormCleaningContext);

  if (context === undefined) {
    throw new Error(
      "useResponseFormCleaning deve ser usado dentro de ResponseFormCleaningProvider"
    );
  }

  return context;
};