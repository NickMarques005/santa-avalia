import { useContext } from "react";
import { FormSectionEndActionContext } from "./FormSectionEndActionContext";

export const useFormSectionEndAction = () => {
  const context = useContext(FormSectionEndActionContext);

  if (!context) {
    throw new Error(
      "useFormSectionEndAction deve ser usado dentro de FormSectionEndActionProvider"
    );
  }

  return context;
};