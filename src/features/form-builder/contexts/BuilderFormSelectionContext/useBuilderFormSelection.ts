import { useContext } from "react";
import { BuilderFormSelectionContext } from "./BuilderFormSelectionContext";

export const useBuilderFormSelection = () => {
  const context = useContext(BuilderFormSelectionContext);

  if (!context) {
    throw new Error(
      "useBuilderFormSelection must be used within BuilderFormSelectionProvider"
    );
  }

  return context;
};