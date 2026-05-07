import { useContext } from "react";
import { BuilderFormActionsContext } from "./BuilderFormActionsContext";

export const useBuilderFormActions = () => {
  const context = useContext(BuilderFormActionsContext);

  if (!context) {
    throw new Error(
      "useBuilderFormAction deve ser usado dentro de BuilderFormActionProvider"
    );
  }

  return context;
};