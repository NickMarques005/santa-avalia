import { useContext } from "react";
import { BuilderHistoryContext } from "./BuilderHistoryContext";

export const useBuilderHistory = () => {
  const context = useContext(BuilderHistoryContext);

  if (!context) {
    throw new Error(
      "useFormBuilderHistory precisa ser usado dentro de FormBuilderHistoryProvider"
    );
  }

  return context;
};
