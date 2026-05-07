import { useContext } from "react";
import { FormBuilderEditSelectionContext } from "./FormBuilderEditSelectionContext";

export const useFormBuilderEditSelection = () => {
  const context = useContext(FormBuilderEditSelectionContext);

  if (!context) {
    throw new Error(
      "useFormBuilderEditSelection precisa ser usado dentro de FormBuilderEditSelectionProvider"
    );
  }

  return context;
};
