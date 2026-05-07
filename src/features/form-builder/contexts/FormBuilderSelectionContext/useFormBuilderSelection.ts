import { useContext } from "react";
import { FormBuilderSelectionContext } from "./FormBuilderSelectionContext";

export const useFormBuilderSelection = () => {
  const context = useContext(FormBuilderSelectionContext);
  if (!context) {
    throw new Error("useFormBuilderSelection precisa ser usado dentro de FormBuilderSelectionProvider");
  }
  return context;
};