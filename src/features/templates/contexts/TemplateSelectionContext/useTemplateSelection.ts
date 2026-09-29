import { useContext } from "react";
import { TemplateSelectionContext } from "./TemplateSelectionContext";

export const useTemplateSelection = () => {
  const context = useContext(TemplateSelectionContext);
  if (!context) {
    throw new Error(
      "useTemplateSelection deve ser usado dentro de TemplateSelectionProvider",
    );
  }
  return context;
};
