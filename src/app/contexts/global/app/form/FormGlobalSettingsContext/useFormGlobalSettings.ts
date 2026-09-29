import { useContext } from "react";
import { FormGlobalSettingsContext } from "./FormGlobalSettingsContext";
import { FormGlobalSettingsContextValue } from "./types";

export const useFormGlobalSettings = (): FormGlobalSettingsContextValue => {
  const ctx = useContext(FormGlobalSettingsContext);
  if (!ctx) {
    throw new Error(
      "useFormGlobalSettings deve ser usado dentro de FormGlobalSettingsProvider",
    );
  }
  return ctx;
};
