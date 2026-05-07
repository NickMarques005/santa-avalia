import { useContext } from "react";
import { BuilderSettingsContext } from "./BuilderSettingsContext";

export const useBuilderSettings = () => {
  const context = useContext(BuilderSettingsContext);

  if (!context) {
    throw new Error(
      "useBuilderSettings deve ser usado dentro de um BuilderSettingsProvider"
    );
  }

  return context;
};