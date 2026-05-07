import { useContext } from "react";
import { FormProgressBarContextValue } from "./types";
import { FormProgressBarContext } from "./FormProgressBarContext";

export const useFormProgressBar = (): FormProgressBarContextValue => {
  const context = useContext(FormProgressBarContext);

  if (!context) {
    throw new Error("useFormProgressBar deve ser usado dentro de FormProgressBarProvider");
  }

  return context;
};