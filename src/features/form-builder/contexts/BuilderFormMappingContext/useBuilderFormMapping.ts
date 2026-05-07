import { useContext } from "react";
import { FormBuilderMappingContext } from "./BuilderFormMappingContext";

export const useBuilderFormMapping = () => {
  const context = useContext(FormBuilderMappingContext);

  if (!context) {
    throw new Error(
      "useBuilderFormMapping deve ser usado dentro de BuilderFormMappingProvider"
    );
  }

  return context;
};